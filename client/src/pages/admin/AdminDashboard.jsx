import { useEffect, useState } from "react";

import api from "@/services/api";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";

import {
    Users,
    Store,
    ShoppingCart,
    Clock,
    Package,
    CheckCircle,
    XCircle
} from "lucide-react";

const AdminDashboard = () => {
    const [customers, setCustomers] = useState([]);
    const [pendingWholesalers, setPendingWholesalers] = useState([]);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [
                    customerResponse,
                    wholesalerResponse,
                    productResponse,
                    orderResponse
                ] = await Promise.all([
                    api.get("/admin/customers"),
                    api.get("/admin/wholesaler/pending"),
                    api.get("/products"),
                    api.get("/order")
                ]);

                setCustomers(customerResponse.data.customers);
                setPendingWholesalers(wholesalerResponse.data.wholesalers);
                setProducts(productResponse.data.products);
                setOrders(orderResponse.data.orders);

            } catch (error) {
                console.error("Admin dashboard error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const activeProducts = products.filter(
        (product) => product.isActive
    );

    const inactiveProducts = products.filter(
        (product) => !product.isActive
    );

    const pendingOrders = orders.filter(
        (order) => order.status === "PLACED"
    ).length;

    const stats = [
        {
            title: "Total Customers",
            value: customers.length,
            icon: Users
        },
        {
            title: "Pending Wholesalers",
            value: pendingWholesalers.length,
            icon: Store
        },
        {
            title: "Total Orders",
            value: orders.length,
            icon: ShoppingCart
        },
        {
            title: "Pending Orders",
            value: pendingOrders,
            icon: Clock
        }
    ];

    const recentOrders = orders.slice(0, 5);

    const getStatusBadge = (status) => {
        const variants = {
            PLACED: "default",
            COMPLETED: "secondary",
            CANCELLED: "destructive"
        };

        return (
            <Badge variant={variants[status] || "outline"}>
                {status}
            </Badge>
        );
    };

    if (loading) {
        return <p>Loading dashboard...</p>;
    }

    return (
        <div className="space-y-6">

            {/* Dashboard Heading */}
            <div>
                <h1 className="text-2xl font-bold">
                    Admin Dashboard
                </h1>

                <p className="text-muted-foreground">
                    Monitor customers, wholesalers, products and orders.
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <Card key={stat.title}>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">
                                    {stat.title}
                                </CardTitle>

                                <Icon className="h-5 w-5 text-muted-foreground" />
                            </CardHeader>

                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {stat.value}
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Product Statistics */}
            <div className="grid gap-4 sm:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">
                            Total Products
                        </CardTitle>
                        <Package className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>

                    <CardContent>
                        <div className="text-2xl font-bold">
                            {products.length}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">
                            Active Products
                        </CardTitle>
                        <CheckCircle className="h-5 w-5 text-green-600" />
                    </CardHeader>

                    <CardContent>
                        <div className="text-2xl font-bold">
                            {activeProducts.length}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">
                            Inactive Products
                        </CardTitle>
                        <XCircle className="h-5 w-5 text-red-500" />
                    </CardHeader>

                    <CardContent>
                        <div className="text-2xl font-bold">
                            {inactiveProducts.length}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Orders */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Orders</CardTitle>
                </CardHeader>

                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Order ID</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Wholesaler</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {recentOrders.length > 0 ? (
                                recentOrders.map((order) => (
                                    <TableRow key={order._id}>
                                        <TableCell>
                                            {order._id.slice(-6)}
                                        </TableCell>

                                        <TableCell>
                                            {order.customerId?.name || "Customer"}
                                        </TableCell>

                                        <TableCell>
                                            {order.wholesalerId?.name || "Wholesaler"}
                                        </TableCell>

                                        <TableCell>
                                            Rs. {order.totalAmount}
                                        </TableCell>

                                        <TableCell>
                                            {getStatusBadge(order.status)}
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="text-center text-muted-foreground"
                                    >
                                        No orders found.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

        </div>
    );
};

export default AdminDashboard;