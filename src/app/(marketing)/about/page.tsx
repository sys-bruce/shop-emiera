"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Sparkles, Shield, Truck, Star, Instagram, Mail, MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
    const values = [
        {
            icon: Heart,
            title: "Quality First",
            description: "Every piece is hand-picked for exceptional quality and durability.",
        },
        {
            icon: Sparkles,
            title: "Unique Styles",
            description: "Curated collections that help you express your individual style.",
        },
        {
            icon: Shield,
            title: "Trust & Transparency",
            description: "Honest pricing, clear policies, and genuine customer care.",
        },
        {
            icon: Truck,
            title: "Local Focus",
            description: "Proudly serving Nairobi with fast, reliable delivery.",
        },
    ];

    const stats = [
        { number: "200+", label: "Products" },
        { number: "1K+", label: "Happy Customers" },
        { number: "4.9", label: "Customer Rating", icon: Star },
        { number: "2023", label: "Founded" },
    ];

    return (
        <main className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-brand-purple-deep to-brand-purple-dark text-white py-20 md:py-28 overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <ScrollReveal>
                        <div className="text-center max-w-3xl mx-auto">
                            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 mb-6">
                                <span className="w-2 h-2 rounded-full bg-brand-purple-light animate-pulse" />
                                <span className="text-xs tracking-[0.2em] uppercase">Our Story</span>
                            </div>
                            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-6">
                                Every Woman Deserves to{" "}
                                <em className="text-brand-purple-light not-italic">Slay</em>
                            </h1>
                            <p className="text-white/80 text-lg max-w-2xl mx-auto">
                                Shop Emiera was born from a simple idea: fashion should make you feel
                                confident, beautiful, and effortlessly stylish — every single day.
                            </p>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <ScrollReveal direction="left">
                            <div>
                <span className="text-xs tracking-[0.3em] uppercase text-brand-purple block mb-3">
                  Our Journey
                </span>
                                <h2 className="font-serif text-3xl md:text-4xl text-brand-purple-deep mb-6">
                                    From Passion to{" "}
                                    <em className="text-brand-purple not-italic">Reality</em>
                                </h2>
                                <div className="space-y-4 text-gray-600 leading-relaxed">
                                    <p>
                                        Shop Emiera started as a dream to bring curated, high-quality fashion
                                        to the modern Nairobi woman. We noticed a gap in the market for
                                        affordable yet stylish clothing that doesn't compromise on quality.
                                    </p>
                                    <p>
                                        What began as a small online boutique has grown into a beloved
                                        destination for women who want to express their unique style. Every
                                        piece in our collection is carefully selected to ensure it meets our
                                        standards of quality, comfort, and trendiness.
                                    </p>
                                    <p>
                                        Today, we're proud to serve thousands of happy customers across
                                        Nairobi and beyond. Our mission remains the same: to help every
                                        woman feel beautiful and confident, every single day.
                                    </p>
                                </div>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal direction="right">
                            <div className="relative">
                                <div className="aspect-square bg-gradient-to-br from-brand-lavender to-brand-purple-light rounded-2xl overflow-hidden shadow-2xl">
                                    <div className="w-full h-full flex items-center justify-center text-9xl">
                                        👗✨
                                    </div>
                                </div>
                                <div className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-lg p-4 max-w-xs">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-brand-purple/10 rounded-full flex items-center justify-center">
                                            <Heart className="h-5 w-5 text-brand-purple" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold">Made with Love</p>
                                            <p className="text-xs text-gray-500">For Nairobi women</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="bg-brand-cream py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <ScrollReveal direction="left" className="order-2 lg:order-1">
                            <div className="relative">
                                <div className="aspect-square bg-gradient-to-br from-brand-purple to-brand-purple-deep rounded-2xl overflow-hidden shadow-2xl">
                                    <div className="w-full h-full flex items-center justify-center text-9xl">
                                        🎯💜
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal direction="right" className="order-1 lg:order-2">
                            <div>
                <span className="text-xs tracking-[0.3em] uppercase text-brand-purple block mb-3">
                  Our Mission
                </span>
                                <h2 className="font-serif text-3xl md:text-4xl text-brand-purple-deep mb-6">
                                    Empowering Women Through{" "}
                                    <em className="text-brand-purple not-italic">Fashion</em>
                                </h2>
                                <div className="space-y-4 text-gray-600 leading-relaxed">
                                    <p>
                                        At Shop Emiera, we believe that what you wear affects how you feel.
                                        Our mission is to provide accessible, stylish, and high-quality
                                        fashion that empowers women to show up as their best selves.
                                    </p>
                                    <p>
                                        We're committed to ethical sourcing, sustainable practices, and
                                        building a community where every woman feels seen, valued, and
                                        beautiful.
                                    </p>
                                    <div className="pt-4">
                                        <Link href="/shop">
                                            <Button className="bg-brand-purple-dark hover:bg-brand-purple">
                                                Shop Our Collection
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <div className="text-center mb-12">
              <span className="text-xs tracking-[0.3em] uppercase text-brand-purple block mb-3">
                What We Stand For
              </span>
                            <h2 className="font-serif text-3xl md:text-4xl text-brand-purple-deep">
                                Our <em className="text-brand-purple not-italic">Values</em>
                            </h2>
                        </div>
                    </ScrollReveal>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <ScrollReveal key={value.title} delay={index * 100}>
                                <div className="text-center group">
                                    <div className="w-16 h-16 mx-auto bg-brand-purple/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-purple group-hover:text-white transition-all duration-300">
                                        <value.icon className="h-7 w-7 text-brand-purple group-hover:text-white" />
                                    </div>
                                    <h3 className="font-semibold text-brand-purple-deep mb-2">
                                        {value.title}
                                    </h3>
                                    <p className="text-sm text-gray-500">{value.description}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-brand-purple-deep text-white py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {stats.map((stat, index) => (
                            <ScrollReveal key={stat.label} delay={index * 100}>
                                <div>
                                    <div className="text-3xl md:text-4xl font-serif font-semibold mb-2">
                                        {stat.number}
                                        {stat.icon && <stat.icon className="h-5 w-5 inline ml-1" />}
                                    </div>
                                    <p className="text-white/60 text-sm tracking-wide">{stat.label}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Founder Section */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <ScrollReveal direction="left">
                            <div>
                <span className="text-xs tracking-[0.3em] uppercase text-brand-purple block mb-3">
                  Meet the Founder
                </span>
                                <h2 className="font-serif text-3xl md:text-4xl text-brand-purple-deep mb-4">
                                    Candy Omondi
                                </h2>
                                <div className="w-20 h-0.5 bg-brand-purple mb-6" />
                                <div className="space-y-4 text-gray-600 leading-relaxed">
                                    <p>
                                        "I started Shop Emiera because I believe every woman deserves to
                                        feel confident and beautiful. Fashion is more than just clothes —
                                        it's a form of self-expression and empowerment."
                                    </p>
                                    <p>
                                        "As a Nairobi-based entrepreneur, I'm passionate about bringing
                                        global trends to local women while supporting our community. Every
                                        piece in our collection is chosen with love and intention."
                                    </p>
                                    <p className="font-medium text-brand-purple-deep">
                                        — Candy Omondi
                                    </p>
                                    <div className="flex gap-4 pt-4">
                                        <a
                                            href="https://instagram.com/candy.omondi"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-sm text-gray-500 hover:text-brand-purple transition-colors"
                                        >
                                            <Instagram className="h-4 w-4" />
                                            @candy.omondi
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal direction="right">
                            <div className="bg-gradient-to-br from-brand-lavender to-brand-purple-light rounded-2xl overflow-hidden shadow-2xl aspect-square flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-8xl mb-4">👩‍💼</div>
                                    <p className="text-brand-purple-deep font-serif text-xl">Candy Omondi</p>
                                    <p className="text-sm text-brand-purple-dark">Founder & Creative Director</p>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-brand-purple-deep to-brand-purple-dark text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <h2 className="font-serif text-3xl md:text-4xl mb-4">
                            Ready to Find Your{" "}
                            <em className="text-brand-purple-light not-italic">Perfect Look</em>?
                        </h2>
                        <p className="text-white/70 max-w-md mx-auto mb-8">
                            Explore our collection and discover pieces that make you feel amazing.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Link href="/shop">
                                <Button className="bg-white text-brand-purple-deep hover:bg-gray-100">
                                    Shop Now
                                </Button>
                            </Link>
                            <Link href="/contact">
                                <Button variant="outline" className="border-white text-white hover:bg-white/10">
                                    Contact Us
                                </Button>
                            </Link>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </main>
    );
}