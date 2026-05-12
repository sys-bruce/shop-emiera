"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ProductGalleryProps {
    images: string[];
    productName: string;
}

const gradientColors = [
    "bg-gradient-to-br from-brand-lavender to-brand-purple-light",
    "bg-gradient-to-br from-brand-purple-light to-brand-purple",
    "bg-gradient-to-br from-brand-purple to-brand-purple-dark",
    "bg-gradient-to-br from-brand-purple-dark to-brand-purple-deep",
];

export function ProductGallery({ images, productName }: ProductGalleryProps) {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [isZoomed, setIsZoomed] = useState(false);

    const placeholderImages = images.length > 0 ? images : ["👗", "👚", "👖", "🧥"];

    const handlePrevious = () => {
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : placeholderImages.length - 1));
    };

    const handleNext = () => {
        setSelectedIndex((prev) => (prev < placeholderImages.length - 1 ? prev + 1 : 0));
    };

    return (
        <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                <div
                    className={cn(
                        "w-full h-full flex items-center justify-center text-6xl md:text-8xl transition-transform duration-300",
                        gradientColors[selectedIndex % gradientColors.length],
                        isZoomed && "scale-150 cursor-zoom-out"
                    )}
                    onClick={() => setIsZoomed(!isZoomed)}
                >
                    {placeholderImages[selectedIndex]}
                </div>

                {/* Navigation Arrows */}
                {placeholderImages.length > 1 && (
                    <>
                        <button
                            onClick={handlePrevious}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 shadow-md flex items-center justify-center hover:bg-white transition-colors"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                            onClick={handleNext}
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 shadow-md flex items-center justify-center hover:bg-white transition-colors"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </>
                )}

                {/* Zoom Button */}
                <Dialog>
                    <DialogTrigger asChild>
                        <button className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-white/80 shadow-md flex items-center justify-center hover:bg-white transition-colors">
                            <ZoomIn className="h-4 w-4" />
                        </button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl w-[90vw] h-[80vh] p-0">
                        <div className="w-full h-full flex items-center justify-center bg-gray-100">
                            <div
                                className={cn(
                                    "w-full h-full flex items-center justify-center text-8xl md:text-9xl",
                                    gradientColors[selectedIndex % gradientColors.length]
                                )}
                            >
                                {placeholderImages[selectedIndex]}
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Thumbnails */}
            {placeholderImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                    {placeholderImages.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedIndex(index)}
                            className={cn(
                                "w-20 h-20 rounded-md overflow-hidden flex-shrink-0 transition-all duration-200",
                                selectedIndex === index
                                    ? "ring-2 ring-brand-purple ring-offset-2"
                                    : "opacity-70 hover:opacity-100"
                            )}
                        >
                            <div
                                className={cn(
                                    "w-full h-full flex items-center justify-center text-2xl",
                                    gradientColors[index % gradientColors.length]
                                )}
                            >
                                {image}
                            </div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}