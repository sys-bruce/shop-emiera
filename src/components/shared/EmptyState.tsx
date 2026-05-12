import { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
    title: string;
    description?: string;
    icon?: ReactNode;
    actionLabel?: string;
    onAction?: () => void;
    className?: string;
}

export function EmptyState({
                               title,
                               description,
                               icon,
                               actionLabel,
                               onAction,
                               className,
                           }: EmptyStateProps) {
    return (
        <div className={cn("text-center py-12 px-4", className)}>
            {icon && (
                <div className="text-6xl mb-4 opacity-50">
                    {icon}
                </div>
            )}
            <h3 className="font-serif text-xl text-brand-purple-deep mb-2">
                {title}
            </h3>
            {description && (
                <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto">
                    {description}
                </p>
            )}
            {actionLabel && onAction && (
                <Button variant="outline" onClick={onAction}>
                    {actionLabel}
                </Button>
            )}
        </div>
    );
}