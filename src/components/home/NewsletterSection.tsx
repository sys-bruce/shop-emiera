"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function NewsletterSection() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setStatus("loading");

        // TODO: Integrate with newsletter API
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            console.log("Newsletter signup:", email);
            setStatus("success");
            setEmail("");
            setTimeout(() => setStatus("idle"), 3000);
        } catch {
            setStatus("error");
            setTimeout(() => setStatus("idle"), 3000);
        }
    };

    return (
        <section className="py-16 md:py-24 bg-gradient-to-r from-brand-purple-deep to-brand-purple-dark">
            <div className="container mx-auto px-4 md:px-8">
                <div className="max-w-3xl mx-auto text-center">
                    <ScrollReveal>
                        <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 mb-6">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-purple-light animate-pulse" />
                            <span className="text-[10px] tracking-[0.2em] uppercase text-white/80">
                Stay Updated
              </span>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={100}>
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white font-light mb-4">
                            Join the <em className="text-brand-purple-light not-italic">Slay List</em>
                        </h2>
                        <p className="text-white/60 text-sm max-w-md mx-auto mb-8">
                            Be the first to know about new arrivals, exclusive drops, and special offers.
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={200}>
                        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                            <Input
                                type="email"
                                placeholder="Your email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-brand-purple-light h-12"
                            />
                            <Button
                                type="submit"
                                disabled={status === "loading"}
                                className="bg-brand-purple-light hover:bg-brand-purple text-brand-purple-deep font-semibold h-12 px-8 whitespace-nowrap"
                            >
                                {status === "loading" ? "Subscribing..." : "Subscribe"}
                            </Button>
                        </form>

                        {status === "success" && (
                            <p className="text-green-300 text-sm mt-3 animate-fade-up">
                                ✓ Thanks for subscribing! Check your inbox.
                            </p>
                        )}
                        {status === "error" && (
                            <p className="text-red-300 text-sm mt-3 animate-fade-up">
                                ✗ Something went wrong. Please try again.
                            </p>
                        )}

                        <p className="text-white/40 text-[10px] tracking-wide mt-4">
                            No spam. Unsubscribe anytime.
                        </p>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}