"use client";

import { useState } from "react";
import { Shield, Truck, Clock, ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CartCoupon } from "@/components/cart/CartCoupon";

interface CartSummaryProps {
    subtotal: number;
    deliveryFee: number;
    discount?: number;
    tax?: number;
    className?: string;
    onCheckout?: () => void;
}

const DELIVERY_THRESHOLD = 5000;

export function CartSummary({
                                subtotal,
                                deliveryFee,
                                discount = 0,
                                tax = 0,
                                className,
                                onCheckout,
                            }: CartSummaryProps) {
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);

    const effectiveDiscount = discount + (appliedCoupon?.discount || 0);
    const subtotalAfterDiscount = subtotal - effectiveDiscount;
    const finalDeliveryFee = subtotalAfterDiscount >= DELIVERY_THRESHOLD ? 0 : deliveryFee;
    const total = subtotalAfterDiscount + finalDeliveryFee + tax;

    const handleCheckout = async () => {
        setIsCheckingOut(true);
        if (onCheckout) {
            await onCheckout();
        }
        setIsCheckingOut(false);
    };

    const isFreeDelivery = subtotalAfterDiscount >= DELIVERY_THRESHOLD;
    const amountToFreeDelivery = DELIVERY_THRESHOLD - subtotalAfterDiscount;

    return (
        <div className={cn("bg-gray-50 rounded-lg p-4 md:p-6", className)}>
            <h3 className="font-serif text-xl text-brand-purple-deep mb-4">
                Order Summary
            </h3>

            {/* Free Delivery Progress */}
            {!isFreeDelivery && amountToFreeDelivery > 0 && (
                <div className="mb-4 p-3 bg-brand-purple/10 rounded-lg">
                    <div className="flex items-center gap-2 text-xs text-brand-purple-dark mb-2">
                        <Truck className="h-3 w-3" />
                        <span>Add KES {amountToFreeDelivery.toLocaleString()} more for FREE delivery</span>
                    </div>
                    <div className="h-1.5 bg-brand-purple/20 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-brand-purple rounded-full transition-all duration-500"
                            style={{ width: `${(subtotalAfterDiscount / DELIVERY_THRESHOLD) * 100}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Totals */}
            <div className="space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="font-medium">KES {subtotal.toLocaleString()}</span>
                </div>

                {effectiveDiscount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                        <span>Discount</span>
                        <span>- KES {effectiveDiscount.toLocaleString()}</span>
                    </div>
                )}

                <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Delivery Fee</span>
                    <span className={cn(isFreeDelivery && "text-green-600")}>
            {isFreeDelivery ? "FREE" : `KES ${deliveryFee.toLocaleString()}`}
          </span>
                </div>

                {tax > 0 && (
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Tax (estimated)</span>
                        <span>KES {tax.toLocaleString()}</span>
                    </div>
                )}

                <Separator className="my-3" />

                <div className="flex justify-between text-lg font-semibold">
                    <span className="text-brand-purple-deep">Total</span>
                    <span className="text-brand-purple-dark">KES {total.toLocaleString()}</span>
                </div>

                <p className="text-xs text-gray-400 text-center">
                    Inclusive of all taxes and fees
                </p>
            </div>

            {/* Coupon Section */}
            <div className="mt-4">
                <CartCoupon onApply={(code, discountValue) => {
                    setAppliedCoupon({ code, discount: discountValue });
                }} />
            </div>

            {/* Checkout Button */}
            <Button
                onClick={handleCheckout}
                disabled={isCheckingOut || subtotal === 0}
                className="w-full mt-6 bg-brand-purple-dark hover:bg-brand-purple h-12 text-sm tracking-wide"
            >
                {isCheckingOut ? (
                    "Processing..."
                ) : (
                    <>
                        Proceed to Checkout
                        <ChevronRight className="h-4 w-4 ml-2" />
                    </>
                )}
            </Button>

            {/* Trust Badges */}
            <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-3 gap-2">
                    <div className="text-center">
                        <Shield className="h-5 w-5 mx-auto text-brand-purple mb-1" />
                        <p className="text-[10px] text-gray-500">Secure<br />Payment</p>
                    </div>
                    <div className="text-center">
                        <Truck className="h-5 w-5 mx-auto text-brand-purple mb-1" />
                        <p className="text-[10px] text-gray-500">Fast<br />Delivery</p>
                    </div>
                    <div className="text-center">
                        <Clock className="h-5 w-5 mx-auto text-brand-purple mb-1" />
                        <p className="text-[10px] text-gray-500">14-Day<br />Returns</p>
                    </div>
                </div>
            </div>

            {/* Payment Methods */}
            <div className="mt-4 pt-3 text-center">
                <p className="text-xs text-gray-400 mb-2">We Accept</p>
                <div className="flex justify-center gap-3 text-xl">
                    <span>💳</span>
                    <span>📱</span>
                    <span>🏦</span>
                    <span>💵</span>
                </div>
            </div>
        </div>
    );
}