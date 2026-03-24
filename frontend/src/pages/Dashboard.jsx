import StatCard from '../components/ui/StatCard'
import MainHeader from '../components/ui/MainHeader'
import TaskCard from '../components/ui/TaskCard'
import Button from '../components/ui/Button'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { usePaginationUI } from '../hooks/usePaginationUI'
import { useOutletContext } from 'react-router-dom'
import { TASK_STATUS } from '../constants/taskOptions'

const Dashboard = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    // const { tasks, pagination, nextPage } = useTasks();
    const { tasks, pagination, nextPage, reload } = useOutletContext();
    const { page, setPage, goNext, goPrev } = usePaginationUI();
    const totalPages = Math.ceil(pagination.total / pagination.limit)
    console.log(totalPages)

    const start = page * pagination.limit - (pagination.limit - 1);//10-9 1 11
    const end = start + (tasks.length - 1);//1 + 10-1|11+10-1

    return (
        <section className='space-y-6'>
            <MainHeader />
            <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>
                <StatCard color={"blue"} percent={"100%"} titleStat={"Total"} />
                {TASK_STATUS.map((priority) => (<StatCard key={priority.value} color={"blue"} percent={"100%"} titleStat={priority.label} />))}

            </div>
            <div className='border border-black/10 p-5  space-y-3 rounded-2xl'>
                <p className='font-medium text-lg'>All Task {pagination.total}</p>
                <div className='grid grid-cols-1 gap-3'>
                    {tasks.length > 0 && (tasks.map((task) => (<TaskCard key={task.id} task={task} />)))}
                </div>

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

        </section>
    )
}

export default Dashboard
