import { useEffect, useState } from "react";

import api from "@/services/api";
import { useCart } from "@/context/CartContext";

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
    ShoppingCart,
    Clock,
    CheckCircle,
    XCircle
} from "lucide-react";

const CustomerDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const { cartCount } = useCart();

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const response = await api.get("/order");

                setOrders(response.data.orders);

            } catch (error) {
                console.error("Customer dashboard error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const pendingOrders = orders.filter(
        (order) => order.status === "PLACED"
    ).length;

    const completedOrders = orders.filter(
        (order) => order.status === "COMPLETED"
    ).length;

    const cancelledOrders = orders.filter(
        (order) => order.status === "CANCELLED"
    ).length;

    const stats = [
        {
            title: "Total Orders",
            value: orders.length,
            icon: ShoppingCart
        },
        {
            title: "Pending Orders",
            value: pendingOrders,
            icon: Clock
        },
        {
            title: "Completed Orders",
            value: completedOrders,
            icon: CheckCircle
        },
        {
            title: "Cart Items",
            value: cartCount,
            icon: ShoppingCart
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
                    Customer Dashboard
                </h1>

                <p className="text-muted-foreground">
                    Track your orders and manage your shopping cart.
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

            {/* Order Status Overview */}
            <Card>
                <CardHeader>
                    <CardTitle>Order Status Overview</CardTitle>
                </CardHeader>

                <CardContent>
                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="rounded-lg border p-4">
                            <p className="text-sm text-muted-foreground">
                                Pending
                            </p>
                            <p className="text-2xl font-bold">
                                {pendingOrders}
                            </p>
                        </div>

                        <div className="rounded-lg border p-4">
                            <p className="text-sm text-muted-foreground">
                                Completed
                            </p>
                            <p className="text-2xl font-bold">
                                {completedOrders}
                            </p>
                        </div>

                        <div className="rounded-lg border p-4">
                            <p className="text-sm text-muted-foreground">
                                Cancelled
                            </p>
                            <p className="text-2xl font-bold">
                                {cancelledOrders}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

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
                                <TableHead>Wholesaler</TableHead>
                                <TableHead>Items</TableHead>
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
                                            {order.wholesalerId?.name || "Wholesaler"}
                                        </TableCell>

                                        <TableCell>
                                            {order.items.reduce(
                                                (total, item) => total + item.quantity,
                                                0
                                            )}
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
                                        You haven't placed any orders yet.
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

export default CustomerDashboard;