import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { cartService } from "@/services/cartService";

// Cart item validation schema
interface CartItemRequest {
    productId: string;
    quantity: number;
    size?: string;
    color?: string;
}

// GET /api/cart - Get current user's cart (for authenticated users)
export async function GET(request: NextRequest) {
    try {
        const supabase = await createServerSupabaseClient();

        // Check authentication
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            // Return empty cart for unauthenticated users (client-side storage)
            return NextResponse.json({
                success: true,
                data: { items: [], authenticated: false },
            });
        }

        // For authenticated users, fetch cart from database
        const { data: cartItems, error } = await supabase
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

        if (error) {
            console.error("Error fetching cart:", error);
            return NextResponse.json(
                { success: false, error: "Failed to fetch cart" },
                { status: 500 }
            );
        }

        // Transform cart items to frontend format
        const items = cartItems?.map((item) => ({
            id: item.id,
            productId: item.product_id,
            name: item.products?.name,
            price: item.products?.price,
            comparePrice: item.products?.compare_price,
            quantity: item.quantity,
            image: item.products?.images?.[0] || "🛍️",
            size: item.size,
            color: item.color,
            slug: item.products?.slug,
            maxStock: item.products?.stock_quantity,
        })) || [];

        return NextResponse.json({
            success: true,
            data: { items, authenticated: true },
        });
    } catch (error) {
        console.error("GET /api/cart error:", error);
        return NextResponse.json(
            {
                success: false,
                error: "Failed to fetch cart",
                message: error instanceof Error ? error.message : "Unknown error",
            },
            { status: 500 }
        );
    }
}

// POST /api/cart - Add item to cart
export async function POST(request: NextRequest) {
    try {
        const supabase = await createServerSupabaseClient();
        const body: CartItemRequest = await request.json();

        // Validate request body
        if (!body.productId) {
            return NextResponse.json(
                { success: false, error: "Product ID is required" },
                { status: 400 }
            );
        }

        if (!body.quantity || body.quantity < 1) {
            return NextResponse.json(
                { success: false, error: "Quantity must be at least 1" },
                { status: 400 }
            );
        }

        // Check if product exists and has stock
        const { data: product, error: productError } = await supabase
            .from("products")
            .select("id, name, price, compare_price, images, slug, in_stock, stock_quantity")
            .eq("id", body.productId)
            .single();

        if (productError || !product) {
            return NextResponse.json(
                { success: false, error: "Product not found" },
                { status: 404 }
            );
        }

        if (!product.in_stock || product.stock_quantity < body.quantity) {
            return NextResponse.json(
                { success: false, error: "Insufficient stock" },
                { status: 400 }
            );
        }

        // Check authentication
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            // For unauthenticated users, return product data for client-side storage
            return NextResponse.json({
                success: true,
                data: {
                    id: `${body.productId}-${Date.now()}`,
                    productId: body.productId,
                    name: product.name,
                    price: product.price,
                    comparePrice: product.compare_price,
                    quantity: body.quantity,
                    image: product.images?.[0] || "🛍️",
                    size: body.size,
                    color: body.color,
                    slug: product.slug,
                    maxStock: product.stock_quantity,
                    authenticated: false,
                },
                message: "Item added to cart (local)",
            });
        }

        // For authenticated users, save to database
        // Check if item already exists in cart
        const { data: existingItem } = await supabase
            .from("cart_items")
            .select("id, quantity")
            .eq("user_id", user.id)
            .eq("product_id", body.productId)
            .eq("size", body.size || null)
            .eq("color", body.color || null)
            .single();

        let result;
        if (existingItem) {
            // Update existing item quantity
            const newQuantity = existingItem.quantity + body.quantity;

            // Check against stock
            if (newQuantity > product.stock_quantity) {
                return NextResponse.json(
                    { success: false, error: `Only ${product.stock_quantity} items available in stock` },
                    { status: 400 }
                );
            }

            const { data: updatedItem, error: updateError } = await supabase
                .from("cart_items")
                .update({ quantity: newQuantity, updated_at: new Date().toISOString() })
                .eq("id", existingItem.id)
                .select()
                .single();

            if (updateError) {
                console.error("Error updating cart:", updateError);
                return NextResponse.json(
                    { success: false, error: "Failed to update cart" },
                    { status: 500 }
                );
            }

            result = updatedItem;
        } else {
            // Add new item
            const { data: newItem, error: insertError } = await supabase
                .from("cart_items")
                .insert({
                    user_id: user.id,
                    product_id: body.productId,
                    quantity: body.quantity,
                    size: body.size || null,
                    color: body.color || null,
                })
                .select()
                .single();

            if (insertError) {
                console.error("Error adding to cart:", insertError);
                return NextResponse.json(
                    { success: false, error: "Failed to add item to cart" },
                    { status: 500 }
                );
            }

            result = newItem;
        }

        return NextResponse.json({
            success: true,
            data: {
                id: result.id,
                productId: result.product_id,
                name: product.name,
                price: product.price,
                comparePrice: product.compare_price,
                quantity: result.quantity,
                image: product.images?.[0] || "🛍️",
                size: result.size,
                color: result.color,
                slug: product.slug,
                maxStock: product.stock_quantity,
                authenticated: true,
            },
            message: existingItem ? "Cart updated" : "Item added to cart",
        });
    } catch (error) {
        console.error("POST /api/cart error:", error);
        return NextResponse.json(
            {
                success: false,
                error: "Failed to add item to cart",
                message: error instanceof Error ? error.message : "Unknown error",
            },
            { status: 500 }
        );
    }
}

// PUT /api/cart - Update cart item quantity
export async function PUT(request: NextRequest) {
    try {
        const supabase = await createServerSupabaseClient();
        const body = await request.json();

        if (!body.itemId && !body.productId) {
            return NextResponse.json(
                { success: false, error: "Item ID or Product ID is required" },
                { status: 400 }
            );
        }

        if (!body.quantity || body.quantity < 0) {
            return NextResponse.json(
                { success: false, error: "Valid quantity is required" },
                { status: 400 }
            );
        }

        // Check authentication
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            // For unauthenticated users, just return success (client will handle)
            return NextResponse.json({
                success: true,
                data: { quantity: body.quantity, authenticated: false },
                message: "Cart updated locally",
            });
        }

        // For authenticated users, update in database
        let query = supabase
            .from("cart_items")
            .update({ quantity: body.quantity, updated_at: new Date().toISOString() })
            .eq("user_id", user.id);

        if (body.itemId) {
            query = query.eq("id", body.itemId);
        } else {
            query = query
                .eq("product_id", body.productId)
                .eq("size", body.size || null)
                .eq("color", body.color || null);
        }

        const { error: updateError } = await query;

        if (updateError) {
            console.error("Error updating cart:", updateError);
            return NextResponse.json(
                { success: false, error: "Failed to update cart" },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Cart updated successfully",
        });
    } catch (error) {
        console.error("PUT /api/cart error:", error);
        return NextResponse.json(
            {
                success: false,
                error: "Failed to update cart",
                message: error instanceof Error ? error.message : "Unknown error",
            },
            { status: 500 }
        );
    }
}

// DELETE /api/cart - Remove item from cart
export async function DELETE(request: NextRequest) {
    try {
        const supabase = await createServerSupabaseClient();
        const searchParams = request.nextUrl.searchParams;
        const itemId = searchParams.get("itemId");
        const productId = searchParams.get("productId");
        const size = searchParams.get("size") || undefined;
        const color = searchParams.get("color") || undefined;

        if (!itemId && !productId) {
            return NextResponse.json(
                { success: false, error: "Item ID or Product ID is required" },
                { status: 400 }
            );
        }

        // Check authentication
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            // For unauthenticated users, just return success (client will handle)
            return NextResponse.json({
                success: true,
                authenticated: false,
                message: "Item removed locally",
            });
        }

        // For authenticated users, remove from database
        let query = supabase
            .from("cart_items")
            .delete()
            .eq("user_id", user.id);

        if (itemId) {
            query = query.eq("id", itemId);
        } else {
            query = query
                .eq("product_id", productId);

            if (size) query = query.eq("size", size);
            if (color) query = query.eq("color", color);
        }

        const { error: deleteError } = await query;

        if (deleteError) {
            console.error("Error removing from cart:", deleteError);
            return NextResponse.json(
                { success: false, error: "Failed to remove item from cart" },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Item removed from cart",
        });
    } catch (error) {
        console.error("DELETE /api/cart error:", error);
        return NextResponse.json(
            {
                success: false,
                error: "Failed to remove item from cart",
                message: error instanceof Error ? error.message : "Unknown error",
            },
            { status: 500 }
        );
    }
}