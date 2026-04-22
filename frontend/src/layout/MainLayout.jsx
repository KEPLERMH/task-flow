import { data, Outlet } from 'react-router-dom'
import Header from '../components/layout/Header'
import Sidebar from '../components/layout/Sidebar'
import { useEffect, useState } from 'react';
import Overlay from '../components/ui/Overlay';
import TaskForm from '../components/ui/TaskForm';
import { useTasks } from '../hooks/useTasks';
import { useMediaQuery } from '../hooks/useMediaQuery';

const MainLayout = ({ user, setUser }) => {
    const [showFilter, setShowFilter] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    // const [isDesktop, setIsDesktop] = useState(false);
    const [colapsed, setColapsed] = useState(false);
    const [activeTask, setActiveTask] = useState(null);
    const [taskEditing, setTaskEditing] = useState(null);


    const tasksState = useTasks();//{tasks, create, update, reload, pagination}


    const isDesktop = useMediaQuery("(min-width: 1024px)");
    const sidebarOpenMediaQuery = isDesktop ? false : sidebarOpen;


    const onClose = () => {
        setTaskEditing(null);
        setActiveTask(null)
    }

    // create and update task
    const handleSubmitTask = async (data) => {

        const formattedData = {
            ...data,
            status_id: Number(data.status_id),
            priority_id: Number(data.priority_id),
        };


        if (taskEditing) {
            await tasksState.update(taskEditing.id, formattedData)
        } else {
            await tasksState.create(formattedData);
        }
        onClose();
    }

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setShowFilter(false)
            }
        }
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className={`relative w-full h-scree lg:grid lg:grid-rows-1 ${!colapsed ? "lg:grid-cols-[250px_1fr]" : "lg:grid-cols-[72px_1fr]"} transition-[grid-template-columns] duration-300 ease-in overflow-hidden `}>

            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} user={user} setUser={setUser} isDesktop={isDesktop} colapsed={colapsed} setColapsed={setColapsed} sidebarOpenMediaQuery={sidebarOpenMediaQuery} />

            <div className="h-screen flex flex-col">
                <Header showFilter={showFilter} setShowFilter={setShowFilter} setSidebarOpen={setSidebarOpen} setActiveTask={setActiveTask} />
                <main className='p-4 flex-1 overflow-y-auto lg:p-7'>
                    <Outlet context={{ activeTask, setActiveTask, setTaskEditing, ...tasksState, }} />
                </main>
            </div>

            {/* overlay active task  edit || new*/}
            {activeTask !== null && (
                <Overlay onClose={onClose}>
                    <TaskForm onClose={onClose} setUser={setUser} reload={tasksState.reload} taskEditing={taskEditing} onSubmit={handleSubmitTask} />
                </Overlay>
            )}


        </div>
    )
}

export default MainLayout
