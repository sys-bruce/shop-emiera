"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";

interface WishlistButtonProps {
    productId: string;
    productName: string;
    variant?: "icon" | "button";
    size?: "default" | "sm" | "lg";
    className?: string;
}

export function WishlistButton({
                                   productId,
                                   productName,
                                   variant = "icon",
                                   size = "default",
                                   className,
                               }: WishlistButtonProps) {
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleToggleWishlist = async () => {
        if (isLoading) return;

        setIsLoading(true);

        // TODO: Integrate with wishlist service
        try {
            await new Promise(resolve => setTimeout(resolve, 300));
            setIsWishlisted(!isWishlisted);
            console.log(isWishlisted ? "Removed from wishlist:" : "Added to wishlist:", { productId, productName });
        } catch (error) {
            console.error("Failed to update wishlist:", error);
        } finally {
            setIsLoading(false);
        }
    };

    if (variant === "icon") {
        const sizeClasses = {
            default: "h-9 w-9",
            sm: "h-8 w-8",
            lg: "h-10 w-10",
        };

        return (
            <Button
                variant="outline"
                size="icon"
                onClick={handleToggleWishlist}
                disabled={isLoading}
                className={cn(sizeClasses[size], className)}
            >
                <Heart
                    className={cn(
                        "h-4 w-4 transition-all",
                        isWishlisted && "fill-red-500 text-red-500"
                    )}
                />
            </Button>
        );
    }

    return (
        <Button
            variant="outline"
            onClick={handleToggleWishlist}
            disabled={isLoading}
            className={cn("gap-2", className)}
        >
            <Heart
                className={cn(
                    "h-4 w-4 transition-all",
                    isWishlisted && "fill-red-500 text-red-500"
                )}
            />
            {isWishlisted ? "Saved to Wishlist" : "Add to Wishlist"}
        </Button>
    );
}