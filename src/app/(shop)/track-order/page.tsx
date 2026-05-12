"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Package, CheckCircle, Clock, Truck, Home, ArrowLeft, MapPin, Calendar, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { createClient } from "@/lib/supabase/client";
import { formatCurrency, orderStatusLabels } from "@/lib/constants/payment";
import type { Database } from "@/types/supabase";

type Order = Database["public"]["Tables"]["orders"]["Row"] & {
    order_items: Database["public"]["Tables"]["order_items"]["Row"][];
};

const orderSteps = [
    { status: "pending", label: "Order Placed", icon: Package },
    { status: "confirmed", label: "Confirmed", icon: CheckCircle },
    { status: "processing", label: "Processing", icon: Clock },
    { status: "shipped", label: "Shipped", icon: Truck },
    { status: "delivered", label: "Delivered", icon: Home },
];

export default function TrackOrderPage() {
    const searchParams = useSearchParams();
    const [orderNumber, setOrderNumber] = useState(searchParams.get("orderNumber") || "");
    const [order, setOrder] = useState<Order | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleTrackOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!orderNumber.trim()) return;

        setIsLoading(true);
        setError(null);

        const supabase = createClient();

        const { data, error: fetchError } = await supabase
            .from("orders")
            .select(`
        *,
        order_items (*)
      `)
            .eq("order_number", orderNumber)
            .single();

        if (fetchError || !data) {
            setError("Order not found. Please check your order number.");
            setOrder(null);
        } else {
            setOrder(data as Order);
        }

        setIsLoading(false);
    };

    const getCurrentStepIndex = () => {
        if (!order) return 0;
        const statuses = ["pending", "confirmed", "processing", "shipped", "delivered"];
        return statuses.indexOf(order.status);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-KE", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    return (
        <main className="min-h-screen bg-gray-50 py-12 md:py-16">
            <div className="container mx-auto px-4">
                <ScrollReveal>
                    <div className="text-center mb-8">
                        <h1 className="font-serif text-3xl md:text-4xl text-brand-purple-deep mb-3">
                            Track Your Order
                        </h1>
                        <p className="text-gray-500 text-sm max-w-md mx-auto">
                            Enter your order number to track your delivery status
                        </p>
                    </div>
                </ScrollReveal>

                {/* Search Form */}
                <ScrollReveal delay={100}>
                    <div className="max-w-md mx-auto mb-8">
                        <form onSubmit={handleTrackOrder} className="flex gap-2">
                            <Input
                                type="text"
                                placeholder="e.g., ORD-2025-03-0001"
                                value={orderNumber}
                                onChange={(e) => setOrderNumber(e.target.value)}
                                className="flex-1"
                            />
                            <Button type="submit" disabled={isLoading}>
                                {isLoading ? "Searching..." : "Track"}
                            </Button>
                        </form>
                        {error && (
                            <p className="text-red-500 text-sm text-center mt-3">{error}</p>
                        )}
                    </div>
                </ScrollReveal>

                {/* Order Details */}
                {order && (
                    <ScrollReveal delay={200}>
                        <div className="max-w-3xl mx-auto">
                            {/* Order Header */}
                            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                                <div className="flex flex-wrap justify-between items-center gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Order Number</p>
                                        <p className="font-mono font-semibold text-brand-purple-deep">{order.order_number}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Order Date</p>
                                        <p className="text-sm">{formatDate(order.created_at)}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Total Amount</p>
                                        <p className="text-lg font-semibold text-brand-purple-dark">{formatCurrency(order.total)}</p>
                                    </div>
                                    <div>
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                        order.status === "delivered" ? "bg-green-100 text-green-700" :
                            order.status === "cancelled" ? "bg-red-100 text-red-700" :
                                "bg-yellow-100 text-yellow-700"
                    }`}>
                      {orderStatusLabels[order.status]?.icon} {order.status.toUpperCase()}
                    </span>
                                    </div>
                                </div>
                            </div>

                            {/* Order Timeline */}
                            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                                <h3 className="font-serif text-lg text-brand-purple-deep mb-6">Order Timeline</h3>
                                <div className="relative">
                                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />
                                    {orderSteps.map((step, idx) => {
                                        const isCompleted = idx <= getCurrentStepIndex();
                                        const isCurrent = idx === getCurrentStepIndex();
                                        const Icon = step.icon;

                                        return (
                                            <div key={step.status} className="relative flex gap-4 pb-8 last:pb-0">
                                                <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                                                    isCompleted ? "bg-brand-purple text-white" : "bg-gray-200 text-gray-400"
                                                }`}>
                                                    <Icon className="h-4 w-4" />
                                                </div>
                                                <div>
                                                    <p className={`font-medium ${isCompleted ? "text-brand-purple-deep" : "text-gray-400"}`}>
                                                        {step.label}
                                                    </p>
                                                    <p className="text-xs text-gray-400">
                                                        {isCurrent && "Current status"}
                                                        {isCompleted && step.status === "delivered" && "Your order has been delivered!"}
                                                        {step.status === "shipped" && order.tracking_number && `Tracking: ${order.tracking_number}`}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Order Details */}
                            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                                <h3 className="font-serif text-lg text-brand-purple-deep mb-4">Order Summary</h3>

                                {/* Items */}
                                <div className="space-y-3 mb-4">
                                    {order.order_items?.map((item) => (
                                        <div key={item.id} className="flex gap-3 py-2 border-b border-gray-100 last:border-0">
                                            <div className="w-12 h-12 bg-gradient-to-br from-brand-lavender to-brand-purple-light rounded flex items-center justify-center text-xl">
                                                👗
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-brand-purple-deep">{item.product_name}</p>
                                                <p className="text-xs text-gray-500">
                                                    Qty: {item.quantity} × {formatCurrency(item.product_price)}
                                                </p>
                                                {item.size && <span className="text-xs text-gray-400">Size: {item.size}</span>}
                                                {item.color && <span className="text-xs text-gray-400 ml-2">Color: {item.color}</span>}
                                            </div>
                                            <div className="text-sm font-medium">{formatCurrency(item.total)}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Totals */}
                                <div className="border-t pt-3 space-y-1">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Subtotal</span>
                                        <span>{formatCurrency(order.subtotal)}</span>
                                    </div>
                                    {order.discount > 0 && (
                                        <div className="flex justify-between text-sm text-green-600">
                                            <span>Discount</span>
                                            <span>-{formatCurrency(order.discount)}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Delivery Fee</span>
                                        <span>{formatCurrency(order.delivery_fee)}</span>
                                    </div>
                                    <div className="flex justify-between text-lg font-semibold pt-2 border-t">
                                        <span className="text-brand-purple-deep">Total</span>
                                        <span className="text-brand-purple-dark">{formatCurrency(order.total)}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Delivery Information */}
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h3 className="font-serif text-lg text-brand-purple-deep mb-4">Delivery Information</h3>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Customer Details</p>
                                        <p className="text-sm font-medium">{order.customer_name}</p>
                                        <p className="text-sm">{order.customer_email}</p>
                                        <p className="text-sm">{order.customer_phone}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Delivery Method</p>
                                        <div className="flex items-center gap-2">
                                            {order.delivery_method === "delivery" ? <MapPin className="h-4 w-4" /> : <Package className="h-4 w-4" />}
                                            <span className="text-sm capitalize">{order.delivery_method}</span>
                                        </div>
                                        {order.delivery_method === "delivery" && order.delivery_address && (
                                            <div className="mt-2 text-sm">
                                                <p>{order.delivery_address.street}</p>
                                                <p>{order.delivery_address.estate}, {order.delivery_address.city}</p>
                                                {order.delivery_address.landmark && <p>Landmark: {order.delivery_address.landmark}</p>}
                                            </div>
                                        )}
                                        {order.delivery_method === "pickup" && order.pickup_location && (
                                            <p className="text-sm mt-1">Pickup Location: {order.pickup_location}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Back Button */}
                            <div className="text-center mt-8">
                                <Link href="/shop">
                                    <Button variant="outline" className="gap-2">
                                        <ArrowLeft className="h-4 w-4" />
                                        Continue Shopping
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </ScrollReveal>
                )}
            </div>
        </main>
    );
}