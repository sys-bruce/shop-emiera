"use client";

import { cn } from "@/lib/utils/cn";

interface ProductVariantsProps {
    type: "size" | "color";
    options: string[];
    selected: string;
    onSelect: (value: string) => void;
    label?: string;
}

const colorMap: Record<string, string> = {
    Purple: "bg-purple-600",
    Black: "bg-black",
    White: "bg-white border border-gray-300",
    Blue: "bg-blue-600",
    Green: "bg-green-600",
    Red: "bg-red-600",
    Beige: "bg-amber-100",
    Gold: "bg-yellow-500",
    Pink: "bg-pink-500",
    Navy: "bg-blue-900",
    Gray: "bg-gray-500",
};

export function ProductVariants({ type, options, selected, onSelect, label }: ProductVariantsProps) {
    return (
        <div className="space-y-3">
            {label && (
                <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{label}</span>
                    {type === "size" && (
                        <button className="text-xs text-brand-purple hover:underline">
                            Size Guide
                        </button>
                    )}
                </div>
            )}

            <div className="flex flex-wrap gap-2">
                {options.map((option) => {
                    const isSelected = selected === option;

                    if (type === "color") {
                        const colorClass = colorMap[option] || "bg-gray-400";
                        return (
                            <button
                                key={option}
                                onClick={() => onSelect(option)}
                                className={cn(
                                    "w-8 h-8 rounded-full border-2 transition-all",
                                    colorClass,
                                    isSelected
                                        ? "border-brand-purple ring-2 ring-brand-purple/30 scale-110"
                                        : "border-gray-300 hover:border-brand-purple"
                                )}
                                title={option}
                            />
                        );
                    }

                    // Size variant
                    return (
                        <button
                            key={option}
                            onClick={() => onSelect(option)}
                            className={cn(
                                "min-w-[48px] py-2 px-3 text-sm border rounded-md transition-all",
                                isSelected
                                    ? "border-brand-purple bg-brand-purple text-white"
                                    : "border-gray-300 text-gray-700 hover:border-brand-purple hover:text-brand-purple"
                            )}
                        >
                            {option}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}