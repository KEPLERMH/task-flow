
const StatCard = ({ color, percent, titleStat }) => {
    return (
        <div className="border border-black/10 shadow-sm p-3 rounded-2xl md:p-5">
            <p className='text-sm text-second'>{titleStat}</p>
            <div className='flex justify-start gap-2 items-center'>
                <span className={`font-semibold text-2xl text-${color}`}>8</span>
                <span className={`px-2 py-1 bg-blue/10 rounded-2xl text-xs text-${color}`}>{percent}</span>
            </div>
        </div>
    )
}

export default StatCard
