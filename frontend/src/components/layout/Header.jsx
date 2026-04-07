import Select from '../ui/Select'
import { Funnel, Menu, Plus, Search } from 'lucide-react'
import { SORT_BY, TASK_PRIORITY_FILTER, TASK_STATUS_FILTER } from '../../constants/taskOptions'
import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from 'react';


const Header = ({ showFilter, setShowFilter, setSidebarOpen, setActiveTask }) => {

    const [searchParams, setSearchParams] = useSearchParams();
    const [inputvalue, setInputvalue] = useState(searchParams.get("search") || "")

    const handleStatusChangue = (e) => {
        const params = new URLSearchParams(searchParams);
        params.set("status", e.target.value);
        setSearchParams(params);
    }

    const handlePriorityChangue = (e) => {
        const params = new URLSearchParams(searchParams);
        params.set("priority", e.target.value);
        setSearchParams(params);
    }

    const handleSortChangue = (e) => {
        // const params = new URLSearchParams(searchParams);
        // params.set("order_by", e.target.value);
        // setSearchParams(params);
    }

    const handleSearch = (e) => {
        setInputvalue(e.target.value);
    }

    // aplicando debounce para no buscar por cada letra escrita
    useEffect(() => {
        const timeout = setTimeout(() => {
            setSearchParams(prev => {
                const params = new URLSearchParams(prev);
                if (inputvalue) {
                    params.set("search", inputvalue);
                } else {
                    params.delete("search");
                }
                return params;
            })
        }, 400);
        return () => clearTimeout(timeout);
    }, [inputvalue])

    return (
        <header className='shrink-0 relative border-b border-text/30 w-full h-16.5 px-3.5 flex items-center gap-3'>
            <Menu onClick={() => setSidebarOpen(prev => !prev)} className='w-5 h-5 shrink-0 cursor-pointer lg:hidden' />
            <div className='border border-text/30 flex items-center flex-1 gap-2 h-10 px-3 min-w-10 rounded-3xl   overflow-hidden focus-within:ring-2 focus-within:ring-primaryPurple/50'>
                <Search className='w-4 h-4 text-neutral-400 shrink-0' />
                <input onChange={handleSearch} value={inputvalue} type="text" placeholder='Search tasks...' className=' w-full  outline-none' />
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
                <Select
                    options={TASK_STATUS_FILTER}
                    onChange={handleStatusChangue}
                />

                <Select
                    options={TASK_PRIORITY_FILTER}
                    onChange={handlePriorityChangue}
                />

                <Select
                    options={SORT_BY}
                    onChange={handleSortChangue}
                />
            </div>




            <button onClick={() => setActiveTask("newTask")} className='bg-primaryPurple h-10 px-2 text-white flex items-center justify-center gap-1 rounded-lg cursor-pointer hover:bg-primaryPurple-hover shrink-0 whitespace-nowrap'>
                <Plus className=' w-5 h-5 ' />
                <span className='hidden sm:inline'>New task</span>
            </button>
        </header>
    )
}

export default Header
