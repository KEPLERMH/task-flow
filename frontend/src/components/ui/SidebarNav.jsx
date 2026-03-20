import { NavLink } from "react-router-dom"
import { NAV_ITEMS } from "../../constants/navigation"

function SidebarNav({ setSidebarOpen, isDesktop, colapsed }) {
    return (
        <ul className="flex flex-col gap-0.5">
            {
                NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                        <li key={item.path} onClick={!isDesktop ? () => setSidebarOpen(prev => !prev) : undefined} >
                            <NavLink to={item.path} className={({ isActive }) => `flex items-center gap-3 rounded-lg transition px-2 py-3 ${isActive ? "bg-primaryPurple/10 text-primaryPurple" : "hover:bg-neutral-100"}`}>
                                <Icon className="shrink-0" />
                                <span className={`whitespace-nowrap transition duration-200 ${colapsed ? "opacity-0 -translate-x-2" : "opacity-100 translate-x-0 delay-150"}`}>
                                    {item.name}
                                </span>
                            </NavLink>
                        </li>
                    )
                })
            }
        </ul>
    )
}

export default SidebarNav
