
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Minus, Plus, Trash2 } from "lucide-react";

import { useCart } from "@/context/CartContext";
import api from "@/services/api";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

const Cart = () => {
    const navigate = useNavigate();

    const {
        cart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartTotal
    } = useCart();

    const [loading, setLoading] = useState(false);

    const handlePlaceOrder = async () => {
        if (cart.length === 0) {
            return toast.error("Your cart is empty");
        }

        try {
            setLoading(true);

            const items = cart.map((item) => ({
                productId: item.productId,
                quantity: item.quantity
            }));

            const response = await api.post("/order", { items });

            toast.success(
                response.data.message || "Order placed successfully"
            );

            clearCart();
            navigate("/customer/orders");
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to place order"
            );
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="space-y-4 py-16 text-center">
                <h1 className="text-2xl font-bold">Your Cart is Empty</h1>
                <p className="text-muted-foreground">
                    Browse products and add items to your cart.
                </p>
                <Button onClick={() => navigate("/customer/products")}>
                    Browse Products
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Shopping Cart</h1>
                <p className="text-muted-foreground">
                    Review your selected products before placing an order.
                </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-4 lg:col-span-2">
                    {cart.map((item) => (
                        <Card key={item.productId}>
                            <CardContent className="flex flex-wrap items-center gap-4 p-4">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="h-20 w-20 rounded-md object-cover"
                                />

                                <div className="min-w-0 flex-1">
                                    <h3 className="font-semibold">
                                        {item.name}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        Rs. {item.price} each
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        Available stock: {item.stock}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Button
                                        size="icon"
                                        variant="outline"
                                        disabled={item.quantity <= 1}
                                        onClick={() =>
                                            updateQuantity(
                                                item.productId,
                                                item.quantity - 1
                                            )
                                        }
                                    >
                                        <Minus className="h-4 w-4" />
                                    </Button>

                                    <span className="w-8 text-center">
                                        {item.quantity}
                                    </span>

                                    <Button
                                        size="icon"
                                        variant="outline"
                                        disabled={item.quantity >= item.stock}
                                        onClick={() =>
                                            updateQuantity(
                                                item.productId,
                                                item.quantity + 1
                                            )
                                        }
                                    >
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>

                                <div className="w-24 text-right font-semibold">
                                    Rs. {item.price * item.quantity}
                                </div>

                                <Button
                                    size="icon"
                                    variant="ghost"
                                    onClick={() =>
                                        removeFromCart(item.productId)
                                    }
                                >
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <Card className="h-fit">
                    <CardHeader>
                        <CardTitle>Order Summary</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">
                                Total Items
                            </span>
                            <span>
                                {cart.reduce(
                                    (total, item) => total + item.quantity,
                                    0
                                )}
                            </span>
                        </div>

                        <div className="flex justify-between border-t pt-4 font-bold">
                            <span>Total Amount</span>
                            <span>Rs. {cartTotal}</span>
                        </div>

                        <Button
                            className="w-full"
                            disabled={loading}
                            onClick={handlePlaceOrder}
                        >
                            {loading ? "Placing Order..." : "Place Order"}
                        </Button>

                        <Button
                            className="w-full"
                            variant="outline"
                            onClick={() => navigate("/customer/products")}
                        >
                            Continue Shopping
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Cart;
