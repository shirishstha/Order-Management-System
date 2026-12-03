
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import api from "@/services/api";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@/components/ui/card";
import { useState } from "react";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    const handleSubmit = async (e) => {
        console.log("helo");
        e.preventDefault();
        try {
            setLoading(true);
            setError("");

            const response = await api.post('/auth/login', { email, password });
            console.log(response)
            const { token, user } = response.data;

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            if (user.role === "ADMIN") {
                navigate("/admin");
            } else if (user.role === "WHOLESALER") {
                navigate("/wholesaler");
            } else {
                navigate("/customer");
            }

        } catch (error) {
            setError(
                error.response?.data?.message || "Login failed"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">

            <Card className="w-full max-w-md shadow-lg">

                <CardHeader className="space-y-2 text-center">
                    <CardTitle className="text-2xl font-bold">
                        Welcome Back
                    </CardTitle>

                    <CardDescription>
                        Login to your Inventory Management account
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>

                            <Input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                onChange={(e) => setEmail(e.target.value)}
                                value={email}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>

                            <Input
                                id="password"
                                type="password"
                                placeholder="Enter your password"
                                 onChange={(e) => setPassword(e.target.value)}
                                value={password}
                                required
                            />
                        </div>

                        <Button type="submit" className="w-full">
                            Login
                        </Button>

                    </form>

                    <div className="mt-6 space-y-3 text-center text-sm">

                        <p className="text-muted-foreground">
                            Don't have an account?
                        </p>

                        <div className="flex justify-center gap-4">
                            <Link
                                to="/register/customer"
                                className="font-medium text-primary hover:underline"
                            >
                                Customer Registration
                            </Link>

                            <Link
                                to="/register/wholesaler"
                                className="font-medium text-primary hover:underline"
                            >
                                Wholesaler Registration
                            </Link>
                        </div>

                    </div>
                </CardContent>

            </Card>

        </div>
    );
};

export default Login;
