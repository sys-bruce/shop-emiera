"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { navigation, type Navigation } from "@/lib/constants/navigation";
import { categories } from "@/lib/constants/categories";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const mainNavItems = navigation.main;

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black/50 z-[9998] animate-in fade-in duration-200"
                onClick={onClose}
            />

            {/* Menu Panel */}
            <div className="fixed top-0 left-0 bottom-0 w-80 max-w-[85vw] bg-white z-[9999] shadow-xl animate-in slide-in-from-left duration-300">
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-gray-100">
                        <div>
                            <div className="font-sans font-semibold text-sm tracking-[0.2em] text-brand-purple-dark uppercase">
                                Shop Emiera
                            </div>
                            <div className="font-script text-xs text-brand-purple">
                                Everyday slay
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                            aria-label="Close menu"
                        >
                            <X className="h-5 w-5 text-brand-purple-dark" />
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex-1 overflow-y-auto py-4">
                        {mainNavItems.map((item) => (
                            <div key={item.name} className="border-b border-gray-50">
                                {item.comingSoon ? (
                                    <div className="flex items-center justify-between px-4 py-3 opacity-50">
                    <span className="text-gray-500 text-sm tracking-wide uppercase">
                      {item.name}
                    </span>
                                        <span className="text-[9px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                      Coming Soon
                    </span>
                                    </div>
                                ) : (
                                    <Link
                                        href={item.href}
                                        onClick={onClose}
                                        className="flex items-center justify-between px-4 py-3 text-gray-700 hover:text-brand-purple hover:bg-brand-purple/5 transition-colors"
                                    >
                                        <span className="text-sm tracking-wide uppercase">{item.name}</span>
                                        <ChevronRight className="h-4 w-4" />
                                    </Link>
                                )}
                            </div>
                        ))}

                        {/* Categories Section */}
                        <div className="mt-4 pt-2">
                            <div className="px-4 py-2 text-xs tracking-[0.2em] uppercase text-gray-400 font-semibold">
                                Collections
                            </div>
                            {Object.values(categories).map((category) => (
                                <Link
                                    key={category.id}
                                    href={category.comingSoon ? "#" : `/shop/${category.slug}`}
                                    onClick={category.comingSoon ? undefined : onClose}
                                    className={cn(
                                        "flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:text-brand-purple hover:bg-brand-purple/5 transition-colors",
                                        category.comingSoon && "opacity-50 cursor-not-allowed"
                                    )}
                                >
                                    <span className="text-xl">{category.icon}</span>
                                    <span className="text-sm">{category.name}</span>
                                    {category.comingSoon && (
                                        <span className="text-[8px] bg-gray-100 text-gray-500 px-1 ml-auto rounded">
                      Soon
                    </span>
                                    )}
                                </Link>
                            ))}
                        </div>

                        {/* Help & About Links */}
                        <div className="mt-6 pt-4 border-t border-gray-100">
                            <div className="px-4 py-2 text-xs tracking-[0.2em] uppercase text-gray-400 font-semibold">
                                Help
                            </div>
                            {navigation.footer.help.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={onClose}
                                    className="block px-4 py-2 text-sm text-gray-500 hover:text-brand-purple transition-colors"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-4 border-t border-gray-100">
                        <div className="flex justify-center gap-4">
                            <a
                                href={siteConfig.links.instagramShop}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-brand-purple transition-colors"
                            >
                                📸
                            </a>
                            <a
                                href={siteConfig.links.whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-brand-purple transition-colors"
                            >
                                💬
                            </a>
                            <a
                                href={siteConfig.links.instagramFounder}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-brand-purple transition-colors"
                            >
                                👤
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}