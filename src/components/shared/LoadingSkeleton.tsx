import { cn } from "@/lib/utils/cn";
import { Skeleton } from "@/components/ui/skeleton";

interface LoadingSkeletonProps {
    type?: "product" | "category" | "hero" | "cart";
    count?: number;
    className?: string;
}

export function LoadingSkeleton({ type = "product", count = 4, className }: LoadingSkeletonProps) {
    const renderProductSkeleton = () => (
        <div className="space-y-3">
            <Skeleton className="aspect-[3/4] w-full rounded-md" />
            <Skeleton className="h-5 w-3/4 rounded" />
            <Skeleton className="h-4 w-1/2 rounded" />
            <Skeleton className="h-4 w-1/3 rounded" />
        </div>
    );

    const renderCategorySkeleton = () => (
        <div className="space-y-3">
            <Skeleton className="aspect-[3/4] w-full rounded-md" />
            <Skeleton className="h-4 w-2/3 mx-auto rounded" />
        </div>
    );

    const renderHeroSkeleton = () => (
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
            <div className="space-y-6">
                <Skeleton className="h-8 w-32 rounded-full" />
                <Skeleton className="h-24 w-full max-w-lg rounded" />
                <Skeleton className="h-16 w-full max-w-md rounded" />
                <div className="flex gap-4">
                    <Skeleton className="h-12 w-36 rounded" />
                    <Skeleton className="h-12 w-36 rounded" />
                </div>
            </div>
            <div className="relative aspect-square">
                <Skeleton className="w-full h-full rounded-md" />
            </div>
        </div>
    );

    const renderCartSkeleton = () => (
        <div className="flex gap-4 py-4 border-b">
            <Skeleton className="h-24 w-24 rounded-md" />
            <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-3/4 rounded" />
                <Skeleton className="h-4 w-1/2 rounded" />
                <Skeleton className="h-4 w-1/4 rounded" />
            </div>
        </div>
    );

    const skeletons = {
        product: renderProductSkeleton,
        category: renderCategorySkeleton,
        hero: renderHeroSkeleton,
        cart: renderCartSkeleton,
    };

    const SkeletonComponent = skeletons[type];

    return (
        <div
            className={cn(
                type === "product" || type === "category"
                    ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                    : type === "cart"
                        ? "space-y-4"
                        : "",
                className
            )}
        >
            {Array.from({ length: count }).map((_, i) => (
                <SkeletonComponent key={i} />
            ))}
        </div>
    );
}