
// const StatCard = ({ total, textColor, percent, titleStat, bg }) => {
//     return (
//         <div className="border border-black/10 shadow-sm p-3 rounded-2xl md:p-5">
//             <p className='text-sm text-second'>{titleStat}</p>
//             <div className='flex justify-start gap-2 items-center'>
//                 <span className={`font-semibold text-2xl ${textColor}`}>{total}</span>
//                 <span className={`px-2 py-1 ${bg} rounded-2xl text-xs ${textColor}`}>{percent}%</span>
//             </div>
//         </div>
//     )
// }

const StatCard = ({ title, value, changue, icon, config }) => {
    console.log(config);
    return (
        <div className="border border-black/10 shadow-sm p-3 rounded-2xl md:p-5 space-y-2">

            <div className="flex gap-3 items-center">
                {icon && (
                    <div className={` p-1.5 rounded-xl ${config?.text} ${config?.bg} `}>
                        {icon}
                    </div>
                )}
                <p className='text-sm text-second'>{title}</p>
            </div>

            <div className='flex justify-start gap-2 items-center'>
                <span className={`font-semibold text-2xl ${config?.text}`}>{value}</span>
                {changue && (<span className={`px-2 py-1 ${config?.bg} rounded-2xl text-xs ${config?.text}`}>{changue}%</span>)}
            </div>



        </div>
    )
}

export default StatCard
