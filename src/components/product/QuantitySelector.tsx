"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";

interface QuantitySelectorProps {
    quantity: number;
    onChange: (quantity: number) => void;
    min?: number;
    max?: number;
    className?: string;
}

export function QuantitySelector({
                                     quantity,
                                     onChange,
                                     min = 1,
                                     max = 99,
                                     className,
                                 }: QuantitySelectorProps) {
    const decrease = () => {
        if (quantity > min) {
            onChange(quantity - 1);
        }
    };

    const increase = () => {
        if (quantity < max) {
            onChange(quantity + 1);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value);
        if (!isNaN(value) && value >= min && value <= max) {
            onChange(value);
        }
    };

    return (
        <div className={cn("flex items-center border rounded-md", className)}>
            <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={decrease}
                disabled={quantity <= min}
                className="h-10 w-10 rounded-none hover:bg-gray-100"
            >
                <Minus className="h-3 w-3" />
            </Button>

            <input
                type="number"
                value={quantity}
                onChange={handleInputChange}
                min={min}
                max={max}
                className="w-12 text-center border-x-0 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />

            <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={increase}
                disabled={quantity >= max}
                className="h-10 w-10 rounded-none hover:bg-gray-100"
            >
                <Plus className="h-3 w-3" />
            </Button>
        </div>
    );
}