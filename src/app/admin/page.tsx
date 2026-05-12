"use client";

import { useEffect, useState } from "react";
import {
    DollarSign,
    ShoppingBag,
    Users,
    Package,
    TrendingUp,
    TrendingDown,
    Eye,
    ShoppingCart,
    Star,
    Calendar,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { createClient } from "@/lib/supabase/client";
import { formatCurrency } from "@/lib/constants/payment";
import { Button } from "@/components/ui/button";

interface DashboardStats {
    totalRevenue: number;
    totalOrders: number;
    totalCustomers: number;
    totalProducts: number;
    revenueChange: number;
    ordersChange: number;
    customersChange: number;
    recentOrders: any[];
    topProducts: any[];
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats>({
        totalRevenue: 0,
        totalOrders: 0,
        totalCustomers: 0,
        totalProducts: 0,
        revenueChange: 0,
        ordersChange: 0,
        customersChange: 0,
        recentOrders: [],
        topProducts: [],
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        setIsLoading(true);
        const supabase = createClient();

        // Fetch orders
        const { data: orders } = await supabase
            .from("orders")
            .select("*")
            .order("created_at", { ascending: false });

        // Fetch products
        const { data: products } = await supabase
            .from("products")
            .select("*");

        // Fetch customers (profiles)
        const { data: customers } = await supabase
            .from("profiles")
            .select("*")
            .eq("role", "customer");

        // Calculate totals
        const totalRevenue = orders?.reduce((sum, order) => sum + order.total, 0) || 0;
        const totalOrders = orders?.length || 0;
        const totalCustomers = customers?.length || 0;
        const totalProducts = products?.length || 0;

        // Get recent orders
        const recentOrders = orders?.slice(0, 5) || [];

        // Get top products (mock data for now)
        const topProducts = products?.slice(0, 5).map((p) => ({
            id: p.id,
            name: p.name,
            sales: Math.floor(Math.random() * 100) + 10,
            revenue: p.price * (Math.floor(Math.random() * 50) + 5),
        })) || [];

        setStats({
            totalRevenue,
            totalOrders,
            totalCustomers,
            totalProducts,
            revenueChange: 12.5,
            ordersChange: 8.2,
            customersChange: 5.3,
            recentOrders,
            topProducts,
        });

        setIsLoading(false);
    };

    const statCards = [
        {
            title: "Total Revenue",
            value: formatCurrency(stats.totalRevenue),
            icon: DollarSign,
            change: stats.revenueChange,
            trend: "up",
            color: "bg-green-500",
        },
        {
            title: "Total Orders",
            value: stats.totalOrders.toString(),
            icon: ShoppingBag,
            change: stats.ordersChange,
            trend: "up",
            color: "bg-blue-500",
        },
        {
            title: "Total Customers",
            value: stats.totalCustomers.toString(),
            icon: Users,
            change: stats.customersChange,
            trend: "up",
            color: "bg-purple-500",
        },
        {
            title: "Total Products",
            value: stats.totalProducts.toString(),
            icon: Package,
            change: 0,
            trend: "neutral",
            color: "bg-orange-500",
        },
    ];

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-purple" />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <ScrollReveal>
                <div>
                    <h2 className="text-2xl font-semibold text-brand-purple-deep">
                        Welcome back!
                    </h2>
                    <p className="text-gray-500 mt-1">
                        Here's what's happening with your store today.
                    </p>
                </div>
            </ScrollReveal>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((card, index) => (
                    <ScrollReveal key={card.title} delay={index * 100}>
                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`w-12 h-12 ${card.color} bg-opacity-10 rounded-lg flex items-center justify-center`}>
                                    <card.icon className={`h-6 w-6 ${card.color.replace("bg-", "text-")}`} />
                                </div>
                                {card.change !== 0 && (
                                    <div className={`flex items-center gap-1 text-sm ${card.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                                        {card.trend === "up" ? (
                                            <TrendingUp className="h-4 w-4" />
                                        ) : (
                                            <TrendingDown className="h-4 w-4" />
                                        )}
                                        <span>{card.change}%</span>
                                    </div>
                                )}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800">{card.value}</h3>
                            <p className="text-sm text-gray-500 mt-1">{card.title}</p>
                        </div>
                    </ScrollReveal>
                ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Recent Orders */}
                <ScrollReveal delay={400}>
                    <div className="bg-white rounded-xl shadow-sm p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-semibold text-lg text-brand-purple-deep">
                                Recent Orders
                            </h3>
                            <Button variant="outline" size="sm" asChild>
                                <Link href="/admin/orders">View All</Link>
                            </Button>
                        </div>
                        <div className="space-y-4">
                            {stats.recentOrders.map((order) => (
                                <div
                                    key={order.id}
                                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                >
                                    <div>
                                        <p className="font-medium text-sm">{order.order_number}</p>
                                        <p className="text-xs text-gray-500">
                                            {new Date(order.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-brand-purple-dark">
                                            {formatCurrency(order.total)}
                                        </p>
                                        <p className="text-xs capitalize text-gray-500">{order.status}</p>
                                    </div>
                                </div>
                            ))}
                            {stats.recentOrders.length === 0 && (
                                <p className="text-center text-gray-500 py-8">No orders yet</p>
                            )}
                        </div>
                    </div>
                </ScrollReveal>

                {/* Top Products */}
                <ScrollReveal delay={500}>
                    <div className="bg-white rounded-xl shadow-sm p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-semibold text-lg text-brand-purple-deep">
                                Top Products
                            </h3>
                            <Button variant="outline" size="sm" asChild>
                                <Link href="/admin/products">View All</Link>
                            </Button>
                        </div>
                        <div className="space-y-4">
                            {stats.topProducts.map((product, index) => (
                                <div
                                    key={product.id}
                                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-brand-purple/10 rounded-lg flex items-center justify-center text-sm font-bold text-brand-purple">
                                            #{index + 1}
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">{product.name}</p>
                                            <p className="text-xs text-gray-500">{product.sales} sales</p>
                                        </div>
                                    </div>
                                    <p className="font-semibold text-brand-purple-dark">
                                        {formatCurrency(product.revenue)}
                                    </p>
                                </div>
                            ))}
                            {stats.topProducts.length === 0 && (
                                <p className="text-center text-gray-500 py-8">No products yet</p>
                            )}
                        </div>
                    </div>
                </ScrollReveal>
            </div>

            {/* Quick Actions */}
            <ScrollReveal delay={600}>
                <div className="bg-gradient-to-r from-brand-purple-deep to-brand-purple-dark rounded-xl p-6 text-white">
                    <h3 className="font-serif text-xl mb-2">Quick Actions</h3>
                    <p className="text-white/70 text-sm mb-6">
                        Manage your store efficiently with these quick links
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button className="bg-white text-brand-purple-deep hover:bg-gray-100">
                            Add New Product
                        </Button>
                        <Button variant="outline" className="border-white text-white hover:bg-white/10">
                            View All Orders
                        </Button>
                        <Button variant="outline" className="border-white text-white hover:bg-white/10">
                            Export Reports
                        </Button>
                    </div>
                </div>
            </ScrollReveal>
        </div>
    );
}

// Add missing import
import Link from "next/link";