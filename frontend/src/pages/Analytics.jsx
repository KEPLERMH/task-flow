import { BadgeCheck, BarChartIcon, ChartLine, Clock } from 'lucide-react'
import MainHeader from '../components/ui/MainHeader'
import StatCard from '../components/ui/StatCard'
import { STATUS_CONFIG, PRIORITY_CONFIG } from '../constants/taskConfig'

const Analytics = () => {
    return (
        <section>
            <MainHeader title={"Analytics"} description={"Track your productivity and task statistics"} />

            {/*STATS*/}
            <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>
                <StatCard title={"Total Tasks"} value={25} config={PRIORITY_CONFIG.low} icon={<BarChartIcon />} />
                <StatCard title={"Completion Rate"} value={25} config={STATUS_CONFIG.completed} icon={<ChartLine />} />
                <StatCard title={"In Progress"} value={25} config={PRIORITY_CONFIG.medium} icon={<Clock />} />
                <StatCard title={"Overdue"} value={25} config={STATUS_CONFIG.pending} icon={<BadgeCheck />} />
            </div>
        </section>
    )
}

export default Analytics
