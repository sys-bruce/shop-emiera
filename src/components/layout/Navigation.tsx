"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { navigation } from "@/lib/constants/navigation";
import { categories } from "@/lib/constants/categories";

interface NavItemProps {
    name: string;
    href: string;
    comingSoon?: boolean;
    hasDropdown?: boolean;
    children?: React.ReactNode;
}

function NavItem({ name, href, comingSoon, hasDropdown, children }: NavItemProps) {
    const [isOpen, setIsOpen] = useState(false);

    if (comingSoon) {
        return (
            <div className="relative group">
        <span className="text-sm tracking-[0.15em] uppercase text-gray-400 cursor-not-allowed flex items-center gap-1">
          {name}
            <span className="text-[9px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
            Soon
          </span>
        </span>
            </div>
        );
    }

    if (hasDropdown) {
        return (
            <div
                className="relative group"
                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
            >
                <button
                    className={cn(
                        "text-sm tracking-[0.15em] uppercase text-foreground hover:text-brand-purple transition-colors flex items-center gap-1"
                    )}
                >
                    {name}
                    <ChevronDown className={cn("h-3 w-3 transition-transform", isOpen && "rotate-180")} />
                </button>

                {/* Dropdown Menu */}
                {isOpen && (
                    <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-lg rounded-lg border border-brand-purple/10 py-2 animate-fade-up">
                        {children}
                    </div>
                )}
            </div>
        );
    }

    return (
        <Link
            href={href}
            className="text-sm tracking-[0.15em] uppercase text-foreground hover:text-brand-purple transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-brand-purple after:transition-all after:duration-300 hover:after:w-full"
        >
            {name}
        </Link>
    );
}

export function Navigation() {
    const mainNavItems = navigation.main;

    return (
        <nav className="flex items-center justify-center gap-6">
            {mainNavItems.map((item) => (
                <NavItem
                    key={item.name}
                    name={item.name}
                    href={item.href}
                    comingSoon={item.comingSoon}
                    hasDropdown={item.name === "Collections"}
                >
                    <div className="py-2">
                        {Object.values(categories).map((category) => (
                            <Link
                                key={category.id}
                                href={category.comingSoon ? "#" : `/shop/${category.slug}`}
                                className={cn(
                                    "block px-4 py-2 text-sm text-gray-600 hover:text-brand-purple hover:bg-brand-purple/5 transition-colors",
                                    category.comingSoon && "opacity-50 cursor-not-allowed"
                                )}
                            >
                                <div className="flex items-center gap-2">
                                    <span className="text-lg">{category.icon}</span>
                                    <span>{category.name}</span>
                                    {category.comingSoon && (
                                        <span className="text-[8px] bg-gray-100 text-gray-500 px-1 rounded">
                      Soon
                    </span>
                                    )}
                                </div>
                            </Link>
                        ))}
                    </div>
                </NavItem>
            ))}
        </nav>
    );
}