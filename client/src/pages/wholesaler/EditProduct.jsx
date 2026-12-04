import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import api from "@/services/api";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from "@/components/ui/card";

const EditProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        image: ""
    });

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`/products/${id}`);
                const product = response.data.product;

                setFormData({
                    name: product.name || "",
                    description: product.description || "",
                    price: product.price ?? "",
                    image: product.image || ""
                });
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

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.description.trim() ||
            !formData.image.trim() ||
            formData.price === ""
        ) {
            return toast.error("Please fill in all fields");
        }

        if (Number(formData.price) <= 0) {
            return toast.error("Price must be greater than zero");
        }

        try {
            setSubmitting(true);

            const response = await api.put(`/products/${id}`, {
                ...formData,
                price: Number(formData.price)
            });

            toast.success(
                response.data.message || "Product updated successfully"
            );

            navigate("/wholesaler/products");

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to update product"
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <p className="p-6 text-muted-foreground">Loading product...</p>;
    }

    return (
        <div className="mx-auto max-w-3xl space-y-6">
            <div className="flex items-center gap-3">
                <Button
                    variant="outline"
                    size="icon"
                    onClick={() => navigate("/wholesaler/products")}
                >
                    <ArrowLeft className="h-4 w-4" />
                </Button>

                <div>
                    <h1 className="text-2xl font-bold">Edit Product</h1>
                    <p className="text-sm text-muted-foreground">
                        Update your product information.
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Product Information</CardTitle>
                    <CardDescription>
                        Modify the details below.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="name">Product Name</Label>
                            <Input
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="price">Price (Rs.)</Label>
                            <Input
                                id="price"
                                name="price"
                                type="number"
                                min="0.01"
                                step="0.01"
                                value={formData.price}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="image">Image URL</Label>
                            <Input
                                id="image"
                                name="image"
                                type="url"
                                value={formData.image}
                                onChange={handleChange}
                            />
                        </div>

                        {formData.image && (
                            <img
                                src={formData.image}
                                alt="Product preview"
                                className="h-40 w-40 rounded-lg border object-cover"
                            />
                        )}

                        <div className="flex justify-end gap-3">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => navigate("/wholesaler/products")}
                            >
                                Cancel
                            </Button>

                            <Button type="submit" disabled={submitting}>
                                {submitting ? "Updating..." : "Save Changes"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default EditProduct;
