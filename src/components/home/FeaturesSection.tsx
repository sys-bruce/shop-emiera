"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const features = [
    {
        icon: "🚚",
        title: "Nairobi Delivery",
        description:
            "We deliver to your preferred pickup or drop point across Nairobi and surroundings.",
    },
    {
        icon: "✨",
        title: "Curated Pieces",
        description:
            "Every item is hand-picked for quality, style, and wearability — no filler, only fire.",
    },
    {
        icon: "💬",
        title: "DM to Order",
        description:
            "See something you love? Slide into our Instagram DMs and we'll sort it out instantly.",
    },
    {
        icon: "🔒",
        title: "Secure Payments",
        description:
            "M-Pesa, card and more — safe, easy, and instant. Your order is always protected.",
    },
];

export function FeaturesSection() {
    return (
        <section className="py-16 md:py-20 bg-brand-lavender">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                    {features.map((feature, index) => (
                        <ScrollReveal key={feature.title} delay={index * 100}>
                            <div className="text-center group">
                                <div className="w-16 h-16 mx-auto mb-5 flex items-center justify-center rounded-full border border-brand-purple/30 text-3xl group-hover:border-brand-purple group-hover:scale-110 transition-all duration-300">
                                    {feature.icon}
                                </div>
                                <h3 className="text-sm tracking-[0.15em] uppercase text-brand-purple-dark font-semibold mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-sm text-brand-purple-dark/60 leading-relaxed max-w-xs mx-auto">
                                    {feature.description}
                                </p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}