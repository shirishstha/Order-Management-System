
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
    Package,
    Boxes,
    ShoppingCart,
    Clock
} from "lucide-react";

const WholesalerDashboard = () => {
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [productResponse, orderResponse] = await Promise.all([
                    api.get("/products"),
                    api.get("/order")
                ]);

                setProducts(productResponse.data.products);
                setOrders(orderResponse.data.orders);

            } catch (error) {
                console.error("Dashboard data error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    // Calculate dashboard statistics
    const totalProducts = products.length;

    const totalStock = products.reduce(
        (total, product) => total + product.stock,
        0
    );

    const totalOrders = orders.length;

    const pendingOrders = orders.filter(
        (order) => order.status === "PLACED"
    ).length;

    const stats = [
        {
            title: "Total Products",
            value: totalProducts,
            icon: Package
        },
        {
            title: "Total Stock",
            value: totalStock,
            icon: Boxes
        },
        {
            title: "Total Orders",
            value: totalOrders,
            icon: ShoppingCart
        },
        {
            title: "Pending Orders",
            value: pendingOrders,
            icon: Clock
        }
    ];

    const lowStockProducts = products.filter(
        (product) => product.stock <= 3
    );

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
                    Dashboard Overview
                </h1>

                <p className="text-muted-foreground">
                    Monitor your products, inventory and orders.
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
                                        colSpan={4}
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

            {/* Low Stock Products */}
            <Card>
                <CardHeader>
                    <CardTitle>Low Stock Products</CardTitle>
                </CardHeader>

                <CardContent>
                    {lowStockProducts.length > 0 ? (
                        <div className="space-y-4">
                            {lowStockProducts.map((product) => (
                                <div
                                    key={product._id}
                                    className="flex items-center justify-between border-b pb-3 last:border-0"
                                >
                                    <div>
                                        <p className="font-medium">
                                            {product.name}
                                        </p>

                                        <p className="text-sm text-muted-foreground">
                                            {product.category}
                                        </p>
                                    </div>

                                    <Badge
                                        variant={
                                            product.stock === 0
                                                ? "destructive"
                                                : "outline"
                                        }
                                    >
                                        {product.stock} units left
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            No low-stock products.
                        </p>
                    )}
                </CardContent>
            </Card>

        </div>
    );
};

export default WholesalerDashboard;
