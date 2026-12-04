
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Eye, CheckCircle, XCircle } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription
} from "@/components/ui/dialog";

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
    const [selectedOrder, setSelectedOrder] = useState(null);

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
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => setSelectedOrder(order)}
                                                    >
                                                        <Eye className="mr-1 h-4 w-4" />
                                                        View
                                                    </Button>
                                                </div>
                                            ) : (
                                                 <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => setSelectedOrder(order)}
                                                    >
                                                        <Eye className="mr-1 h-4 w-4" />
                                                        View
                                                    </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
            <Dialog
                open={!!selectedOrder}
                onOpenChange={(open) => {
                    if (!open) setSelectedOrder(null);
                }}
            >
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>
                            Order Details
                        </DialogTitle>

                        <DialogDescription>
                            Order ID: #{selectedOrder?._id.slice(-6)}
                        </DialogDescription>
                    </DialogHeader>

                    {selectedOrder && (
                        <div className="space-y-5">
                            <div className="grid grid-cols-2 gap-4 rounded-lg border p-4">
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Customer
                                    </p>
                                    <p className="font-medium">
                                        {selectedOrder.customerId?.name || "Customer"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Status
                                    </p>
                                    {getStatusBadge(selectedOrder.status)}
                                </div>
                            </div>

                            <div>
                                <h3 className="mb-3 font-semibold">Ordered Products</h3>

                                <div className="space-y-3">
                                    {selectedOrder.items.map((item, index) => (
                                        <div
                                            key={item.productId || index}
                                            className="flex items-center justify-between gap-3 rounded-lg border p-3"
                                        >
                                            <div>
                                                <p className="font-medium">
                                                    {item.productName}
                                                </p>
                                                <p className="text-sm text-muted-foreground">
                                                    Rs. {item.price} × {item.quantity}
                                                </p>
                                            </div>

                                            <p className="font-semibold">
                                                Rs. {item.subtotal}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-between border-t pt-4">
                                <span className="font-semibold">Total Amount</span>
                                <span className="text-lg font-bold">
                                    Rs. {selectedOrder.totalAmount}
                                </span>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default WholesalerOrders;
