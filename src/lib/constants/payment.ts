// Payment Methods
export type PaymentMethod = "mpesa" | "card" | "bank_transfer" | "cash_on_delivery";

export interface PaymentMethodConfig {
    id: PaymentMethod;
    name: string;
    icon: string;
    description: string;
    enabled: boolean;
    isMobileMoney?: boolean;
    isCard?: boolean;
}

export const paymentMethods: PaymentMethodConfig[] = [
    {
        id: "mpesa",
        name: "M-Pesa",
        icon: "📱",
        description: "Pay via M-Pesa - Instant and secure",
        enabled: true,
        isMobileMoney: true,
    },
    {
        id: "card",
        name: "Card Payment",
        icon: "💳",
        description: "Visa, Mastercard, American Express",
        enabled: true,
        isCard: true,
    },
    {
        id: "bank_transfer",
        name: "Bank Transfer",
        icon: "🏦",
        description: "Direct bank transfer - ETA 1-2 business days",
        enabled: true,
    },
    {
        id: "cash_on_delivery",
        name: "Cash on Delivery",
        icon: "💵",
        description: "Pay when you receive your order (Nairobi only)",
        enabled: true,
    },
];

// Delivery Configuration
export const DELIVERY_CONFIG = {
    fee: 300, // KES
    freeThreshold: 5000, // KES - Free delivery on orders over this amount
    estimatedDays: "2-5 business days",
    estimatedDaysPickup: "1-2 business days",
    deliveryAreas: [
        "Nairobi CBD",
        "Westlands",
        "Kilimani",
        "Lavington",
        "Kilimani",
        "Karen",
        "Runda",
        "Gigiri",
        "Parklands",
        "South B",
        "South C",
        "Eastlands",
        "Kasarani",
        "Thika Road",
        "Kiambu Road",
    ],
};

// Pickup Locations
export interface PickupLocation {
    id: string;
    name: string;
    address: string;
    hours: string;
    coordinates?: { lat: number; lng: number };
}

export const PICKUP_LOCATIONS: PickupLocation[] = [
    {
        id: "cbd",
        name: "Nairobi CBD",
        address: "Moi Avenue, Kenya House, 3rd Floor, Nairobi",
        hours: "Mon-Fri: 9am-5pm, Sat: 10am-2pm",
        coordinates: { lat: -1.286389, lng: 36.817223 },
    },
    {
        id: "westlands",
        name: "Westlands",
        address: "Sarit Centre, Ground Floor, Westlands",
        hours: "Mon-Fri: 9am-6pm, Sat: 10am-4pm",
        coordinates: { lat: -1.263889, lng: 36.800833 },
    },
    {
        id: "kilimani",
        name: "Kilimani",
        address: "Yaya Centre, 1st Floor, Kilimani",
        hours: "Mon-Fri: 9am-5pm, Sat: 10am-3pm",
        coordinates: { lat: -1.290278, lng: 36.788611 },
    },
];

// M-Pesa Configuration
export const MPESA_CONFIG = {
    businessShortCode: process.env.NEXT_PUBLIC_MPESA_SHORTCODE || "174379",
    passkey: process.env.MPESA_PASSKEY || "",
    consumerKey: process.env.MPESA_CONSUMER_KEY || "",
    consumerSecret: process.env.MPESA_CONSUMER_SECRET || "",
    environment: (process.env.NEXT_PUBLIC_MPESA_ENVIRONMENT || "sandbox") as "sandbox" | "production",
    callbackUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/payments/mpesa/callback`,
};

// Stripe Configuration
export const STRIPE_CONFIG = {
    publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "",
    secretKey: process.env.STRIPE_SECRET_KEY || "",
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET || "",
    currency: "kes",
};

// Bank Transfer Details
export const BANK_DETAILS = {
    bankName: "Equity Bank",
    accountName: "Shop Emiera",
    accountNumber: "1234567890",
    branch: "Nairobi CBD",
    swiftCode: "EQBLKENA",
};

// Order Status Labels
export const orderStatusLabels: Record<string, { label: string; color: string; icon: string }> = {
    pending: { label: "Pending", color: "bg-yellow-500", icon: "⏳" },
    confirmed: { label: "Confirmed", color: "bg-blue-500", icon: "✓" },
    processing: { label: "Processing", color: "bg-purple-500", icon: "⚙️" },
    shipped: { label: "Shipped", color: "bg-indigo-500", icon: "🚚" },
    delivered: { label: "Delivered", color: "bg-green-500", icon: "✅" },
    cancelled: { label: "Cancelled", color: "bg-red-500", icon: "✗" },
};

// Payment Status Labels
export const paymentStatusLabels: Record<string, { label: string; color: string; icon: string }> = {
    pending: { label: "Pending", color: "bg-yellow-500", icon: "⏳" },
    paid: { label: "Paid", color: "bg-green-500", icon: "✅" },
    failed: { label: "Failed", color: "bg-red-500", icon: "❌" },
    refunded: { label: "Refunded", color: "bg-gray-500", icon: "↩️" },
};

// Helper function to format currency
export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};

// Helper function to calculate delivery fee
export const calculateDeliveryFee = (subtotal: number, deliveryMethod: "delivery" | "pickup"): number => {
    if (deliveryMethod === "pickup") return 0;
    if (subtotal >= DELIVERY_CONFIG.freeThreshold) return 0;
    return DELIVERY_CONFIG.fee;
};

// Helper function to format order number for display
export const formatOrderNumber = (orderNumber: string): string => {
    return orderNumber;
};

// Helper function to get estimated delivery date
export const getEstimatedDeliveryDate = (): string => {
    const date = new Date();
    date.setDate(date.getDate() + 5);
    return date.toLocaleDateString("en-KE", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    });
};