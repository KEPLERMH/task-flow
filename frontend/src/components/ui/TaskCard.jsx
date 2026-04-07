import { Calendar, CircleAlert, Pen, Trash2 } from 'lucide-react'
import { STATUS_CONFIG, PRIORITY_CONFIG } from '../../constants/taskConfig';
import { STATUS_LABEL, PRIORITY_LABEL } from '../../constants/taskOptions';

import { deleteTask } from '../../services/taskService';

const TaskCard = ({ task, reload, handleEdit }) => {

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        })
    }


    const status = STATUS_CONFIG[task.status];
    const priority = PRIORITY_CONFIG[task.priority];

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(task.due_date);
    dueDate.setHours(0, 0, 0, 0);

    var isOverDue = task.status !== "completed" && today > dueDate;

    const handleDelete = async (id) => {
        try {
            await deleteTask(id);
            reload();
        } catch (error) {
            console.log(error);
        }
    }


    return (
        <article className='group border border-black/10 p-4 rounded-2xl space-y-3  hover:shadow-sm transition-shadow duration-300'>

            <header className='flex items-center justify-between'>
                <h3 className='font-medium'>{task.title}</h3>
                <div className=' flex items-center gap-1'>
                    <button onClick={() => handleEdit(task.id)} aria-label='Edit task' className='opacity-0 px-2 py-2 hover:bg-black/10 rounded-xl text-xs text-black cursor-pointer group-hover:opacity-100 transition duration-300'><Pen className='w-3.5 h-3.5' /></button>

                    <button aria-label='Delete task' className='opacity-0 px-2 py-2 hover:bg-red/10 rounded-xl text-xs text-red cursor-pointer group-hover:opacity-100 transition duration-300' onClick={() => handleDelete(task.id)}><Trash2 className='w-3.5 h-3.5' /></button>
                </div>

            </header>

            <div className='space-y-2'>
                <p className='text-second text-xs'>{task.description}</p>
                <ul className='flex gap-3'>
                    <li className={`px-2 py-1 ${status.bg} rounded-2xl text-xs ${status.text}`}>{STATUS_LABEL[task.status]}</li>

                    <li className={`px-2 py-1 ${priority.bg} rounded-2xl text-xs ${priority.text}`} >{PRIORITY_LABEL[task.priority]}</li>
                </ul>
                <p className={`flex items-center gap-2 text-sm  ${isOverDue ? "text-red" : "text-thirds"}`}>
                    {isOverDue ? <CircleAlert className='w-4 h-4' /> : <Calendar className="w-4 h-4" />}


                    <span>Due {formatDate(task.due_date)} {isOverDue && ("(Overdue)")}</span>
                </p>
            </div>

        </article>
    )
}

export default TaskCard
