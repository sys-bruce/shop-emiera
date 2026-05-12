import { loadStripe, Stripe } from "@stripe/stripe-js";

let stripePromise: Promise<Stripe | null>;

export const getStripe = () => {
    if (!stripePromise) {
        stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);
    }
    return stripePromise;
};

// Create a payment intent
export const createPaymentIntent = async (amount: number, currency: string = "kes") => {
    try {
        const response = await fetch("/api/payments/create-intent", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                amount,
                currency,
            }),
        });

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error creating payment intent:", error);
        throw error;
    }
};

// Confirm card payment
export const confirmCardPayment = async (
    clientSecret: string,
    paymentMethod: { type: string; card: { token: string } }
) => {
    const stripe = await getStripe();
    if (!stripe) throw new Error("Stripe failed to initialize");

    const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: paymentMethod,
    });

    return result;
};

// Process M-Pesa payment
export const processMpesaPayment = async (
    phoneNumber: string,
    amount: number,
    orderId: string
) => {
    try {
        const response = await fetch("/api/payments/mpesa", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                phoneNumber,
                amount,
                orderId,
            }),
        });

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error processing M-Pesa payment:", error);
        throw error;
    }
};