"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Heart, Eye } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PriceDisplay } from "@/components/shared/PriceDisplay";
import { RatingStars } from "@/components/shared/RatingStars";
import { WishlistButton } from "@/components/product/WishlistButton";

interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    comparePrice?: number | null;
    image: string;
    slug?: string;
    category?: string;
    isNew?: boolean;
    isSale?: boolean;
    rating?: number;
    reviewCount?: number;
    className?: string;
}

export function ProductCard({
                                id,
                                name,
                                price,
                                comparePrice,
                                image,
                                slug,
                                category,
                                isNew,
                                isSale,
                                rating = 0,
                                reviewCount = 0,
                                className,
                            }: ProductCardProps) {
    const [isHovered, setIsHovered] = useState(false);
    const productSlug = slug || name.toLowerCase().replace(/\s+/g, "-");

    const gradientClasses = [
        "bg-gradient-to-br from-brand-lavender to-brand-purple-light",
        "bg-gradient-to-br from-brand-purple-light to-brand-purple",
        "bg-gradient-to-br from-brand-purple to-brand-purple-dark",
        "bg-gradient-to-br from-brand-purple-dark to-brand-purple-deep",
    ];
    const gradientIndex = parseInt(id) % gradientClasses.length;

    return (
        <div
            className={cn("group relative", className)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Link href={`/product/${productSlug}`}>
                <div className="relative aspect-[3/4] w-full rounded-sm overflow-hidden">
                    {/* Product Image Placeholder */}
                    <div
                        className={cn(
                            "w-full h-full flex items-center justify-center text-5xl transition-transform duration-500 group-hover:scale-105",
                            gradientClasses[gradientIndex]
                        )}
                    >
                        {image}
                    </div>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2">
                        {isNew && (
                            <Badge variant="new" className="text-[10px] px-2 py-0.5">
                                New
                            </Badge>
                        )}
                        {isSale && comparePrice && (
                            <Badge variant="sale" className="text-[10px] px-2 py-0.5">
                                Sale
                            </Badge>
                        )}
                    </div>

                    {/* Quick Actions - Visible on Hover */}
                    <div
                        className={cn(
                            "absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm p-3 flex gap-2 transition-all duration-300",
                            isHovered
                                ? "translate-y-0 opacity-100"
                                : "translate-y-full opacity-0"
                        )}
                    >
                        <Button
                            size="sm"
                            className="flex-1 bg-brand-purple-dark hover:bg-brand-purple text-[10px] tracking-wider h-9"
                            onClick={(e) => {
                                e.preventDefault();
                                // TODO: Add to cart
                                console.log("Add to cart:", id);
                            }}
                        >
                            <ShoppingBag className="h-3 w-3 mr-1" />
                            Add to Cart
                        </Button>
                        <Button
                            size="sm"
                            variant="outline"
                            className="h-9 w-9 p-0"
                            onClick={(e) => {
                                e.preventDefault();
                                // TODO: Quick view
                                console.log("Quick view:", id);
                            }}
                        >
                            <Eye className="h-3.5 w-3.5" />
                        </Button>
                        <WishlistButton productId={id} productName={name} variant="icon" />
                    </div>
                </div>

                {/* Product Info */}
                <div className="mt-3 text-center">
                    {category && (
                        <div className="text-[10px] tracking-[0.15em] uppercase text-brand-purple/60 mb-1">
                            {category}
                        </div>
                    )}
                    <h3 className="font-serif text-base md:text-lg text-brand-purple-deep mb-1 line-clamp-1">
                        {name}
                    </h3>
                    <PriceDisplay price={price} comparePrice={comparePrice} className="justify-center" />
                    {rating > 0 && (
                        <div className="flex justify-center mt-1">
                            <RatingStars rating={rating} totalReviews={reviewCount} size="sm" />
                        </div>
                    )}
                </div>
            </Link>
        </div>
    );
}