import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getTasks } from "../services/taskService";

export const useTasks = () => {
    const [tasks, setTasks] = useState([]);
    const [refresh, setRefresh] = useState(0);
    const [searchParams, setSearchParams] = useSearchParams();
    const [pagination, setPagination] = useState({ total: 0, nextCurso: null, limit: 0 })

    const nextPage = () => {
        setSearchParams({ cursor: pagination.nextCursor })
    }

    const loadTasks = async () => {
        try {
            const filter = Object.fromEntries(searchParams.entries());
            const res = await getTasks(filter);

            setTasks(res.data.tasks)
            setPagination({ total: res.data.total, nextCursor: res.data.nextCursor, limit: res.data.limit })
            // console.log(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        loadTasks();
    }, [searchParams, refresh])

    const reload = () => setRefresh(prev => prev + 1);

    return { tasks, pagination, nextPage, reload }
}


