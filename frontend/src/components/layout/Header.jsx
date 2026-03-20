import Select from '../ui/Select'
import { Funnel, Menu, Plus, Search } from 'lucide-react'
import { SORT_BY, TASK_PRIORITY, TASK_STATUS } from '../../constants/taskOptions'

const Header = ({ showFilter, setShowFilter, setSidebarOpen, setActiveTask }) => {

    return (
        <header className='shrink-0 relative border-b border-text/30 w-full h-16.5 px-3.5 flex items-center gap-3'>
            <Menu onClick={() => setSidebarOpen(prev => !prev)} className='w-5 h-5 shrink-0 cursor-pointer lg:hidden' />
            <div className='border border-text/30 flex items-center flex-1 gap-2 h-10 px-3 min-w-10 rounded-3xl   overflow-hidden focus-within:ring-2 focus-within:ring-primaryPurple/50'>
                <Search className='w-4 h-4 text-neutral-400 shrink-0' />
                <input type="text" placeholder='Search tasks...' className=' w-full  outline-none' />
            </div>
            <button onClick={() => setShowFilter(!showFilter)}><Funnel className='w-5 h-5 text-neutral-500 cursor-pointer md:hidden' /></button>

            {/* overlay filter */}
            {
                showFilter && (
                    <div onClick={() => setShowFilter(prev => !prev)} className='absolute top-full left-0 right-0 h-screen bg-black/20 z-40  '>
                    </div>
                )
            }

            {/* Filters */}
            <div className={` flex gap-3 ${showFilter ? "absolute left-0 top-full w-full  flex-col  py-3 px-3 bg-white border-t border-text/30 z-50" : "hidden"} md:flex`} >
                <Select options={TASK_STATUS} all={"All Status"} />

                <Select options={TASK_PRIORITY} all={"All Priority"} />

                <Select options={SORT_BY} all={"Sort By"} />
            </div>




            <button onClick={() => setActiveTask("newTask")} className='bg-primaryPurple h-10 px-2 text-white flex items-center justify-center gap-1 rounded-lg cursor-pointer hover:bg-primaryPurple-hover shrink-0 whitespace-nowrap'>
                <Plus className=' w-5 h-5 ' />
                <span className='hidden sm:inline'>New task</span>
            </button>
        </header>
    )
}

export default Header
