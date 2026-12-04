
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

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);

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

    const handleDelete = async (productId) => {
        const confirmed = window.confirm(
            "Are you sure you want to deactivate this product?"
        );

        if (!confirmed) return;

        try {
            setUpdatingId(productId);

            const response = await api.delete(`/products/${productId}`);

            toast.success(
                response.data.message || "Product deactivated successfully"
            );

            await fetchProducts();
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to deactivate product"
            );
        } finally {
            setUpdatingId(null);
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
                    Monitor and manage products listed by wholesalers.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Products</CardTitle>
                    <CardDescription>
                        Total products: {products.length}
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    {products.length === 0 ? (
                        <p className="py-6 text-center text-muted-foreground">
                            No products found.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b text-left">
                                        <th className="p-3">Product</th>
                                        <th className="p-3">Category</th>
                                        <th className="p-3">Price</th>
                                        <th className="p-3">Stock</th>
                                        <th className="p-3">Wholesaler</th>
                                        <th className="p-3">Status</th>
                                        <th className="p-3">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {products.map((product) => (
                                        <tr key={product._id} className="border-b">
                                            <td className="p-3">
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={product.image}
                                                        alt={product.name}
                                                        className="h-10 w-10 rounded object-cover"
                                                    />
                                                    <span className="font-medium">
                                                        {product.name}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="p-3">{product.category}</td>
                                            <td className="p-3">
                                                Rs. {product.price}
                                            </td>
                                            <td className="p-3">{product.stock}</td>
                                            <td className="p-3">
                                                {product.wholesalerId?.name || "N/A"}
                                            </td>

                                            <td className="p-3">
                                                <Badge
                                                    variant={
                                                        product.isActive
                                                            ? "default"
                                                            : "destructive"
                                                    }
                                                >
                                                    {product.isActive ? "Active" : "Inactive"}
                                                </Badge>
                                            </td>

                                              <td className="p-3">
                                                {product.isActive ? (
                                                    <Button
                                                        size="sm"
                                                        variant="destructive"
                                                        disabled={updatingId === product._id}
                                                        onClick={() => handleDelete(product._id)}
                                                    >
                                                        {updatingId === product._id ? "Deleting..." : "Delete"}
                                                    </Button>
                                                ) : (
                                                    <Badge variant="destructive">Inactive</Badge>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default Products;
