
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

const Customers = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);

    const fetchCustomers = async () => {
        try {
            const response = await api.get("/admin/customers");
            setCustomers(response.data.customers || []);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to fetch customers"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const handleStatusChange = async (customer) => {
        const newStatus =
            customer.status === "ACTIVE" ? "BLOCKED" : "ACTIVE";

        try {
            setUpdatingId(customer._id);

            const response = await api.patch(
                `/admin/customer/${customer._id}/updatestatus`,
                { status: newStatus }
            );

            toast.success(
                response.data.message || `Customer ${newStatus.toLowerCase()} successfully`
            );

            await fetchCustomers();
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to update customer status"
            );
        } finally {
            setUpdatingId(null);
        }
    };

    if (loading) {
        return <p className="p-6">Loading customers...</p>;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Customers</h1>
                <p className="text-muted-foreground">
                    Manage registered customer accounts.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Customers</CardTitle>
                    <CardDescription>
                        Total customers: {customers.length}
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    {customers.length === 0 ? (
                        <p className="py-6 text-center text-muted-foreground">
                            No customers found.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b text-left">
                                        <th className="p-3">Name</th>
                                        <th className="p-3">Email</th>
                                        <th className="p-3">Phone</th>
                                        <th className="p-3">Address</th>
                                        <th className="p-3">Status</th>
                                        <th className="p-3">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {customers.map((customer) => (
                                        <tr
                                            key={customer._id}
                                            className="border-b"
                                        >
                                            <td className="p-3 font-medium">
                                                {customer.name}
                                            </td>
                                            <td className="p-3">{customer.email}</td>
                                            <td className="p-3">{customer.phone}</td>
                                            <td className="p-3">{customer.address}</td>
                                            <td className="p-3">
                                                <Badge
                                                    variant={
                                                        customer.status === "ACTIVE"
                                                            ? "default"
                                                            : "destructive"
                                                    }
                                                >
                                                    {customer.status}
                                                </Badge>
                                            </td>
                                            <td className="p-3">
                                                <Button
                                                    size="sm"
                                                    variant={
                                                        customer.status === "ACTIVE"
                                                            ? "destructive"
                                                            : "default"
                                                    }
                                                    disabled={updatingId === customer._id}
                                                    onClick={() =>
                                                        handleStatusChange(customer)
                                                    }
                                                >
                                                    {updatingId === customer._id
                                                        ? "Updating..."
                                                        : customer.status === "ACTIVE"
                                                            ? "Block"
                                                            : "Activate"}
                                                </Button>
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

export default Customers;
