import { CalendarCheck, LogOut, X } from "lucide-react"
import SidebarNav from "../ui/SidebarNav"
import { logout } from "../../services/authServices"
import { useNavigate } from "react-router-dom"
import ToggleBotton from "../ui/ToggleBotton"

const Sidebar = ({ setSidebarOpen, sidebarOpen, user, setUser, isDesktop, colapsed, setColapsed, sidebarOpenMediaQuery }) => {
    const navigate = useNavigate();
    const Logout = async () => {
        try {
            await logout();
            setUser(null);
            navigate("/");
        } catch (error) {
            console.log(error)
        }
    }
    return (

        <>
            {sidebarOpenMediaQuery && (
                <div onClick={!isDesktop ? () => setSidebarOpen(prev => !prev) : undefined} className="fixed inset-0 bg-black/50 z-4 ">
                </div>
            )}


            <aside className={`fixed lg:relative top-0 left-0 bottom-0 ${!colapsed ? "w-62.5" : "w-18"} bg-white flex flex-col justify-between transition-transform lg:transition-[width] duration-300 ease-in z-5 lg:border-r lg:border-text/30  ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>

                {/* botton toggle */}
                <ToggleBotton setColapsed={setColapsed} colapsed={colapsed} />

                <div className="space-y-3">
                    <header className="border-b border-text/30 flex items-center justify-between h-16.5 px-3.5">
                        <div className="flex items-center gap-2 ">
                            <div className="border p-2 rounded-xl bg-primaryPurple text-white"><CalendarCheck className="w-5 h-5" /></div>
                            <span className={`font-semibold text-lg whitespace-nowrap transition duration-200 ${colapsed ? "opacity-0 -translate-x-2" : "opacity-100 translate-x-0 delay-150"}`}>TaskFlow</span>
                        </div>
                        <button onClick={() => setSidebarOpen(prev => !prev)} className=" p-2 rounded-xl hover:bg-black/10 cursor-pointer lg:hidden"><X className="w-5 h-5" /></button>
                    </header>
                    <nav className="px-3.5">
                        <SidebarNav setSidebarOpen={setSidebarOpen} isDesktop={isDesktop} colapsed={colapsed} />
                    </nav>
                </div>

                <footer className=" border-t border-text/30 px-3.5 py-3 space-y-3">
                    <div className="flex items-center gap-3">
                        <div className="shrink-0 rounded-full h-10 w-10  flex items-center justify-center bg-primaryPurple/10 text-primaryPurple  font-medium aria-hidden:true">{user.name[0].toUpperCase()}</div>

                        <div className={`whitespace-nowrap transition duration-200 ${colapsed ? "opacity-0 -translate-x-2" : "opacity-100 translate-x-0 delay-150"}`}>
                            <p className="font-medium text-sm">{user.name}</p>
                            <p className="text-xs text-text/70">{user.email}</p>
                        </div>

                    </div>
                    <button onClick={Logout} className="border-none w-full py-1.5 rounded-lg hover:bg-neutral-100 cursor-pointer px-4 flex items-center gap-2">
                        <LogOut className="w-4 h-4 shrink-0" />
                        <span className={`whitespace-nowrap transition duration-200 ${colapsed ? "opacity-0 -translate-x-2" : "opacity-100 translate-x-0 delay-150"}`}>Logout</span>
                    </button>
                </footer>
            </aside>
        </>
    )
}

export default Sidebar
