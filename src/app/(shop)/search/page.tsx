"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Search, X, ArrowLeft } from "lucide-react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { productService } from "@/services/productService";
import type { Product } from "@/types/product";

function SearchContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const query = searchParams.get("q") || "";

    const [searchQuery, setSearchQuery] = useState(query);
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [recentSearches, setRecentSearches] = useState<string[]>([]);

    // Load recent searches from localStorage
    useEffect(() => {
        const saved = localStorage.getItem("recentSearches");
        if (saved) {
            setRecentSearches(JSON.parse(saved));
        }
    }, []);

    // Save recent search
    const saveRecentSearch = (term: string) => {
        if (!term.trim()) return;
        const updated = [term, ...recentSearches.filter(s => s !== term)].slice(0, 5);
        setRecentSearches(updated);
        localStorage.setItem("recentSearches", JSON.stringify(updated));
    };

    // Perform search
    useEffect(() => {
        const performSearch = async () => {
            if (!query) {
                setProducts([]);
                return;
            }

            setIsLoading(true);
            try {
                const result = await productService.searchProducts(query, 24);
                setProducts(result);
            } catch (error) {
                console.error("Search error:", error);
                setProducts([]);
            } finally {
                setIsLoading(false);
            }
        };

        performSearch();
    }, [query]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;

        saveRecentSearch(searchQuery.trim());
        router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    };

    const handleClearSearch = () => {
        setSearchQuery("");
        router.push("/search");
    };

    const handleRecentSearchClick = (term: string) => {
        setSearchQuery(term);
        router.push(`/search?q=${encodeURIComponent(term)}`);
    };

    const clearRecentSearches = () => {
        setRecentSearches([]);
        localStorage.removeItem("recentSearches");
    };

    return (
        <main className="min-h-screen bg-white py-8 md:py-12">
            <div className="container mx-auto px-4">
                {/* Search Header */}
                <ScrollReveal>
                    <div className="mb-8">
                        <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-purple mb-4">
                            <ArrowLeft className="h-4 w-4" />
                            Back to Shop
                        </Link>
                        <h1 className="font-serif text-2xl md:text-3xl text-brand-purple-deep">Search</h1>
                    </div>
                </ScrollReveal>

                {/* Search Form */}
                <ScrollReveal delay={100}>
                    <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input
                                type="text"
                                placeholder="Search for dresses, tops, sets..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-12 pr-12 h-12 text-base"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={handleClearSearch}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            )}
                        </div>
                    </form>
                </ScrollReveal>

                {/* Recent Searches */}
                {!query && recentSearches.length > 0 && (
                    <ScrollReveal delay={150}>
                        <div className="max-w-2xl mx-auto mb-8">
                            <div className="flex justify-between items-center mb-3">
                                <h3 className="text-sm font-medium text-gray-700">Recent Searches</h3>
                                <button
                                    onClick={clearRecentSearches}
                                    className="text-xs text-gray-400 hover:text-gray-600"
                                >
                                    Clear
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {recentSearches.map((term) => (
                                    <button
                                        key={term}
                                        onClick={() => handleRecentSearchClick(term)}
                                        className="px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-600 hover:bg-brand-purple/10 hover:text-brand-purple transition-colors"
                                    >
                                        {term}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>
                )}

                {/* Search Results */}
                {query && (
                    <>
                        <ScrollReveal delay={150}>
                            <div className="mb-6">
                                <p className="text-gray-500">
                                    {isLoading ? "Searching..." : `Found ${products.length} result${products.length !== 1 ? "s" : ""} for "${query}"`}
                                </p>
                            </div>
                        </ScrollReveal>

                        <ProductGrid products={products} isLoading={isLoading} />

                        {!isLoading && products.length === 0 && (
                            <ScrollReveal>
                                <div className="text-center py-12">
                                    <div className="text-6xl mb-4">🔍</div>
                                    <h3 className="font-serif text-xl text-brand-purple-deep mb-2">
                                        No products found
                                    </h3>
                                    <p className="text-gray-500 mb-6">
                                        We couldn't find any matches for "{query}"
                                    </p>
                                    <div className="space-y-2">
                                        <p className="text-sm text-gray-400">Try:</p>
                                        <ul className="text-sm text-gray-500 space-y-1">
                                            <li>• Checking your spelling</li>
                                            <li>• Using more general terms</li>
                                            <li>• Browsing our collections</li>
                                        </ul>
                                        <div className="mt-6">
                                            <Link href="/shop">
                                                <Button variant="outline">Browse All Products</Button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </ScrollReveal>
                        )}
                    </>
                )}

                {/* Popular Searches (when no query) */}
                {!query && (
                    <ScrollReveal delay={200}>
                        <div className="max-w-2xl mx-auto">
                            <h3 className="text-sm font-medium text-gray-700 mb-3">Popular Searches</h3>
                            <div className="flex flex-wrap gap-2">
                                {["Dresses", "Tops", "Sets", "Maxi Dress", "Crop Top", "Blazer", "Trousers", "Skirt"].map((term) => (
                                    <button
                                        key={term}
                                        onClick={() => handleRecentSearchClick(term.toLowerCase())}
                                        className="px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-600 hover:bg-brand-purple/10 hover:text-brand-purple transition-colors"
                                    >
                                        {term}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>
                )}
            </div>
        </main>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-white py-12 flex justify-center items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-purple" />
            </div>
        }>
            <SearchContent />
        </Suspense>
    );
}