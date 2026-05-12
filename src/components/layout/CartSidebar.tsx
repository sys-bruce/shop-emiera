"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { PriceDisplay } from "@/components/shared/PriceDisplay";
import { EmptyState } from "@/components/shared/EmptyState";

interface CartItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
    size?: string;
    color?: string;
}

interface CartSidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

// Mock cart items - will be replaced with actual cart store
const mockCartItems: CartItem[] = [
    {
        id: "1",
        name: "Floral Midi Dress",
        price: 3500,
        quantity: 1,
        image: "/images/products/dress-1.jpg",
        size: "M",
        color: "Purple",
    },
    {
        id: "2",
        name: "Linen Crop Top",
        price: 1200,
        quantity: 2,
        image: "/images/products/top-1.jpg",
        size: "S",
        color: "Beige",
    },
];

export function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
    const [cartItems, setCartItems] = useState<CartItem[]>(mockCartItems);

    const updateQuantity = (id: string, newQuantity: number) => {
        if (newQuantity < 1) {
            removeItem(id);
            return;
        }
        setCartItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    const removeItem = (id: string) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
    };

    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = subtotal > 5000 ? 0 : 300;
    const total = subtotal + deliveryFee;

    return (
        <Sheet open={isOpen} onOpenChange={onClose}>
            <SheetContent className="w-full sm:max-w-lg flex flex-col p-0">
                <SheetHeader className="p-4 border-b flex flex-row items-center justify-between space-y-0">
                    <SheetTitle className="font-serif text-xl text-brand-purple-deep">
                        Your Cart ({cartItems.length})
                    </SheetTitle>
                    <SheetClose className="rounded-full p-2 hover:bg-gray-100 transition-colors">
                        <X className="h-4 w-4" />
                    </SheetClose>
                </SheetHeader>

                {cartItems.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center">
                        <EmptyState
                            title="Your cart is empty"
                            description="Looks like you haven't added any items yet"
                            icon="🛍️"
                            actionLabel="Start Shopping"
                            onAction={onClose}
                        />
                    </div>
                ) : (
                    <>
                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex gap-4 py-4 border-b border-gray-100 last:border-0"
                                >
                                    {/* Product Image */}
                                    <div className="w-20 h-24 bg-gradient-to-br from-brand-lavender to-brand-purple-light rounded-md flex items-center justify-center flex-shrink-0">
                                        <span className="text-3xl">👗</span>
                                    </div>

                                    {/* Product Details */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h4 className="font-serif text-base text-brand-purple-deep">
                                                    {item.name}
                                                </h4>
                                                {(item.size || item.color) && (
                                                    <p className="text-xs text-gray-500 mt-0.5">
                                                        {item.size && `Size: ${item.size}`}
                                                        {item.size && item.color && " • "}
                                                        {item.color && `Color: ${item.color}`}
                                                    </p>
                                                )}
                                            </div>
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="text-gray-400 hover:text-red-500 transition-colors"
                                                aria-label="Remove item"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>

                                        <PriceDisplay price={item.price} className="mt-1" />

                                        {/* Quantity Selector */}
                                        <div className="flex items-center gap-3 mt-3">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:border-brand-purple hover:text-brand-purple transition-colors"
                                                aria-label="Decrease quantity"
                                            >
                                                <Minus className="h-3 w-3" />
                                            </button>
                                            <span className="text-sm w-6 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:border-brand-purple hover:text-brand-purple transition-colors"
                                                aria-label="Increase quantity"
                                            >
                                                <Plus className="h-3 w-3" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Cart Summary */}
                        <div className="border-t border-gray-100 p-4 space-y-4">
                            {/* Delivery Notice */}
                            {subtotal < 5000 && (
                                <div className="text-sm text-brand-purple bg-brand-purple/10 rounded-lg p-3 text-center">
                                    Add KES {5000 - subtotal} more for FREE delivery
                                </div>
                            )}

                            {/* Totals */}
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Subtotal</span>
                                    <span className="font-medium">KES {subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Delivery</span>
                                    <span className="font-medium">
                    {deliveryFee === 0 ? "FREE" : `KES ${deliveryFee.toLocaleString()}`}
                  </span>
                                </div>
                                <div className="flex justify-between text-lg font-semibold pt-2 border-t border-gray-100">
                                    <span className="text-brand-purple-deep">Total</span>
                                    <span className="text-brand-purple-dark">KES {total.toLocaleString()}</span>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="space-y-3">
                                <Link href="/checkout" onClick={onClose}>
                                    <Button className="w-full bg-brand-purple-dark hover:bg-brand-purple">
                                        Checkout
                                    </Button>
                                </Link>
                                <Button
                                    variant="outline"
                                    className="w-full"
                                    onClick={onClose}
                                >
                                    Continue Shopping
                                </Button>
                            </div>

                            {/* Payment Methods */}
                            <div className="flex justify-center gap-3 pt-2 text-gray-400 text-lg">
                                <span>💳</span>
                                <span>📱</span>
                                <span>🏦</span>
                            </div>
                        </div>
                    </>
                )}
            </SheetContent>
        </Sheet>
    );
}