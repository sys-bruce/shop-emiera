"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Eye, Package, Truck, CheckCircle, XCircle, Clock, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { createClient } from "@/lib/supabase/client";
import { formatCurrency, orderStatusLabels, paymentStatusLabels } from "@/lib/constants/payment";
import type { Database } from "@/types/supabase";

type Order = Database["public"]["Tables"]["orders"]["Row"] & {
    order_items?: Database["public"]["Tables"]["order_items"]["Row"][];
};

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        setIsLoading(true);
        const supabase = createClient();
        const { data, error } = await supabase
            .from("orders")
            .select(`
        *,
        order_items (*)
      `)
            .order("created_at", { ascending: false });

        if (!error && data) {
            setOrders(data as Order[]);
        }
        setIsLoading(false);
    };

    const updateOrderStatus = async (orderId: string, newStatus: string) => {
        const supabase = createClient();
        const { error } = await supabase
            .from("orders")
            .update({ status: newStatus })
            .eq("id", orderId);

        if (!error) {
            setOrders(orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)));
        }
    };

    const filteredOrders = orders.filter((order) => {
        const matchesSearch =
            order.order_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.customer_email.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === "all" || order.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const statusOptions = ["all", "pending", "confirmed", "processing", "shipped", "delivered", "cancelled"];

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "delivered": return <CheckCircle className="h-4 w-4 text-green-500" />;
            case "cancelled": return <XCircle className="h-4 w-4 text-red-500" />;
            case "shipped": return <Truck className="h-4 w-4 text-blue-500" />;
            case "processing": return <Clock className="h-4 w-4 text-yellow-500" />;
            default: return <Package className="h-4 w-4 text-gray-500" />;
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-purple" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <ScrollReveal>
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-semibold text-brand-purple-deep">Orders</h2>
                    <div className="text-sm text-gray-500">
                        Total: {filteredOrders.length} orders
                    </div>
                </div>
            </ScrollReveal>

            {/* Filters */}
            <ScrollReveal delay={100}>
                <div className="flex flex-wrap gap-4 items-center justify-between">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                            type="text"
                            placeholder="Search by order #, customer name, or email..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4 text-gray-400" />
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple"
                        >
                            {statusOptions.map((status) => (
                                <option key={status} value={status}>
                                    {status === "all" ? "All Status" : status.charAt(0).toUpperCase() + status.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </ScrollReveal>

            {/* Orders List */}
            <ScrollReveal delay={200}>
                <div className="space-y-4">
                    {filteredOrders.map((order) => (
                        <div key={order.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                            {/* Order Header */}
                            <div className="bg-gray-50 p-4 flex flex-wrap justify-between items-center gap-3">
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2">
                                        {getStatusIcon(order.status)}
                                        <span className={`text-sm capitalize ${order.status === "cancelled" ? "text-red-600" : ""}`}>
                      {order.status}
                    </span>
                                    </div>
                                    <div>
                                        <p className="font-mono text-sm font-medium text-brand-purple-deep">
                                            {order.order_number}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {new Date(order.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <p className="font-semibold text-brand-purple-dark">
                                            {formatCurrency(order.total)}
                                        </p>
                                        <p className="text-xs text-gray-500 capitalize">{order.delivery_method}</p>
                                    </div>
                                    <Link href={`/admin/orders/${order.id}`}>
                                        <Button variant="outline" size="sm" className="gap-1">
                                            <Eye className="h-3 w-3" />
                                            View
                                        </Button>
                                    </Link>
                                </div>
                            </div>

                            {/* Order Body */}
                            <div className="p-4">
                                <div className="grid md:grid-cols-3 gap-4 text-sm">
                                    <div>
                                        <p className="text-xs text-gray-400 mb-1">Customer</p>
                                        <p className="font-medium">{order.customer_name}</p>
                                        <p className="text-gray-500">{order.customer_email}</p>
                                        <p className="text-gray-500">{order.customer_phone}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 mb-1">Delivery</p>
                                        {order.delivery_method === "delivery" && order.delivery_address ? (
                                            <>
                                                <p>{order.delivery_address.street}</p>
                                                <p>{order.delivery_address.estate}, {order.delivery_address.city}</p>
                                            </>
                                        ) : (
                                            <p>Pickup: {order.pickup_location || "Nairobi CBD"}</p>
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 mb-1">Payment</p>
                                        <div className="flex items-center gap-2">
                      <span className={`inline-block w-2 h-2 rounded-full ${
                          order.payment_status === "paid" ? "bg-green-500" : "bg-yellow-500"
                      }`} />
                                            <span className="capitalize">{order.payment_status}</span>
                                        </div>
                                        <p className="text-xs text-gray-400 mt-1">
                                            {order.order_items?.length || 0} items
                                        </p>
                                    </div>
                                </div>

                                {/* Status Update */}
                                <div className="mt-4 pt-3 border-t flex flex-wrap justify-end gap-2">
                                    <select
                                        value={order.status}
                                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                        className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-brand-purple"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="confirmed">Confirmed</option>
                                        <option value="processing">Processing</option>
                                        <option value="shipped">Shipped</option>
                                        <option value="delivered">Delivered</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                    {order.tracking_number && (
                                        <span className="text-xs text-gray-400">Tracking: {order.tracking_number}</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}

                    {filteredOrders.length === 0 && (
                        <div className="text-center py-12 bg-white rounded-xl">
                            <Package className="h-12 w-12 mx-auto text-gray-300 mb-3" />
                            <p className="text-gray-500">No orders found</p>
                        </div>
                    )}
                </div>
            </ScrollReveal>
        </div>
    );
}