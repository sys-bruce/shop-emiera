import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface WishlistItem {
    id: string;
    productId: string;
    name: string;
    price: number;
    comparePrice?: number | null;
    image: string;
    slug?: string;
    category?: string;
    addedAt: number;
}

interface WishlistStore {
    items: WishlistItem[];
    isLoading: boolean;

    // Actions
    addItem: (item: Omit<WishlistItem, "id" | "addedAt">) => void;
    removeItem: (productId: string) => void;
    toggleItem: (item: Omit<WishlistItem, "id" | "addedAt">) => void;
    isInWishlist: (productId: string) => boolean;
    clearWishlist: () => void;

    // Getters
    getWishlistCount: () => number;

    // UI State
    setIsLoading: (loading: boolean) => void;
}

export const useWishlistStore = create<WishlistStore>()(
    persist(
        (set, get) => ({
            items: [],
            isLoading: false,

            addItem: (item) => {
                const { items } = get();
                const exists = items.some((i) => i.productId === item.productId);

                if (!exists) {
                    const newItem: WishlistItem = {
                        id: `${item.productId}-${Date.now()}`,
                        productId: item.productId,
                        name: item.name,
                        price: item.price,
                        comparePrice: item.comparePrice,
                        image: item.image,
                        slug: item.slug,
                        category: item.category,
                        addedAt: Date.now(),
                    };
                    set({ items: [...items, newItem] });
                }
            },

            removeItem: (productId) => {
                set({ items: get().items.filter((item) => item.productId !== productId) });
            },

            toggleItem: (item) => {
                const { isInWishlist, addItem, removeItem } = get();
                if (isInWishlist(item.productId)) {
                    removeItem(item.productId);
                } else {
                    addItem(item);
                }
            },

            isInWishlist: (productId) => {
                return get().items.some((item) => item.productId === productId);
            },

            clearWishlist: () => {
                set({ items: [] });
            },

            getWishlistCount: () => {
                return get().items.length;
            },

            setIsLoading: (loading) => {
                set({ isLoading: loading });
            },
        }),
        {
            name: "shop-emiera-wishlist",
            storage: createJSONStorage(() => localStorage),
        }
    )
);