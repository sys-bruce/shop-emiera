"use client";

import { Toaster } from "react-hot-toast";

export function ToastProvider() {
    return (
        <Toaster
            position="top-center"
            reverseOrder={false}
            gutter={8}
            containerClassName=""
            containerStyle={{}}
            toastOptions={{
                duration: 3000,
                style: {
                    background: "#363636",
                    color: "#fff",
                    borderRadius: "8px",
                    padding: "12px 16px",
                    fontSize: "14px",
                },
                success: {
                    duration: 3000,
                    iconTheme: {
                        primary: "#10B981",
                        secondary: "#fff",
                    },
                    style: {
                        background: "#10B981",
                        color: "#fff",
                    },
                },
                error: {
                    duration: 4000,
                    iconTheme: {
                        primary: "#EF4444",
                        secondary: "#fff",
                    },
                    style: {
                        background: "#EF4444",
                        color: "#fff",
                    },
                },
                loading: {
                    duration: Infinity,
                    style: {
                        background: "#3B82F6",
                        color: "#fff",
                    },
                },
            }}
        />
    );
}