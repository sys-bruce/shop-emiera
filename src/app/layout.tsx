import type { Metadata } from "next";
import { Cormorant_Garamond, Josefin_Sans, Dancing_Script } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { CartProvider } from "@/components/providers/CartProvider";
import { ToastProvider } from "@/components/providers/ToastProvider";
import { CustomCursor } from "@/components/shared/CustomCursor";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

// Font configuration
const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["300", "400", "600"],
    variable: "--font-cormorant",
});

const josefin = Josefin_Sans({
    subsets: ["latin"],
    weight: ["300", "400", "600"],
    variable: "--font-josefin",
});

const dancingScript = Dancing_Script({
    subsets: ["latin"],
    weight: ["600"],
    variable: "--font-dancing",
});

// Metadata
export const metadata: Metadata = {
    title: "Shop Emiera — Everyday Slay",
    description: "Curated women's fashion for the modern Nairobi woman. From casual chic to evening glam. Every piece, perfectly you.",
    keywords: "women's fashion, Nairobi boutique, dresses, tops, bottoms, African fashion, Shop Emiera",
    authors: [{ name: "Shop Emiera", url: "https://shopemiera.com" }],
    openGraph: {
        title: "Shop Emiera — Everyday Slay",
        description: "Curated women's fashion boutique based in Nairobi",
        url: "https://shopemiera.com",
        siteName: "Shop Emiera",
        images: [
            {
                url: "/images/og-image.jpg",
                width: 1200,
                height: 630,
                alt: "Shop Emiera",
            },
        ],
        locale: "en_KE",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Shop Emiera — Everyday Slay",
        description: "Curated women's fashion boutique based in Nairobi",
        images: ["/images/twitter-image.jpg"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    icons: {
        icon: "/favicon.ico",
        apple: "/apple-icon.png",
    },
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${cormorant.variable} ${josefin.variable} ${dancingScript.variable}`} suppressHydrationWarning>
        <body className="font-sans">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
            <AuthProvider>
                <CartProvider>
                    <ToastProvider />
                    <CustomCursor />
                    <TopBar />
                    <Header />
                    <main className="min-h-screen pt-[72px] lg:pt-[88px]">
                        {children}
                    </main>
                    <Footer />
                </CartProvider>
            </AuthProvider>
        </ThemeProvider>
        </body>
        </html>
    );
}