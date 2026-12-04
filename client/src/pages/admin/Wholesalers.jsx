
import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { toast } from "sonner";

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

const Wholesalers = () => {
    const [wholesalers, setWholesalers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);

    const fetchWholesalers = async () => {
        try {
            const response = await api.get("/admin/wholesaler/pending");
            setWholesalers(response.data.wholesalers || []);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to fetch wholesalers"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWholesalers();
    }, []);

    const updateStatus = async (id, status) => {
        try {
            setUpdatingId(id);

            const response = await api.patch(
                `/admin/wholesaler/${id}/updatestatus`,
                { status }
            );

            toast.success(
                response.data.message || "Wholesaler status updated"
            );

            await fetchWholesalers();
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to update wholesaler status"
            );
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">
                    Wholesaler Management
                </h1>
                <p className="text-muted-foreground">
                    Review and manage wholesaler registration requests.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Pending Approvals</CardTitle>
                    <CardDescription>
                        {wholesalers.length} wholesalers awaiting approval.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    {loading ? (
                        <p className="py-8 text-center text-muted-foreground">
                            Loading wholesalers...
                        </p>
                    ) : wholesalers.length === 0 ? (
                        <p className="py-8 text-center text-muted-foreground">
                            No pending wholesaler requests.
                        </p>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Business</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Phone</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {wholesalers.map((wholesaler) => (
                                    <TableRow key={wholesaler._id}>
                                        <TableCell className="font-medium">
                                            {wholesaler.name}
                                        </TableCell>

                                        <TableCell>
                                            {wholesaler.businessName || "—"}
                                        </TableCell>

                                        <TableCell>
                                            {wholesaler.email}
                                        </TableCell>

                                        <TableCell>
                                            {wholesaler.phone || "—"}
                                        </TableCell>

                                        <TableCell>
                                            <Badge variant="secondary">
                                                {wholesaler.status}
                                            </Badge>
                                        </TableCell>

                                        <TableCell>
                                            <div className="flex gap-2">
                                                <Button
                                                    size="sm"
                                                    disabled={updatingId === wholesaler._id}
                                                    onClick={() =>
                                                        updateStatus(
                                                            wholesaler._id,
                                                            "ACTIVE"
                                                        )
                                                    }
                                                >
                                                    <Check className="mr-1 h-4 w-4" />
                                                    Approve
                                                </Button>

                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    disabled={updatingId === wholesaler._id}
                                                    onClick={() =>
                                                        updateStatus(
                                                            wholesaler._id,
                                                            "REJECTED"
                                                        )
                                                    }
                                                >
                                                    <X className="mr-1 h-4 w-4" />
                                                    Reject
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

export default Wholesalers;
