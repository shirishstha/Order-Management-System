import { LogOut, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/login");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
        <header className="z-50 h-16 bg-white border-b flex items-center justify-between mx-auto px-6">
            <div>
                <h2 className="text-lg font-semibold">
                    Welcome, {user?.name}
                </h2>
                <p className="text-sm text-slate-500">
                    {user?.role}
                </p>
            </div>

            <div className="flex items-center gap-4">
                <UserCircle size={26} className="text-slate-600" />

                <Button
                    variant="outline"
                    onClick={handleLogout}
                    className="gap-2"
                >
                    <LogOut size={16} />
                    Logout
                </Button>
            </div>
        </header>
    );
};

export default Header;