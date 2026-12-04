import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Link } from "react-router-dom";

import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    ClipboardList
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";

const SideBar = () => {
    const { user } = useAuth();

    const menuItems = {
        ADMIN: [
            { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
            { name: "Wholesalers", path: "/admin/wholesalers", icon: Users },
            { name: "Customers", path: "/admin/customers", icon: Users },
            { name: "Products", path: "/admin/products", icon: Package },
            { name: "Orders", path: "/admin/orders", icon: ShoppingCart }
        ],

        WHOLESALER: [
            { name: "Dashboard", path: "/wholesaler", icon: LayoutDashboard },
            { name: "My Products", path: "/wholesaler/products", icon: Package },
            { name: "Orders", path: "/wholesaler/orders", icon: ShoppingCart }
        ],

        CUSTOMER: [
            { name: "Dashboard", path: "/customer", icon: LayoutDashboard },
            { name: "Products", path: "/customer/products", icon: Package },
            { name: "My Orders", path: "/customer/orders", icon: ClipboardList }
        ]
    };

    const items = menuItems[user?.role] || [];

    return (
        // <aside className="w-64 min-h-screen bg-slate-900 text-white p-5">
        //     <h1 className="text-2xl font-bold mb-10">
        //         Inventory<span className="text-blue-400">Hub</span>
        //     </h1>

        //     <nav className="space-y-2">
        //         {items.map((item) => {
        //             const Icon = item.icon;

        //             return (
        //                 <NavLink
        //                     key={item.path}
        //                     to={item.path}
        //                     end={item.path === `/${user?.role.toLowerCase()}`}
        //                     className={({ isActive }) =>
        //                         `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
        //                             isActive
        //                                 ? "bg-blue-600 text-white"
        //                                 : "text-slate-300 hover:bg-slate-800"
        //                         }`
        //                     }
        //                 >
        //                     <Icon size={20} />
        //                     <span>{item.name}</span>
        //                 </NavLink>
        //             );
        //         })}
        //     </nav>
        // </aside>
        <Sidebar collapsible="icon" className='z-0 '>
            <SidebarContent className='bg-white dark:bg-[#161b22] shadow-md pt-16'>
                <SidebarGroup>
                    <SidebarGroupLabel>Dashboard</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem key={item.name}>
                                    <SidebarMenuButton asChild>
                                        <Link to={item.path}>
                                            <item.icon />
                                            <span>{item.name}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    );
};

export default SideBar;