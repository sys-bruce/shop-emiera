"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Search, Package, Truck, RotateCcw, CreditCard, HelpCircle, Shield, User, MessageCircle } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";

interface FAQItem {
    question: string;
    answer: string;
    category: string;
}

const faqs: FAQItem[] = [
    // Orders
    {
        category: "Orders",
        question: "How do I place an order?",
        answer: "You can place an order directly through our website by adding items to your cart and proceeding to checkout. You can also DM us on Instagram @shop.emiera for assistance with ordering.",
    },
    {
        category: "Orders",
        question: "Can I modify or cancel my order?",
        answer: "Orders can be modified or cancelled within 1 hour of placement. Please contact us immediately via WhatsApp or Instagram DM with your order number.",
    },
    {
        category: "Orders",
        question: "How do I track my order?",
        answer: "Once your order is shipped, you'll receive a tracking number via email. You can also track your order on our Track Order page using your order number.",
    },

    // Delivery
    {
        category: "Delivery",
        question: "How long does delivery take?",
        answer: "Delivery within Nairobi takes 2-5 business days. Pickup orders are ready in 1-2 business days. You'll receive a notification when your order is ready for pickup or out for delivery.",
    },
    {
        category: "Delivery",
        question: "How much is delivery?",
        answer: "Delivery within Nairobi CBD is KES 300. Orders over KES 5,000 qualify for FREE delivery. Pickup from our locations is always free.",
    },
    {
        category: "Delivery",
        question: "Do you deliver outside Nairobi?",
        answer: "Currently we only deliver within Nairobi and surrounding areas. We're working on expanding our delivery zones. Follow us on Instagram for updates!",
    },
    {
        category: "Delivery",
        question: "Where can I pick up my order?",
        answer: "We have pickup locations in Nairobi CBD (Kenya House), Westlands (Sarit Centre), and Kilimani (Yaya Centre). Select your preferred pickup location at checkout.",
    },

    // Returns
    {
        category: "Returns",
        question: "What is your return policy?",
        answer: "We offer 14-day returns on unworn, unwashed items with original tags attached. Returns are subject to inspection. Sale items are final sale unless defective.",
    },
    {
        category: "Returns",
        question: "How do I initiate a return?",
        answer: "Contact us via WhatsApp or Instagram DM with your order number and reason for return. We'll guide you through the process. Return shipping costs are covered by the customer.",
    },
    {
        category: "Returns",
        question: "When will I get my refund?",
        answer: "Refunds are processed within 5-7 business days after we receive and inspect the returned item. Refunds are issued to your original payment method.",
    },

    // Payments
    {
        category: "Payments",
        question: "What payment methods do you accept?",
        answer: "We accept M-Pesa, Credit/Debit Cards (Visa, Mastercard), Bank Transfer, and Cash on Delivery (Nairobi only). All payments are secure and encrypted.",
    },
    {
        category: "Payments",
        question: "Is it safe to pay online?",
        answer: "Yes! We use industry-standard SSL encryption and secure payment gateways. Your payment information is never stored on our servers.",
    },
    {
        category: "Payments",
        question: "How do I pay with M-Pesa?",
        answer: "Select M-Pesa at checkout. You'll receive a prompt to enter your M-Pesa number. A STK push will be sent to your phone for payment confirmation.",
    },

    // Products
    {
        category: "Products",
        question: "Are the products true to size?",
        answer: "We provide detailed size guides for each product. Most items are true to size, but we recommend checking the size guide and product measurements before ordering.",
    },
    {
        category: "Products",
        question: "What if an item is out of stock?",
        answer: "Out of stock items cannot be ordered. You can sign up for restock notifications by clicking 'Notify Me' on the product page, or DM us on Instagram to inquire.",
    },
    {
        category: "Products",
        question: "Do you have a physical store?",
        answer: "We're currently an online-only boutique with pickup locations. We're working on opening a physical showroom in Nairobi — stay tuned!",
    },

    // Account
    {
        category: "Account",
        question: "How do I create an account?",
        answer: "Click on the account icon in the header and select 'Register'. You can also create an account during checkout using your email address.",
    },
    {
        category: "Account",
        question: "How do I reset my password?",
        answer: "Click 'Forgot Password' on the login page and enter your email address. You'll receive a password reset link.",
    },
    {
        category: "Account",
        question: "How do I view my order history?",
        answer: "Log into your account and go to 'My Orders'. You'll see a list of all your past and current orders.",
    },
];

const categories = ["All", "Orders", "Delivery", "Returns", "Payments", "Products", "Account"];
const categoryIcons: Record<string, React.ReactNode> = {
    Orders: <Package className="h-4 w-4" />,
    Delivery: <Truck className="h-4 w-4" />,
    Returns: <RotateCcw className="h-4 w-4" />,
    Payments: <CreditCard className="h-4 w-4" />,
    Products: <HelpCircle className="h-4 w-4" />,
    Account: <User className="h-4 w-4" />,
};

export default function FAQPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [openItems, setOpenItems] = useState<Set<number>>(new Set());

    const toggleItem = (index: number) => {
        const newOpen = new Set(openItems);
        if (newOpen.has(index)) {
            newOpen.delete(index);
        } else {
            newOpen.add(index);
        }
        setOpenItems(newOpen);
    };

    const filteredFaqs = faqs.filter((faq) => {
        const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
        const matchesSearch = searchQuery === "" ||
            faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <main className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-brand-purple-deep to-brand-purple-dark text-white py-16 md:py-20">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4">
                            Frequently Asked <em className="text-brand-purple-light not-italic">Questions</em>
                        </h1>
                        <p className="text-white/80 max-w-2xl mx-auto">
                            Find answers to common questions about ordering, delivery, returns, and more.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            <div className="container mx-auto px-4 py-12 md:py-16">
                {/* Search Bar */}
                <ScrollReveal>
                    <div className="max-w-xl mx-auto mb-10">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input
                                type="text"
                                placeholder="Search for answers..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-12 h-12 text-base"
                            />
                        </div>
                    </div>
                </ScrollReveal>

                {/* Category Tabs */}
                <ScrollReveal delay={100}>
                    <div className="flex flex-wrap justify-center gap-2 mb-10">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={cn(
                                    "flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all duration-300",
                                    activeCategory === category
                                        ? "bg-brand-purple text-white"
                                        : "bg-gray-100 text-gray-600 hover:bg-brand-purple/10 hover:text-brand-purple"
                                )}
                            >
                                {category !== "All" && categoryIcons[category]}
                                {category}
                            </button>
                        ))}
                    </div>
                </ScrollReveal>

                {/* FAQ Accordion */}
                <div className="max-w-3xl mx-auto">
                    {filteredFaqs.length === 0 ? (
                        <div className="text-center py-12">
                            <HelpCircle className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                            <h3 className="font-serif text-xl text-brand-purple-deep mb-2">
                                No results found
                            </h3>
                            <p className="text-gray-500">
                                Try adjusting your search or browse by category
                            </p>
                            <button
                                onClick={() => {
                                    setSearchQuery("");
                                    setActiveCategory("All");
                                }}
                                className="mt-4 text-brand-purple hover:underline"
                            >
                                Clear filters
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredFaqs.map((faq, index) => (
                                <ScrollReveal key={index} delay={index * 50}>
                                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                                        <button
                                            onClick={() => toggleItem(index)}
                                            className="w-full flex justify-between items-center p-5 text-left hover:bg-gray-50 transition-colors"
                                        >
                      <span className="font-medium text-brand-purple-deep">
                        {faq.question}
                      </span>
                                            <ChevronDown
                                                className={cn(
                                                    "h-5 w-5 text-gray-400 transition-transform duration-300",
                                                    openItems.has(index) && "rotate-180"
                                                )}
                                            />
                                        </button>
                                        <div
                                            className={cn(
                                                "px-5 overflow-hidden transition-all duration-300",
                                                openItems.has(index) ? "pb-5 max-h-96" : "max-h-0"
                                            )}
                                        >
                                            <p className="text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    )}
                </div>

                {/* Still Have Questions */}
                <ScrollReveal delay={200}>
                    <div className="mt-16 text-center bg-gradient-to-r from-brand-purple-deep to-brand-purple-dark rounded-2xl p-8 text-white">
                        <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-80" />
                        <h3 className="font-serif text-2xl mb-2">Still have questions?</h3>
                        <p className="text-white/70 mb-6 max-w-md mx-auto">
                            Can't find the answer you're looking for? We're here to help!
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Link href="/contact">
                                <Button className="bg-white text-brand-purple-deep hover:bg-gray-100">
                                    Contact Us
                                </Button>
                            </Link>
                            <a
                                href="https://wa.me/254700000000"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button variant="outline" className="border-white text-white hover:bg-white/10">
                                    WhatsApp Us
                                </Button>
                            </a>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </main>
    );
}