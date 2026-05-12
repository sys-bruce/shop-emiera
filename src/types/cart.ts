import { ProductSize, ProductColor, Product } from "./product";

// Cart Item Interface
export interface CartItem {
    id: string; // Unique cart item ID (generated client-side)
    productId: string;
    name: string;
    price: number;
    comparePrice: number | null;
    quantity: number;
    image: string;
    size?: ProductSize;
    color?: ProductColor;
    slug?: string;
    maxStock?: number;
}

// Cart State Interface
export interface CartState {
    items: CartItem[];
    isLoading: boolean;
    couponCode: string | null;
    couponDiscount: number;
}

// Cart Summary Interface
export interface CartSummary {
    subtotal: number;
    discount: number;
    deliveryFee: number;
    tax: number;
    total: number;
    itemCount: number;
    uniqueItemCount: number;
}

// Delivery Method
export type DeliveryMethod = "delivery" | "pickup";

// Delivery Address
export interface DeliveryAddress {
    street: string;
    city: string;
    estate: string;
    landmark?: string;
    instructions?: string;
}

// Pickup Location
export interface PickupLocation {
    id: string;
    name: string;
    address: string;
    hours: string;
}

// Available pickup locations
export const pickupLocations: PickupLocation[] = [
    {
        id: "cbd",
        name: "Nairobi CBD",
        address: "Moi Avenue, Kenya House, 3rd Floor",
        hours: "Mon-Fri: 9am-5pm, Sat: 10am-2pm",
    },
    {
        id: "westlands",
        name: "Westlands",
        address: "Sarit Centre, Ground Floor",
        hours: "Mon-Fri: 9am-6pm, Sat: 10am-4pm",
    },
    {
        id: "kilimani",
        name: "Kilimani",
        address: "Yaya Centre, 1st Floor",
        hours: "Mon-Fri: 9am-5pm, Sat: 10am-3pm",
    },
];

// Order Status
export type OrderStatus =
    | "pending"
    | "confirmed"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled";

// Payment Status
export type PaymentStatus =
    | "pending"
    | "paid"
    | "failed"
    | "refunded";

// Order Interface
export interface Order {
    id: string;
    orderNumber: string;
    userId: string | null;
    status: OrderStatus;
    paymentStatus: PaymentStatus;
    paymentIntentId: string | null;
    subtotal: number;
    discount: number;
    deliveryFee: number;
    tax: number;
    total: number;
    couponCode: string | null;
    couponDiscount: number;
    deliveryMethod: DeliveryMethod;
    deliveryAddress: DeliveryAddress | null;
    pickupLocation: string | null;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    notes: string | null;
    trackingNumber: string | null;
    trackingUrl: string | null;
    estimatedDeliveryDate: string | null;
    deliveredAt: string | null;
    createdAt: string;
    updatedAt: string;
}

// Order Item Interface
export interface OrderItem {
    id: string;
    orderId: string;
    productId: string;
    productName: string;
    productPrice: number;
    quantity: number;
    size: ProductSize | null;
    color: ProductColor | null;
    total: number;
    createdAt: string;
}

// Order with Items
export interface OrderWithItems extends Order {
    items: OrderItem[];
}

// Checkout Form Input
export interface CheckoutFormInput {
    // Customer Info
    customerName: string;
    customerEmail: string;
    customerPhone: string;

    // Delivery Method
    deliveryMethod: DeliveryMethod;

    // Delivery Address (if delivery method is "delivery")
    deliveryAddress?: {
        street: string;
        city: string;
        estate: string;
        landmark?: string;
    };

    // Pickup Location (if delivery method is "pickup")
    pickupLocation?: string;

    // Additional Info
    notes?: string;

    // Coupon
    couponCode?: string;
}

// Coupon Interface
export interface Coupon {
    id: string;
    code: string;
    description: string | null;
    type: "percentage" | "fixed";
    value: number;
    minSpend: number | null;
    maxDiscount: number | null;
    usageLimit: number | null;
    usedCount: number;
    startDate: string | null;
    endDate: string | null;
    isActive: boolean;
    createdAt: string;
}

// Coupon Validation Result
export interface CouponValidationResult {
    valid: boolean;
    discount: number;
    message?: string;
    coupon?: Coupon;
}

// Delivery Fee Configuration
export const DELIVERY_FEE = 300;
export const FREE_DELIVERY_THRESHOLD = 5000;

// Tax Rate (e.g., 16% VAT)
export const TAX_RATE = 0.16;

// Helper function to calculate cart summary
export const calculateCartSummary = (
    items: CartItem[],
    couponDiscount: number = 0,
    deliveryMethod: DeliveryMethod = "delivery"
): CartSummary => {
    const subtotal = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const discount = Math.min(couponDiscount, subtotal);
    const subtotalAfterDiscount = subtotal - discount;

    let deliveryFee = deliveryMethod === "delivery" ? DELIVERY_FEE : 0;
    if (subtotalAfterDiscount >= FREE_DELIVERY_THRESHOLD && deliveryMethod === "delivery") {
        deliveryFee = 0;
    }

    const tax = Math.round(subtotalAfterDiscount * TAX_RATE);
    const total = subtotalAfterDiscount + deliveryFee + tax;
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const uniqueItemCount = items.length;

    return {
        subtotal,
        discount,
        deliveryFee,
        tax,
        total,
        itemCount,
        uniqueItemCount,
    };
};

// Helper function to check if cart has free delivery eligible
export const isFreeDeliveryEligible = (
    items: CartItem[],
    couponDiscount: number = 0
): boolean => {
    const subtotal = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    return subtotal - couponDiscount >= FREE_DELIVERY_THRESHOLD;
};

// Helper function to get amount needed for free delivery
export const getAmountForFreeDelivery = (
    items: CartItem[],
    couponDiscount: number = 0
): number => {
    const subtotal = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    const remaining = FREE_DELIVERY_THRESHOLD - (subtotal - couponDiscount);
    return remaining > 0 ? remaining : 0;
};

// Helper function to validate cart item quantity against stock
export const validateCartItemQuantity = (
    item: CartItem,
    maxStock: number
): { valid: boolean; maxAllowed: number } => {
    const maxAllowed = Math.min(item.maxStock || maxStock, maxStock);
    const valid = item.quantity <= maxAllowed;
    return { valid, maxAllowed };
};

// Helper function to find duplicate cart items
export const findDuplicateCartItems = (
    items: CartItem[],
    newItem: Omit<CartItem, "id">
): CartItem | undefined => {
    return items.find(
        (item) =>
            item.productId === newItem.productId &&
            item.size === newItem.size &&
            item.color === newItem.color
    );
};