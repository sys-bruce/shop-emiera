"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function MensComingSoon() {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            // TODO: Integrate with newsletter service
            console.log("Notified:", email);
            setSubscribed(true);
            setEmail("");
            setTimeout(() => setSubscribed(false), 3000);
        }
    };

    return (
        <section className="relative bg-brand-purple-deep overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-[-50%] right-[-10%] w-[500px] h-[500px] rounded-full bg-brand-purple/15 animate-pulse" />
            <div className="absolute bottom-[-40%] left-[20%] w-[300px] h-[300px] rounded-full bg-brand-purple/10 animate-float-slow" />

            <div className="container mx-auto px-4 md:px-8 py-16 md:py-24 lg:py-32">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                    {/* Left Content */}
                    <ScrollReveal direction="left" className="flex-1 text-center lg:text-left">
                        <div className="inline-flex items-center gap-3 mb-6">
                            <div className="w-10 h-px bg-brand-purple-light" />
                            <span className="text-[10px] tracking-[0.35em] uppercase text-brand-purple-light">
                Coming Soon
              </span>
                        </div>

                        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-white leading-[1.1] mb-5">
                            Men's
                            <br />
                            <em className="text-brand-purple-light not-italic">Closet</em>
                            <br />
                            is Loading…
                        </h2>

                        <p className="text-white/50 text-sm tracking-wide max-w-md mx-auto lg:mx-0 leading-relaxed mb-8">
                            We're curating a premium men's collection — sharp fits, everyday
                            essentials and occasion wear. Be the first to know when it drops.
                        </p>

                        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto lg:mx-0">
                            <Input
                                type="email"
                                placeholder="Your email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="bg-white/10 border-white/20 text-white placeholder:text-white/30 rounded-none focus:border-brand-purple-light flex-1 h-12"
                            />
                            <Button
                                type="submit"
                                className="bg-brand-purple hover:bg-brand-purple-light text-white rounded-none h-12 px-6 text-[10px] tracking-[0.2em] uppercase"
                            >
                                {subscribed ? "✓ Subscribed!" : "Notify Me"}
                            </Button>
                        </form>
                    </ScrollReveal>

                    {/* Right Visual */}
                    <ScrollReveal direction="right" className="flex-1 flex justify-center">
                        <div className="text-center">
                            <div className="text-[120px] md:text-[160px] lg:text-[200px] opacity-15 animate-float">
                                🧔
                            </div>
                            <div className="mt-4 text-white/30 text-xs tracking-[0.2em] uppercase">
                                Premium Collection Loading
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}