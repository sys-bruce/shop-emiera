"use client";

import { useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface FilterOptions {
    categories: string[];
    sizes: string[];
    colors: string[];
    priceRange: [number, number];
}

interface ProductFiltersProps {
    onFilterChange: (filters: any) => void;
    className?: string;
}

const categories = [
    { id: "dresses", label: "Dresses", count: 24 },
    { id: "tops", label: "Tops & Blouses", count: 18 },
    { id: "bottoms", label: "Bottoms", count: 15 },
    { id: "sets", label: "Sets & Co-ords", count: 9 },
    { id: "accessories", label: "Accessories", count: 12, comingSoon: true },
];

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
const colors = [
    { name: "Purple", value: "purple", bg: "bg-purple-600" },
    { name: "Black", value: "black", bg: "bg-black" },
    { name: "White", value: "white", bg: "bg-white border border-gray-300" },
    { name: "Blue", value: "blue", bg: "bg-blue-600" },
    { name: "Green", value: "green", bg: "bg-green-600" },
    { name: "Red", value: "red", bg: "bg-red-600" },
    { name: "Beige", value: "beige", bg: "bg-amber-100" },
    { name: "Gold", value: "gold", bg: "bg-yellow-500" },
];

export function ProductFilters({ onFilterChange, className }: ProductFiltersProps) {
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [selectedColors, setSelectedColors] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const handleCategoryChange = (categoryId: string) => {
        setSelectedCategories((prev) =>
            prev.includes(categoryId)
                ? prev.filter((c) => c !== categoryId)
                : [...prev, categoryId]
        );
    };

    const handleSizeChange = (size: string) => {
        setSelectedSizes((prev) =>
            prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
        );
    };

    const handleColorChange = (color: string) => {
        setSelectedColors((prev) =>
            prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
        );
    };

    const handleClearAll = () => {
        setSelectedCategories([]);
        setSelectedSizes([]);
        setSelectedColors([]);
        setPriceRange([0, 10000]);
        onFilterChange({
            categories: [],
            sizes: [],
            colors: [],
            priceRange: [0, 10000],
        });
    };

    const applyFilters = () => {
        onFilterChange({
            categories: selectedCategories,
            sizes: selectedSizes,
            colors: selectedColors,
            priceRange,
        });
    };

    const hasActiveFilters =
        selectedCategories.length > 0 ||
        selectedSizes.length > 0 ||
        selectedColors.length > 0 ||
        priceRange[0] > 0 ||
        priceRange[1] < 10000;

    return (
        <>
            {/* Mobile Filter Button */}
            <div className="lg:hidden mb-4">
                <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => setIsMobileOpen(true)}
                >
                    Filters
                    {hasActiveFilters && (
                        <span className="ml-2 bg-brand-purple text-white text-xs rounded-full px-2 py-0.5">
              {selectedCategories.length + selectedSizes.length + selectedColors.length}
            </span>
                    )}
                </Button>
            </div>

            {/* Filter Panel */}
            <div
                className={cn(
                    "lg:block",
                    isMobileOpen
                        ? "fixed inset-0 z-50 bg-white overflow-y-auto p-4"
                        : "hidden",
                    className
                )}
            >
                {isMobileOpen && (
                    <div className="flex justify-between items-center mb-4 pb-4 border-b">
                        <h3 className="font-serif text-xl text-brand-purple-deep">Filters</h3>
                        <button
                            onClick={() => setIsMobileOpen(false)}
                            className="p-2 rounded-full hover:bg-gray-100"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                )}

                <Accordion type="multiple" defaultValue={["categories", "price"]} className="space-y-4">
                    {/* Categories */}
                    <AccordionItem value="categories">
                        <AccordionTrigger className="text-sm font-semibold text-brand-purple-deep">
                            Categories
                        </AccordionTrigger>
                        <AccordionContent className="space-y-2 pt-2">
                            {categories.map((category) => (
                                <label
                                    key={category.id}
                                    className={cn(
                                        "flex items-center justify-between cursor-pointer py-1",
                                        category.comingSoon && "opacity-50 cursor-not-allowed"
                                    )}
                                >
                                    <div className="flex items-center gap-2">
                                        <Checkbox
                                            checked={selectedCategories.includes(category.id)}
                                            onCheckedChange={() => !category.comingSoon && handleCategoryChange(category.id)}
                                            disabled={category.comingSoon}
                                        />
                                        <span className="text-sm">{category.label}</span>
                                    </div>
                                    <span className="text-xs text-gray-400">{category.count}</span>
                                </label>
                            ))}
                        </AccordionContent>
                    </AccordionItem>

                    {/* Price Range */}
                    <AccordionItem value="price">
                        <AccordionTrigger className="text-sm font-semibold text-brand-purple-deep">
                            Price Range
                        </AccordionTrigger>
                        <AccordionContent className="pt-4">
                            <Slider
                                min={0}
                                max={10000}
                                step={500}
                                value={priceRange}
                                onValueChange={(value) => setPriceRange(value as [number, number])}
                                className="mb-4"
                            />
                            <div className="flex justify-between text-sm">
                                <span>KES {priceRange[0].toLocaleString()}</span>
                                <span>KES {priceRange[1].toLocaleString()}</span>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    {/* Sizes */}
                    <AccordionItem value="sizes">
                        <AccordionTrigger className="text-sm font-semibold text-brand-purple-deep">
                            Sizes
                        </AccordionTrigger>
                        <AccordionContent>
                            <div className="grid grid-cols-3 gap-2 pt-2">
                                {sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => handleSizeChange(size)}
                                        className={cn(
                                            "py-2 text-sm border rounded-md transition-all",
                                            selectedSizes.includes(size)
                                                ? "border-brand-purple bg-brand-purple text-white"
                                                : "border-gray-300 hover:border-brand-purple"
                                        )}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    {/* Colors */}
                    <AccordionItem value="colors">
                        <AccordionTrigger className="text-sm font-semibold text-brand-purple-deep">
                            Colors
                        </AccordionTrigger>
                        <AccordionContent>
                            <div className="grid grid-cols-4 gap-3 pt-2">
                                {colors.map((color) => (
                                    <button
                                        key={color.value}
                                        onClick={() => handleColorChange(color.value)}
                                        className={cn(
                                            "w-8 h-8 rounded-full border-2 transition-all",
                                            color.bg,
                                            selectedColors.includes(color.value)
                                                ? "border-brand-purple ring-2 ring-brand-purple/30 scale-110"
                                                : "border-gray-300"
                                        )}
                                        title={color.name}
                                    />
                                ))}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>

                {hasActiveFilters && (
                    <div className="mt-6 pt-4 border-t">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleClearAll}
                            className="w-full"
                        >
                            Clear All Filters
                        </Button>
                    </div>
                )}

                {isMobileOpen && (
                    <div className="sticky bottom-0 mt-6 pt-4 border-t bg-white">
                        <Button onClick={applyFilters} className="w-full">
                            Apply Filters
                        </Button>
                    </div>
                )}
            </div>

            {/* Desktop Apply Button */}
            {!isMobileOpen && hasActiveFilters && (
                <div className="mt-4 pt-4 border-t">
                    <Button onClick={applyFilters} size="sm" className="w-full">
                        Apply Filters
                    </Button>
                </div>
            )}
        </>
    );
}