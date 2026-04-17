import { BadgeCheck, BarChartIcon, ChartLine, Clock } from 'lucide-react'
import MainHeader from '../components/ui/MainHeader'
import StatCard from '../components/ui/StatCard'
import { STATUS_CONFIG, PRIORITY_CONFIG } from '../constants/taskConfig'
import DistributionCard from '../components/ui/DistributionCard'
import { useOutletContext } from 'react-router-dom'

const Analytics = () => {

    const { tasks, pagination, nextPage, reload, setActiveTask, setTaskEditing, handleSubmitTask } = useOutletContext();
    console.log(pagination.overdue)

    return (
        <section className='flex flex-col gap-5'>
            <MainHeader title={"Analytics"} description={"Track your productivity and task statistics"} />

            {/*STATS*/}
            <div className='grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4'>
                <StatCard title={"Total Tasks"} value={pagination.total} config={PRIORITY_CONFIG.low} icon={<BarChartIcon />} />
                <StatCard title={"Completion Rate"} value={pagination.stats.completed.percent + '%'} config={STATUS_CONFIG.completed} icon={<ChartLine />} />
                <StatCard title={"In Progress"} value={pagination.stats.in_progress.count} config={PRIORITY_CONFIG.medium} icon={<Clock />} />
                <StatCard title={"Overdue"} value={pagination.overdue ? pagination.overdue : 0} config={STATUS_CONFIG.pending} icon={<BadgeCheck />} />
            </div>

            {/* DISTRIBUTION */}
            <div className='grid grid-cols-1 gap-5 mt-3 md:grid-cols-2'>

                <DistributionCard type={"Status"} stats={pagination.stats} />

                {/* <DistributionCard type={"Priority"} /> */}

            </div>
        </section>
    )
}

export default Analytics
