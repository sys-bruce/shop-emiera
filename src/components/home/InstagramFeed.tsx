"use client";

import Link from "next/link";
import { Instagram } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants/site";

const instagramPosts = [
    { id: 1, icon: "👗", gradient: "from-brand-lavender to-brand-purple-light" },
    { id: 2, icon: "🧥", gradient: "from-brand-purple-light to-brand-purple" },
    { id: 3, icon: "👚", gradient: "from-brand-purple to-brand-purple-dark" },
    { id: 4, icon: "👖", gradient: "from-brand-purple-dark to-brand-purple-deep" },
    { id: 5, icon: "✨", gradient: "from-brand-lavender to-brand-purple" },
    { id: 6, icon: "💜", gradient: "from-brand-purple-light to-brand-purple-deep" },
];

export function InstagramFeed() {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4 md:px-8">
                <ScrollReveal>
                    <div className="text-center mb-10">
            <span className="text-xs tracking-[0.3em] uppercase text-brand-purple block mb-3">
              @shop.emiera
            </span>
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-brand-purple-deep">
                            Our <em className="text-brand-purple not-italic">Lookbook</em>
                        </h2>
                        <p className="text-sm text-brand-purple-dark/60 mt-3">
                            Follow us on Instagram for daily inspiration
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3 mb-10">
                    {instagramPosts.map((post, index) => (
                        <ScrollReveal key={post.id} delay={index * 50}>
                            <div className="group relative aspect-square rounded-sm overflow-hidden cursor-pointer">
                                <div
                                    className={`w-full h-full bg-gradient-to-br ${post.gradient} flex items-center justify-center text-3xl md:text-4xl transition-transform duration-500 group-hover:scale-110`}
                                >
                                    {post.icon}
                                </div>
                                <div className="absolute inset-0 bg-brand-purple-deep/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <Instagram className="h-6 w-6 md:h-8 md:w-8 text-white" />
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>

                <ScrollReveal delay={300}>
                    <div className="text-center">
                        <Link href={siteConfig.links.instagramShop} target="_blank">
                            <Button className="bg-brand-purple-dark hover:bg-brand-purple">
                                Follow on Instagram
                            </Button>
                        </Link>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}