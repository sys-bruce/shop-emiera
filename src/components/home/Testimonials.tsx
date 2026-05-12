"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

const testimonials = [
    {
        id: 1,
        name: "Sarah M.",
        location: "Nairobi",
        rating: 5,
        text: "Absolutely love my dress from Shop Emiera! The quality is amazing and it fits perfectly. Delivery was super fast too.",
        image: "👩",
    },
    {
        id: 2,
        name: "Wanjiku K.",
        location: "Kiambu",
        rating: 5,
        text: "Best online boutique in Nairobi hands down. I've ordered multiple times and never been disappointed. The customer service is top notch!",
        image: "👩",
    },
    {
        id: 3,
        name: "Amina O.",
        location: "Mombasa",
        rating: 4,
        text: "The co-ord set I ordered exceeded my expectations. Great quality and stylish. Will definitely shop again.",
        image: "👩",
    },
    {
        id: 4,
        name: "Faith N.",
        location: "Nairobi",
        rating: 5,
        text: "Finally found a boutique that understands what Kenyan women want. The pieces are curated so well!",
        image: "👩",
    },
];

export function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    useEffect(() => {
        if (!isAutoPlaying) return;
        const interval = setInterval(nextSlide, 5000);
        return () => clearInterval(interval);
    }, [isAutoPlaying, currentIndex]);

    const current = testimonials[currentIndex];

    return (
        <section className="py-16 md:py-24 bg-brand-cream">
            <div className="container mx-auto px-4 md:px-8">
                <ScrollReveal>
                    <div className="text-center mb-12">
            <span className="text-xs tracking-[0.3em] uppercase text-brand-purple block mb-3">
              Testimonials
            </span>
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-brand-purple-deep">
                            What Our <em className="text-brand-purple not-italic">Customers Say</em>
                        </h2>
                    </div>
                </ScrollReveal>

                <div className="max-w-3xl mx-auto">
                    <ScrollReveal>
                        <div
                            className="bg-white rounded-lg shadow-lg p-8 md:p-10 text-center"
                            onMouseEnter={() => setIsAutoPlaying(false)}
                            onMouseLeave={() => setIsAutoPlaying(true)}
                        >
                            {/* Avatar */}
                            <div className="text-5xl mb-4">{current.image}</div>

                            {/* Rating */}
                            <div className="flex justify-center gap-1 mb-4">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        className={cn(
                                            "h-4 w-4",
                                            i < current.rating
                                                ? "fill-yellow-400 text-yellow-400"
                                                : "text-gray-300"
                                        )}
                                    />
                                ))}
                            </div>

                            {/* Quote */}
                            <div className="font-serif text-xl md:text-2xl text-brand-purple-deep italic mb-5">
                                "{current.text}"
                            </div>

                            {/* Author */}
                            <div className="font-semibold text-brand-purple-dark">
                                {current.name}
                            </div>
                            <div className="text-sm text-gray-400">{current.location}</div>

                            {/* Navigation */}
                            <div className="flex justify-center gap-4 mt-8">
                                <button
                                    onClick={prevSlide}
                                    className="w-10 h-10 rounded-full border border-brand-purple/30 flex items-center justify-center hover:bg-brand-purple hover:text-white transition-all duration-300"
                                    aria-label="Previous testimonial"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </button>
                                <div className="flex gap-2 items-center">
                                    {testimonials.map((_, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setCurrentIndex(idx)}
                                            className={cn(
                                                "w-2 h-2 rounded-full transition-all duration-300",
                                                idx === currentIndex
                                                    ? "bg-brand-purple w-6"
                                                    : "bg-brand-purple/30"
                                            )}
                                            aria-label={`Go to testimonial ${idx + 1}`}
                                        />
                                    ))}
                                </div>
                                <button
                                    onClick={nextSlide}
                                    className="w-10 h-10 rounded-full border border-brand-purple/30 flex items-center justify-center hover:bg-brand-purple hover:text-white transition-all duration-300"
                                    aria-label="Next testimonial"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}