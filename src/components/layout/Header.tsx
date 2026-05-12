"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, Search, ShoppingBag, Heart, User } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Navigation } from "@/components/layout/Navigation";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants/site";

interface HeaderProps {
    className?: string;
}

export function Header({ className }: HeaderProps) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [cartItemCount, setCartItemCount] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Mock cart count - will be replaced with actual cart store
    useEffect(() => {
        setCartItemCount(3);
    }, []);

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                    isScrolled
                        ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
                        : "bg-transparent py-5",
                    className
                )}
            >
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex items-center justify-between gap-4">
                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="lg:hidden text-brand-purple-dark hover:text-brand-purple transition-colors"
                            aria-label="Menu"
                        >
                            <Menu className="h-5 w-5" />
                        </button>

                        {/* Logo */}
                        <Link href="/" className="flex-shrink-0 group">
                            <div className="flex items-center gap-2">
                                {/* Hanger Icon SVG */}
                                <svg
                                    className="h-8 w-8 text-brand-purple-dark group-hover:text-brand-purple transition-colors"
                                    viewBox="0 0 60 60"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M30 18 C30 18 30 12 35 10 C40 8 42 12 40 16 C38 18 35 18 32 20"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        fill="none"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M30 20 L8 44 Q6 47 10 48 L50 48 Q54 47 52 44 Z"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        fill="none"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <line
                                        x1="30"
                                        y1="20"
                                        x2="30"
                                        y2="28"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="hidden sm:block">
                                    <div className="font-sans font-semibold text-sm tracking-[0.2em] text-brand-purple-dark uppercase">
                                        Shop Emiera
                                    </div>
                                    <div className="font-script text-xs text-brand-purple">
                                        Everyday slay
                                    </div>
                                </div>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:block flex-1">
                            <Navigation />
                        </div>

                        {/* Icons */}
                        <div className="flex items-center gap-1 sm:gap-3">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="text-brand-purple-dark hover:text-brand-purple hover:bg-brand-purple/10"
                                aria-label="Search"
                            >
                                <Search className="h-4 w-4 sm:h-5 sm:w-5" />
                            </Button>

                            <Button
                                variant="ghost"
                                size="icon"
                                className="text-brand-purple-dark hover:text-brand-purple hover:bg-brand-purple/10"
                                aria-label="Wishlist"
                            >
                                <Heart className="h-4 w-4 sm:h-5 sm:w-5" />
                            </Button>

                            <Button
                                variant="ghost"
                                size="icon"
                                className="text-brand-purple-dark hover:text-brand-purple hover:bg-brand-purple/10 relative"
                                aria-label="Account"
                            >
                                <User className="h-4 w-4 sm:h-5 sm:w-5" />
                            </Button>

                            <Button
                                variant="ghost"
                                size="icon"
                                className="text-brand-purple-dark hover:text-brand-purple hover:bg-brand-purple/10 relative"
                                aria-label="Cart"
                            >
                                <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" />
                                {cartItemCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-brand-purple text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

            {/* Spacer to prevent content from hiding under fixed header */}
            <div className={cn("h-[72px]", isScrolled ? "h-[64px]" : "h-[72px]")} />
        </>
    );
}