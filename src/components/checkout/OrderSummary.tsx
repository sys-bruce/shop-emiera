"use client";

import { Shield, Truck, Clock, Sparkles } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/constants/payment";
import type { CartItem } from "@/stores/cartStore";

interface OrderSummaryProps {
    items: CartItem[];
    subtotal: number;
    deliveryFee: number;
    discount: number;
    total: number;
}

export function OrderSummary({ items, subtotal, deliveryFee, discount, total }: OrderSummaryProps) {
    return (
        <div className="bg-gray-50 rounded-lg p-6 sticky top-24">
            <h3 className="font-serif text-xl text-brand-purple-deep mb-4">Order Summary</h3>

            {/* Items List */}
            <div className="space-y-3 max-h-80 overflow-y-auto mb-4">
                {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-brand-lavender to-brand-purple-light rounded flex items-center justify-center text-xl flex-shrink-0">
                            {item.image}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-brand-purple-deep truncate">{item.name}</p>
                            <p className="text-xs text-gray-500">
                                Qty: {item.quantity} × {formatCurrency(item.price)}
                            </p>
                            {item.size && <span className="text-xs text-gray-400">Size: {item.size}</span>}
                            {item.color && <span className="text-xs text-gray-400 ml-2">Color: {item.color}</span>}
                        </div>
                        <div className="text-sm font-medium">{formatCurrency(item.price * item.quantity)}</div>
                    </div>
                ))}
            </div>

            <Separator className="my-4" />

            {/* Totals */}
            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Delivery Fee</span>
                    <span>{deliveryFee === 0 ? "FREE" : formatCurrency(deliveryFee)}</span>
                </div>
                {discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                        <span>Discount</span>
                        <span>-{formatCurrency(discount)}</span>
                    </div>
                )}
                <Separator className="my-2" />
                <div className="flex justify-between text-lg font-semibold">
                    <span className="text-brand-purple-deep">Total</span>
                    <span className="text-brand-purple-dark">{formatCurrency(total)}</span>
                </div>
            </div>

            {/* Free Delivery Notice */}
            {deliveryFee > 0 && subtotal - discount < 5000 && (
                <div className="mt-4 p-3 bg-brand-purple/10 rounded-lg">
                    <p className="text-xs text-brand-purple-dark text-center">
                        Add {formatCurrency(5000 - (subtotal - discount))} more for FREE delivery
                    </p>
                    <div className="mt-2 h-1.5 bg-brand-purple/20 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-brand-purple rounded-full transition-all duration-500"
                            style={{ width: `${((subtotal - discount) / 5000) * 100}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Trust Badges */}
            <div className="mt-6 pt-4 border-t">
                <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                        <Shield className="h-5 w-5 mx-auto text-brand-purple mb-1" />
                        <p className="text-[10px] text-gray-500">Secure<br />Payment</p>
                    </div>
                    <div>
                        <Truck className="h-5 w-5 mx-auto text-brand-purple mb-1" />
                        <p className="text-[10px] text-gray-500">Fast<br />Delivery</p>
                    </div>
                    <div>
                        <Clock className="h-5 w-5 mx-auto text-brand-purple mb-1" />
                        <p className="text-[10px] text-gray-500">14-Day<br />Returns</p>
                    </div>
                </div>
            </div>

            {/* Payment Methods */}
            <div className="mt-4 text-center">
                <p className="text-xs text-gray-400 mb-2">Secure payments via</p>
                <div className="flex justify-center gap-2 text-xl">
                    <span>💳</span>
                    <span>📱</span>
                    <span>🏦</span>
                </div>
            </div>

            {/* Guarantee */}
            <div className="mt-4 text-center">
                <p className="text-xs text-gray-400 flex items-center justify-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    100% Satisfaction Guaranteed
                </p>
            </div>
        </div>
    );
}