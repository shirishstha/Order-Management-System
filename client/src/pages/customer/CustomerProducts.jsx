
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ShoppingCart } from "lucide-react";

import api from "@/services/api";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle
} from "@/components/ui/card";
import { useCart } from "@/context/CartContext";

const CustomerProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const { addToCart } = useCart();


    const fetchProducts = async () => {
        try {
            const response = await api.get("/products");
            setProducts(response.data.products || []);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to fetch products"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleAddToCart = (product) => {
        try {
            if (product.stock <= 0) {
                return toast.error("This product is out of stock");
            }

            addToCart(product);
            toast.success(`${product.name} added to cart`);
        } catch (error) {
            toast.error(error.message);
        }
    };

    if (loading) {
        return <p className="p-6">Loading products...</p>;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Products</h1>
                <p className="text-muted-foreground">
                    Browse products available from our wholesalers.
                </p>
            </div>

            {products.length === 0 ? (
                <p className="py-10 text-center text-muted-foreground">
                    No products available right now.
                </p>
            ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {products.map((product) => (
                        <Card key={product._id} className="overflow-hidden">
                            <div className="aspect-square bg-muted">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            <CardHeader>
                                <p className="text-xs text-muted-foreground">
                                    {product.category}
                                </p>
                                <CardTitle className="text-lg">
                                    {product.name}
                                </CardTitle>
                            </CardHeader>

                            <CardContent>
                                <div className="flex items-center justify-between">
                                    <p className="text-lg font-bold">
                                        Rs. {product.price}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        Stock: {product.stock}
                                    </p>
                                </div>
                            </CardContent>

                            <CardFooter>
                                <Button
                                    className="w-full"
                                    disabled={product.stock <= 0}
                                    onClick={() => handleAddToCart(product)}
                                >
                                    <ShoppingCart className="mr-2 h-4 w-4" />
                                    {product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CustomerProducts;
