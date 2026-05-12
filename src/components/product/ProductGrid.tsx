"use client";

import { ProductCard } from "@/components/product/ProductCard";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { EmptyState } from "@/components/shared/EmptyState";

interface Product {
    id: string;
    name: string;
    price: number;
    comparePrice?: number | null;
    image: string;
    slug?: string;
    category?: string;
    isNew?: boolean;
    isSale?: boolean;
    rating?: number;
    reviewCount?: number;
}

interface ProductGridProps {
    products: Product[];
    isLoading?: boolean;
    columns?: 2 | 3 | 4;
    className?: string;
}

export function ProductGrid({
                                products,
                                isLoading = false,
                                columns = 4,
                                className,
                            }: ProductGridProps) {
    const columnsClasses = {
        2: "grid-cols-1 sm:grid-cols-2",
        3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
    };

    if (isLoading) {
        return <LoadingSkeleton type="product" count={8} className={className} />;
    }

    if (products.length === 0) {
        return (
            <EmptyState
                title="No products found"
                description="Try adjusting your filters or search query"
                icon="🔍"
            />
        );
    }

    return (
        <div className={cn("grid gap-4 md:gap-6", columnsClasses[columns], className)}>
            {products.map((product) => (
                <ProductCard key={product.id} {...product} />
            ))}
        </div>
    );
}