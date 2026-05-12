"use client";

import { useState } from "react";
import { Heart, Share2, Truck, RotateCcw, Shield } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PriceDisplay } from "@/components/shared/PriceDisplay";
import { RatingStars } from "@/components/shared/RatingStars";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductVariants } from "@/components/product/ProductVariants";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { WishlistButton } from "@/components/product/WishlistButton";

interface ProductDetailProps {
    product: {
        id: string;
        name: string;
        price: number;
        comparePrice?: number | null;
        description: string;
        images: string[];
        category: string;
        sizes: string[];
        colors: { name: string; value: string }[];
        rating: number;
        reviewCount: number;
        inStock: boolean;
        sku: string;
    };
}

export function ProductDetail({ product }: ProductDetailProps) {
    const [selectedSize, setSelectedSize] = useState<string>("");
    const [selectedColor, setSelectedColor] = useState<string>("");
    const [quantity, setQuantity] = useState(1);

    return (
        <div className="container mx-auto px-4 md:px-8 py-8 md:py-12">
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
                {/* Product Gallery */}
                <ProductGallery images={product.images} productName={product.name} />

                {/* Product Info */}
                <div className="space-y-6">
                    {/* Category */}
                    <div className="text-xs tracking-[0.2em] uppercase text-brand-purple">
                        {product.category}
                    </div>

                    {/* Title */}
                    <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-brand-purple-deep">
                        {product.name}
                    </h1>

                    {/* Rating */}
                    <div className="flex items-center gap-3">
                        <RatingStars rating={product.rating} totalReviews={product.reviewCount} />
                        <span className="text-sm text-gray-400">|</span>
                        <span className="text-sm text-gray-500">SKU: {product.sku}</span>
                    </div>

                    {/* Price */}
                    <PriceDisplay
                        price={product.price}
                        comparePrice={product.comparePrice}
                        className="text-2xl"
                        priceClassName="text-3xl font-serif"
                    />

                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed">
                        {product.description}
                    </p>

                    <Separator />

                    {/* Color Selection */}
                    {product.colors && product.colors.length > 0 && (
                        <ProductVariants
                            type="color"
                            options={product.colors.map(c => c.name)}
                            selected={selectedColor}
                            onSelect={setSelectedColor}
                            label="Color"
                        />
                    )}

                    {/* Size Selection */}
                    {product.sizes && product.sizes.length > 0 && (
                        <ProductVariants
                            type="size"
                            options={product.sizes}
                            selected={selectedSize}
                            onSelect={setSelectedSize}
                            label="Size"
                        />
                    )}

                    {/* Quantity & Actions */}
                    <div className="flex flex-wrap gap-4 items-center">
                        <QuantitySelector quantity={quantity} onChange={setQuantity} />
                        <AddToCartButton
                            productId={product.id}
                            quantity={quantity}
                            disabled={!product.inStock}
                        />
                        <WishlistButton productId={product.id} productName={product.name} variant="button" />
                        <Button variant="outline" size="icon" className="h-12 w-12">
                            <Share2 className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* Stock Status */}
                    {!product.inStock && (
                        <div className="text-red-500 text-sm">Out of Stock</div>
                    )}

                    {/* Delivery Info */}
                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        <div className="flex items-center gap-3 text-sm">
                            <Truck className="h-5 w-5 text-brand-purple" />
                            <span>Free delivery on orders over KES 5,000</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                            <RotateCcw className="h-5 w-5 text-brand-purple" />
                            <span>14-day return policy</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                            <Shield className="h-5 w-5 text-brand-purple" />
                            <span>Secure checkout with M-Pesa & Card</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Product Details Tabs */}
            <div className="mt-12 md:mt-16">
                <Tabs defaultValue="details" className="w-full">
                    <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 gap-6 bg-transparent">
                        <TabsTrigger
                            value="details"
                            className="data-[state=active]:border-b-2 data-[state=active]:border-brand-purple rounded-none px-0 py-2 text-sm"
                        >
                            Product Details
                        </TabsTrigger>
                        <TabsTrigger
                            value="care"
                            className="data-[state=active]:border-b-2 data-[state=active]:border-brand-purple rounded-none px-0 py-2 text-sm"
                        >
                            Care Instructions
                        </TabsTrigger>
                        <TabsTrigger
                            value="shipping"
                            className="data-[state=active]:border-b-2 data-[state=active]:border-brand-purple rounded-none px-0 py-2 text-sm"
                        >
                            Shipping & Returns
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="details" className="pt-6">
                        <div className="prose max-w-none">
                            <p className="text-gray-600">
                                This {product.name} is crafted with premium quality materials for
                                maximum comfort and style. Perfect for everyday wear or special
                                occasions.
                            </p>
                            <ul className="mt-4 space-y-2 text-gray-600">
                                <li>• Premium quality fabric</li>
                                <li>• True to size fit</li>
                                <li>• Machine washable</li>
                                <li>• Designed in Nairobi</li>
                            </ul>
                        </div>
                    </TabsContent>

                    <TabsContent value="care" className="pt-6">
                        <div className="prose max-w-none">
                            <p className="text-gray-600">
                                To keep your {product.name} looking its best:
                            </p>
                            <ul className="mt-4 space-y-2 text-gray-600">
                                <li>• Machine wash cold with similar colors</li>
                                <li>• Do not bleach</li>
                                <li>• Tumble dry low</li>
                                <li>• Iron on low heat if needed</li>
                            </ul>
                        </div>
                    </TabsContent>

                    <TabsContent value="shipping" className="pt-6">
                        <div className="prose max-w-none">
                            <p className="text-gray-600">
                                <strong>Delivery:</strong> We deliver within Nairobi and surrounding
                                areas. Delivery takes 2-5 business days.
                            </p>
                            <p className="text-gray-600 mt-4">
                                <strong>Returns:</strong> Not satisfied? We offer 14-day returns on
                                unworn items with tags attached.
                            </p>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}