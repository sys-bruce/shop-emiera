"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface UseDebounceOptions {
    leading?: boolean;
    trailing?: boolean;
    maxWait?: number;
}

/**
 * Debounces a value
 * @param value - The value to debounce
 * @param delay - Debounce delay in milliseconds
 * @returns The debounced value
 */
export function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(timer);
        };
    }, [value, delay]);

    return debouncedValue;
}

/**
 * Debounces a callback function
 * @param callback - The function to debounce
 * @param delay - Debounce delay in milliseconds
 * @param options - Debounce options (leading, trailing, maxWait)
 * @returns Debounced function
 */
export function useDebounceCallback<T extends (...args: unknown[]) => unknown>(
    callback: T,
    delay: number,
    options: UseDebounceOptions = {}
): T {
    const { leading = false, trailing = true, maxWait } = options;

    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const maxTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const lastArgsRef = useRef<Parameters<T> | null>(null);
    const lastCallTimeRef = useRef<number>(0);
    const isLeadingCalledRef = useRef<boolean>(false);

    const clearTimeouts = useCallback(() => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
        if (maxTimeoutRef.current) {
            clearTimeout(maxTimeoutRef.current);
            maxTimeoutRef.current = null;
        }
    }, []);

    const invokeCallback = useCallback(
        (args: Parameters<T>) => {
            callback(...args);
            lastCallTimeRef.current = Date.now();
            isLeadingCalledRef.current = false;
        },
        [callback]
    );

    const debounced = useCallback(
        (...args: Parameters<T>) => {
            const now = Date.now();
            lastArgsRef.current = args;

            // Leading edge
            if (leading && !isLeadingCalledRef.current) {
                invokeCallback(args);
                isLeadingCalledRef.current = true;

                // Reset leading flag after delay
                timeoutRef.current = setTimeout(() => {
                    isLeadingCalledRef.current = false;
                }, delay);

                return;
            }

            // Clear existing timeout
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }

            // Set new timeout for trailing edge
            if (trailing) {
                timeoutRef.current = setTimeout(() => {
                    if (lastArgsRef.current) {
                        invokeCallback(lastArgsRef.current);
                        lastArgsRef.current = null;
                    }
                    timeoutRef.current = null;
                }, delay);
            }

            // Handle maxWait (throttling)
            if (maxWait && !maxTimeoutRef.current) {
                const timeSinceLastCall = now - lastCallTimeRef.current;
                const remainingWait = maxWait - timeSinceLastCall;

                if (remainingWait <= 0) {
                    // Max wait exceeded, invoke immediately
                    if (lastArgsRef.current) {
                        invokeCallback(lastArgsRef.current);
                        lastArgsRef.current = null;
                    }
                    clearTimeouts();
                } else {
                    // Set max wait timeout
                    maxTimeoutRef.current = setTimeout(() => {
                        if (lastArgsRef.current) {
                            invokeCallback(lastArgsRef.current);
                            lastArgsRef.current = null;
                        }
                        clearTimeouts();
                    }, remainingWait);
                }
            }
        },
        [delay, leading, trailing, maxWait, invokeCallback, clearTimeouts]
    );

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            clearTimeouts();
        };
    }, [clearTimeouts]);

    return debounced as T;
}

/**
 * Throttles a callback function (simpler alternative to useDebounceCallback with maxWait)
 * @param callback - The function to throttle
 * @param limit - Throttle limit in milliseconds
 * @returns Throttled function
 */
export function useThrottle<T extends (...args: unknown[]) => unknown>(
    callback: T,
    limit: number
): T {
    const inThrottleRef = useRef(false);
    const lastArgsRef = useRef<Parameters<T> | null>(null);

    const throttled = useCallback(
        (...args: Parameters<T>) => {
            if (!inThrottleRef.current) {
                callback(...args);
                inThrottleRef.current = true;

                setTimeout(() => {
                    inThrottleRef.current = false;
                    if (lastArgsRef.current) {
                        callback(...lastArgsRef.current);
                        lastArgsRef.current = null;
                    }
                }, limit);
            } else {
                lastArgsRef.current = args;
            }
        },
        [callback, limit]
    );

    return throttled as T;
}