"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBag, ArrowRight, Shield, Truck, Clock } from "lucide-react";
import { CartItem, type CartItemData } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { EmptyCart } from "@/components/cart/EmptyCart";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";
import { showSuccessToast } from "@/stores/uiStore";

// Mock cart data (will be replaced with actual store)
const mockCartItems: CartItemData[] = [
    {
        id: "1",
        productId: "prod1",
        name: "Floral Midi Dress",
        price: 3500,
        comparePrice: null,
        quantity: 1,
        image: "👗",
        size: "M",
        color: "Purple",
        maxStock: 10,
    },
    {
        id: "2",
        productId: "prod2",
        name: "Linen Crop Top",
        price: 1200,
        comparePrice: 1800,
        quantity: 2,
        image: "👚",
        size: "S",
        color: "Beige",
        maxStock: 15,
    },
];

export default function CartPage() {
    const router = useRouter();
    const [cartItems, setCartItems] = useState<CartItemData[]>(mockCartItems);
    const [isLoading, setIsLoading] = useState(false);

    // Calculate totals
    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    const deliveryFee = subtotal > 5000 ? 0 : 300;

    const handleUpdateQuantity = (id: string, quantity: number) => {
        setCartItems((prev) =>
            prev.map((item) => (item.id === id ? { ...item, quantity } : item))
        );
    };

    const handleRemoveItem = (id: string) => {
        const item = cartItems.find((i) => i.id === id);
        setCartItems((prev) => prev.filter((item) => item.id !== id));
        if (item) {
            showSuccessToast(`${item.name} removed from cart`);
        }
    };

    const handleCheckout = () => {
        setIsLoading(true);
        // Simulate checkout
        setTimeout(() => {
            setIsLoading(false);
            router.push("/checkout");
        }, 500);
    };

    if (cartItems.length === 0) {
        return (
            <main className="min-h-screen bg-white pt-8 pb-16">
                <div className="container mx-auto px-4 md:px-8">
                    <ScrollReveal>
                        <h1 className="font-serif text-3xl md:text-4xl text-center text-brand-purple-deep mb-8">
                            Your Cart
                        </h1>
                    </ScrollReveal>
                    <EmptyCart />
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-white pt-8 pb-16">
            <div className="container mx-auto px-4 md:px-8">
                <ScrollReveal>
                    <h1 className="font-serif text-3xl md:text-4xl text-center text-brand-purple-deep mb-8">
                        Your Cart
                    </h1>
                </ScrollReveal>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg">
                            {/* Header */}
                            <div className="hidden md:grid grid-cols-12 gap-4 pb-3 mb-4 border-b border-gray-200 text-sm text-gray-500 font-medium">
                                <div className="col-span-6">Product</div>
                                <div className="col-span-2 text-center">Price</div>
                                <div className="col-span-2 text-center">Quantity</div>
                                <div className="col-span-2 text-right">Total</div>
                            </div>

                            {/* Cart Items List */}
                            <div className="divide-y divide-gray-100">
                                {cartItems.map((item) => (
                                    <CartItem
                                        key={item.id}
                                        item={item}
                                        onUpdateQuantity={handleUpdateQuantity}
                                        onRemove={handleRemoveItem}
                                    />
                                ))}
                            </div>

                            {/* Continue Shopping */}
                            <div className="mt-6 pt-4 border-t border-gray-100">
                                <Link href="/shop">
                                    <Button variant="ghost" className="gap-2">
                                        <ArrowRight className="h-4 w-4 rotate-180" />
                                        Continue Shopping
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Cart Summary */}
                    <div>
                        <CartSummary
                            subtotal={subtotal}
                            deliveryFee={deliveryFee}
                            onCheckout={handleCheckout}
                        />
                    </div>
                </div>

                {/* Trust Badges Section */}
                <div className="mt-12 pt-8 border-t border-gray-100">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex items-center gap-3 justify-center">
                            <Truck className="h-6 w-6 text-brand-purple" />
                            <div>
                                <p className="font-medium text-sm">Free Delivery</p>
                                <p className="text-xs text-gray-500">On orders over KES 5,000</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 justify-center">
                            <Shield className="h-6 w-6 text-brand-purple" />
                            <div>
                                <p className="font-medium text-sm">Secure Payments</p>
                                <p className="text-xs text-gray-500">M-Pesa & Card accepted</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 justify-center">
                            <Clock className="h-6 w-6 text-brand-purple" />
                            <div>
                                <p className="font-medium text-sm">14-Day Returns</p>
                                <p className="text-xs text-gray-500">Hassle-free returns</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}