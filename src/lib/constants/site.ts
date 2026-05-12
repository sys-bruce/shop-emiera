export const siteConfig = {
    name: "Shop Emiera",
    tagline: "Everyday slay",
    description: "Curated women's fashion for the modern Nairobi woman. From casual chic to evening glam. Every piece, perfectly you.",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://shopemiera.com",
    ogImage: "/images/og-image.jpg",
    links: {
        instagramShop: "https://instagram.com/shop.emiera",
        instagramFounder: "https://instagram.com/candy.omondi",
        twitter: "https://twitter.com/shopemiera",
        whatsapp: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "254700000000"}`,
        email: `mailto:${process.env.NEXT_PUBLIC_EMAIL || "hello@shopemiera.com"}`,
    },
    contact: {
        email: process.env.NEXT_PUBLIC_EMAIL || "hello@shopemiera.com",
        phone: process.env.NEXT_PUBLIC_PHONE_NUMBER || "+254 700 000000",
        whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "254700000000",
        location: "Nairobi, Kenya",
    },
    delivery: {
        freeDeliveryThreshold: 5000, // KES
        deliveryFee: 300, // KES for Nairobi CBD
        estimatedDays: "2-5 business days",
    },
    social: {
        instagram: "@shop.emiera",
        tiktok: "@shop.emiera",
    },
} as const;

export type SiteConfig = typeof siteConfig;