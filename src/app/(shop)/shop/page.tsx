"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductFilters } from "@/components/product/ProductFilters";
import { ProductSort } from "@/components/product/ProductSort";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, X } from "lucide-react";
import { productService } from "@/services/productService";
import type { Product } from "@/types/product";

export default function ShopPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // State
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [totalProducts, setTotalProducts] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    // Filter state from URL
    const [filters, setFilters] = useState({
        category: searchParams.get("category") || undefined,
        minPrice: searchParams.get("minPrice") ? parseInt(searchParams.get("minPrice")!) : undefined,
        maxPrice: searchParams.get("maxPrice") ? parseInt(searchParams.get("maxPrice")!) : undefined,
        sizes: searchParams.get("sizes")?.split(",") || undefined,
        colors: searchParams.get("colors")?.split(",") || undefined,
        isNew: searchParams.get("isNew") === "true" ? true : undefined,
        isSale: searchParams.get("isSale") === "true" ? true : undefined,
        inStock: searchParams.get("inStock") === "true" ? true : undefined,
        search: searchParams.get("search") || undefined,
        sortBy: (searchParams.get("sortBy") as any) || "newest",
    });

    // Fetch products
    const fetchProducts = useCallback(async () => {
        setIsLoading(true);
        try {
            const result = await productService.getProducts({
                ...filters,
                page: currentPage,
                limit: 12,
            });
            setProducts(result.products);
            setTotalProducts(result.total);
        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setIsLoading(false);
        }
    }, [filters, currentPage]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // Update URL when filters change
    const updateFilters = (newFilters: any) => {
        const params = new URLSearchParams();

        Object.entries(newFilters).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== "") {
                if (Array.isArray(value) && value.length > 0) {
                    params.set(key, value.join(","));
                } else if (typeof value === "boolean") {
                    params.set(key, value.toString());
                } else if (value !== undefined) {
                    params.set(key, value.toString());
                }
            }
        });

        router.push(`/shop?${params.toString()}`);
        setFilters(newFilters);
        setCurrentPage(1);
    };

    const handleFilterChange = (newFilters: any) => {
        updateFilters({ ...filters, ...newFilters });
    };

    const handleSortChange = (sortBy: string) => {
        updateFilters({ ...filters, sortBy });
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const clearAllFilters = () => {
        updateFilters({
            category: undefined,
            minPrice: undefined,
            maxPrice: undefined,
            sizes: undefined,
            colors: undefined,
            isNew: undefined,
            isSale: undefined,
            inStock: undefined,
            search: undefined,
            sortBy: "newest",
        });
    };

    const hasActiveFilters = Object.values(filters).some(
        (v) => v !== undefined && v !== "" && v !== "newest"
    );

    // Get category title
    const categoryTitle = filters.category
        ? filters.category.charAt(0).toUpperCase() + filters.category.slice(1)
        : "All Products";

    return (
        <main className="min-h-screen bg-white pt-8 pb-16">
            <div className="container mx-auto px-4 md:px-8">
                {/* Header */}
                <ScrollReveal>
                    <div className="text-center mb-8">
                        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-brand-purple-deep mb-3">
                            {categoryTitle}
                        </h1>
                        <p className="text-gray-500 text-sm max-w-2xl mx-auto">
                            Discover our curated collection of stylish pieces designed for the modern woman
                        </p>
                    </div>
                </ScrollReveal>

                {/* Mobile Filter Button */}
                <div className="lg:hidden flex justify-between items-center mb-4">
                    <Button
                        variant="outline"
                        onClick={() => setShowMobileFilters(true)}
                        className="gap-2"
                    >
                        <SlidersHorizontal className="h-4 w-4" />
                        Filters
                        {hasActiveFilters && (
                            <span className="ml-1 bg-brand-purple text-white text-xs rounded-full px-1.5 py-0.5">
                {Object.values(filters).filter(v => v !== undefined && v !== "" && v !== "newest").length}
              </span>
                        )}
                    </Button>

                    <ProductSort onSortChange={handleSortChange} totalProducts={totalProducts} />
                </div>

                {/* Desktop Layout */}
                <div className="flex gap-8">
                    {/* Desktop Filters Sidebar */}
                    <aside className="hidden lg:block w-64 flex-shrink-0">
                        <div className="sticky top-24">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-semibold text-brand-purple-deep">Filters</h3>
                                {hasActiveFilters && (
                                    <button
                                        onClick={clearAllFilters}
                                        className="text-xs text-brand-purple hover:underline"
                                    >
                                        Clear all
                                    </button>
                                )}
                            </div>
                            <ProductFilters onFilterChange={handleFilterChange} />
                        </div>
                    </aside>

                    {/* Products Section */}
                    <div className="flex-1">
                        {/* Desktop Sort */}
                        <div className="hidden lg:flex justify-end mb-6">
                            <ProductSort onSortChange={handleSortChange} totalProducts={totalProducts} />
                        </div>

                        {/* Active Filters */}
                        {hasActiveFilters && (
                            <div className="flex flex-wrap gap-2 mb-6">
                                {filters.category && (
                                    <div className="flex items-center gap-1 bg-gray-100 rounded-full px-3 py-1 text-sm">
                                        <span>Category: {filters.category}</span>
                                        <button
                                            onClick={() => handleFilterChange({ category: undefined })}
                                            className="ml-1 hover:text-red-500"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    </div>
                                )}
                                {filters.sizes?.map((size) => (
                                    <div key={size} className="flex items-center gap-1 bg-gray-100 rounded-full px-3 py-1 text-sm">
                                        <span>Size: {size}</span>
                                        <button
                                            onClick={() => handleFilterChange({ sizes: filters.sizes?.filter(s => s !== size) })}
                                            className="ml-1 hover:text-red-500"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    </div>
                                ))}
                                {(filters.minPrice || filters.maxPrice) && (
                                    <div className="flex items-center gap-1 bg-gray-100 rounded-full px-3 py-1 text-sm">
                    <span>
                      Price: {filters.minPrice ? `KES ${filters.minPrice.toLocaleString()}` : "0"} -
                        {filters.maxPrice ? `KES ${filters.maxPrice.toLocaleString()}` : "∞"}
                    </span>
                                        <button
                                            onClick={() => handleFilterChange({ minPrice: undefined, maxPrice: undefined })}
                                            className="ml-1 hover:text-red-500"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Products Grid */}
                        <ProductGrid products={products} isLoading={isLoading} />

                        {/* Pagination */}
                        {!isLoading && products.length > 0 && totalProducts > 12 && (
                            <div className="flex justify-center gap-2 mt-10">
                                <Button
                                    variant="outline"
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                >
                                    Previous
                                </Button>
                                <span className="flex items-center px-4 text-sm text-gray-600">
                  Page {currentPage} of {Math.ceil(totalProducts / 12)}
                </span>
                                <Button
                                    variant="outline"
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage >= Math.ceil(totalProducts / 12)}
                                >
                                    Next
                                </Button>
                            </div>
                        )}

                        {/* No Results */}
                        {!isLoading && products.length === 0 && (
                            <div className="text-center py-12">
                                <div className="text-6xl mb-4">🔍</div>
                                <h3 className="font-serif text-xl text-brand-purple-deep mb-2">
                                    No products found
                                </h3>
                                <p className="text-gray-500 mb-4">
                                    Try adjusting your filters or search query
                                </p>
                                <Button variant="outline" onClick={clearAllFilters}>
                                    Clear all filters
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Filters Modal */}
            {showMobileFilters && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div className="absolute inset-0 bg-black/50" onClick={() => setShowMobileFilters(false)} />
                    <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-xl overflow-y-auto animate-in slide-in-from-right duration-300">
                        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
                            <h3 className="font-semibold text-brand-purple-deep">Filters</h3>
                            <button onClick={() => setShowMobileFilters(false)} className="p-1">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="p-4">
                            <ProductFilters onFilterChange={(newFilters) => {
                                handleFilterChange(newFilters);
                                setShowMobileFilters(false);
                            }} />
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}