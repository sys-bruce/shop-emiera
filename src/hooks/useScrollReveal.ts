"use client";

import { useEffect, useRef, useState, useCallback, RefObject } from "react";

interface UseScrollRevealOptions {
    /** Threshold for when to trigger the reveal (0-1) */
    threshold?: number;
    /** Root margin for IntersectionObserver */
    rootMargin?: string;
    /** Whether to trigger only once */
    once?: boolean;
    /** Delay before revealing in milliseconds */
    delay?: number;
    /** Animation duration in milliseconds */
    duration?: number;
    /** Animation direction */
    direction?: "up" | "down" | "left" | "right" | "none";
    /** Distance to translate in pixels */
    distance?: number;
}

interface UseScrollRevealReturn {
    ref: RefObject<HTMLElement | null>;
    isVisible: boolean;
    hasRevealed: boolean;
}

/**
 * Hook for scroll-triggered reveal animations
 * @param options - Configuration options
 * @returns Object containing ref to attach, visibility state, and reveal state
 */
export function useScrollReveal(
    options: UseScrollRevealOptions = {}
): UseScrollRevealReturn {
    const {
        threshold = 0.1,
        rootMargin = "0px 0px -50px 0px",
        once = true,
        delay = 0,
        duration = 700,
        direction = "up",
        distance = 30,
    } = options;

    const ref = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [hasRevealed, setHasRevealed] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        if (once && hasRevealed) return;

                        setTimeout(() => {
                            setIsVisible(true);
                            setHasRevealed(true);
                        }, delay);

                        if (once) observer.unobserve(element);
                    } else if (!once) {
                        setIsVisible(false);
                    }
                });
            },
            { threshold, rootMargin }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [threshold, rootMargin, once, delay, hasRevealed]);

    // Apply styles to element when visibility changes
    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        if (isVisible) {
            element.style.opacity = "1";
            element.style.transform = "translate(0, 0)";
        } else {
            element.style.opacity = "0";

            switch (direction) {
                case "up":
                    element.style.transform = `translateY(${distance}px)`;
                    break;
                case "down":
                    element.style.transform = `translateY(-${distance}px)`;
                    break;
                case "left":
                    element.style.transform = `translateX(${distance}px)`;
                    break;
                case "right":
                    element.style.transform = `translateX(-${distance}px)`;
                    break;
                case "none":
                    element.style.transform = "none";
                    break;
            }
        }

        element.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
    }, [isVisible, direction, distance, duration]);

    return { ref, isVisible, hasRevealed };
}

/**
 * Hook for multiple scroll-reveal elements with staggered delays
 * @param items - Array of items to reveal
 * @param baseDelay - Base delay between each item in milliseconds
 * @param options - Common options for all items
 * @returns Array of refs for each item
 */
export function useStaggeredScrollReveal<T>(
    items: T[],
    baseDelay: number = 100,
    options: UseScrollRevealOptions = {}
): RefObject<HTMLElement>[] {
    const refs = useRef<RefObject<HTMLElement>[]>([]);

    // Initialize refs array
    if (refs.current.length !== items.length) {
        refs.current = items.map(() => useRef<HTMLElement>(null));
    }

    // Apply staggered reveals
    useEffect(() => {
        refs.current.forEach((ref, index) => {
            const element = ref.current;
            if (!element) return;

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            const delay = options.delay ?? (index * baseDelay);
                            setTimeout(() => {
                                element.style.opacity = "1";
                                element.style.transform = "translate(0, 0)";
                            }, delay);

                            if (options.once !== false) observer.unobserve(element);
                        }
                    });
                },
                { threshold: options.threshold ?? 0.1, rootMargin: options.rootMargin ?? "0px" }
            );

            observer.observe(element);

            return () => observer.disconnect();
        });
    }, [items.length, baseDelay, options]);

    return refs.current;
}

/**
 * Hook to detect if an element is in the viewport
 * @param ref - React ref to the element
 * @param options - IntersectionObserver options
 * @returns Boolean indicating if element is in viewport
 */
export function useIsInViewport(
    ref: RefObject<HTMLElement>,
    options: IntersectionObserverInit = { threshold: 0 }
): boolean {
    const [isInViewport, setIsInViewport] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInViewport(entry.isIntersecting);
            },
            options
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [ref, options]);

    return isInViewport;
}

/**
 * Hook to get the scroll progress of an element
 * @param ref - React ref to the element
 * @returns Scroll progress as a percentage (0-1)
 */
export function useScrollProgress(ref: RefObject<HTMLElement>): number {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const handleScroll = () => {
            const rect = element.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const elementTop = rect.top;
            const elementBottom = rect.bottom;

            const visibleLength = Math.min(elementBottom, windowHeight) - Math.max(elementTop, 0);
            const maxVisibleLength = rect.height;

            const newProgress = Math.max(0, Math.min(1, visibleLength / maxVisibleLength));
            setProgress(newProgress);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [ref]);

    return progress;
}