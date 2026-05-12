"use client";

import { useCallback, useMemo } from "react";
import { useWishlistStore, type WishlistItem } from "@/stores/wishlistStore";
import { showSuccessToast, showErrorToast } from "@/stores/uiStore";

interface UseWishlistReturn {
    // State
    items: WishlistItem[];
    isLoading: boolean;
    wishlistCount: number;

    // Actions
    addItem: (item: Omit<WishlistItem, "id" | "addedAt">) => void;
    removeItem: (productId: string) => void;
    toggleItem: (item: Omit<WishlistItem, "id" | "addedAt">) => void;
    clearWishlist: () => void;

    // Helpers
    isInWishlist: (productId: string) => boolean;
    getItem: (productId: string) => WishlistItem | undefined;
}

export function useWishlist(): UseWishlistReturn {
    const {
        items,
        isLoading,
        addItem: addItemToStore,
        removeItem: removeItemFromStore,
        toggleItem: toggleItemInStore,
        clearWishlist: clearWishlistStore,
        isInWishlist: isInWishlistStore,
        getWishlistCount,
        setIsLoading,
    } = useWishlistStore();

    const wishlistCount = getWishlistCount();

    const addItem = useCallback(
        (item: Omit<WishlistItem, "id" | "addedAt">) => {
            setIsLoading(true);

            try {
                addItemToStore(item);
                showSuccessToast(`${item.name} added to wishlist`);
            } catch (error) {
                console.error("Failed to add item to wishlist:", error);
                showErrorToast("Failed to add item to wishlist");
            } finally {
                setIsLoading(false);
            }
        },
        [addItemToStore, setIsLoading]
    );

    const removeItem = useCallback(
        (productId: string) => {
            const item = items.find((i) => i.productId === productId);
            removeItemFromStore(productId);
            if (item) {
                showSuccessToast(`${item.name} removed from wishlist`);
            }
        },
        [items, removeItemFromStore]
    );

    const toggleItem = useCallback(
        (item: Omit<WishlistItem, "id" | "addedAt">) => {
            const wasInWishlist = isInWishlistStore(item.productId);
            toggleItemInStore(item);

            if (!wasInWishlist) {
                showSuccessToast(`${item.name} added to wishlist`);
            } else {
                showSuccessToast(`${item.name} removed from wishlist`);
            }
        },
        [isInWishlistStore, toggleItemInStore]
    );

    const clearWishlist = useCallback(() => {
        clearWishlistStore();
        showSuccessToast("Wishlist cleared");
    }, [clearWishlistStore]);

    const isInWishlist = useCallback(
        (productId: string) => {
            return isInWishlistStore(productId);
        },
        [isInWishlistStore]
    );

    const getItem = useCallback(
        (productId: string) => {
            return items.find((item) => item.productId === productId);
        },
        [items]
    );

    return useMemo(
        () => ({
            items,
            isLoading,
            wishlistCount,
            addItem,
            removeItem,
            toggleItem,
            clearWishlist,
            isInWishlist,
            getItem,
        }),
        [
            items,
            isLoading,
            wishlistCount,
            addItem,
            removeItem,
            toggleItem,
            clearWishlist,
            isInWishlist,
            getItem,
        ]
    );
}