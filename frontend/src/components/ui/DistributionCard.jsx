import React from 'react'
import ProgressItem from './ProgressItem'
import { TASK_STATUS, TASK_PRIORITY } from '../../constants/taskOptions'
import { STATUS_CONFIG, PRIORITY_CONFIG } from '../../constants/taskConfig'

const DistributionCard = ({ type, stats }) => {

    const options = type === "Status" ? TASK_STATUS : TASK_PRIORITY;
    const configOptions = type === "Status" ? STATUS_CONFIG : PRIORITY_CONFIG;

    return (
        <article className='border p-4 rounded-2xl'>
            <header>
                <h3 className='font-medium '>Task {type} Distribution</h3>
            </header>
            <ul className='space-y-1'>
                {
                    [...options].reverse().map(ts => {
                        const config = configOptions[ts.value];
                        return <ProgressItem key={ts.id} label={ts.label} config={config} value={stats[ts.value]?.count} percentage={stats[ts.value]?.percent} />
                    })
                }
            </ul>
        </article>
    )
}

export default DistributionCard
