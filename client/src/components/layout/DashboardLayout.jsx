import { Outlet } from "react-router-dom";
import SideBar from "./Sidebar";
import Header from "./Header";
import { SidebarProvider, SidebarTrigger } from "../ui/sidebar";

const DashboardLayout = () => {
    return (
        <div className=" min-h-screen bg-slate-100 ">
            <SidebarProvider>
                <SideBar />
                <div className="flex-1  w-full ">
                    <Header />
                    <main>
                        <SidebarTrigger />
                        <div className="p-6">
                            <Outlet />
                        </div>
                    </main>
                </div>
            </SidebarProvider>
        </div>
    );
};

export default DashboardLayout;