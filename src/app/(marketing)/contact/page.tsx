"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Instagram, MessageCircle, Clock, Send, CheckCircle } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { showSuccessToast, showErrorToast } from "@/stores/uiStore";

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const contactMethods = [
        {
            icon: Mail,
            title: "Email Us",
            details: "hello@shopemiera.com",
            action: "mailto:hello@shopemiera.com",
            color: "bg-blue-500",
        },
        {
            icon: Phone,
            title: "Call Us",
            details: "+254 700 000000",
            action: "tel:+254700000000",
            color: "bg-green-500",
        },
        {
            icon: Instagram,
            title: "DM on Instagram",
            details: "@shop.emiera",
            action: "https://instagram.com/shop.emiera",
            color: "bg-pink-500",
        },
        {
            icon: MessageCircle,
            title: "WhatsApp",
            details: "+254 700 000000",
            action: "https://wa.me/254700000000",
            color: "bg-green-600",
        },
    ];

    const faqs = [
        {
            question: "How long does delivery take?",
            answer: "Delivery within Nairobi takes 2-5 business days. Pickup orders are ready in 1-2 business days.",
        },
        {
            question: "Do you ship outside Nairobi?",
            answer: "Currently we only deliver within Nairobi and surrounding areas. We're working on expanding our delivery zones!",
        },
        {
            question: "What is your return policy?",
            answer: "We offer 14-day returns on unworn items with original tags attached. Contact us to initiate a return.",
        },
        {
            question: "How can I track my order?",
            answer: "Once your order is shipped, you'll receive a tracking number via email. You can also track your order on our Track Order page.",
        },
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            console.log("Contact form submitted:", formData);
            setIsSubmitted(true);
            setFormData({ name: "", email: "", subject: "", message: "" });
            showSuccessToast("Message sent! We'll get back to you soon.");

            setTimeout(() => setIsSubmitted(false), 3000);
        } catch (error) {
            showErrorToast("Failed to send message. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-brand-purple-deep to-brand-purple-dark text-white py-16 md:py-20">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4">
                            Get in <em className="text-brand-purple-light not-italic">Touch</em>
                        </h1>
                        <p className="text-white/80 max-w-2xl mx-auto">
                            Have questions? We'd love to hear from you. Send us a message and we'll
                            respond as soon as possible.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            <div className="container mx-auto px-4 py-12 md:py-16">
                {/* Contact Methods */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {contactMethods.map((method, index) => (
                        <ScrollReveal key={method.title} delay={index * 100}>
                            <a
                                href={method.action}
                                target={method.title !== "Email Us" && method.title !== "Call Us" ? "_blank" : undefined}
                                rel={method.title !== "Email Us" && method.title !== "Call Us" ? "noopener noreferrer" : undefined}
                                className="block group"
                            >
                                <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                    <div className={`w-12 h-12 ${method.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                                        <method.icon className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="font-semibold text-brand-purple-deep mb-1">{method.title}</h3>
                                    <p className="text-sm text-gray-500">{method.details}</p>
                                </div>
                            </a>
                        </ScrollReveal>
                    ))}
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <ScrollReveal direction="left">
                        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                            <h2 className="font-serif text-2xl text-brand-purple-deep mb-6">
                                Send us a Message
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <Label htmlFor="name">Your Name *</Label>
                                    <Input
                                        id="name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                        className="mt-1"
                                    />
                                </div>

                                <div>
                                    <Label htmlFor="email">Email Address *</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                        className="mt-1"
                                    />
                                </div>

                                <div>
                                    <Label htmlFor="subject">Subject *</Label>
                                    <Input
                                        id="subject"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        required
                                        className="mt-1"
                                    />
                                </div>

                                <div>
                                    <Label htmlFor="message">Message *</Label>
                                    <Textarea
                                        id="message"
                                        rows={5}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        required
                                        className="mt-1"
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-brand-purple-dark hover:bg-brand-purple"
                                >
                                    {isSubmitting ? (
                                        "Sending..."
                                    ) : isSubmitted ? (
                                        <>
                                            Sent! <CheckCircle className="ml-2 h-4 w-4" />
                                        </>
                                    ) : (
                                        <>
                                            Send Message
                                            <Send className="ml-2 h-4 w-4" />
                                        </>
                                    )}
                                </Button>
                            </form>
                        </div>
                    </ScrollReveal>

                    {/* FAQ & Info */}
                    <ScrollReveal direction="right">
                        <div className="space-y-8">
                            {/* Business Hours */}
                            <div className="bg-gray-50 rounded-xl p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <Clock className="h-6 w-6 text-brand-purple" />
                                    <h3 className="font-serif text-xl text-brand-purple-deep">Business Hours</h3>
                                </div>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Monday - Friday</span>
                                        <span className="font-medium">9:00 AM - 6:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Saturday</span>
                                        <span className="font-medium">10:00 AM - 4:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Sunday</span>
                                        <span className="font-medium">Closed</span>
                                    </div>
                                </div>
                            </div>

                            {/* Location */}
                            <div className="bg-gray-50 rounded-xl p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <MapPin className="h-6 w-6 text-brand-purple" />
                                    <h3 className="font-serif text-xl text-brand-purple-deep">Our Location</h3>
                                </div>
                                <p className="text-gray-600 text-sm">
                                    Nairobi, Kenya
                                    <br />
                                    Online boutique — delivery & pickup coordination
                                </p>
                                <div className="mt-4 h-32 bg-gradient-to-br from-brand-lavender to-brand-purple-light rounded-lg flex items-center justify-center">
                                    <span className="text-4xl">🗺️</span>
                                </div>
                            </div>

                            {/* Quick FAQ */}
                            <div className="bg-gray-50 rounded-xl p-6">
                                <h3 className="font-serif text-xl text-brand-purple-deep mb-4">
                                    Quick Answers
                                </h3>
                                <div className="space-y-4">
                                    {faqs.slice(0, 2).map((faq) => (
                                        <div key={faq.question}>
                                            <p className="font-medium text-sm text-brand-purple-deep mb-1">
                                                {faq.question}
                                            </p>
                                            <p className="text-sm text-gray-500">{faq.answer}</p>
                                        </div>
                                    ))}
                                    <div className="pt-2">
                                        <Link href="/faq" className="text-sm text-brand-purple hover:underline">
                                            View all FAQs →
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>

                {/* Map Section */}
                <ScrollReveal delay={200}>
                    <div className="mt-16">
                        <div className="bg-gradient-to-br from-brand-lavender to-brand-purple-light rounded-xl overflow-hidden p-8 text-center">
                            <h3 className="font-serif text-xl text-brand-purple-deep mb-2">
                                Visit Our Showroom (Coming Soon)
                            </h3>
                            <p className="text-gray-600 text-sm mb-4">
                                We're working on opening a physical showroom in Nairobi. Stay tuned!
                            </p>
                            <div className="flex justify-center gap-2 text-2xl">
                                <span>🏗️</span>
                                <span>✨</span>
                                <span>🏬</span>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </main>
    );
}