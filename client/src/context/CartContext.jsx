
import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

    try {


        const [cart, setCart] = useState(() => {
            const savedCart = localStorage.getItem("cart");
            return savedCart ? JSON.parse(savedCart) : [];
        });

        useEffect(() => {
            localStorage.setItem("cart", JSON.stringify(cart));
        }, [cart]);

        const addToCart = (product) => {
            setCart((prev) => {
                // Keep one wholesaler per order
                if (
                    prev.length > 0 &&
                    String(prev[0].wholesalerId) !==
                    String(product.wholesalerId?._id || product.wholesalerId)
                ) {
                    throw new Error(
                        "You can only order products from one wholesaler at a time."
                    );
                }

                const existing = prev.find(
                    (item) => item.productId === product._id
                );

                if (existing) {
                    return prev.map((item) =>
                        item.productId === product._id
                            ? {
                                ...item,
                                quantity: Math.min(
                                    item.quantity + 1,
                                    product.stock
                                )
                            }
                            : item
                    );
                }

                return [
                    ...prev,
                    {
                        productId: product._id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        stock: product.stock,
                        wholesalerId:
                            product.wholesalerId?._id || product.wholesalerId,
                        quantity: 1
                    }
                ];
            });
        };

        const updateQuantity = (productId, quantity) => {
            setCart((prev) =>
                prev.map((item) =>
                    item.productId === productId
                        ? {
                            ...item,
                            quantity: Math.max(
                                1,
                                Math.min(Number(quantity), item.stock)
                            )
                        }
                        : item
                )
            );
        };

        const removeFromCart = (productId) => {
            setCart((prev) =>
                prev.filter((item) => item.productId !== productId)
            );
        };

        const clearCart = () => setCart([]);

        const cartCount = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        const cartTotal = cart.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );

        return (
            <CartContext.Provider
                value={{
                    cart,
                    addToCart,
                    updateQuantity,
                    removeFromCart,
                    clearCart,
                    cartCount,
                    cartTotal
                }}
            >
                {children}
            </CartContext.Provider>
        );
    } catch (error) {
        toast.error(error?.message);
    }
};

export const useCart = () => useContext(CartContext);
