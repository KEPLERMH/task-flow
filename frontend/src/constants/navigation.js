import { ChartColumn, CheckCircle, LayoutDashboard, ListTodo, Settings } from "lucide-react";

export const NAV_ITEMS = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "My Task", path: "/tasks", icon: ListTodo },
    { name: "Completed", path: "/completed", icon: CheckCircle },
    { name: "Analytics", path: "/analytics", icon: ChartColumn },
    { name: "Settings", path: "/settings", icon: Settings }
];