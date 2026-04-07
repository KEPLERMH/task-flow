import StatCard from '../components/ui/StatCard'
import MainHeader from '../components/ui/MainHeader'
import { useOutletContext } from 'react-router-dom'
import { TASK_STATUS } from '../constants/taskOptions'
import { STATUS_CONFIG } from '../constants/taskConfig'
import ListTasks from '../components/ui/ListTasks'

const Dashboard = () => {
    const { tasks, pagination, nextPage, reload, setActiveTask, setTaskEditing, handleSubmitTask } = useOutletContext();


    return (
        <section className='space-y-6'>
            <MainHeader title={"My tasks"} description={"Manage and track all your tasks in one place"} />

            {/* stats about tasks */}
            <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>

                <StatCard total={pagination.total} textColor={"text-blue"} bg={"bg-blue/10"} percent={pagination.total > 0 ? "100" : "0"} titleStat={"Total"} />

                {/* {TASK_STATUS.map((status) => {
                    const config = STATUS_CONFIG[status.value];
                    return (
                        <StatCard key={status.value} total={pagination.stats[status.value].count} textColor={config.text} bg={config.bg} percent={pagination.stats[status.value].percent} titleStat={status.label} />

                    )
                })} */}

                {TASK_STATUS.map((status) => {
                    const config = STATUS_CONFIG[status.value];
                    return (
                        <StatCard key={status.value} title={status.label} value={pagination.stats[status.value].count} changue={pagination.stats[status.value].percent} config={config} />

                    )
                })}

            </div>

            {/* List of all the tasks and pagination */}
            <ListTasks tasks={tasks} pagination={pagination} setActiveTask={setActiveTask} reload={reload} setTaskEditing={setTaskEditing} />


        </section>
    )
}

export default Dashboard
