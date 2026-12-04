
import { useEffect, useState } from "react";
import { Plus, Package } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Pencil, Boxes } from "lucide-react";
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
import { Link } from "react-router-dom";

const MyProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    const fetchProducts = async () => {
        try {
            const response = await api.get("/products");
            setProducts(response.data.products || []);
        } catch (error) {
            console.error("Failed to fetch products:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">My Products</h1>
                    <p className="text-muted-foreground">
                        Manage your products and inventory.
                    </p>
                </div>

                <Button asChild>
                    <Link to={'/wholesaler/products/add'}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Product
                    </Link>
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Product List</CardTitle>
                    <CardDescription>
                        You have {products.length} products.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    {loading ? (
                        <p className="py-8 text-center text-muted-foreground">
                            Loading products...
                        </p>
                    ) : products.length === 0 ? (
                        <div className="py-10 text-center">
                            <Package className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
                            <p className="font-medium">No products found</p>
                            <p className="text-sm text-muted-foreground">
                                Add your first product to get started.
                            </p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Stock</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {products.map((product) => (
                                    <TableRow key={product._id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="h-10 w-10 rounded-md object-cover"
                                                />
                                                <span className="font-medium">
                                                    {product.name}
                                                </span>
                                            </div>
                                        </TableCell>

                                        <TableCell>
                                            Rs. {product.price}
                                        </TableCell>

                                        <TableCell>
                                            {product.stock}
                                        </TableCell>

                                        <TableCell>
                                            {product.stock > 0 ? (
                                                <Badge variant="secondary">
                                                    In Stock
                                                </Badge>
                                            ) : (
                                                <Badge variant="destructive">
                                                    Out of Stock
                                                </Badge>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex gap-2">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => navigate(`/wholesaler/products/edit/${product._id}`)}
                                                    className="cursor-pointer"
                                                >
                                                    <Pencil className="mr-1 h-4 w-4" />
                                                    Edit
                                                </Button>

                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => navigate(`/wholesaler/products/stock/${product._id}`)}
                                                    className="cursor-pointer"
                                                >
                                                    <Boxes className="mr-1 h-4 w-4" />
                                                    Stock
                                                </Button>
                                            </div>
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

export default MyProducts;
