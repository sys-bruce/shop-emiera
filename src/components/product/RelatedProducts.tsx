"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ProductCard } from "@/components/product/ProductCard";

interface RelatedProduct {
    id: string;
    name: string;
    price: number;
    comparePrice?: number | null;
    image: string;
    slug?: string;
    category?: string;
}

interface RelatedProductsProps {
    products: RelatedProduct[];
    currentProductId: string;
    title?: string;
}

// Mock related products
const mockRelatedProducts: RelatedProduct[] = [
    {
        id: "rel1",
        name: "Silk Midi Dress",
        price: 4500,
        comparePrice: null,
        image: "👗",
        category: "Dresses",
    },
    {
        id: "rel2",
        name: "Linen Blazer",
        price: 5800,
        comparePrice: 7200,
        image: "🧥",
        category: "Sets",
    },
    {
        id: "rel3",
        name: "Wide Leg Pants",
        price: 3200,
        comparePrice: null,
        image: "👖",
        category: "Bottoms",
    },
    {
        id: "rel4",
        name: "Silk Camisole",
        price: 1800,
        comparePrice: 2500,
        image: "👚",
        category: "Tops",
    },
];

export function RelatedProducts({
                                    products = mockRelatedProducts,
                                    currentProductId,
                                    title = "You May Also Like",
                                }: RelatedProductsProps) {
    // Filter out current product
    const relatedProducts = products.filter((p) => p.id !== currentProductId);

    if (relatedProducts.length === 0) return null;

    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4 md:px-8">
                <ScrollReveal>
                    <h2 className="font-serif text-2xl md:text-3xl text-center text-brand-purple-deep mb-10">
                        {title}
                    </h2>
                </ScrollReveal>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {relatedProducts.map((product, index) => (
                        <ScrollReveal key={product.id} delay={index * 100}>
                            <ProductCard {...product} />
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}