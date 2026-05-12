"use client";

import { useEffect, useState } from "react";
import { useParams, notFound } from "next/navigation";
import { ProductDetail } from "@/components/product/ProductDetail";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { productService } from "@/services/productService";
import type { Product } from "@/types/product";

// Mock product detail for development (will be replaced with API data)
const mockProductDetail = {
    id: "1",
    name: "Floral Midi Dress",
    price: 3500,
    comparePrice: null,
    description: "Beautiful floral print midi dress perfect for spring and summer occasions. Made from lightweight breathable fabric that drapes beautifully. Features a flattering V-neckline and adjustable shoulder straps.",
    images: ["👗", "👗", "👗"],
    category: "Dresses",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
        { name: "Purple", value: "purple" },
        { name: "Blue", value: "blue" },
        { name: "Pink", value: "pink" },
    ],
    rating: 4.8,
    reviewCount: 12,
    inStock: true,
    sku: "DRS-001",
    slug: "floral-midi-dress",
};

export default function ProductPage() {
    const params = useParams();
    const slug = params.slug as string;

    const [product, setProduct] = useState<Product | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

    useEffect(() => {
        const fetchProduct = async () => {
            setIsLoading(true);
            try {
                // Fetch product by slug
                const fetchedProduct = await productService.getProductBySlug(slug);

                if (!fetchedProduct) {
                    notFound();
                }

                setProduct(fetchedProduct);

                // Fetch related products
                const related = await productService.getRelatedProducts(
                    fetchedProduct.id,
                    fetchedProduct.category,
                    4
                );
                setRelatedProducts(related);
            } catch (error) {
                console.error("Error fetching product:", error);
                // Use mock data for development
                setProduct(mockProductDetail as any);
                setRelatedProducts([]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProduct();
    }, [slug]);

    if (isLoading) {
        return (
            <main className="min-h-screen bg-white pt-8 pb-16">
                <div className="container mx-auto px-4 md:px-8">
                    <LoadingSkeleton type="product" count={1} />
                </div>
            </main>
        );
    }

    if (!product) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white pt-8 pb-16">
            <ProductDetail product={product} />
            <RelatedProducts products={relatedProducts} currentProductId={product.id} />
        </main>
    );
}