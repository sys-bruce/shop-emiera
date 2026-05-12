"use client";

import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { categories } from "@/lib/constants/categories";

interface CategoryCardProps {
    name: string;
    slug: string;
    icon: string;
    description: string;
    comingSoon?: boolean;
    index: number;
}

function CategoryCard({ name, slug, icon, description, comingSoon, index }: CategoryCardProps) {
    const gradientClasses = [
        "bg-gradient-to-br from-brand-lavender to-brand-purple-light",
        "bg-gradient-to-br from-brand-purple-light to-brand-purple",
        "bg-gradient-to-br from-brand-purple to-brand-purple-dark",
        "bg-gradient-to-br from-brand-purple-dark to-brand-purple-deep",
    ];

    const gradient = gradientClasses[index % gradientClasses.length];

    if (comingSoon) {
        return (
            <div className="relative aspect-[3/4] rounded-sm overflow-hidden group cursor-not-allowed">
                <div
                    className={cn(
                        "w-full h-full flex flex-col items-center justify-center transition-transform duration-500 group-hover:scale-105",
                        gradient
                    )}
                >
                    <span className="text-6xl mb-4 opacity-60">{icon}</span>
                    <div className="text-center px-4">
                        <div className="text-xs tracking-[0.15em] uppercase text-white/60 mb-2">
                            Coming Soon
                        </div>
                        <div className="text-xl font-serif text-white font-light">{name}</div>
                    </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="text-white">
                        <div className="text-sm font-semibold tracking-wide">{name}</div>
                        <div className="text-xs opacity-80 mt-1">Opening soon — stay tuned</div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <Link href={`/shop/${slug}`} className="block">
            <div className="relative aspect-[3/4] rounded-sm overflow-hidden group cursor-pointer">
                <div
                    className={cn(
                        "w-full h-full flex items-center justify-center transition-transform duration-500 group-hover:scale-105",
                        gradient
                    )}
                >
          <span className="text-7xl transition-transform duration-300 group-hover:scale-110">
            {icon}
          </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-purple-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <div className="text-sm font-semibold tracking-[0.15em] uppercase">
                            {name}
                        </div>
                        <div className="text-xs opacity-80 mt-1">{description}</div>
                    </div>
                </div>
            </div>
        </Link>
    );
}

export function CategoryGrid() {
    const categoryList = [
        { id: "dresses", name: "Dresses", slug: "dresses", icon: "👗", description: "All styles & occasions" },
        { id: "tops", name: "Tops & Blouses", slug: "tops", icon: "👚", description: "Casual to formal" },
        { id: "bottoms", name: "Bottoms", slug: "bottoms", icon: "👖", description: "Skirts, trousers & more" },
        { id: "mens", name: "Men's Closet", slug: "mens", icon: "🧔", description: "Coming soon", comingSoon: true },
    ];

    return (
        <section className="py-16 md:py-24 bg-brand-cream">
            <div className="container mx-auto px-4 md:px-8">
                <ScrollReveal>
                    <div className="text-center mb-12">
            <span className="text-xs tracking-[0.3em] uppercase text-brand-purple block mb-3">
              Browse By
            </span>
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-brand-purple-deep">
                            Shop Our <em className="text-brand-purple not-italic">Collections</em>
                        </h2>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {categoryList.map((category, index) => (
                        <ScrollReveal key={category.id} delay={index * 100}>
                            <CategoryCard
                                name={category.name}
                                slug={category.slug}
                                icon={category.icon}
                                description={category.description}
                                comingSoon={category.comingSoon}
                                index={index}
                            />
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}