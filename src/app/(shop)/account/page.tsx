"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, Mail, Phone, MapPin, Package, Heart, LogOut, Edit2, Save, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useWishlistStore } from "@/stores/wishlistStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { showSuccessToast, showErrorToast } from "@/stores/uiStore";
import { createClient } from "@/lib/supabase/client";

export default function AccountPage() {
    const router = useRouter();
    const { user, isAuthenticated, isLoading, logout, updateProfile } = useAuth();
    const { wishlistCount } = useWishlistStore();
    const [isEditing, setIsEditing] = useState(false);
    const [ordersCount, setOrdersCount] = useState(0);
    const [formData, setFormData] = useState({
        full_name: "",
        phone: "",
    });
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push("/login");
        }
    }, [isLoading, isAuthenticated, router]);

    useEffect(() => {
        if (user) {
            setFormData({
                full_name: user.name || "",
                phone: "",
            });
            fetchUserProfile();
            fetchOrdersCount();
        }
    }, [user]);

    const fetchUserProfile = async () => {
        const supabase = createClient();
        const { data, error } = await supabase
            .from("profiles")
            .select("full_name, phone")
            .eq("id", user?.id)
            .single();

        if (!error && data) {
            setFormData({
                full_name: data.full_name || "",
                phone: data.phone || "",
            });
        }
    };

    const fetchOrdersCount = async () => {
        const supabase = createClient();
        const { count, error } = await supabase
            .from("orders")
            .select("*", { count: "exact", head: true })
            .eq("user_id", user?.id);

        if (!error && count !== null) {
            setOrdersCount(count);
        }
    };

    const handleSaveProfile = async () => {
        setIsSaving(true);
        try {
            await updateProfile({
                full_name: formData.full_name,
                phone: formData.phone,
            });
            setIsEditing(false);
        } catch (error) {
            showErrorToast("Failed to update profile");
        } finally {
            setIsSaving(false);
        }
    };

    const handleLogout = async () => {
        await logout();
    };

    if (isLoading) {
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

    const menuItems = [
        { icon: Package, label: "My Orders", href: "/account/orders", count: ordersCount },
        { icon: Heart, label: "Wishlist", href: "/wishlist", count: wishlistCount },
        { icon: User, label: "Account Settings", href: "#", onClick: () => setIsEditing(!isEditing) },
    ];

    return (
        <main className="min-h-screen bg-gray-50 py-12 md:py-16">
            <div className="container mx-auto px-4">
                <ScrollReveal>
                    <h1 className="font-serif text-3xl md:text-4xl text-center text-brand-purple-deep mb-8">
                        My Account
                    </h1>
                </ScrollReveal>

                <div className="max-w-4xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Sidebar */}
                        <ScrollReveal delay={100}>
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="text-center mb-6">
                                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-brand-purple to-brand-purple-dark rounded-full flex items-center justify-center text-3xl mb-3">
                                        {user?.name?.charAt(0) || "U"}
                                    </div>
                                    <h3 className="font-semibold text-brand-purple-deep">{user?.name || "User"}</h3>
                                    <p className="text-sm text-gray-500">{user?.email}</p>
                                </div>

                                <div className="space-y-2">
                                    {menuItems.map((item) => (
                                        <Link
                                            key={item.label}
                                            href={item.href || "#"}
                                            onClick={item.onClick}
                                            className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
                                        >
                                            <div className="flex items-center gap-3">
                                                <item.icon className="h-5 w-5 text-gray-500" />
                                                <span className="text-sm text-gray-700">{item.label}</span>
                                            </div>
                                            {item.count !== undefined && (
                                                <span className="text-xs text-gray-400">{item.count}</span>
                                            )}
                                        </Link>
                                    ))}
                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 transition-colors text-red-600"
                                    >
                                        <LogOut className="h-5 w-5" />
                                        <span className="text-sm">Sign Out</span>
                                    </button>
                                </div>
                            </div>
                        </ScrollReveal>

                        {/* Main Content */}
                        <div className="md:col-span-2">
                            {isEditing ? (
                                <ScrollReveal delay={200}>
                                    <div className="bg-white rounded-lg shadow-sm p-6">
                                        <div className="flex justify-between items-center mb-6">
                                            <h2 className="font-serif text-xl text-brand-purple-deep">Edit Profile</h2>
                                            <button
                                                onClick={() => setIsEditing(false)}
                                                className="text-gray-400 hover:text-gray-600"
                                            >
                                                <X className="h-5 w-5" />
                                            </button>
                                        </div>

                                        <div className="space-y-4">
                                            <div>
                                                <Label htmlFor="full_name">Full Name</Label>
                                                <Input
                                                    id="full_name"
                                                    value={formData.full_name}
                                                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                                                    className="mt-1"
                                                />
                                            </div>
                                            <div>
                                                <Label htmlFor="phone">Phone Number</Label>
                                                <Input
                                                    id="phone"
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                    placeholder="0712345678"
                                                    className="mt-1"
                                                />
                                            </div>
                                            <div>
                                                <Label htmlFor="email">Email Address</Label>
                                                <Input
                                                    id="email"
                                                    value={user?.email || ""}
                                                    disabled
                                                    className="mt-1 bg-gray-50"
                                                />
                                                <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
                                            </div>
                                            <div className="flex gap-3 pt-4">
                                                <Button onClick={handleSaveProfile} disabled={isSaving}>
                                                    {isSaving ? "Saving..." : "Save Changes"}
                                                    <Save className="h-4 w-4 ml-2" />
                                                </Button>
                                                <Button variant="outline" onClick={() => setIsEditing(false)}>
                                                    Cancel
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            ) : (
                                <ScrollReveal delay={200}>
                                    <div className="bg-white rounded-lg shadow-sm p-6">
                                        <div className="flex justify-between items-center mb-6">
                                            <h2 className="font-serif text-xl text-brand-purple-deep">Profile Information</h2>
                                            <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                                                <Edit2 className="h-4 w-4 mr-2" />
                                                Edit
                                            </Button>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3 p-3 border-b border-gray-100">
                                                <User className="h-5 w-5 text-gray-400" />
                                                <div>
                                                    <p className="text-xs text-gray-400">Full Name</p>
                                                    <p className="text-sm font-medium">{formData.full_name || "Not set"}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3 p-3 border-b border-gray-100">
                                                <Mail className="h-5 w-5 text-gray-400" />
                                                <div>
                                                    <p className="text-xs text-gray-400">Email Address</p>
                                                    <p className="text-sm font-medium">{user?.email}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3 p-3 border-b border-gray-100">
                                                <Phone className="h-5 w-5 text-gray-400" />
                                                <div>
                                                    <p className="text-xs text-gray-400">Phone Number</p>
                                                    <p className="text-sm font-medium">{formData.phone || "Not set"}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3 p-3">
                                                <MapPin className="h-5 w-5 text-gray-400" />
                                                <div>
                                                    <p className="text-xs text-gray-400">Delivery Address</p>
                                                    <p className="text-sm text-gray-500">Add your default delivery address</p>
                                                    <button className="text-xs text-brand-purple mt-1">Add Address →</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}