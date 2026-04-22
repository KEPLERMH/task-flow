import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getTasks, createTask, updateTask } from "../services/taskService";

export const useTasks = () => {

    const [tasks, setTasks] = useState([]);
    const [refresh, setRefresh] = useState(0);
    const [searchParams, setSearchParams] = useSearchParams();
    const [pagination, setPagination] = useState({
        total: 0,
        nextCurso: null,
        limit: 0,
        stats: {
            pending: { count: 0, percent: 0 },
            in_progress: { count: 0, percent: 0 },
            completed: { count: 0, percent: 0 },
            totalFilterTasks: 0,
        }
    })

    const nextPage = () => {
        setSearchParams({ cursor: pagination.nextCursor })
    }

    const loadTasks = async () => {

        try {
            const filter = Object.fromEntries(searchParams.entries());
            const res = await getTasks(filter);
            setTasks(res.data.tasks)
            setPagination({ total: res.data.total, nextCursor: res.data.nextCursor, limit: res.data.limit, stats: res.data.stats, overdue: res.data.overdue })
        } catch (error) {
            console.log(error)
            if (error.response?.status === 401) {
                console.log("No autorizado");

                // 🔥 limpiar sesión
                localStorage.removeItem("token");

                // 🔥 redirigir
                window.location.href = "/";
            }
        }
    }


    const create = async (data) => {
        await createTask(data);
        reload();
    }

    const update = async (id, data) => {
        await updateTask(id, data);
        reload();
    }

    useEffect(() => {
        loadTasks();
    }, [searchParams, refresh])

    const reload = () => setRefresh(prev => prev + 1);

    return { tasks, pagination, nextPage, reload, create, update }
}


