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
            { name: "My Orders", path: "/customer/orders", icon: ClipboardList },
            { name: "Cart", path: "/customer/cart", icon: ShoppingCart }
        ]
    };

    const items = menuItems[user?.role] || [];

    return (
        <Sidebar collapsible="icon" className='z-0 '>
            <SidebarContent className='bg-white dark:bg-[#161b22] shadow-md pt-16 '>
                <SidebarGroupLabel><h2 className="text-xl px-2 py-2 mb-10  font-bold">Order Management System</h2></SidebarGroupLabel>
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