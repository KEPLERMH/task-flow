import { Outlet } from 'react-router-dom'
import Header from '../components/layout/Header'
import Sidebar from '../components/layout/Sidebar'
import { useEffect, useState } from 'react';
import Overlay from '../components/ui/Overlay';
import TaskForm from '../components/ui/TaskForm';
import { useTasks } from '../hooks/useTasks';

const MainLayout = ({ user, setUser }) => {
    const [showFilter, setShowFilter] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isDesktop, setIsDesktop] = useState(false);
    const [colapsed, setColapsed] = useState(false);
    const [activeTask, setActiveTask] = useState(null);

    const tasksState = useTasks();

    // const onClose = () => setActiveTask(null);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setShowFilter(false)
            }
            if (window.innerWidth >= 1024) {
                setSidebarOpen(false)
            }
            setIsDesktop(window.innerWidth >= 1024)

        }
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className={`relative w-full h-scree lg:grid lg:grid-rows-1 ${!colapsed ? "lg:grid-cols-[250px_1fr]" : "lg:grid-cols-[72px_1fr]"} transition-[grid-template-columns] duration-300 ease-in overflow-hidden `}>

            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} user={user} setUser={setUser} isDesktop={isDesktop} colapsed={colapsed} setColapsed={setColapsed} />

            <div className="h-screen flex flex-col">
                <Header showFilter={showFilter} setShowFilter={setShowFilter} setSidebarOpen={setSidebarOpen} setActiveTask={setActiveTask} />
                <main className='p-4 flex-1 overflow-y-auto'>
                    <Outlet context={{ activeTask, setActiveTask, ...tasksState }} />
                </main>
            </div>

            {/* overlay active task  edit || new*/}
            {activeTask !== null && (
                <Overlay onClose={() => setActiveTask(null)}>
                    <div onClick={(e) => e.stopPropagation()} className='fixed inset-0  flex items-center justify-center'>
                        <TaskForm onClose={() => setActiveTask(null)} setUser={setUser} reload={tasksState.reload} />
                    </div>
                </Overlay>
            )}


        </div>
    )
}

export default MainLayout
