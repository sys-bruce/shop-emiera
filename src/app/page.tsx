"use client";

import { useEffect } from "react";

export default function HomePage() {
    useEffect(() => {
        // Custom cursor setup will go here
        // Scroll reveal animations will go here
    }, []);

    return (
        <main className="min-h-screen">
            {/* Hero Section */}
            <section className="relative min-h-screen overflow-hidden">
                {/* Background Patterns */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-radial from-brand-purple/10 via-transparent to-transparent" />
                    <div className="absolute inset-0 bg-[radial-gradient(rgba(155,110,200,0.08)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_0%,transparent_70%)]" />
                </div>

                {/* Hero Content */}
                <div className="relative z-10 container mx-auto px-4 md:px-8 lg:px-16 pt-32 lg:pt-40">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Column */}
                        <div className="animate-fade-left">
                            <div className="inline-flex items-center gap-2 bg-brand-purple/10 border border-brand-purple/25 rounded-full px-4 py-2 mb-8">
                                <span className="w-2 h-2 rounded-full bg-brand-purple animate-pulse" />
                                <span className="text-xs uppercase tracking-[0.2em] text-brand-purple-dark">New Collection — 2025</span>
                            </div>

                            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light leading-[1.05] text-brand-purple-deep mb-6">
                                <span className="font-script text-4xl md:text-5xl block text-brand-purple">Everyday</span>
                                Dress to<br />
                                <em className="text-brand-purple not-italic">Slay</em>
                            </h1>

                            <p className="text-sm tracking-wide text-brand-purple-dark/70 max-w-md mb-12 leading-relaxed">
                                Curated women's fashion for the modern Nairobi woman — from casual chic to evening glam. Every piece, perfectly you.
                            </p>

                            <div className="flex flex-wrap gap-4 mb-12">
                                <button className="bg-brand-purple-dark text-white px-8 py-4 text-[11px] tracking-[0.25em] uppercase hover:bg-brand-purple transition-all hover:-translate-y-0.5 hover:shadow-xl">
                                    Shop Now
                                </button>
                                <button className="border border-brand-purple-dark text-brand-purple-dark px-8 py-4 text-[11px] tracking-[0.25em] uppercase hover:bg-brand-purple-dark hover:text-white transition-all hover:-translate-y-0.5">
                                    Explore Collections
                                </button>
                            </div>

                            {/* Stats */}
                            <div className="flex gap-8 pt-8 border-t border-brand-purple/20">
                                <div>
                                    <div className="font-serif text-3xl font-semibold text-brand-purple-dark">200+</div>
                                    <div className="text-[10px] tracking-[0.2em] uppercase text-brand-purple-dark/60">Products</div>
                                </div>
                                <div>
                                    <div className="font-serif text-3xl font-semibold text-brand-purple-dark">1K+</div>
                                    <div className="text-[10px] tracking-[0.2em] uppercase text-brand-purple-dark/60">Happy Clients</div>
                                </div>
                                <div>
                                    <div className="font-serif text-3xl font-semibold text-brand-purple-dark">NBO</div>
                                    <div className="text-[10px] tracking-[0.2em] uppercase text-brand-purple-dark/60">Based</div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Visual */}
                        <div className="relative hidden lg:block animate-fade-right">
                            <div className="relative w-full max-w-md mx-auto aspect-[3/4]">
                                {/* Main Card */}
                                <div className="absolute top-[5%] right-0 w-[75%] aspect-[2/3] bg-gradient-to-br from-brand-lavender to-brand-purple-light rounded-sm shadow-2xl overflow-hidden animate-float">
                                    <div className="flex items-center justify-center h-full text-7xl animate-spin-slow">👗</div>
                                </div>
                                {/* Accent Card */}
                                <div className="absolute bottom-0 left-0 w-[55%] aspect-[1/1.3] bg-gradient-to-br from-brand-purple to-brand-purple-dark rounded-sm shadow-2xl flex items-center justify-center animate-float-slow">
                                    <div className="text-center text-white">
                                        <div className="font-script text-2xl">New In</div>
                                        <div className="text-[9px] tracking-[0.2em] uppercase opacity-80">Fresh drops</div>
                                    </div>
                                </div>
                                {/* Tag Pill 1 */}
                                <div className="absolute top-[12%] -left-[10%] bg-white border border-brand-purple/20 rounded-full px-5 py-2.5 shadow-lg flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold text-brand-purple-dark animate-float-slow">
                                    <span className="w-2 h-2 rounded-full bg-green-500" />
                                    Available Now
                                </div>
                                {/* Tag Pill 2 */}
                                <div className="absolute bottom-[22%] -right-[8%] bg-brand-purple-dark rounded-sm px-4 py-3 shadow-xl text-white text-center animate-float-slow">
                                    <div className="font-serif text-xl font-semibold">KES</div>
                                    <div className="text-[9px] tracking-wide">Nairobi Delivery</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Announcement Bar */}
            <div className="bg-brand-purple-dark py-4 overflow-hidden border-t border-white/10">
                <div className="animate-marquee whitespace-nowrap">
                    <span className="inline-block text-white/70 text-[11px] tracking-[0.25em] uppercase px-8">✨ Free delivery within Nairobi CBD</span>
                    <span className="inline-block text-brand-purple-light px-2">✦</span>
                    <span className="inline-block text-white/70 text-[11px] tracking-[0.25em] uppercase px-8">New arrivals every Friday</span>
                    <span className="inline-block text-brand-purple-light px-2">✦</span>
                    <span className="inline-block text-white/70 text-[11px] tracking-[0.25em] uppercase px-8">DM us on Instagram @shop.emiera</span>
                    <span className="inline-block text-brand-purple-light px-2">✦</span>
                    {/* Duplicate for seamless loop */}
                    <span className="inline-block text-white/70 text-[11px] tracking-[0.25em] uppercase px-8">✨ Free delivery within Nairobi CBD</span>
                    <span className="inline-block text-brand-purple-light px-2">✦</span>
                    <span className="inline-block text-white/70 text-[11px] tracking-[0.25em] uppercase px-8">New arrivals every Friday</span>
                    <span className="inline-block text-brand-purple-light px-2">✦</span>
                    <span className="inline-block text-white/70 text-[11px] tracking-[0.25em] uppercase px-8">DM us on Instagram @shop.emiera</span>
                </div>
            </div>
        </main>
    );
}