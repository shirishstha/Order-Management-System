
import { useEffect, useState } from "react";
import { toast } from "sonner";

import api from "@/services/api";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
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

    const getStatusVariant = (status) => {
        if (status === "COMPLETED") return "default";
        if (status === "CANCELLED") return "destructive";
        return "secondary";
    };

    if (loading) {
        return <p className="p-6">Loading orders...</p>;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Orders</h1>
                <p className="text-muted-foreground">
                    Monitor all orders placed in the system.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Orders</CardTitle>
                    <CardDescription>
                        Total orders: {orders.length}
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    {orders.length === 0 ? (
                        <p className="py-6 text-center text-muted-foreground">
                            No orders found.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b text-left">
                                        <th className="p-3">Order ID</th>
                                        <th className="p-3">Customer</th>
                                        <th className="p-3">Wholesaler</th>
                                        <th className="p-3">Items</th>
                                        <th className="p-3">Total</th>
                                        <th className="p-3">Status</th>
                                        <th className="p-3">Details</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {orders.map((order) => (
                                        <tr key={order._id} className="border-b">
                                            <td className="p-3 font-medium">
                                                #{order._id.slice(-6)}
                                            </td>

                                            <td className="p-3">
                                                {order.customerId?.name || "N/A"}
                                            </td>

                                            <td className="p-3">
                                                {order.wholesalerId?.name || "N/A"}
                                            </td>

                                            <td className="p-3">
                                                {order.items?.length || 0}
                                            </td>

                                            <td className="p-3">
                                                Rs. {order.totalAmount}
                                            </td>

                                            <td className="p-3">
                                                <Badge variant={getStatusVariant(order.status)}>
                                                    {order.status}
                                                </Badge>
                                            </td>

                                            <td className="p-3">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => setSelectedOrder(order)}
                                                >
                                                    View
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Dialog
                open={!!selectedOrder}
                onOpenChange={(open) => {
                    if (!open) setSelectedOrder(null);
                }}
            >
                <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
                    <DialogHeader>
                        <DialogTitle>
                            Order Details
                        </DialogTitle>
                    </DialogHeader>

                    {selectedOrder && (
                        <div className="space-y-5">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-muted-foreground">Customer</p>
                                    <p className="font-medium">
                                        {selectedOrder.customerId?.name || "N/A"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-muted-foreground">Wholesaler</p>
                                    <p className="font-medium">
                                        {selectedOrder.wholesalerId?.name || "N/A"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-muted-foreground">Status</p>
                                    <Badge variant={getStatusVariant(selectedOrder.status)}>
                                        {selectedOrder.status}
                                    </Badge>
                                </div>

                                <div>
                                    <p className="text-muted-foreground">Order Date</p>
                                    <p className="font-medium">
                                        {new Date(selectedOrder.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <h3 className="mb-3 font-semibold">Ordered Items</h3>

                                <div className="space-y-3">
                                    {selectedOrder.items?.map((item, index) => (
                                        <div
                                            key={item.productId?._id || index}
                                            className="flex justify-between gap-3 border-b pb-3 text-sm"
                                        >
                                            <div>
                                                <p className="font-medium">
                                                    {item.productName}
                                                </p>
                                                <p className="text-muted-foreground">
                                                    Rs. {item.price} × {item.quantity}
                                                </p>
                                            </div>

                                            <p className="font-medium">
                                                Rs. {item.subtotal}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-between border-t pt-3 font-semibold">
                                <span>Total Amount</span>
                                <span>Rs. {selectedOrder.totalAmount}</span>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default Orders;
