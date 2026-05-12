import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { cartService } from "@/services/cartService";

// Checkout request validation
interface CheckoutRequest {
    items: {
        id: string;
        productId: string;
        name: string;
        price: number;
        quantity: number;
        image: string;
        size?: string;
        color?: string;
    }[];
    customerInfo: {
        name: string;
        email: string;
        phone: string;
    };
    deliveryMethod: "delivery" | "pickup";
    deliveryAddress?: {
        street: string;
        city: string;
        estate: string;
        landmark?: string;
    };
    pickupLocation?: string;
    paymentMethod: string;
    notes?: string;
    couponCode?: string;
}

// POST /api/checkout - Process checkout and create order
export async function POST(request: NextRequest) {
    try {
        const supabase = await createServerSupabaseClient();
        const body: CheckoutRequest = await request.json();

        // Validate required fields
        if (!body.items || body.items.length === 0) {
            return NextResponse.json(
                { success: false, error: "Cart is empty" },
                { status: 400 }
            );
        }

        if (!body.customerInfo?.name || !body.customerInfo?.email || !body.customerInfo?.phone) {
            return NextResponse.json(
                { success: false, error: "Customer information is required" },
                { status: 400 }
            );
        }

        if (body.deliveryMethod === "delivery" && !body.deliveryAddress) {
            return NextResponse.json(
                { success: false, error: "Delivery address is required" },
                { status: 400 }
            );
        }

        if (body.deliveryMethod === "pickup" && !body.pickupLocation) {
            return NextResponse.json(
                { success: false, error: "Pickup location is required" },
                { status: 400 }
            );
        }

        // Get current user (if authenticated)
        const { data: { user } } = await supabase.auth.getUser();

        // Calculate totals
        const subtotal = body.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const deliveryFee = body.deliveryMethod === "delivery" ? (subtotal >= 5000 ? 0 : 300) : 0;

        let discount = 0;
        let couponCode = null;

        // Apply coupon if provided
        if (body.couponCode) {
            const couponValidation = await cartService.validateCoupon(body.couponCode, subtotal);
            if (couponValidation.valid) {
                discount = couponValidation.discount;
                couponCode = body.couponCode;
            }
        }

        const total = subtotal - discount + deliveryFee;

        // Generate order number
        const orderNumber = await generateOrderNumber();

        // Create order
        const { data: order, error: orderError } = await supabase
            .from("orders")
            .insert({
                order_number: orderNumber,
                user_id: user?.id || null,
                status: "pending",
                payment_status: "pending",
                subtotal: subtotal,
                discount: discount,
                delivery_fee: deliveryFee,
                total: total,
                coupon_code: couponCode,
                delivery_method: body.deliveryMethod,
                delivery_address: body.deliveryAddress,
                pickup_location: body.pickupLocation,
                customer_name: body.customerInfo.name,
                customer_email: body.customerInfo.email,
                customer_phone: body.customerInfo.phone,
                notes: body.notes,
            })
            .select()
            .single();

        if (orderError) {
            console.error("Error creating order:", orderError);
            return NextResponse.json(
                { success: false, error: "Failed to create order" },
                { status: 500 }
            );
        }

        // Create order items
        for (const item of body.items) {
            const { error: itemError } = await supabase
                .from("order_items")
                .insert({
                    order_id: order.id,
                    product_id: item.productId,
                    product_name: item.name,
                    product_price: item.price,
                    quantity: item.quantity,
                    size: item.size || null,
                    color: item.color || null,
                    total: item.price * item.quantity,
                });

            if (itemError) {
                console.error("Error creating order item:", itemError);
                // Note: In production, you might want to rollback the order
            }
        }

        // Clear user's cart if authenticated
        if (user?.id) {
            await supabase
                .from("cart_items")
                .delete()
                .eq("user_id", user.id);
        }

        // Return order details for payment processing
        return NextResponse.json({
            success: true,
            data: {
                orderId: order.id,
                orderNumber: order.order_number,
                total: order.total,
                paymentStatus: order.payment_status,
            },
        });
    } catch (error) {
        console.error("POST /api/checkout error:", error);
        return NextResponse.json(
            {
                success: false,
                error: "Failed to process checkout",
                message: error instanceof Error ? error.message : "Unknown error",
            },
            { status: 500 }
        );
    }
}

// Helper function to generate order number
async function generateOrderNumber(): Promise<string> {
    const supabase = await createServerSupabaseClient();
    const year = new Date().getFullYear();
    const month = String(new Date().getMonth() + 1).padStart(2, "0");

    const { data, error } = await supabase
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

// GET /api/checkout - Get checkout session
export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const orderId = searchParams.get("orderId");

        if (!orderId) {
            return NextResponse.json(
                { success: false, error: "Order ID is required" },
                { status: 400 }
            );
        }

        const supabase = await createServerSupabaseClient();
        const { data: order, error } = await supabase
            .from("orders")
            .select(`
        *,
        order_items (*)
      `)
            .eq("id", orderId)
            .single();

        if (error) {
            return NextResponse.json(
                { success: false, error: "Order not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: order,
        });
    } catch (error) {
        console.error("GET /api/checkout error:", error);
        return NextResponse.json(
            { success: false, error: "Failed to fetch order" },
            { status: 500 }
        );
    }
}