import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { navigation, siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface FooterProps {
    className?: string;
}

export function Footer({ className }: FooterProps) {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={cn("bg-brand-purple-deep text-white/70", className)}>
            {/* Main Footer */}
            <div className="container mx-auto px-4 md:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <svg
                                className="h-8 w-8 text-brand-purple-light"
                                viewBox="0 0 60 60"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M30 18 C30 18 30 12 35 10 C40 8 42 12 40 16 C38 18 35 18 32 20"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    fill="none"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M30 20 L8 44 Q6 47 10 48 L50 48 Q54 47 52 44 Z"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <line
                                    x1="30"
                                    y1="20"
                                    x2="30"
                                    y2="28"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div>
                                <div className="font-sans font-semibold text-sm tracking-[0.2em] text-white uppercase">
                                    Shop Emiera
                                </div>
                                <div className="font-script text-sm text-brand-purple-light">
                                    Everyday slay
                                </div>
                            </div>
                        </div>
                        <p className="text-sm leading-relaxed max-w-xs">
                            Your go-to online boutique for curated ladies fashion. Nairobi's closet, delivered to you.
                        </p>
                        <div className="flex gap-3 pt-2">
                            <a
                                href={siteConfig.links.instagramShop}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-brand-purple-light hover:border-brand-purple-light transition-all duration-300"
                                aria-label="Instagram"
                            >
                                📸
                            </a>
                            <a
                                href={siteConfig.links.whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-brand-purple-light hover:border-brand-purple-light transition-all duration-300"
                                aria-label="WhatsApp"
                            >
                                💬
                            </a>
                            <a
                                href={siteConfig.links.instagramFounder}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-brand-purple-light hover:border-brand-purple-light transition-all duration-300"
                                aria-label="Founder"
                            >
                                👤
                            </a>
                        </div>
                    </div>

                    {/* Shop Links */}
                    <div>
                        <h4 className="text-white text-xs tracking-[0.2em] uppercase mb-4 font-semibold">
                            Shop
                        </h4>
                        <ul className="space-y-2">
                            {navigation.footer.shop.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-white/60 hover:text-brand-purple-light transition-colors"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Help Links */}
                    <div>
                        <h4 className="text-white text-xs tracking-[0.2em] uppercase mb-4 font-semibold">
                            Help
                        </h4>
                        <ul className="space-y-2">
                            {navigation.footer.help.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-white/60 hover:text-brand-purple-light transition-colors"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter Column */}
                    <div>
                        <h4 className="text-white text-xs tracking-[0.2em] uppercase mb-4 font-semibold">
                            Newsletter
                        </h4>
                        <p className="text-sm text-white/60 mb-4">
                            Subscribe to get updates on new arrivals and exclusive offers.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-2">
                            <Input
                                type="email"
                                placeholder="Your email address"
                                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-brand-purple-light"
                            />
                            <Button className="bg-brand-purple hover:bg-brand-purple-light text-white whitespace-nowrap">
                                Subscribe
                            </Button>
                        </div>
                        <p className="text-xs text-white/40 mt-3">
                            No spam. Unsubscribe anytime.
                        </p>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10 py-6">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
                        <div className="text-white/50">
                            © {currentYear} Shop Emiera. All rights reserved.
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex gap-2 text-lg">
                                <span>💳</span>
                                <span>📱</span>
                                <span>🏦</span>
                            </div>
                            <span className="text-white/50">Made with 💜 in Nairobi</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}