"use client";

import { useCallback, useMemo } from "react";
import { useCartStore, type CartItem } from "@/stores/cartStore";
import { showSuccessToast, showErrorToast } from "@/stores/uiStore";

interface UseCartReturn {
    // State
    items: CartItem[];
    isLoading: boolean;
    totalItems: number;
    subtotal: number;
    itemCount: number;

    // Actions
    addItem: (item: Omit<CartItem, "id" | "quantity"> & { quantity?: number }) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;

    // Helpers
    isInCart: (productId: string, size?: string, color?: string) => boolean;
    getItem: (productId: string, size?: string, color?: string) => CartItem | undefined;

    // Checkout
    proceedToCheckout: () => void;
}

export function useCart(): UseCartReturn {
    const {
        items,
        isLoading,
        addItem: addItemToStore,
        removeItem: removeItemFromStore,
        updateQuantity: updateQuantityInStore,
        clearCart: clearCartStore,
        getTotalItems,
        getSubtotal,
        getItemCount,
        setIsLoading,
    } = useCartStore();

    const totalItems = getTotalItems();
    const subtotal = getSubtotal();
    const itemCount = getItemCount();

    const addItem = useCallback(
        async (item: Omit<CartItem, "id" | "quantity"> & { quantity?: number }) => {
            setIsLoading(true);

            try {
                addItemToStore(item);
                showSuccessToast(`${item.name} added to cart!`);
            } catch (error) {
                console.error("Failed to add item to cart:", error);
                showErrorToast("Failed to add item to cart. Please try again.");
            } finally {
                setIsLoading(false);
            }
        },
        [addItemToStore, setIsLoading]
    );

    const removeItem = useCallback(
        (id: string) => {
            const item = items.find((i) => i.id === id);
            removeItemFromStore(id);
            if (item) {
                showSuccessToast(`${item.name} removed from cart`);
            }
        },
        [items, removeItemFromStore]
    );

    const updateQuantity = useCallback(
        (id: string, quantity: number) => {
            updateQuantityInStore(id, quantity);
        },
        [updateQuantityInStore]
    );

    const clearCart = useCallback(() => {
        clearCartStore();
        showSuccessToast("Cart cleared");
    }, [clearCartStore]);

    const isInCart = useCallback(
        (productId: string, size?: string, color?: string) => {
            return items.some(
                (item) =>
                    item.productId === productId &&
                    item.size === size &&
                    item.color === color
            );
        },
        [items]
    );

    const getItem = useCallback(
        (productId: string, size?: string, color?: string) => {
            return items.find(
                (item) =>
                    item.productId === productId &&
                    item.size === size &&
                    item.color === color
            );
        },
        [items]
    );

    const proceedToCheckout = useCallback(() => {
        // TODO: Navigate to checkout page
        window.location.href = "/checkout";
    }, []);

    return useMemo(
        () => ({
            items,
            isLoading,
            totalItems,
            subtotal,
            itemCount,
            addItem,
            removeItem,
            updateQuantity,
            clearCart,
            isInCart,
            getItem,
            proceedToCheckout,
        }),
        [
            items,
            isLoading,
            totalItems,
            subtotal,
            itemCount,
            addItem,
            removeItem,
            updateQuantity,
            clearCart,
            isInCart,
            getItem,
            proceedToCheckout,
        ]
    );
}