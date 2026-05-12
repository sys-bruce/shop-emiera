"use client";

import Link from "next/link";
import { ShoppingBag, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";

interface EmptyCartProps {
    title?: string;
    description?: string;
    showSuggestions?: boolean;
    className?: string;
}

const suggestions = [
    { name: "Summer Dresses", href: "/shop/dresses", icon: "👗" },
    { name: "Everyday Tops", href: "/shop/tops", icon: "👚" },
    { name: "Co-ord Sets", href: "/shop/sets", icon: "🧥" },
    { name: "Sale Items", href: "/shop?filter=sale", icon: "✨" },
];

export function EmptyCart({
                              title = "Your cart is empty",
                              description = "Looks like you haven't added any items to your cart yet.",
                              showSuggestions = true,
                              className,
                          }: EmptyCartProps) {
    return (
        <div className={cn("text-center py-12 md:py-16", className)}>
            {/* Animated Icon */}
            <div className="relative inline-block mb-6">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-brand-lavender to-brand-purple-light rounded-full flex items-center justify-center animate-float">
                    <ShoppingBag className="h-10 w-10 text-brand-purple-dark" />
                </div>
                <div className="absolute -top-2 -right-2 animate-pulse">
                    <Sparkles className="h-5 w-5 text-brand-gold" />
                </div>
            </div>

            {/* Text Content */}
            <h3 className="font-serif text-2xl text-brand-purple-deep mb-2">
                {title}
            </h3>
            <p className="text-gray-500 text-sm max-w-sm mx-auto mb-8">
                {description}
            </p>

            {/* CTA Button */}
            <Link href="/shop">
                <Button className="bg-brand-purple-dark hover:bg-brand-purple">
                    Start Shopping
                    <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
            </Link>

            {/* Suggestions */}
            {showSuggestions && (
                <div className="mt-10 pt-6 border-t border-gray-100">
                    <p className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-4">
                        You might like
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {suggestions.map((suggestion) => (
                            <Link
                                key={suggestion.name}
                                href={suggestion.href}
                                className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full text-sm text-gray-600 hover:bg-brand-purple/10 hover:text-brand-purple transition-colors"
                            >
                                <span className="text-lg">{suggestion.icon}</span>
                                <span>{suggestion.name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            {/* Instagram Plug */}
            <div className="mt-8 pt-4">
                <p className="text-xs text-gray-400">
                    Need help? DM us on{" "}
                    <a
                        href="https://instagram.com/shop.emiera"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-purple hover:underline"
                    >
                        @shop.emiera
                    </a>
                </p>
            </div>
        </div>
    );
}