"use client";

import { createContext, useContext, useEffect, ReactNode } from "react";
import { useCartStore } from "@/stores/cartStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import { createClient } from "@/lib/supabase/client";

interface CartProviderProps {
    children: ReactNode;
}

// Sync cart with server for authenticated users
export function CartProvider({ children }: CartProviderProps) {
    const { items, addItem, clearCart, setIsLoading } = useCartStore();
    const { items: wishlistItems, addItem: addWishlistItem, clearWishlist } = useWishlistStore();

    // Load cart from localStorage on mount
    useEffect(() => {
        const loadCart = async () => {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();

            if (user) {
                // Fetch cart from server for authenticated user
                setIsLoading(true);
                const { data: cartItems } = await supabase
                    .from("cart_items")
                    .select(`
            *,
            products:product_id (
              id,
              name,
              price,
              compare_price,
              images,
              slug,
              in_stock,
              stock_quantity
            )
          `)
                    .eq("user_id", user.id);

                if (cartItems && cartItems.length > 0) {
                    clearCart();
                    cartItems.forEach((item) => {
                        addItem({
                            productId: item.product_id,
                            name: item.products?.name || "",
                            price: item.products?.price || 0,
                            comparePrice: item.products?.compare_price,
                            quantity: item.quantity,
                            image: item.products?.images?.[0] || "🛍️",
                            size: item.size,
                            color: item.color,
                            slug: item.products?.slug,
                            maxStock: item.products?.stock_quantity,
                        });
                    });
                }
                setIsLoading(false);
            }
        };

        loadCart();
    }, [addItem, clearCart, setIsLoading]);

    // Sync wishlist from server for authenticated users
    useEffect(() => {
        const loadWishlist = async () => {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();

            if (user) {
                const { data: wishlistItems } = await supabase
                    .from("wishlist")
                    .select(`
            *,
            products:product_id (
              id,
              name,
              price,
              compare_price,
              images,
              slug
            )
          `)
                    .eq("user_id", user.id);

                if (wishlistItems && wishlistItems.length > 0) {
                    clearWishlist();
                    wishlistItems.forEach((item) => {
                        addWishlistItem({
                            productId: item.product_id,
                            name: item.products?.name || "",
                            price: item.products?.price || 0,
                            comparePrice: item.products?.compare_price,
                            image: item.products?.images?.[0] || "🤍",
                            slug: item.products?.slug,
                        });
                    });
                }
            }
        };

        loadWishlist();
    }, [addWishlistItem, clearWishlist]);

    return <>{children}</>;
}