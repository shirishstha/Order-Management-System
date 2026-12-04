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
import Wholesalers from "./pages/admin/Wholesalers";
import Register from "./pages/auth/Register";
import Customers from "./pages/admin/Customers";
import Products from "./pages/admin/Products";
import Orders from "./pages/admin/Orders";
import CustomerProducts from "./pages/customer/CustomerProducts";
import Cart from "./pages/customer/Cart";
import CustomerOrder from "./pages/customer/CustomerOrder";
import AdminDashboard from "./pages/admin/AdminDashboard";
import CustomerDashboard from "./pages/customer/CustomerDashboard";


const App = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Admin */}
            <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
                <Route path="/admin" element={<DashboardLayout />}>
                    <Route index element={<AdminDashboard />} />
                    <Route path="wholesalers" element={<Wholesalers />} />
                    <Route path="customers" element={<Customers />} />
                    <Route path="products" element={<Products />} />
                    <Route path="orders" element={<Orders />} />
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
                    <Route index element={<CustomerDashboard/>} />
                    <Route path="products" element={<CustomerProducts />} />
                    <Route path="cart" element={<Cart />} />
                    <Route path="orders" element={<CustomerOrder />} />
                </Route>
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
};

export default App;