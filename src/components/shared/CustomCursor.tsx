"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils/cn";

interface CustomCursorProps {
    className?: string;
}

export function CustomCursor({ className }: CustomCursorProps) {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updatePosition = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY });
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseEnter = () => setIsVisible(true);
        const handleMouseLeave = () => setIsVisible(false);

        const handleHoverStart = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const isClickable = target.closest('a, button, [role="button"], .cursor-pointer, .cat-card, .product-card, .ig-item');
            setIsHovering(!!isClickable);
        };

        window.addEventListener("mousemove", updatePosition);
        window.addEventListener("mouseenter", handleMouseEnter);
        window.addEventListener("mouseleave", handleMouseLeave);
        window.addEventListener("mouseover", handleHoverStart);

        return () => {
            window.removeEventListener("mousemove", updatePosition);
            window.removeEventListener("mouseenter", handleMouseEnter);
            window.removeEventListener("mouseleave", handleMouseLeave);
            window.removeEventListener("mouseover", handleHoverStart);
        };
    }, [isVisible]);

    if (!isVisible) return null;

    return (
        <>
            {/* Dot Cursor */}
            <div
                className={cn(
                    "fixed pointer-events-none z-[9999] rounded-full bg-brand-purple transition-all duration-150",
                    isHovering ? "h-5 w-5 scale-150" : "h-2 w-2",
                    className
                )}
                style={{
                    left: position.x,
                    top: position.y,
                    transform: "translate(-50%, -50%)",
                }}
            />

            {/* Ring Cursor */}
            <div
                className={cn(
                    "fixed pointer-events-none z-[9998] rounded-full border border-brand-purple opacity-50 transition-all duration-300",
                    isHovering ? "h-12 w-12 border-2" : "h-8 w-8",
                    className
                )}
                style={{
                    left: position.x,
                    top: position.y,
                    transform: "translate(-50%, -50%)",
                }}
            />
        </>
    );
}