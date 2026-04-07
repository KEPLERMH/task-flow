import { useOutletContext } from 'react-router-dom';
import ListTasks from '../components/ui/ListTasks';
import MainHeader from '../components/ui/MainHeader'

const MyTask = () => {
    // const { tasks, pagination, nextPage, reload, setActiveTask } = useOutletContext();
    const { tasks, pagination, nextPage, reload, setActiveTask, setTaskEditing, handleSubmitTask } = useOutletContext();


    return (
        <section className='space-y-6 lg:p-3'>
            <MainHeader title={"My Active Tasks"} description={"View all pending and in progress tasks"} />
            <ListTasks tasks={tasks} pagination={pagination} setActiveTask={setActiveTask} reload={reload} setTaskEditing={setTaskEditing} />
        </section>
    )
}

export default MyTask
