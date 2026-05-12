"use client";

import { useState } from "react";
import Image from "next/image";
import { Trash2, Minus, Plus, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import { PriceDisplay } from "@/components/shared/PriceDisplay";
import { QuantitySelector } from "@/components/product/QuantitySelector";

export interface CartItemData {
    id: string;
    productId: string;
    name: string;
    price: number;
    comparePrice?: number | null;
    quantity: number;
    image: string;
    size?: string;
    color?: string;
    slug?: string;
    maxStock?: number;
}

interface CartItemProps {
    item: CartItemData;
    onUpdateQuantity: (id: string, quantity: number) => void;
    onRemove: (id: string) => void;
    readonly?: boolean;
    className?: string;
}

export function CartItem({
                             item,
                             onUpdateQuantity,
                             onRemove,
                             readonly = false,
                             className,
                         }: CartItemProps) {
    const [isUpdating, setIsUpdating] = useState(false);
    const [showStockWarning, setShowStockWarning] = useState(false);

    const gradientColors = [
        "bg-gradient-to-br from-brand-lavender to-brand-purple-light",
        "bg-gradient-to-br from-brand-purple-light to-brand-purple",
        "bg-gradient-to-br from-brand-purple to-brand-purple-dark",
        "bg-gradient-to-br from-brand-purple-dark to-brand-purple-deep",
    ];
    const gradientIndex = parseInt(item.id) % gradientColors.length;

    const handleQuantityChange = async (newQuantity: number) => {
        if (readonly) return;

        setIsUpdating(true);

        // Check stock limit
        if (item.maxStock && newQuantity > item.maxStock) {
            setShowStockWarning(true);
            setTimeout(() => setShowStockWarning(false), 3000);
            setIsUpdating(false);
            return;
        }

        await onUpdateQuantity(item.id, newQuantity);
        setIsUpdating(false);
    };

    const handleRemove = async () => {
        if (readonly) return;
        onRemove(item.id);
    };

    return (
        <div className={cn("flex gap-4 py-4 border-b border-gray-100 last:border-0 relative", className)}>
            {/* Product Image */}
            <div
                className={cn(
                    "w-20 h-24 md:w-24 md:h-28 rounded-md flex-shrink-0 flex items-center justify-center text-3xl md:text-4xl overflow-hidden",
                    gradientColors[gradientIndex]
                )}
            >
                {item.image}
            </div>

            {/* Product Details */}
            <div className="flex-1 min-w-0">
                <div className="flex flex-wrap justify-between items-start gap-2">
                    <div className="flex-1">
                        <h4 className="font-serif text-base md:text-lg text-brand-purple-deep line-clamp-1">
                            {item.name}
                        </h4>
                        {(item.size || item.color) && (
                            <div className="flex flex-wrap gap-2 mt-1">
                                {item.size && (
                                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                    Size: {item.size}
                  </span>
                                )}
                                {item.color && (
                                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                    Color: {item.color}
                  </span>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Remove Button (desktop) */}
                    {!readonly && (
                        <button
                            onClick={handleRemove}
                            className="hidden md:flex text-gray-400 hover:text-red-500 transition-colors"
                            aria-label="Remove item"
                            disabled={isUpdating}
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                    )}
                </div>

                <PriceDisplay
                    price={item.price}
                    comparePrice={item.comparePrice}
                    className="mt-2"
                    priceClassName="text-sm md:text-base font-semibold"
                />

                {/* Quantity and Remove Row */}
                <div className="flex items-center justify-between mt-3">
                    {!readonly ? (
                        <div className="flex items-center gap-3">
                            <QuantitySelector
                                quantity={item.quantity}
                                onChange={(q) => handleQuantityChange(q)}
                                min={1}
                                max={item.maxStock || 99}
                            />
                            {isUpdating && (
                                <span className="text-xs text-gray-400 animate-pulse">Updating...</span>
                            )}
                        </div>
                    ) : (
                        <div className="text-sm text-gray-600">
                            Quantity: {item.quantity}
                        </div>
                    )}

                    {!readonly && (
                        <button
                            onClick={handleRemove}
                            className="md:hidden text-gray-400 hover:text-red-500 transition-colors"
                            aria-label="Remove item"
                            disabled={isUpdating}
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                    )}
                </div>

                {/* Item Total */}
                <div className="text-right mt-2 pt-2 border-t border-gray-50">
                    <span className="text-sm text-gray-500">Item Total: </span>
                    <span className="text-sm md:text-base font-semibold text-brand-purple-dark">
            KES {(item.price * item.quantity).toLocaleString()}
          </span>
                </div>

                {/* Stock Warning */}
                {showStockWarning && (
                    <div className="absolute bottom-0 left-0 right-0 bg-red-50 text-red-600 text-xs p-2 rounded flex items-center gap-2 animate-fade-up">
                        <AlertCircle className="h-3 w-3" />
                        Only {item.maxStock} items available in stock
                    </div>
                )}
            </div>
        </div>
    );
}