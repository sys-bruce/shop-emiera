"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ProductCard } from "@/components/product/ProductCard";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// Mock product data - will be replaced with actual API
const products = {
    all: [
        { id: "1", name: "Floral Midi Dress", price: 3500, comparePrice: null, image: "👗", category: "dresses", isNew: true, isSale: false, rating: 4.8 },
        { id: "2", name: "Linen Crop Top", price: 1200, comparePrice: 1800, image: "👚", category: "tops", isNew: false, isSale: true, rating: 4.5 },
        { id: "3", name: "Chic Co-ord Set", price: 5200, comparePrice: null, image: "🧥", category: "sets", isNew: true, isSale: false, rating: 4.9 },
        { id: "4", name: "High Waist Trousers", price: 2800, comparePrice: null, image: "👖", category: "bottoms", isNew: false, isSale: false, rating: 4.6 },
        { id: "5", name: "Silk Blouse", price: 2200, comparePrice: 3200, image: "👔", category: "tops", isNew: false, isSale: true, rating: 4.7 },
        { id: "6", name: "Maxi Sundress", price: 4200, comparePrice: null, image: "👗", category: "dresses", isNew: true, isSale: false, rating: 4.8 },
        { id: "7", name: "Pleated Skirt", price: 1900, comparePrice: null, image: "👗", category: "bottoms", isNew: false, isSale: false, rating: 4.4 },
        { id: "8", name: "Blazer Set", price: 6800, comparePrice: 8500, image: "🧥", category: "sets", isNew: false, isSale: true, rating: 4.9 },
    ],
    dresses: [],
    tops: [],
    bottoms: [],
    sets: [],
};

// Filter products by category
products.dresses = products.all.filter(p => p.category === "dresses");
products.tops = products.all.filter(p => p.category === "tops");
products.bottoms = products.all.filter(p => p.category === "bottoms");
products.sets = products.all.filter(p => p.category === "sets");

type ProductCategory = "all" | "dresses" | "tops" | "bottoms" | "sets";

export function FeaturedProducts() {
    const [activeTab, setActiveTab] = useState<ProductCategory>("all");

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4 md:px-8">
                <ScrollReveal>
                    <div className="text-center mb-12">
            <span className="text-xs tracking-[0.3em] uppercase text-brand-purple block mb-3">
              Featured
            </span>
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-brand-purple-deep">
                            Latest <em className="text-brand-purple not-italic">Arrivals</em>
                        </h2>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={100}>
                    <Tabs
                        defaultValue="all"
                        value={activeTab}
                        onValueChange={(v) => setActiveTab(v as ProductCategory)}
                        className="w-full"
                    >
                        <div className="flex justify-center mb-10">
                            <TabsList className="bg-transparent border-b border-brand-purple/20 rounded-none h-auto p-0 gap-6 md:gap-8">
                                <TabsTrigger
                                    value="all"
                                    className="data-[state=active]:text-brand-purple-dark data-[state=active]:border-b-2 data-[state=active]:border-brand-purple-dark rounded-none px-2 py-2 text-xs md:text-sm tracking-[0.2em] uppercase"
                                >
                                    All
                                </TabsTrigger>
                                <TabsTrigger
                                    value="dresses"
                                    className="data-[state=active]:text-brand-purple-dark data-[state=active]:border-b-2 data-[state=active]:border-brand-purple-dark rounded-none px-2 py-2 text-xs md:text-sm tracking-[0.2em] uppercase"
                                >
                                    Dresses
                                </TabsTrigger>
                                <TabsTrigger
                                    value="tops"
                                    className="data-[state=active]:text-brand-purple-dark data-[state=active]:border-b-2 data-[state=active]:border-brand-purple-dark rounded-none px-2 py-2 text-xs md:text-sm tracking-[0.2em] uppercase"
                                >
                                    Tops
                                </TabsTrigger>
                                <TabsTrigger
                                    value="bottoms"
                                    className="data-[state=active]:text-brand-purple-dark data-[state=active]:border-b-2 data-[state=active]:border-brand-purple-dark rounded-none px-2 py-2 text-xs md:text-sm tracking-[0.2em] uppercase"
                                >
                                    Bottoms
                                </TabsTrigger>
                                <TabsTrigger
                                    value="sets"
                                    className="data-[state=active]:text-brand-purple-dark data-[state=active]:border-b-2 data-[state=active]:border-brand-purple-dark rounded-none px-2 py-2 text-xs md:text-sm tracking-[0.2em] uppercase"
                                >
                                    Sets
                                </TabsTrigger>
                            </TabsList>
                        </div>

                        {Object.keys(products).map((category) => (
                            <TabsContent key={category} value={category} className="mt-6">
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                                    {products[category as ProductCategory].map((product, index) => (
                                        <ScrollReveal key={product.id} delay={index * 50}>
                                            <ProductCard {...product} />
                                        </ScrollReveal>
                                    ))}
                                </div>
                            </TabsContent>
                        ))}
                    </Tabs>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                    <div className="text-center mt-12">
                        <Link href="/shop">
                            <Button variant="outline" size="lg">
                                View All Products
                            </Button>
                        </Link>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}