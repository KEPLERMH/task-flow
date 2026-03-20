import { Calendar, Pen, Trash2 } from 'lucide-react'
import { useOutletContext } from 'react-router-dom'

const TaskCard = ({ task }) => {
    const { editingTask, setEditingTask } = useOutletContext();

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        })
    }

    return (
        <article className='group border border-black/10 p-4 rounded-2xl space-y-3  hover:shadow-sm transition-shadow duration-300'>
            <header className='flex items-center justify-between'>
                <h3 className='font-medium'>{task.title}</h3>
                <div className=' flex items-center gap-1'>
                    <button onClick={() => setEditingTask(task)} aria-label='Edit task' className='opacity-0 px-2 py-2 hover:bg-black/10 rounded-xl text-xs text-black cursor-pointer group-hover:opacity-100 transition duration-300'><Pen className='w-3.5 h-3.5' /></button>

                    <button aria-label='Delete task' className='opacity-0 px-2 py-2 hover:bg-red/10 rounded-xl text-xs text-red cursor-pointer group-hover:opacity-100 transition duration-300'><Trash2 className='w-3.5 h-3.5' /></button>
                </div>

            </header>
            <div className='space-y-2'>
                <p className='text-second text-xs'>{task.description}</p>
                <ul className='flex gap-3'>
                    <li className='px-2 py-1 bg-blue/10 rounded-2xl text-xs text-blue'>{task.status}</li>
                    <li className='px-2 py-1 bg-blue/10 rounded-2xl text-xs text-blue' >{task.priority}</li>
                </ul>
                <p className='flex items-center gap-2 text-sm text-thirds'>
                    <Calendar className='w-4 h-4' />
                    <span>Due {formatDate(task.due_date)}</span>
                </p>
            </div>

        </article>
    )
}

export default TaskCard
