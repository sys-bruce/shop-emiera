import { cn } from "@/lib/utils/cn";

interface LoadingSpinnerProps {
    size?: "sm" | "md" | "lg";
    color?: "purple" | "white" | "gold";
    className?: string;
}

export function LoadingSpinner({ size = "md", color = "purple", className }: LoadingSpinnerProps) {
    const sizeClasses = {
        sm: "h-6 w-6 border-2",
        md: "h-10 w-10 border-3",
        lg: "h-16 w-16 border-4",
    };

    const colorClasses = {
        purple: "border-brand-purple border-t-brand-purple-dark",
        white: "border-white/30 border-t-white",
        gold: "border-brand-gold/30 border-t-brand-gold",
    };

    return (
        <div className={cn("flex items-center justify-center", className)}>
            <div
                className={cn(
                    "animate-spin rounded-full",
                    sizeClasses[size],
                    colorClasses[color]
                )}
                style={{ borderTopColor: "transparent" }}
            />
        </div>
    );
}