import { ChevronLeft, ChevronRight } from 'lucide-react'

const ToggleBotton = ({ setColapsed, colapsed }) => {
    return (
        <div onClick={() => setColapsed(prev => !prev)} className="hidden lg:flex absolute -right-3.5 top-[12%] bg-white  border border-text/20 shadow-2xl  rounded-full cursor-pointer h-6 w-6  items-center justify-center hover:bg-neutral-100 z-6 "
        >
            {!colapsed ? <ChevronLeft className=" w-4 h-4" /> : <ChevronRight className=" w-4 h-4" />}
        </div>
    )
}

export default ToggleBotton
