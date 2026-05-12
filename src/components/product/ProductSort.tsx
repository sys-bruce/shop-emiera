"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface SortOption {
    id: string;
    label: string;
    value: string;
}

const sortOptions: SortOption[] = [
    { id: "newest", label: "Newest First", value: "newest" },
    { id: "price_asc", label: "Price: Low to High", value: "price_asc" },
    { id: "price_desc", label: "Price: High to Low", value: "price_desc" },
    { id: "popular", label: "Most Popular", value: "popular" },
    { id: "rating", label: "Top Rated", value: "rating" },
];

interface ProductSortProps {
    onSortChange: (value: string) => void;
    totalProducts?: number;
    className?: string;
}

export function ProductSort({ onSortChange, totalProducts, className }: ProductSortProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedSort, setSelectedSort] = useState<SortOption>(sortOptions[0]);

    const handleSelect = (option: SortOption) => {
        setSelectedSort(option);
        onSortChange(option.value);
        setIsOpen(false);
    };

    return (
        <div className={cn("flex items-center justify-between flex-wrap gap-3", className)}>
            {totalProducts !== undefined && (
                <div className="text-sm text-gray-500">
                    {totalProducts} products
                </div>
            )}

            <div className="relative">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex items-center gap-2 text-sm text-gray-600 hover:text-brand-purple transition-colors"
                >
                    <span>Sort by: <span className="font-medium">{selectedSort.label}</span></span>
                    <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
                </button>

                {isOpen && (
                    <>
                        <div
                            className="fixed inset-0 z-10"
                            onClick={() => setIsOpen(false)}
                        />
                        <div className="absolute right-0 top-full mt-2 w-48 bg-white shadow-lg rounded-lg border border-gray-100 z-20 py-1 animate-fade-up">
                            {sortOptions.map((option) => (
                                <button
                                    key={option.id}
                                    onClick={() => handleSelect(option)}
                                    className={cn(
                                        "w-full text-left px-4 py-2 text-sm hover:bg-brand-purple/5 transition-colors",
                                        selectedSort.id === option.id
                                            ? "text-brand-purple font-medium"
                                            : "text-gray-600"
                                    )}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}