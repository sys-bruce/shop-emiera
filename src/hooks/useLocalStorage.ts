"use client";

import { useState, useEffect, useCallback } from "react";

type SetValue<T> = (value: T | ((prevValue: T) => T)) => void;

interface UseLocalStorageOptions<T> {
    serialize?: (value: T) => string;
    deserialize?: (value: string) => T;
}

/**
 * Hook for managing localStorage state
 * @param key - localStorage key
 * @param initialValue - Initial value or function that returns initial value
 * @param options - Serialization/deserialization options
 * @returns [storedValue, setValue, removeValue]
 */
export function useLocalStorage<T>(
    key: string,
    initialValue: T,
    options: UseLocalStorageOptions<T> = {}
): [T, SetValue<T>, () => void] {
    const { serialize = JSON.stringify, deserialize = JSON.parse } = options;

    // State to store our value
    const [storedValue, setStoredValue] = useState<T>(() => {
        if (typeof window === "undefined") {
            return initialValue instanceof Function ? initialValue() : initialValue;
        }

        try {
            const item = window.localStorage.getItem(key);
            if (item !== null) {
                return deserialize(item);
            }
            const valueToStore = initialValue instanceof Function ? initialValue() : initialValue;
            window.localStorage.setItem(key, serialize(valueToStore));
            return valueToStore;
        } catch (error) {
            console.warn(`Error reading localStorage key "${key}":`, error);
            return initialValue instanceof Function ? initialValue() : initialValue;
        }
    });

    // Return a wrapped version of useState's setter function that
    // persists the new value to localStorage
    const setValue: SetValue<T> = useCallback(
        (value) => {
            try {
                // Allow value to be a function so we have same API as useState
                const valueToStore = value instanceof Function ? value(storedValue) : value;
                setStoredValue(valueToStore);

                if (typeof window !== "undefined") {
                    window.localStorage.setItem(key, serialize(valueToStore));
                }
            } catch (error) {
                console.warn(`Error setting localStorage key "${key}":`, error);
            }
        },
        [key, serialize, storedValue]
    );

    // Remove value from localStorage
    const removeValue = useCallback(() => {
        try {
            if (typeof window !== "undefined") {
                window.localStorage.removeItem(key);
            }
            setStoredValue(initialValue instanceof Function ? initialValue() : initialValue);
        } catch (error) {
            console.warn(`Error removing localStorage key "${key}":`, error);
        }
    }, [key, initialValue]);

    // Listen for changes to this localStorage key in other tabs/windows
    useEffect(() => {
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === key && e.newValue !== null) {
                try {
                    setStoredValue(deserialize(e.newValue));
                } catch (error) {
                    console.warn(`Error handling storage change for key "${key}":`, error);
                }
            }
        };

        if (typeof window !== "undefined") {
            window.addEventListener("storage", handleStorageChange);
            return () => window.removeEventListener("storage", handleStorageChange);
        }
    }, [key, deserialize]);

    return [storedValue, setValue, removeValue];
}

/**
 * Hook for managing sessionStorage state
 * @param key - sessionStorage key
 * @param initialValue - Initial value or function that returns initial value
 * @returns [storedValue, setValue, removeValue]
 */
export function useSessionStorage<T>(
    key: string,
    initialValue: T
): [T, SetValue<T>, () => void] {
    const serialize = JSON.stringify;
    const deserialize = JSON.parse;

    const [storedValue, setStoredValue] = useState<T>(() => {
        if (typeof window === "undefined") {
            return initialValue instanceof Function ? initialValue() : initialValue;
        }

        try {
            const item = window.sessionStorage.getItem(key);
            if (item !== null) {
                return deserialize(item);
            }
            const valueToStore = initialValue instanceof Function ? initialValue() : initialValue;
            window.sessionStorage.setItem(key, serialize(valueToStore));
            return valueToStore;
        } catch (error) {
            console.warn(`Error reading sessionStorage key "${key}":`, error);
            return initialValue instanceof Function ? initialValue() : initialValue;
        }
    });

    const setValue: SetValue<T> = useCallback(
        (value) => {
            try {
                const valueToStore = value instanceof Function ? value(storedValue) : value;
                setStoredValue(valueToStore);

                if (typeof window !== "undefined") {
                    window.sessionStorage.setItem(key, serialize(valueToStore));
                }
            } catch (error) {
                console.warn(`Error setting sessionStorage key "${key}":`, error);
            }
        },
        [key, serialize, storedValue]
    );

    const removeValue = useCallback(() => {
        try {
            if (typeof window !== "undefined") {
                window.sessionStorage.removeItem(key);
            }
            setStoredValue(initialValue instanceof Function ? initialValue() : initialValue);
        } catch (error) {
            console.warn(`Error removing sessionStorage key "${key}":`, error);
        }
    }, [key, initialValue]);

    return [storedValue, setValue, removeValue];
}