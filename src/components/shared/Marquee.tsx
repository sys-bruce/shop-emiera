"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface MarqueeProps {
    items: string[];
    speed?: number; // seconds
    className?: string;
    itemClassName?: string;
    separator?: ReactNode;
}

export function Marquee({
                            items,
                            speed = 20,
                            className,
                            itemClassName,
                            separator = "✦",
                        }: MarqueeProps) {
    const duplicatedItems = [...items, ...items];

    return (
        <div className={cn("overflow-hidden py-4", className)}>
            <div
                className="flex whitespace-nowrap"
                style={{
                    animation: `marquee ${speed}s linear infinite`,
                }}
            >
                {duplicatedItems.map((item, index) => (
                    <span key={index} className="flex items-center">
            <span
                className={cn(
                    "text-[11px] tracking-[0.25em] uppercase text-white/70",
                    itemClassName
                )}
            >
              {item}
            </span>
                        {index < duplicatedItems.length - 1 && (
                            <span className="mx-8 text-brand-purple-light">{separator}</span>
                        )}
          </span>
                ))}
            </div>

            <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
        </div>
    );
}