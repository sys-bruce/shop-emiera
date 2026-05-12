import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface CartItem {
    id: string;
    productId: string;
    name: string;
    price: number;
    comparePrice?: number | null;
    quantity: number;
    image: string;
    size?: string;
    color?: string;
    slug?: string;
    maxStock?: number;
}

interface CartStore {
    items: CartItem[];
    isLoading: boolean;

    // Actions
    addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;

    // Getters
    getTotalItems: () => number;
    getSubtotal: () => number;
    getItemCount: () => number;

    // UI State
    setIsLoading: (loading: boolean) => void;
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            isLoading: false,

            addItem: (item) => {
                const { items } = get();
                const existingItem = items.find(
                    (i) =>
                        i.productId === item.productId &&
                        i.size === item.size &&
                        i.color === item.color
                );

                if (existingItem) {
                    // Update existing item quantity
                    const newQuantity = existingItem.quantity + (item.quantity || 1);
                    const maxStock = existingItem.maxStock || 99;
                    const finalQuantity = Math.min(newQuantity, maxStock);

                    set({
                        items: items.map((i) =>
                            i.id === existingItem.id
                                ? { ...i, quantity: finalQuantity }
                                : i
                        ),
                    });
                } else {
                    // Add new item
                    const newItem: CartItem = {
                        id: `${item.productId}-${Date.now()}`,
                        productId: item.productId,
                        name: item.name,
                        price: item.price,
                        comparePrice: item.comparePrice,
                        quantity: item.quantity || 1,
                        image: item.image,
                        size: item.size,
                        color: item.color,
                        slug: item.slug,
                        maxStock: item.maxStock,
                    };
                    set({ items: [...items, newItem] });
                }
            },

            removeItem: (id) => {
                set({ items: get().items.filter((item) => item.id !== id) });
            },

            updateQuantity: (id, quantity) => {
                const { items } = get();
                const item = items.find((i) => i.id === id);
                if (!item) return;

                const maxStock = item.maxStock || 99;
                const newQuantity = Math.min(Math.max(1, quantity), maxStock);

                set({
                    items: items.map((i) =>
                        i.id === id ? { ...i, quantity: newQuantity } : i
                    ),
                });
            },

            clearCart: () => {
                set({ items: [] });
            },

            getTotalItems: () => {
                return get().items.reduce((total, item) => total + item.quantity, 0);
            },

            getSubtotal: () => {
                return get().items.reduce(
                    (total, item) => total + item.price * item.quantity,
                    0
                );
            },

            getItemCount: () => {
                return get().items.length;
            },

            setIsLoading: (loading) => {
                set({ isLoading: loading });
            },
        }),
        {
            name: "shop-emiera-cart",
            storage: createJSONStorage(() => localStorage),
        }
    )
);