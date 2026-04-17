import { ChevronLeft, ChevronRight } from 'lucide-react';
import { usePaginationUI } from '../../hooks/usePaginationUI';
import { useSearchParams } from 'react-router-dom';
import Button from './Button';
import TaskCard from './TaskCard';

const ListTasks = ({ tasks, pagination, setActiveTask, reload, setTaskEditing }) => {
    const [searchParams, setSearchParams] = useSearchParams();

    const { page, setPage, goNext, goPrev } = usePaginationUI();

    const totalPages = Math.ceil(pagination.total / pagination.limit)

    const start = page * pagination.limit - (pagination.limit - 1);//10-9 1 11
    const end = start + (tasks.length - 1);//1 + 10-1|11+10-1


    const handleEdit = (id) => {
        const taskfind = tasks.find(task => task.id === id);
        setTaskEditing(taskfind);
        setActiveTask("Editing");
    }

    return (
        <div className='border border-black/10 p-5  space-y-3 rounded-2xl'>
            <p className='font-medium text-lg'>All Task {pagination.stats.totalFilterTasks}</p>

            {/* all tasks */}
            <div className='grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3'>
                {tasks.length > 0 && (tasks.map((task) => (<TaskCard key={task.id} task={task} reload={reload} handleEdit={handleEdit} />)))}
            </div>

            {/* when the user has no tasks */}
            {pagination.total === 0 && (
                <button onClick={() => setActiveTask("newTask")} type='button' className=' w-full py-3 bg-primaryPurple rounded-2xl border-none text-xl font-medium text-white cursor-pointer '>Insert your firth task </button>
            )}

            {/* pgination */}
            <div className='flex items-center justify-between'>
                <p className='text-second'>Showing {start} to {end} of {pagination.total} </p>
                <div className='flex items-center gap-2'>
                    <Button onClick={() => goPrev(setSearchParams)} disabled={page === 1}>
                        <ChevronLeft className='w-4 h-4' />
                    </Button>

                    <span className="px-3 py-1">Pg: {page}</span>

                    <Button onClick={() => goNext(pagination.nextCursor, setSearchParams, searchParams.get("cursor"))} disabled={!pagination.nextCursor}>
                        <ChevronRight className='w-4 h-4' />
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default ListTasks
