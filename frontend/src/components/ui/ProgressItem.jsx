
const ProgressItem = ({ label, config, value, percentage }) => {
    return (
        <li className='space-y-1'>
            <div className=' flex items-center justify-between'>
                <span className='text-second text-sm'>{label}</span>
                <span>{value}</span>
            </div>
            <div className=' w-full h-2.5 rounded-2xl overflow-hidden bg-thirds/30'>
                <div className={`h-full ${config.bg} rounded-2xl`} style={{ width: `${percentage}%` }}></div>
            </div>
        </li>
    )
}

export default ProgressItem
