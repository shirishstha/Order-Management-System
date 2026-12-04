
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "@/services/api";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@/components/ui/card";
import { toast } from "sonner";

const Register = () => {
    const navigate = useNavigate();

    const [role, setRole] = useState("CUSTOMER");
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        businessName: ""
    });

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
            !formData.email.trim() ||
            !formData.password ||
            !formData.phone.trim() ||
            !formData.address.trim()
        ) {
            return toast.error("Please fill in all required fields");
        }

        if (role === "WHOLESALER" && !formData.businessName.trim()) {
            return toast.error("Business name is required");
        }

        try {
            setLoading(true);

            const endpoint =
                role === "CUSTOMER"
                    ? "/auth/register/customer"
                    : "/auth/register/wholesaler";

            const payload = { ...formData };

            if (role === "CUSTOMER") {
                delete payload.businessName;
            }

            const response = await api.post(endpoint, payload);
    
            if(!response?.data?.success){
                return toast.error( response?.data?.message);
            }

            toast.success(
                response.data.message || "Registration successful"
            );

            navigate("/login");

        } catch (error) {
            console.log(error);
            toast.error(
                error.response?.data?.message || " Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
            <Card className="w-full max-w-lg">
                <CardHeader>
                    <CardTitle className="text-2xl">
                        Create an Account
                    </CardTitle>
                    <CardDescription>
                        Register to access the Inventory Management System.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <div className="mb-6 grid grid-cols-2 gap-2">
                        <Button
                            type="button"
                            variant={role === "CUSTOMER" ? "default" : "outline"}
                            onClick={() => setRole("CUSTOMER")}
                        >
                            Customer
                        </Button>

                        <Button
                            type="button"
                            variant={role === "WHOLESALER" ? "default" : "outline"}
                            onClick={() => setRole("WHOLESALER")}
                        >
                            Wholesaler
                        </Button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                            />
                        </div>

                        {role === "WHOLESALER" && (
                            <div className="space-y-2">
                                <Label htmlFor="businessName">
                                    Business Name
                                </Label>
                                <Input
                                    id="businessName"
                                    name="businessName"
                                    value={formData.businessName}
                                    onChange={handleChange}
                                    placeholder="Enter business name"
                                />
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create a password"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="address">Address</Label>
                            <Input
                                id="address"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="Enter your address"
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={loading}
                        >
                            {loading ? "Registering..." : "Create Account"}
                        </Button>
                    </form>

                    <p className="mt-5 text-center text-sm text-muted-foreground">
                        Already have an account?
                        <Link
                            to="/login"
                            className="font-medium text-primary hover:underline"
                        >
                            Login
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    );
};

export default Register;
