import { createClient } from "@/lib/supabase/client";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Database } from "@/types/supabase";

export type CartItem = {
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
};

export interface OrderInput {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    deliveryMethod: "delivery" | "pickup";
    deliveryAddress?: {
        street: string;
        city: string;
        estate: string;
        landmark?: string;
    };
    pickupLocation?: string;
    notes?: string;
    couponCode?: string;
    couponDiscount?: number;
}

export interface OrderResponse {
    orderId: string;
    orderNumber: string;
    status: string;
    total: number;
}

class CartService {
    private supabase = createClient();

    /**
     * Validate cart items against current stock
     */
    async validateCartItems(items: CartItem[]): Promise<{
        valid: boolean;
        invalidItems: { item: CartItem; reason: string }[];
    }> {
        const invalidItems: { item: CartItem; reason: string }[] = [];

        for (const item of items) {
            const { data: product, error } = await this.supabase
                .from("products")
                .select("in_stock, stock_quantity, price")
                .eq("id", item.productId)
                .single();

            if (error || !product) {
                invalidItems.push({
                    item,
                    reason: "Product no longer available",
                });
                continue;
            }

            if (!product.in_stock) {
                invalidItems.push({
                    item,
                    reason: "Product is out of stock",
                });
                continue;
            }

            if (product.stock_quantity < item.quantity) {
                invalidItems.push({
                    item,
                    reason: `Only ${product.stock_quantity} items available in stock`,
                });
                continue;
            }

            // Check if price changed
            if (product.price !== item.price) {
                invalidItems.push({
                    item,
                    reason: `Price has changed from KES ${item.price.toLocaleString()} to KES ${product.price.toLocaleString()}`,
                });
            }
        }

        return {
            valid: invalidItems.length === 0,
            invalidItems,
        };
    }

    /**
     * Calculate order totals
     */
    calculateTotals(
        items: CartItem[],
        deliveryFee: number,
        couponDiscount: number = 0
    ): {
        subtotal: number;
        discount: number;
        deliveryFee: number;
        total: number;
    } {
        const subtotal = items.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );
        const discount = Math.min(couponDiscount, subtotal);
        const finalDeliveryFee = subtotal - discount >= 5000 ? 0 : deliveryFee;
        const total = subtotal - discount + finalDeliveryFee;

        return {
            subtotal,
            discount,
            deliveryFee: finalDeliveryFee,
            total,
        };
    }

    /**
     * Create an order
     */
    async createOrder(
        items: CartItem[],
        orderInput: OrderInput
    ): Promise<OrderResponse> {
        // First validate cart items
        const validation = await this.validateCartItems(items);
        if (!validation.valid) {
            throw new Error(
                `Invalid items in cart: ${validation.invalidItems
                    .map((i) => `${i.item.name} - ${i.reason}`)
                    .join(", ")}`
            );
        }

        // Calculate totals
        const deliveryFee = orderInput.deliveryMethod === "delivery" ? 300 : 0;
        const totals = this.calculateTotals(
            items,
            deliveryFee,
            orderInput.couponDiscount || 0
        );

        // Generate order number
        const orderNumber = await this.generateOrderNumber();

        // Get current user if authenticated
        const {
            data: { user },
        } = await this.supabase.auth.getUser();

        // Insert order
        const { data: order, error: orderError } = await this.supabase
            .from("orders")
            .insert({
                order_number: orderNumber,
                user_id: user?.id || null,
                status: "pending",
                payment_status: "pending",
                subtotal: totals.subtotal,
                discount: totals.discount,
                delivery_fee: totals.deliveryFee,
                total: totals.total,
                coupon_code: orderInput.couponCode,
                coupon_discount: orderInput.couponDiscount || 0,
                delivery_method: orderInput.deliveryMethod,
                delivery_address: orderInput.deliveryAddress,
                pickup_location: orderInput.pickupLocation,
                customer_name: orderInput.customerName,
                customer_email: orderInput.customerEmail,
                customer_phone: orderInput.customerPhone,
                notes: orderInput.notes,
            })
            .select()
            .single();

        if (orderError) {
            console.error("Error creating order:", orderError);
            throw new Error(orderError.message);
        }

        // Insert order items
        for (const item of items) {
            const { error: itemError } = await this.supabase
                .from("order_items")
                .insert({
                    order_id: order.id,
                    product_id: item.productId,
                    product_name: item.name,
                    product_price: item.price,
                    quantity: item.quantity,
                    size: item.size,
                    color: item.color,
                    total: item.price * item.quantity,
                });

            if (itemError) {
                console.error("Error creating order item:", itemError);
                // Note: In production, you might want to rollback the order
                throw new Error(itemError.message);
            }
        }

        // Update product stock quantities
        for (const item of items) {
            const { data: product } = await this.supabase
                .from("products")
                .select("stock_quantity")
                .eq("id", item.productId)
                .single();

            if (product) {
                const newQuantity = product.stock_quantity - item.quantity;
                const inStock = newQuantity > 0;

                await this.supabase
                    .from("products")
                    .update({
                        stock_quantity: newQuantity,
                        in_stock: inStock,
                    })
                    .eq("id", item.productId);
            }
        }

        return {
            orderId: order.id,
            orderNumber: order.order_number,
            status: order.status,
            total: order.total,
        };
    }

    /**
     * Generate unique order number
     */
    private async generateOrderNumber(): Promise<string> {
        const year = new Date().getFullYear();
        const month = String(new Date().getMonth() + 1).padStart(2, "0");

        // Get the latest order number for this month
        const { data, error } = await this.supabase
            .from("orders")
            .select("order_number")
            .ilike("order_number", `ORD-${year}-${month}-%`)
            .order("order_number", { ascending: false })
            .limit(1);

        if (error) {
            console.error("Error generating order number:", error);
            return `ORD-${year}-${month}-0001`;
        }

        let sequence = 1;
        if (data && data.length > 0) {
            const lastNumber = data[0].order_number;
            const lastSeq = parseInt(lastNumber.split("-").pop() || "0");
            sequence = lastSeq + 1;
        }

        return `ORD-${year}-${month}-${String(sequence).padStart(4, "0")}`;
    }

    /**
     * Get order by ID
     */
    async getOrder(orderId: string): Promise<any> {
        const { data, error } = await this.supabase
            .from("orders")
            .select(
                `
        *,
        order_items (*)
      `
            )
            .eq("id", orderId)
            .single();

        if (error) {
            console.error("Error fetching order:", error);
            return null;
        }

        return data;
    }

    /**
     * Get order by order number
     */
    async getOrderByNumber(orderNumber: string): Promise<any> {
        const { data, error } = await this.supabase
            .from("orders")
            .select(
                `
        *,
        order_items (*)
      `
            )
            .eq("order_number", orderNumber)
            .single();

        if (error) {
            console.error("Error fetching order:", error);
            return null;
        }

        return data;
    }

    /**
     * Get user's orders
     */
    async getUserOrders(userId: string): Promise<any[]> {
        const { data, error } = await this.supabase
            .from("orders")
            .select(
                `
        *,
        order_items (*)
      `
            )
            .eq("user_id", userId)
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Error fetching user orders:", error);
            return [];
        }

        return data || [];
    }

    /**
     * Update order status (admin only)
     */
    async updateOrderStatus(
        orderId: string,
        status: string,
        trackingNumber?: string,
        trackingUrl?: string
    ): Promise<void> {
        const supabase = await createServerSupabaseClient();
        const updates: any = { status };

        if (trackingNumber) updates.tracking_number = trackingNumber;
        if (trackingUrl) updates.tracking_url = trackingUrl;
        if (status === "delivered") updates.delivered_at = new Date().toISOString();

        const { error } = await supabase
            .from("orders")
            .update(updates)
            .eq("id", orderId);

        if (error) {
            console.error("Error updating order status:", error);
            throw new Error(error.message);
        }
    }

    /**
     * Update payment status
     */
    async updatePaymentStatus(
        orderId: string,
        paymentStatus: string,
        paymentIntentId?: string
    ): Promise<void> {
        const updates: any = { payment_status: paymentStatus };
        if (paymentIntentId) updates.payment_intent_id = paymentIntentId;

        const { error } = await this.supabase
            .from("orders")
            .update(updates)
            .eq("id", orderId);

        if (error) {
            console.error("Error updating payment status:", error);
            throw new Error(error.message);
        }
    }

    /**
     * Apply coupon code
     */
    async validateCoupon(
        code: string,
        subtotal: number
    ): Promise<{ valid: boolean; discount: number; message?: string }> {
        // Mock coupon validation - replace with actual coupon logic
        const coupons: Record<
            string,
            { type: "percentage" | "fixed"; value: number; minSpend?: number }
        > = {
            WELCOME10: { type: "percentage", value: 10, minSpend: 1000 },
            SLIM15: { type: "percentage", value: 15, minSpend: 2000 },
            FREESHIP: { type: "fixed", value: 300, minSpend: 3000 },
            EMIERA20: { type: "percentage", value: 20, minSpend: 5000 },
        };

        const coupon = coupons[code.toUpperCase()];

        if (!coupon) {
            return { valid: false, discount: 0, message: "Invalid coupon code" };
        }

        if (coupon.minSpend && subtotal < coupon.minSpend) {
            return {
                valid: false,
                discount: 0,
                message: `Minimum spend of KES ${coupon.minSpend.toLocaleString()} required`,
            };
        }

        let discount = 0;
        if (coupon.type === "percentage") {
            discount = (subtotal * coupon.value) / 100;
        } else {
            discount = coupon.value;
        }

        return { valid: true, discount, message: "Coupon applied successfully!" };
    }
}

export const cartService = new CartService();