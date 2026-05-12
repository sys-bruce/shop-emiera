"use client";

import { useState } from "react";
import { Ticket, Check, X, Percent } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Coupon {
    code: string;
    discount: number;
    type: "percentage" | "fixed";
    minSpend?: number;
    expiresAt?: Date;
}

// Mock available coupons
const availableCoupons: Coupon[] = [
    { code: "WELCOME10", discount: 10, type: "percentage", minSpend: 1000 },
    { code: "SLY15", discount: 15, type: "percentage", minSpend: 2000 },
    { code: "FREESHIP", discount: 300, type: "fixed", minSpend: 3000 },
    { code: "EMIERA20", discount: 20, type: "percentage", minSpend: 5000 },
];

interface CartCouponProps {
    onApply: (code: string, discount: number) => void;
    onRemove?: () => void;
    subtotal?: number;
    className?: string;
}

export function CartCoupon({ onApply, onRemove, subtotal = 0, className }: CartCouponProps) {
    const [couponCode, setCouponCode] = useState("");
    const [appliedCode, setAppliedCode] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleApplyCoupon = async () => {
        if (!couponCode.trim()) {
            setError("Please enter a coupon code");
            return;
        }

        setIsLoading(true);
        setError(null);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));

        const coupon = availableCoupons.find(
            (c) => c.code.toLowerCase() === couponCode.toLowerCase()
        );

        if (!coupon) {
            setError("Invalid coupon code");
            setIsLoading(false);
            return;
        }

        if (coupon.minSpend && subtotal < coupon.minSpend) {
            setError(`Minimum spend of KES ${coupon.minSpend.toLocaleString()} required`);
            setIsLoading(false);
            return;
        }

        const discountValue =
            coupon.type === "percentage"
                ? (subtotal * coupon.discount) / 100
                : coupon.discount;

        setAppliedCode(coupon.code);
        onApply(coupon.code, discountValue);
        setCouponCode("");
        setIsLoading(false);
    };

    const handleRemoveCoupon = () => {
        setAppliedCode(null);
        onRemove?.();
        setError(null);
    };

    if (appliedCode) {
        return (
            <div className={cn("flex items-center justify-between p-3 bg-green-50 rounded-lg", className)}>
                <div className="flex items-center gap-2">
                    <Ticket className="h-4 w-4 text-green-600" />
                    <div>
                        <span className="text-sm font-medium text-green-800">{appliedCode}</span>
                        <p className="text-xs text-green-600">Coupon applied successfully!</p>
                    </div>
                </div>
                <button
                    onClick={handleRemoveCoupon}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                    aria-label="Remove coupon"
                >
                    <X className="h-4 w-4" />
                </button>
            </div>
        );
    }

    return (
        <div className={cn("space-y-2", className)}>
            <div className="flex gap-2">
                <div className="relative flex-1">
                    <Percent className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                        type="text"
                        placeholder="Coupon code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        className="pl-9"
                        disabled={isLoading}
                    />
                </div>
                <Button
                    variant="outline"
                    onClick={handleApplyCoupon}
                    disabled={isLoading || !couponCode.trim()}
                    className="whitespace-nowrap"
                >
                    {isLoading ? "Applying..." : "Apply"}
                </Button>
            </div>

            {error && (
                <p className="text-xs text-red-500 animate-fade-up">{error}</p>
            )}

            {/* Available Coupons */}
            <div className="pt-2">
                <p className="text-xs text-gray-400 mb-2">Available coupons:</p>
                <div className="flex flex-wrap gap-2">
                    {availableCoupons.map((coupon) => (
                        <button
                            key={coupon.code}
                            onClick={() => setCouponCode(coupon.code)}
                            className="text-xs px-2 py-1 bg-gray-100 rounded hover:bg-brand-purple/10 hover:text-brand-purple transition-colors"
                        >
                            {coupon.code}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}