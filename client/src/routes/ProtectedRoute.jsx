import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

const ProtectedRoute = ({ allowedRoles }) => {
    const { user, loading } = useAuth();

    // wait until authentication check finishes
    if (loading) {
        return <div>Loading...</div>;
    }

    // Redirect unauthenticated users
    if (!user) {
        return <Navigate to="/login"  />;
    }

    // Check user role
    if (!allowedRoles.includes(user.role)) {
        return <Navigate to="/"  />;
    }

    return <Outlet />;
};

export default ProtectedRoute;