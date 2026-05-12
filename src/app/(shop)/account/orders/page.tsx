"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, ChevronRight, Eye, MapPin, Calendar, Clock } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { createClient } from "@/lib/supabase/client";
import { formatCurrency } from "@/lib/constants/payment";
import { orderStatusLabels } from "@/lib/constants/payment";
import type { Database } from "@/types/supabase";

type Order = Database["public"]["Tables"]["orders"]["Row"] & {
    order_items: Database["public"]["Tables"]["order_items"]["Row"][];
};

export default function OrdersPage() {
    const { user, isAuthenticated, isLoading: authLoading } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (authLoading) return;

        if (!isAuthenticated) {
            return;
        }

        fetchOrders();
    }, [isAuthenticated, authLoading, user]);

    const fetchOrders = async () => {
        setIsLoading(true);
        const supabase = createClient();

        const { data, error } = await supabase
            .from("orders")
            .select(`
        *,
        order_items (*)
      `)
            .eq("user_id", user?.id)
            .order("created_at", { ascending: false });

        if (!error && data) {
            setOrders(data as Order[]);
        }
        setIsLoading(false);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-KE", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    if (authLoading || isLoading) {
        return (
            <main className="min-h-screen bg-gray-50 py-16">
                <div className="container mx-auto px-4">
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-purple"></div>
                    </div>
                </div>
            </main>
        );
    }

    if (!isAuthenticated) {
        return null;
    }

    return (
        <main className="min-h-screen bg-gray-50 py-12 md:py-16">
            <div className="container mx-auto px-4">
                <ScrollReveal>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                        <Link href="/account" className="hover:text-brand-purple">My Account</Link>
                        <ChevronRight className="h-4 w-4" />
                        <span className="text-gray-700">My Orders</span>
                    </div>

                    <h1 className="font-serif text-3xl md:text-4xl text-brand-purple-deep mb-8">
                        My Orders
                    </h1>
                </ScrollReveal>

                {orders.length === 0 ? (
                    <ScrollReveal>
                        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                            <Package className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                            <h3 className="font-serif text-xl text-brand-purple-deep mb-2">No orders yet</h3>
                            <p className="text-gray-500 mb-6">You haven't placed any orders yet</p>
                            <Link href="/shop">
                                <Button>Start Shopping</Button>
                            </Link>
                        </div>
                    </ScrollReveal>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order, index) => (
                            <ScrollReveal key={order.id} delay={index * 100}>
                                <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                                    {/* Order Header */}
                                    <div className="bg-gray-50 p-4 flex flex-wrap justify-between items-center gap-3">
                                        <div>
                                            <p className="text-xs text-gray-500">Order #{order.order_number}</p>
                                            <div className="flex items-center gap-4 mt-1">
                                                <span className="text-sm font-medium">{formatDate(order.created_at)}</span>
                                                <div className="flex items-center gap-1">
                                                    {orderStatusLabels[order.status] && (
                                                        <span className={`inline-block w-2 h-2 rounded-full ${orderStatusLabels[order.status].color}`} />
                                                    )}
                                                    <span className="text-xs capitalize">{order.status}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-semibold text-brand-purple-dark">
                                                {formatCurrency(order.total)}
                                            </p>
                                            <p className="text-xs text-gray-500">{order.order_items?.length || 0} items</p>
                                        </div>
                                    </div>

                                    {/* Order Items */}
                                    <div className="p-4 border-b">
                                        {order.order_items?.slice(0, 2).map((item) => (
                                            <div key={item.id} className="flex gap-3 py-2">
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
                                        {order.order_items && order.order_items.length > 2 && (
                                            <p className="text-xs text-gray-400 text-center pt-2">
                                                +{order.order_items.length - 2} more items
                                            </p>
                                        )}
                                    </div>

                                    {/* Order Footer */}
                                    <div className="p-4 flex justify-between items-center">
                                        <div className="flex items-center gap-4 text-xs text-gray-500">
                                            {order.delivery_method === "delivery" ? (
                                                <div className="flex items-center gap-1">
                                                    <MapPin className="h-3 w-3" />
                                                    <span>Delivery</span>
                                                </div>
                                            ) : (
                                                <div className="flex items-center gap-1">
                                                    <Package className="h-3 w-3" />
                                                    <span>Pickup</span>
                                                </div>
                                            )}
                                            <div className="flex items-center gap-1">
                                                <Calendar className="h-3 w-3" />
                                                <span>{formatDate(order.created_at)}</span>
                                            </div>
                                            {order.tracking_number && (
                                                <div className="flex items-center gap-1">
                                                    <Clock className="h-3 w-3" />
                                                    <span>Tracking: {order.tracking_number}</span>
                                                </div>
                                            )}
                                        </div>
                                        <Link href={`/track-order?orderId=${order.id}`}>
                                            <Button variant="outline" size="sm" className="gap-1">
                                                View Details
                                                <ChevronRight className="h-3 w-3" />
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}