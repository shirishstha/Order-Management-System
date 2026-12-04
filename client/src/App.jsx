import { Routes, Route, Navigate } from "react-router-dom";

import Login from "@/pages/auth/Login";
import ProtectedRoute from "@/routes/ProtectedRoute";
import DashboardLayout from "@/components/layout/DashboardLayout";
import WholesalerDashboard from "./pages/wholesaler/WholesalerDashboard";
import MyProducts from "./pages/wholesaler/MyProducts";
import AddProduct from "./pages/wholesaler/AddProduct";
import EditProduct from "./pages/wholesaler/EditProduct";
import UpdateStock from "./pages/wholesaler/UpdateStock";
import WholesalerOrders from "./pages/wholesaler/WholesalerOrders";

const AdminDashboard = () => "ADMIN DASHBOARD"
const CustomerDashboard = () => "ADMIN DASHBOARD"

const App = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />

            {/* Admin */}
            <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
                <Route path="/admin" element={<DashboardLayout />}>
                    <Route index element={<AdminDashboard />} />
                </Route>
            </Route>

            {/* Wholesaler */}
            <Route element={<ProtectedRoute allowedRoles={["WHOLESALER"]} />}>
                <Route path="/wholesaler" element={<DashboardLayout />}>
                    <Route index element={<WholesalerDashboard />} />
                    <Route path="products" element={<MyProducts />} />
                    <Route path="products/add" element={<AddProduct />} />
                    <Route path="products/edit/:id/" element={<EditProduct />} />
                    <Route path="products/stock/:id/" element={<UpdateStock />} />
                    <Route path="orders" element={<WholesalerOrders />} />
                </Route>
            </Route>

            {/* Customer */}
            <Route element={<ProtectedRoute allowedRoles={["CUSTOMER"]} />}>
                <Route path="/customer" element={<DashboardLayout />}>
                    <Route index element={<CustomerDashboard />} />
                </Route>
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
};

export default App;