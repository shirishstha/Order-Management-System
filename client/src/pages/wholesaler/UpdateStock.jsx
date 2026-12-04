
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Package } from "lucide-react";
import { toast } from "sonner";

import api from "@/services/api";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from "@/components/ui/card";

const UpdateStock = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [stock, setStock] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`/products/${id}`);

                setProduct(response.data.product);
                setStock(String(response.data.product.stock));
            } catch (error) {
                toast.error(
                    error.response?.data?.message || "Failed to fetch product"
                );
                navigate("/wholesaler/products");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (stock === "" || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
            return toast.error("Enter a valid stock quantity");
        }

        try {
            setSubmitting(true);

            const response = await api.patch(`/products/${id}/stock`, {
                stock: Number(stock)
            });

            toast.success(
                response.data.message || "Stock updated successfully"
            );

            navigate("/wholesaler/products");

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to update stock"
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <p className="p-6 text-muted-foreground">Loading product...</p>;
    }

    if (!product) return null;

    return (
        <div className="mx-auto max-w-xl space-y-6">
            <div className="flex items-center gap-3">
                <Button
                    variant="outline"
                    size="icon"
                    onClick={() => navigate("/wholesaler/products")}
                >
                    <ArrowLeft className="h-4 w-4" />
                </Button>

                <div>
                    <h1 className="text-2xl font-bold">Update Stock</h1>
                    <p className="text-sm text-muted-foreground">
                        Manage your product inventory.
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>{product.name}</CardTitle>
                    <CardDescription>
                        Update the available stock quantity.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <div className="mb-6 flex items-center gap-4 rounded-lg border p-4">
                        <Package className="h-10 w-10 text-muted-foreground" />

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Current Stock
                            </p>
                            <p className="text-2xl font-bold">
                                {product.stock}
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="stock">New Stock Quantity</Label>
                            <Input
                                id="stock"
                                type="number"
                                min="0"
                                step="1"
                                value={stock}
                                onChange={(e) => setStock(e.target.value)}
                                placeholder="Enter new stock quantity"
                            />
                        </div>

                        <div className="flex justify-end gap-3">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => navigate("/wholesaler/products")}
                            >
                                Cancel
                            </Button>

                            <Button type="submit" disabled={submitting}>
                                {submitting ? "Updating..." : "Update Stock"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default UpdateStock;
