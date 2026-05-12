"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils/cn";

interface CountdownTimerProps {
    targetDate: Date | string;
    onComplete?: () => void;
    className?: string;
    showLabels?: boolean;
    size?: "sm" | "md" | "lg";
}

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

export function CountdownTimer({
                                   targetDate,
                                   onComplete,
                                   className,
                                   showLabels = true,
                                   size = "md",
                               }: CountdownTimerProps) {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [isExpired, setIsExpired] = useState(false);

    useEffect(() => {
        const calculateTimeLeft = () => {
            const target = new Date(targetDate).getTime();
            const now = new Date().getTime();
            const difference = target - now;

            if (difference <= 0) {
                setIsExpired(true);
                onComplete?.();
                return { days: 0, hours: 0, minutes: 0, seconds: 0 };
            }

            return {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((difference % (1000 * 60)) / 1000),
            };
        };

        setTimeLeft(calculateTimeLeft());

        const timer = setInterval(() => {
            const newTimeLeft = calculateTimeLeft();
            setTimeLeft(newTimeLeft);
            if (newTimeLeft.days === 0 && newTimeLeft.hours === 0 && newTimeLeft.minutes === 0 && newTimeLeft.seconds === 0) {
                clearInterval(timer);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate, onComplete]);

    const sizeClasses = {
        sm: "text-lg w-12 h-12",
        md: "text-2xl w-16 h-16",
        lg: "text-3xl w-20 h-20",
    };

    const labelClasses = {
        sm: "text-[10px]",
        md: "text-xs",
        lg: "text-sm",
    };

    if (isExpired) {
        return (
            <div className={cn("text-center text-gray-500", className)}>
                Offer Expired
            </div>
        );
    }

    const timeUnits = [
        { value: timeLeft.days, label: "Days" },
        { value: timeLeft.hours, label: "Hours" },
        { value: timeLeft.minutes, label: "Minutes" },
        { value: timeLeft.seconds, label: "Seconds" },
    ];

    return (
        <div className={cn("flex gap-2 justify-center", className)}>
            {timeUnits.map((unit, index) => (
                <div key={index} className="flex flex-col items-center">
                    <div
                        className={cn(
                            "flex items-center justify-center bg-brand-purple-deep text-white rounded-lg font-serif font-semibold",
                            sizeClasses[size]
                        )}
                    >
                        {unit.value.toString().padStart(2, "0")}
                    </div>
                    {showLabels && (
                        <span className={cn("text-gray-500 mt-1 uppercase tracking-wide", labelClasses[size])}>
              {unit.label}
            </span>
                    )}
                </div>
            ))}
        </div>
    );
}