export const navigation = {
    main: [
        { name: "Home", href: "/" },
        { name: "Shop", href: "/shop" },
        { name: "Collections", href: "/collections" },
        { name: "Men's", href: "/mens", comingSoon: true },
        { name: "Contact", href: "/contact" },
    ],
    categories: [
        { name: "Dresses", href: "/shop/dresses", icon: "👗" },
        { name: "Tops & Blouses", href: "/shop/tops", icon: "👚" },
        { name: "Bottoms", href: "/shop/bottoms", icon: "👖" },
        { name: "Sets & Co-ords", href: "/shop/sets", icon: "🧥" },
        { name: "Accessories", href: "/shop/accessories", icon: "👜", comingSoon: true },
        { name: "Shoes", href: "/shop/shoes", icon: "👠", comingSoon: true },
    ],
    footer: {
        shop: [
            { name: "New Arrivals", href: "/shop?filter=new" },
            { name: "Best Sellers", href: "/shop?filter=bestsellers" },
            { name: "Sale", href: "/shop?filter=sale" },
            { name: "Dresses", href: "/shop/dresses" },
            { name: "Tops & Blouses", href: "/shop/tops" },
            { name: "Bottoms", href: "/shop/bottoms" },
            { name: "Sets & Co-ords", href: "/shop/sets" },
        ],
        help: [
            { name: "How to Order", href: "/faq#how-to-order" },
            { name: "Delivery Info", href: "/faq#delivery" },
            { name: "Returns Policy", href: "/faq#returns" },
            { name: "Size Guide", href: "/size-guide" },
            { name: "FAQs", href: "/faq" },
        ],
        about: [
            { name: "Our Story", href: "/about" },
            { name: "Contact Us", href: "/contact" },
            { name: "Meet the Founder", href: "https://instagram.com/candy.omondi", external: true },
            { name: "Men's Collection", href: "/mens", comingSoon: true },
        ],
    },
    user: [
        { name: "My Account", href: "/account" },
        { name: "My Orders", href: "/account/orders" },
        { name: "Wishlist", href: "/wishlist" },
        { name: "Track Order", href: "/track-order" },
    ],
} as const;

export type Navigation = typeof navigation;