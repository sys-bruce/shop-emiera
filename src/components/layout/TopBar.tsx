"use client";

import { useState, useEffect } from "react";
import { X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Marquee } from "@/components/shared/Marquee";

interface TopBarProps {
    className?: string;
}

const announcements = [
    "✨ Free delivery within Nairobi CBD on orders over KES 5,000",
    "🆕 New arrivals every Friday — DM us for early access",
    "📸 Follow us on Instagram @shop.emiera",
    "💬 WhatsApp orders: Text 'SHOP' to +254 700 000000",
    "🎁 Refer a friend & get 10% off your next purchase",
];

export function TopBar({ className }: TopBarProps) {
    const [isVisible, setIsVisible] = useState(true);
    const [isClosing, setIsClosing] = useState(false);

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(() => {
            setIsVisible(false);
            localStorage.setItem("topBarClosed", "true");
        }, 300);
    };

    useEffect(() => {
        const isClosed = localStorage.getItem("topBarClosed");
        if (isClosed === "true") {
            setIsVisible(false);
        }
    }, []);

    if (!isVisible) return null;

    return (
        <div
            className={cn(
                "relative bg-brand-purple-deep text-white overflow-hidden",
                isClosing && "animate-slide-up",
                className
            )}
        >
            <div className="container mx-auto px-4 py-2.5">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 overflow-hidden">
                        <Marquee
                            items={announcements}
                            speed={25}
                            itemClassName="text-white/80 text-[10px] md:text-[11px]"
                            separator="✦"
                        />
                    </div>
                    <button
                        onClick={handleClose}
                        className="flex-shrink-0 text-white/60 hover:text-white transition-colors"
                        aria-label="Close announcement"
                    >
                        <X className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>

            <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(0);
            opacity: 1;
          }
          to {
            transform: translateY(-100%);
            opacity: 0;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease forwards;
        }
      `}</style>
        </div>
    );
}