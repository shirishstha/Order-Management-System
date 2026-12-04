
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Eye, CheckCircle, XCircle } from "lucide-react";

import api from "@/services/api";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from "@/components/ui/card";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";

const WholesalerOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);

    const fetchOrders = async () => {
        try {
            const response = await api.get("/order");
            setOrders(response.data.orders || []);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to fetch orders"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const updateStatus = async (id, status) => {
        try {
            setUpdatingId(id);

            const response = await api.patch(`/order/${id}/status`, {
                status
            });

            toast.success(
                response.data.message || "Order status updated"
            );

            await fetchOrders();
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to update order"
            );
        } finally {
            setUpdatingId(null);
        }
    };

    const getStatusBadge = (status) => {
        if (status === "COMPLETED") {
            return <Badge variant="default">Completed</Badge>;
        }

        if (status === "CANCELLED") {
            return <Badge variant="destructive">Cancelled</Badge>;
        }

        return <Badge variant="secondary">Placed</Badge>;
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Orders</h1>
                <p className="text-muted-foreground">
                    Manage orders received for your products.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Orders</CardTitle>
                    <CardDescription>
                        {orders.length} orders received.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    {loading ? (
                        <p className="py-8 text-center text-muted-foreground">
                            Loading orders...
                        </p>
                    ) : orders.length === 0 ? (
                        <p className="py-8 text-center text-muted-foreground">
                            No orders found.
                        </p>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Order ID</TableHead>
                                    <TableHead>Customer</TableHead>
                                    <TableHead>Items</TableHead>
                                    <TableHead>Total</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {orders.map((order) => (
                                    <TableRow key={order._id}>
                                        <TableCell className="font-medium">
                                            #{order._id.slice(-6)}
                                        </TableCell>

                                        <TableCell>
                                            <div>
                                                <p className="font-medium">
                                                    {order.customerId?.name || "Customer"}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {order.customerId?.email || ""}
                                                </p>
                                            </div>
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

                                        <TableCell>
                                            {order.status === "PLACED" ? (
                                                <div className="flex gap-2">
                                                    <Button
                                                        size="sm"
                                                        disabled={updatingId === order._id}
                                                        onClick={() =>
                                                            updateStatus(order._id, "COMPLETED")
                                                        }
                                                    >
                                                        <CheckCircle className="mr-1 h-4 w-4" />
                                                        Complete
                                                    </Button>

                                                    <Button
                                                        size="sm"
                                                        variant="destructive"
                                                        disabled={updatingId === order._id}
                                                        onClick={() =>
                                                            updateStatus(order._id, "CANCELLED")
                                                        }
                                                    >
                                                        <XCircle className="mr-1 h-4 w-4" />
                                                        Cancel
                                                    </Button>
                                                </div>
                                            ) : (
                                                <span className="text-sm text-muted-foreground">
                                                    No actions
                                                </span>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default WholesalerOrders;
