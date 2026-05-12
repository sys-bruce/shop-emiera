"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductFilters } from "@/components/product/ProductFilters";
import { ProductSort } from "@/components/product/ProductSort";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, X, ArrowLeft } from "lucide-react";
import { productService } from "@/services/productService";
import { categories } from "@/lib/constants/categories";
import type { Product } from "@/types/product";

export default function CategoryPage() {
    const params = useParams();
    const router = useRouter();
    const categorySlug = params.category as string;

    // Get category info
    const categoryInfo = Object.values(categories).find(
        (c) => c.slug === categorySlug
    );

    const categoryName = categoryInfo?.name || categorySlug;
    const categoryIcon = categoryInfo?.icon || "👗";

    // State
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [totalProducts, setTotalProducts] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [filters, setFilters] = useState({
        category: categorySlug,
        sortBy: "newest" as string,
    });
    const [sortBy, setSortBy] = useState("newest");

    // Fetch products
    useEffect(() => {
        const fetchProducts = async () => {
            setIsLoading(true);
            try {
                const result = await productService.getProducts({
                    category: categorySlug,
                    sortBy: sortBy as any,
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
        };

        fetchProducts();
    }, [categorySlug, sortBy, currentPage]);

    const handleFilterChange = (newFilters: any) => {
        setFilters({ ...filters, ...newFilters });
    };

    const handleSortChange = (newSortBy: string) => {
        setSortBy(newSortBy);
        setCurrentPage(1);
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // If category is coming soon
    if (categoryInfo?.comingSoon) {
        return (
            <main className="min-h-screen bg-white pt-8 pb-16 flex items-center justify-center">
                <div className="text-center max-w-md mx-auto px-4">
                    <div className="text-8xl mb-6">{categoryIcon}</div>
                    <h1 className="font-serif text-3xl md:text-4xl text-brand-purple-deep mb-3">
                        {categoryName}
                    </h1>
                    <p className="text-gray-500 mb-6">
                        This collection is coming soon! We're working hard to bring you the best styles.
                    </p>
                    <div className="inline-flex items-center gap-2 bg-brand-purple/10 rounded-full px-4 py-2 mb-8">
                        <span className="w-2 h-2 rounded-full bg-brand-purple animate-pulse" />
                        <span className="text-xs uppercase tracking-wider text-brand-purple-dark">
              Coming Soon
            </span>
                    </div>
                    <Button onClick={() => router.back()} variant="outline" className="gap-2">
                        <ArrowLeft className="h-4 w-4" />
                        Go Back
                    </Button>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-white pt-8 pb-16">
            <div className="container mx-auto px-4 md:px-8">
                {/* Header */}
                <ScrollReveal>
                    <div className="text-center mb-8">
                        <div className="text-5xl mb-3">{categoryIcon}</div>
                        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-brand-purple-deep mb-3">
                            {categoryName}
                        </h1>
                        <p className="text-gray-500 text-sm max-w-2xl mx-auto">
                            {categoryInfo?.description || `Explore our collection of beautiful ${categoryName.toLowerCase()}`}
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
                    </Button>

                    <ProductSort onSortChange={handleSortChange} totalProducts={totalProducts} />
                </div>

                {/* Desktop Layout */}
                <div className="flex gap-8">
                    {/* Desktop Filters Sidebar */}
                    <aside className="hidden lg:block w-64 flex-shrink-0">
                        <div className="sticky top-24">
                            <h3 className="font-semibold text-brand-purple-deep mb-4">Filters</h3>
                            <ProductFilters onFilterChange={handleFilterChange} />
                        </div>
                    </aside>

                    {/* Products Section */}
                    <div className="flex-1">
                        {/* Desktop Sort */}
                        <div className="hidden lg:flex justify-end mb-6">
                            <ProductSort onSortChange={handleSortChange} totalProducts={totalProducts} />
                        </div>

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
                                <p className="text-gray-500">
                                    We'll be adding more items to this collection soon!
                                </p>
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