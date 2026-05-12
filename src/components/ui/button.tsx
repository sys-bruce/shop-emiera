import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    {
        variants: {
            variant: {
                default: "bg-brand-purple-dark text-white hover:bg-brand-purple hover:-translate-y-0.5 hover:shadow-lg",
                destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                outline: "border border-brand-purple-dark bg-transparent text-brand-purple-dark hover:bg-brand-purple-dark hover:text-white hover:-translate-y-0.5",
                secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                ghost: "hover:bg-brand-purple/10 hover:text-brand-purple-dark",
                link: "text-brand-purple-dark underline-offset-4 hover:underline",
                gold: "bg-brand-gold text-brand-purple-deep hover:bg-brand-gold/80 hover:-translate-y-0.5 hover:shadow-lg",
            },
            size: {
                default: "h-10 px-4 py-2",
                sm: "h-9 rounded-md px-3",
                lg: "h-12 rounded-md px-8 text-sm tracking-[0.2em]",
                icon: "h-10 w-10",
                "icon-sm": "h-8 w-8",
            },
            fullWidth: {
                true: "w-full",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, fullWidth, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button";
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, fullWidth, className }))}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button, buttonVariants };