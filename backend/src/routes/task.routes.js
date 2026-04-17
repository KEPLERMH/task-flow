import pool from "../config/db.js";
import { Router } from "express";
import { protec } from "../middleware/auth.middleware.js";


const router = Router();

router.post("/", protec, async (req, res) => {
    try {
        const { status_id, priority_id, title, description, due_date } = req.body;

        if (!Number.isInteger(status_id) || !Number.isInteger(priority_id) || !title) {
            return res.status(400).json({ message: "Missing required fileds or" })
        }


        const newTask = await pool.query("INSERT INTO tasks (user_id, status_id, priority_id,title,description,due_date) values ($1, $2, $3, $4, $5, $6) RETURNING *", [req.user.id, status_id, priority_id, title, description, due_date]);
        res.status(201).json({ task: newTask.rows[0] })

    } catch (error) {
        if (error.code === "23503") {
            return res.status(400).json({ message: "Invalid status o priority" })
        }
        res.status(500).json({ message: "Server error" });
    }
})

router.get("/", protec, async (req, res) => {
    try {
        const { search, status, priority, cursor, limit = 5, sort = "t.id", statusxpage, overdue } = req.query;
        const allowedSort = ["t.id", "due_date", "created_at", "priority_id"];
        const sortField = allowedSort.includes(sort) ? sort : "t.id";

        let baseQuery = `FROM tasks t JOIN status e ON t.status_id = e.id JOIN priority p ON t.priority_id = p.id WHERE t.user_id = $1`

        const values = [req.user.id];
        const filterValues = [req.user.id];
        let filterIndex = 2;

        if (statusxpage === "active") {
            baseQuery += ` AND t.status_id IN (1,2)`;
        } else if (statusxpage === "completed") {
            baseQuery += ` AND t.status_id = 3`;
        }

        if (overdue === "true") {
            baseQuery += ` AND t.due_date < CURRENT_DATE AND t.status_id != 3`;
        }

        if (status && status !== "all") {
            baseQuery += ` AND t.status_id = $${filterIndex++}`;
            filterValues.push(status);
        }

        if (priority && priority !== "all") {
            baseQuery += ` AND t.priority_id = $${filterIndex++}`;
            filterValues.push(priority)
        }

        if (search) {
            baseQuery += ` AND t.title  ILIKE $${filterIndex++}`;
            filterValues.push(`%${search}%`);
        }

        let dataQuery = `SELECT t.id, t.title, t.description, t.due_date, e.name AS status, p.name AS priority ${baseQuery}`;
        const dataValues = [...filterValues];
        let dataIndex = filterIndex;

        if (cursor) {
            dataQuery += ` AND ${sortField}> $${dataIndex++}`;
            dataValues.push(cursor);
        }

        dataQuery += ` ORDER BY ${sortField}`
        dataQuery += ` LIMIT $${dataIndex++}`;
        dataValues.push(limit + 1);

        const result = await pool.query(dataQuery, dataValues);
        const hasNextPage = result.rows.length > limit;
        const tasks = hasNextPage ? result.rows.slice(0, limit) : result.rows;
        const nextCursor = hasNextPage ? tasks[tasks.length - 1].id : null;

        const totalFilterQuery = await pool.query(`SELECT COUNT(*) ${baseQuery}`, filterValues)
        const totalFilterTasks = totalFilterQuery.rows[0].count;

        const totalQuery = await pool.query("SELECT COUNT(*) FROM tasks WHERE user_id = $1", [req.user.id])
        const TotalTasks = totalQuery.rows[0].count;

        const tasksOverDue = await pool.query("SELECT * FROM tasks where due_date < CURRENT_DATE AND status_id != 3 AND user_id = $1", [req.user.id])
        const totalOverDue = tasksOverDue.rows.length;

        const totalStatus = await pool.query("SELECT e.name AS status, COUNT(t.id) AS count FROM status e LEFT JOIN tasks t ON t.status_id = e.id  AND t.user_id = $1 GROUP BY e.name", [req.user.id]);
        const stats = totalStatus.rows.reduce((acc, status) => {
            const percent = TotalTasks > 0 ? Math.round((status.count * 100) / TotalTasks) : 0;
            acc[status.status] = { count: Number(status.count), percent };
            return acc;
        }, {})

        res.status(200).json({
            total: parseInt(TotalTasks),
            nextCursor,
            limit: parseInt(limit),
            overdue: totalOverDue,
            tasks: tasks,
            stats: { ...stats, totalFilterTasks }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error fetching tasks" })
    }
})

router.get("/:id", protec, async (req, res) => {
    try {
        const id = Number(req.params.id);
        const tasks = await pool.query("SELECT t.title, t.description, t.due_date, e.name AS estatus, p.name AS priority FROM tasks t JOIN users u ON t.user_id = u.id JOIN status e ON t.status_id = e.id JOIN priority p ON t.priority_id = p.id WHERE t.id=$1 AND u.id = $2", [id, req.user.id]);
        res.status(201).json(tasks.rows[0]);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error fetching tasks" })
    }
})

router.put("/:id", protec, async (req, res) => {
    try {
        const id = Number(req.params.id);
        const userId = req.user.id;
        const { status_id, priority_id, title, description, due_date } = req.body;
        console.log(status_id, priority_id);

        if (!Number.isInteger(status_id) || !Number.isInteger(priority_id) || !title) {
            return res.status(400).json({ message: "Missing required fileds or" })
        }

        const taskExist = await pool.query("SELECT*FROM tasks WHERE id =$1 AND user_id=$2", [id, userId])

        if (taskExist.rows.length === 0) {
            res.status(404).json({ message: "Task not found" })
        }

        const fields = [];
        const values = [];
        let index = 1;

        if (status_id) {
            fields.push(`status_id = $${index++}`);
            values.push(status_id);
        }

        if (priority_id) {
            fields.push(`priority_id = $${index++}`);//statud_id =$1
            values.push(priority_id);
        }

        if (title) {
            fields.push(`title = $${index++}`);
            values.push(title);
        }

        if (description) {
            fields.push(`description = $${index++}`);
            values.push(description);
        }

        if (due_date) {
            fields.push(`due_date = $${index++}`);
            values.push(due_date);
        }

        values.push(id);//set title = "new t", description = "new d"
        const updateTask = await pool.query(`UPDATE tasks SET ${fields.join(", ")} WHERE id = $${index} RETURNING *`, values);

        const update = await pool.query("SELECT * FROM tasks WHERE id = $1", [req.params.id])
        console.log(values);
        console.log(update.rows);
        console.log(fields);


        // console.log(updateTask.rows);
        res.status(201).json(updateTask.rows[0]);
    } catch (error) {
        console.log(error);
        if (error.status === "23503") {
            res.status(400).json({ message: "Invalid status or priority" })
        }
        res.status(500).json({ message: "Error updating task" })

    }
})

router.delete("/:id", protec, async (req, res) => {
    try {
        const id = Number(req.params.id);//1
        const userId = req.user.id;
        const deleteTask = await pool.query("DELETE FROM tasks WHERE id=$1 AND user_id=$2 RETURNING*", [id, userId]);

        if (deleteTask.rows.length === 0) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(201).json({ message: "Task deleted successfully" })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error Deleting task" })
    }
})
export default router;
