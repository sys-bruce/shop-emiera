"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/EmptyState";
import { useWishlistStore } from "@/stores/wishlistStore";
import { showSuccessToast } from "@/stores/uiStore";

// Mock wishlist data
const mockWishlistItems = [
    {
        id: "1",
        productId: "prod1",
        name: "Floral Midi Dress",
        price: 3500,
        comparePrice: null,
        image: "👗",
        slug: "floral-midi-dress",
        category: "Dresses",
        addedAt: Date.now(),
    },
    {
        id: "2",
        productId: "prod2",
        name: "Silk Blouse",
        price: 2200,
        comparePrice: 3200,
        image: "👔",
        slug: "silk-blouse",
        category: "Tops",
        addedAt: Date.now(),
    },
    {
        id: "3",
        productId: "prod3",
        name: "High Waist Trousers",
        price: 2800,
        comparePrice: null,
        image: "👖",
        slug: "high-waist-trousers",
        category: "Bottoms",
        addedAt: Date.now(),
    },
];

export default function WishlistPage() {
    const [wishlistItems, setWishlistItems] = useState(mockWishlistItems);
    const [isLoading, setIsLoading] = useState(false);

    const handleRemoveFromWishlist = (productId: string, productName: string) => {
        setWishlistItems((prev) => prev.filter((item) => item.productId !== productId));
        showSuccessToast(`${productName} removed from wishlist`);
    };

    const handleAddAllToCart = () => {
        setIsLoading(true);
        // Simulate adding all to cart
        setTimeout(() => {
            setIsLoading(false);
            showSuccessToast(`${wishlistItems.length} items added to cart`);
        }, 500);
    };

    const handleMoveToCart = (productId: string, productName: string) => {
        showSuccessToast(`${productName} added to cart`);
        // Optionally remove from wishlist
        // handleRemoveFromWishlist(productId, productName);
    };

    if (wishlistItems.length === 0) {
        return (
            <main className="min-h-screen bg-white pt-8 pb-16">
                <div className="container mx-auto px-4 md:px-8">
                    <ScrollReveal>
                        <h1 className="font-serif text-3xl md:text-4xl text-center text-brand-purple-deep mb-8">
                            My Wishlist
                        </h1>
                    </ScrollReveal>
                    <EmptyState
                        title="Your wishlist is empty"
                        description="Save your favorite items here for later"
                        icon="🤍"
                        actionLabel="Start Shopping"
                        onAction={() => (window.location.href = "/shop")}
                    />
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-white pt-8 pb-16">
            <div className="container mx-auto px-4 md:px-8">
                <ScrollReveal>
                    <div className="text-center mb-8">
                        <h1 className="font-serif text-3xl md:text-4xl text-brand-purple-deep mb-3">
                            My Wishlist
                        </h1>
                        <p className="text-gray-500 text-sm">
                            You have {wishlistItems.length} item{wishlistItems.length !== 1 ? "s" : ""} saved
                        </p>
                    </div>
                </ScrollReveal>

                {/* Add All to Cart Button */}
                {wishlistItems.length > 1 && (
                    <div className="flex justify-end mb-6">
                        <Button
                            onClick={handleAddAllToCart}
                            disabled={isLoading}
                            className="gap-2"
                        >
                            <ShoppingBag className="h-4 w-4" />
                            {isLoading ? "Adding..." : "Add All to Cart"}
                        </Button>
                    </div>
                )}

                {/* Wishlist Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                    {wishlistItems.map((item, index) => (
                        <ScrollReveal key={item.id} delay={index * 50}>
                            <div className="group relative">
                                <ProductCard
                                    id={item.productId}
                                    name={item.name}
                                    price={item.price}
                                    comparePrice={item.comparePrice}
                                    image={item.image}
                                    slug={item.slug}
                                    category={item.category}
                                />

                                {/* Wishlist Action Buttons */}
                                <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <button
                                        onClick={() => handleMoveToCart(item.productId, item.name)}
                                        className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-brand-purple hover:text-white transition-colors"
                                        title="Move to Cart"
                                    >
                                        <ShoppingBag className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                        onClick={() => handleRemoveFromWishlist(item.productId, item.name)}
                                        className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"
                                        title="Remove from Wishlist"
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>

                {/* Continue Shopping */}
                <div className="text-center mt-12">
                    <Link href="/shop">
                        <Button variant="outline" className="gap-2">
                            Continue Shopping
                            <ArrowRight className="h-4 w-4" />
                        </Button>
                    </Link>
                </div>

                {/* Share Wishlist Section */}
                <div className="mt-12 pt-8 border-t border-gray-100 text-center">
                    <p className="text-sm text-gray-500 mb-3">Share your wishlist</p>
                    <div className="flex justify-center gap-3">
                        <button className="w-10 h-10 rounded-full bg-[#E4405F] text-white flex items-center justify-center text-lg">
                            📸
                        </button>
                        <button className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center text-lg">
                            💬
                        </button>
                        <button className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center text-lg">
                            f
                        </button>
                        <button className="w-10 h-10 rounded-full bg-[#1DA1F2] text-white flex items-center justify-center text-lg">
                            🐦
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}