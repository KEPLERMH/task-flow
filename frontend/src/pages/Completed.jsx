import MainHeader from '../components/ui/MainHeader'
import ListTasks from '../components/ui/ListTasks'
import { useOutletContext } from 'react-router-dom';

const Completed = () => {
    const { tasks, pagination, nextPage, reload, setActiveTask, setTaskEditing } = useOutletContext();

    return (
        <section className='space-y-6 lg:p-3'>
            <MainHeader title={"Completed Tasks"} description={"Review all your finished tasks"} />
            <ListTasks tasks={tasks} pagination={pagination} setActiveTask={setActiveTask} reload={reload} setTaskEditing={setTaskEditing} />
        </section>
    )
}

export default Completed
