"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User, Mail, Phone, MapPin, Building, Navigation, Package, CreditCard, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PICKUP_LOCATIONS, paymentMethods, type PaymentMethod } from "@/lib/constants/payment";

const checkoutSchema = z.object({
    // Customer Info
    customerName: z.string().min(2, "Name must be at least 2 characters"),
    customerEmail: z.string().email("Please enter a valid email address"),
    customerPhone: z.string().min(10, "Please enter a valid phone number"),

    // Delivery Method
    deliveryMethod: z.enum(["delivery", "pickup"]),

    // Delivery Address (conditional)
    street: z.string().optional(),
    city: z.string().optional(),
    estate: z.string().optional(),
    landmark: z.string().optional(),

    // Pickup Location (conditional)
    pickupLocation: z.string().optional(),

    // Payment Method
    paymentMethod: z.enum(["mpesa", "card", "bank_transfer", "cash_on_delivery"]),

    // Additional
    notes: z.string().optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

interface CheckoutFormProps {
    onSubmit: (data: CheckoutFormData) => Promise<void>;
    isSubmitting: boolean;
}

export function CheckoutForm({ onSubmit, isSubmitting }: CheckoutFormProps) {
    const [deliveryMethod, setDeliveryMethod] = useState<"delivery" | "pickup">("delivery");
    const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>("mpesa");

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
    } = useForm<CheckoutFormData>({
        resolver: zodResolver(checkoutSchema),
        defaultValues: {
            deliveryMethod: "delivery",
            paymentMethod: "mpesa",
        },
    });

    const watchedDeliveryMethod = watch("deliveryMethod");

    const onSubmitForm = async (data: CheckoutFormData) => {
        await onSubmit(data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-6">
            {/* Customer Information */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="font-serif text-lg text-brand-purple-deep mb-4 flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Customer Information
                </h3>

                <div className="space-y-4">
                    <div>
                        <Label htmlFor="customerName">Full Name *</Label>
                        <div className="relative mt-1">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                id="customerName"
                                placeholder="John Doe"
                                className="pl-10"
                                {...register("customerName")}
                            />
                        </div>
                        {errors.customerName && (
                            <p className="text-xs text-red-500 mt-1">{errors.customerName.message}</p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="customerEmail">Email Address *</Label>
                        <div className="relative mt-1">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                id="customerEmail"
                                type="email"
                                placeholder="hello@example.com"
                                className="pl-10"
                                {...register("customerEmail")}
                            />
                        </div>
                        {errors.customerEmail && (
                            <p className="text-xs text-red-500 mt-1">{errors.customerEmail.message}</p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="customerPhone">Phone Number *</Label>
                        <div className="relative mt-1">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                id="customerPhone"
                                placeholder="0712345678"
                                className="pl-10"
                                {...register("customerPhone")}
                            />
                        </div>
                        {errors.customerPhone && (
                            <p className="text-xs text-red-500 mt-1">{errors.customerPhone.message}</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Delivery Method */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="font-serif text-lg text-brand-purple-deep mb-4 flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Delivery Method
                </h3>

                <RadioGroup
                    value={watchedDeliveryMethod}
                    onValueChange={(value) => {
                        setDeliveryMethod(value as "delivery" | "pickup");
                        setValue("deliveryMethod", value as "delivery" | "pickup");
                    }}
                    className="space-y-3"
                >
                    <div className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:border-brand-purple transition-colors">
                        <div className="flex items-center gap-3">
                            <RadioGroupItem value="delivery" id="delivery" />
                            <Label htmlFor="delivery" className="cursor-pointer">
                                <div className="font-medium">Door Delivery</div>
                                <div className="text-xs text-gray-500">Delivered to your address (KES 300 or free over KES 5,000)</div>
                            </Label>
                        </div>
                        <Truck className="h-5 w-5 text-brand-purple" />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:border-brand-purple transition-colors">
                        <div className="flex items-center gap-3">
                            <RadioGroupItem value="pickup" id="pickup" />
                            <Label htmlFor="pickup" className="cursor-pointer">
                                <div className="font-medium">Pickup</div>
                                <div className="text-xs text-gray-500">Free pickup from our locations</div>
                            </Label>
                        </div>
                        <Building className="h-5 w-5 text-brand-purple" />
                    </div>
                </RadioGroup>

                {/* Delivery Address Form */}
                {watchedDeliveryMethod === "delivery" && (
                    <div className="mt-6 space-y-4 pt-4 border-t">
                        <div>
                            <Label htmlFor="street">Street Address *</Label>
                            <div className="relative mt-1">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <Input
                                    id="street"
                                    placeholder="Moi Avenue"
                                    className="pl-10"
                                    {...register("street")}
                                />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="estate">Estate/Area *</Label>
                            <div className="relative mt-1">
                                <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <Input
                                    id="estate"
                                    placeholder="Kilimani"
                                    className="pl-10"
                                    {...register("estate")}
                                />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="city">City *</Label>
                            <div className="relative mt-1">
                                <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <Input
                                    id="city"
                                    placeholder="Nairobi"
                                    className="pl-10"
                                    {...register("city")}
                                />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="landmark">Landmark (Optional)</Label>
                            <Input
                                id="landmark"
                                placeholder="Near Yaya Centre"
                                {...register("landmark")}
                            />
                        </div>
                    </div>
                )}

                {/* Pickup Location Selection */}
                {watchedDeliveryMethod === "pickup" && (
                    <div className="mt-6 pt-4 border-t">
                        <Label htmlFor="pickupLocation">Select Pickup Location *</Label>
                        <Select onValueChange={(value) => setValue("pickupLocation", value)}>
                            <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Choose a pickup location" />
                            </SelectTrigger>
                            <SelectContent>
                                {PICKUP_LOCATIONS.map((location) => (
                                    <SelectItem key={location.id} value={location.id}>
                                        <div>
                                            <div>{location.name}</div>
                                            <div className="text-xs text-gray-500">{location.address}</div>
                                        </div>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.pickupLocation && (
                            <p className="text-xs text-red-500 mt-1">{errors.pickupLocation.message}</p>
                        )}
                    </div>
                )}
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="font-serif text-lg text-brand-purple-deep mb-4 flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Payment Method
                </h3>

                <RadioGroup
                    value={selectedPayment}
                    onValueChange={(value) => {
                        setSelectedPayment(value as PaymentMethod);
                        setValue("paymentMethod", value as PaymentMethod);
                    }}
                    className="space-y-3"
                >
                    {paymentMethods.filter(m => m.enabled).map((method) => (
                        <div
                            key={method.id}
                            className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:border-brand-purple transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <RadioGroupItem value={method.id} id={method.id} />
                                <Label htmlFor={method.id} className="cursor-pointer">
                                    <div className="font-medium">{method.name}</div>
                                    <div className="text-xs text-gray-500">{method.description}</div>
                                </Label>
                            </div>
                            <span className="text-2xl">{method.icon}</span>
                        </div>
                    ))}
                </RadioGroup>
            </div>

            {/* Order Notes */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="font-serif text-lg text-brand-purple-deep mb-4">Order Notes (Optional)</h3>
                <textarea
                    placeholder="Special instructions for delivery, preferred pickup time, etc."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple focus:border-transparent resize-none"
                    rows={3}
                    {...register("notes")}
                />
            </div>

            {/* Submit Button */}
            <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand-purple-dark hover:bg-brand-purple h-12 text-base"
            >
                {isSubmitting ? "Processing..." : "Place Order"}
            </Button>
        </form>
    );
}

// Missing import
import { Truck } from "lucide-react";