"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";

interface AddToCartButtonProps {
    productId: string;
    quantity?: number;
    variant?: "default" | "outline" | "ghost";
    size?: "default" | "sm" | "lg";
    disabled?: boolean;
    className?: string;
    onAdd?: () => void;
}

export function AddToCartButton({
                                    productId,
                                    quantity = 1,
                                    variant = "default",
                                    size = "default",
                                    disabled = false,
                                    className,
                                    onAdd,
                                }: AddToCartButtonProps) {
    const [isAdding, setIsAdding] = useState(false);
    const [isAdded, setIsAdded] = useState(false);

    const handleAddToCart = async () => {
        if (disabled || isAdding) return;

        setIsAdding(true);

        // TODO: Integrate with cart service
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            console.log("Added to cart:", { productId, quantity });
            setIsAdded(true);
            onAdd?.();

            setTimeout(() => {
                setIsAdded(false);
            }, 2000);
        } catch (error) {
            console.error("Failed to add to cart:", error);
        } finally {
            setIsAdding(false);
        }
    };

    const sizeClasses = {
        default: "h-12 px-6",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-8 text-base",
    };

    const variantClasses = {
        default: "bg-brand-purple-dark hover:bg-brand-purple",
        outline: "border-brand-purple-dark text-brand-purple-dark hover:bg-brand-purple-dark hover:text-white",
        ghost: "hover:bg-brand-purple/10 text-brand-purple-dark",
    };

    return (
        <Button
            onClick={handleAddToCart}
            disabled={disabled || isAdding}
            className={cn(
                "transition-all duration-300",
                sizeClasses[size],
                variantClasses[variant],
                isAdded && "bg-green-600 hover:bg-green-600",
                className
            )}
        >
            {isAdded ? (
                <>
                    <Check className="h-4 w-4 mr-2" />
                    Added!
                </>
            ) : (
                <>
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    {isAdding ? "Adding..." : "Add to Cart"}
                </>
            )}
        </Button>
    );
}