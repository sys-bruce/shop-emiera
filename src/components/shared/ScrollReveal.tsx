"use client";

import { useEffect, useRef, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface ScrollRevealProps {
    children: ReactNode;
    className?: string;
    direction?: "up" | "down" | "left" | "right";
    delay?: number;
    duration?: number;
    threshold?: number;
    once?: boolean;
}

export function ScrollReveal({
                                 children,
                                 className,
                                 direction = "up",
                                 delay = 0,
                                 duration = 700,
                                 threshold = 0.1,
                                 once = true,
                             }: ScrollRevealProps) {
    const ref = useRef<HTMLDivElement>(null);

    const getTransform = () => {
        switch (direction) {
            case "up":
                return "translateY(30px)";
            case "down":
                return "translateY(-30px)";
            case "left":
                return "translateX(30px)";
            case "right":
                return "translateX(-30px)";
            default:
                return "translateY(30px)";
        }
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add("visible");
                        }, delay);
                        if (once) observer.unobserve(entry.target);
                    } else if (!once) {
                        entry.target.classList.remove("visible");
                    }
                });
            },
            { threshold, rootMargin: "0px 0px -100px 0px" }
        );

        const currentRef = ref.current;
        if (currentRef) observer.observe(currentRef);

        return () => {
            if (currentRef) observer.unobserve(currentRef);
        };
    }, [delay, threshold, once, direction]);

    return (
        <div
            ref={ref}
            className={cn(
                "opacity-0 transition-all ease-out",
                className
            )}
            style={{
                transform: getTransform(),
                transitionDuration: `${duration}ms`,
                transitionDelay: `${delay}ms`,
            }}
        >
            <style jsx>{`
        div.visible {
          opacity: 1 !important;
          transform: translate(0, 0) !important;
        }
      `}</style>
            {children}
        </div>
    );
}