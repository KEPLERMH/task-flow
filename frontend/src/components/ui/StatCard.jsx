
const StatCard = () => {
    return (
        <div className="border border-black/10 shadow-sm p-3 rounded-2xl md:p-5">
            <p className='text-sm text-second'>Total Task</p>
            <div className='flex justify-start gap-2 items-center'>
                <span className='font-semibold text-2xl text-blue'>8</span>
                <span className='px-2 py-1 bg-blue/10 rounded-2xl text-xs text-blue'>100%</span>
            </div>
        </div>
    )
}

export default StatCard
