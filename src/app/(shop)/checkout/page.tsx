"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";
import { showSuccessToast, showErrorToast } from "@/stores/uiStore";
import { formatCurrency } from "@/lib/constants/payment";
import type { CheckoutFormData } from "@/components/checkout/CheckoutForm";

export default function CheckoutPage() {
    const router = useRouter();
    const { items, getSubtotal, clearCart } = useCartStore();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [discount, setDiscount] = useState(0);
    const [couponCode, setCouponCode] = useState<string | null>(null);

    const subtotal = getSubtotal();
    const deliveryFee = subtotal - discount >= 5000 ? 0 : 300;
    const total = subtotal - discount + deliveryFee;

    // Redirect if cart is empty
    useEffect(() => {
        if (items.length === 0 && !isSubmitting) {
            router.push("/cart");
        }
    }, [items, router, isSubmitting]);

    const handleCheckout = async (data: CheckoutFormData) => {
        setIsSubmitting(true);

        try {
            const response = await fetch("/api/checkout", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    items: items.map((item) => ({
                        id: item.id,
                        productId: item.productId,
                        name: item.name,
                        price: item.price,
                        quantity: item.quantity,
                        image: item.image,
                        size: item.size,
                        color: item.color,
                    })),
                    customerInfo: {
                        name: data.customerName,
                        email: data.customerEmail,
                        phone: data.customerPhone,
                    },
                    deliveryMethod: data.deliveryMethod,
                    deliveryAddress: data.deliveryMethod === "delivery" ? {
                        street: data.street,
                        city: data.city,
                        estate: data.estate,
                        landmark: data.landmark,
                    } : undefined,
                    pickupLocation: data.pickupLocation,
                    paymentMethod: data.paymentMethod,
                    notes: data.notes,
                    couponCode: couponCode || undefined,
                }),
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error);
            }

            // Clear cart after successful order
            clearCart();

            showSuccessToast("Order placed successfully!");

            // Redirect to order confirmation
            router.push(`/order-confirmation?orderId=${result.data.orderId}`);
        } catch (error) {
            console.error("Checkout error:", error);
            showErrorToast(error instanceof Error ? error.message : "Failed to place order");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (items.length === 0) {
        return (
            <main className="min-h-screen bg-gray-50 py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center">
                        <div className="text-6xl mb-4">🛒</div>
                        <h1 className="font-serif text-2xl text-brand-purple-deep mb-2">Your cart is empty</h1>
                        <p className="text-gray-500 mb-6">Add some items to your cart before checking out</p>
                        <Link href="/shop">
                            <Button>Continue Shopping</Button>
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 py-8 md:py-12">
            <div className="container mx-auto px-4">
                {/* Header */}
                <ScrollReveal>
                    <div className="mb-8">
                        <Link href="/cart" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-purple mb-4">
                            <ArrowLeft className="h-4 w-4" />
                            Back to Cart
                        </Link>
                        <h1 className="font-serif text-2xl md:text-3xl text-brand-purple-deep">Checkout</h1>
                        <p className="text-gray-500 text-sm mt-1">Complete your order securely</p>
                    </div>
                </ScrollReveal>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Checkout Form */}
                    <div className="lg:col-span-2">
                        <ScrollReveal>
                            <CheckoutForm onSubmit={handleCheckout} isSubmitting={isSubmitting} />
                        </ScrollReveal>
                    </div>

                    {/* Order Summary */}
                    <div>
                        <ScrollReveal delay={100}>
                            <OrderSummary
                                items={items}
                                subtotal={subtotal}
                                deliveryFee={deliveryFee}
                                discount={discount}
                                total={total}
                            />
                        </ScrollReveal>
                    </div>
                </div>

                {/* Security Notice */}
                <div className="mt-8 text-center">
                    <div className="inline-flex items-center gap-2 text-xs text-gray-400">
                        <ShieldCheck className="h-4 w-4" />
                        Your payment information is secure and encrypted
                        <Sparkles className="h-3 w-3 ml-1" />
                    </div>
                </div>
            </div>
        </main>
    );
}