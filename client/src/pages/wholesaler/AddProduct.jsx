import { toast } from "sonner";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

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

const AddProduct = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        image: ""
    });

    const [loading, setLoading] = useState(false);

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
            formData.price === "" ||
            formData.stock === ""
        ) {
            return toast.error("Please fill in all fields");
        }

        if (
            Number(formData.price) <= 0 ||
            Number(formData.stock) < 0 ||
            !Number.isInteger(Number(formData.stock))
        ) {
            return toast.error("Please enter valid price and stock values");
        }

        try {
            setLoading(true);

            const response = await api.post("/products", {
                ...formData,
                price: Number(formData.price),
                stock: Number(formData.stock)
            });

            toast.success(response.data.message || "Product added successfully");
            navigate("/wholesaler/products");

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to add product"
            );
        } finally {
            setLoading(false);
        }
    };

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
                    <h1 className="text-2xl font-bold">Add Product</h1>
                    <p className="text-sm text-muted-foreground">
                        Add a new product to your inventory.
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Product Information</CardTitle>
                    <CardDescription>
                        Enter the details of your product below.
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
                                placeholder="Enter product name"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe your product"
                            />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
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
                                    placeholder="Enter price"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="stock">Initial Stock</Label>
                                <Input
                                    id="stock"
                                    name="stock"
                                    type="number"
                                    min="0"
                                    step="1"
                                    value={formData.stock}
                                    onChange={handleChange}
                                    placeholder="Enter stock"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="image">Image URL</Label>
                            <Input
                                id="image"
                                name="image"
                                type="url"
                                value={formData.image}
                                onChange={handleChange}
                                placeholder="https://example.com/product.jpg"
                            />
                        </div>

                        {formData.image && (
                            <div className="space-y-2">
                                <Label>Image Preview</Label>
                                <img
                                    src={formData.image}
                                    alt="Product preview"
                                    className="h-40 w-40 rounded-lg border object-cover"
                                    onError={(e) => {
                                        e.currentTarget.style.display = "none";
                                    }}
                                    onLoad={(e) => {
                                        e.currentTarget.style.display = "block";
                                    }}
                                />
                            </div>
                        )}

                        <div className="flex justify-end gap-3">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => navigate("/wholesaler/products")}
                            >
                                Cancel
                            </Button>

                            <Button type="submit" disabled={loading}>
                                {loading ? "Adding..." : "Add Product"}
                            </Button>
                        </div>

                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default AddProduct;
