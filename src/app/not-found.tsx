"use client";

import Link from "next/link";
import { Home, ShoppingBag, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function NotFound() {
    return (
        <div className="min-h-[calc(100vh-400px)] flex items-center justify-center px-4 py-16">
            <div className="text-center max-w-md mx-auto">
                <ScrollReveal>
                    {/* Animated 404 */}
                    <div className="relative mb-8">
                        <div className="text-8xl md:text-9xl font-serif text-brand-purple/20 font-bold">
                            404
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-6xl md:text-7xl animate-float">🔍</div>
                        </div>
                    </div>

                    {/* Title */}
                    <h1 className="font-serif text-2xl md:text-3xl text-brand-purple-deep mb-3">
                        Page Not Found
                    </h1>

                    {/* Description */}
                    <p className="text-gray-500 text-sm mb-8">
                        Oops! The page you're looking for doesn't exist or has been moved.
                        Let's get you back on track.
                    </p>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/">
                            <Button className="bg-brand-purple-dark hover:bg-brand-purple gap-2">
                                <Home className="h-4 w-4" />
                                Back to Home
                            </Button>
                        </Link>
                        <Link href="/shop">
                            <Button variant="outline" className="gap-2">
                                <ShoppingBag className="h-4 w-4" />
                                Browse Products
                            </Button>
                        </Link>
                    </div>

                    {/* Help Text */}
                    <div className="mt-8 pt-6 border-t border-gray-100">
                        <p className="text-xs text-gray-400">
                            Need help?{" "}
                            <a
                                href="https://instagram.com/shop.emiera"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-brand-purple hover:underline"
                            >
                                Contact Support
                            </a>
                        </p>
                    </div>

                    {/* Suggested Links */}
                    <div className="mt-6 flex flex-wrap gap-3 justify-center">
                        <Link href="/shop/dresses" className="text-xs text-gray-400 hover:text-brand-purple">
                            Dresses
                        </Link>
                        <span className="text-gray-300">•</span>
                        <Link href="/shop/tops" className="text-xs text-gray-400 hover:text-brand-purple">
                            Tops
                        </Link>
                        <span className="text-gray-300">•</span>
                        <Link href="/shop/sets" className="text-xs text-gray-400 hover:text-brand-purple">
                            Sets
                        </Link>
                        <span className="text-gray-300">•</span>
                        <Link href="/about" className="text-xs text-gray-400 hover:text-brand-purple">
                            About Us
                        </Link>
                    </div>
                </ScrollReveal>
            </div>
        </div>
    );
}