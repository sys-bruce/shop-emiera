import { cn } from "@/lib/utils/cn";

interface RatingStarsProps {
    rating: number;
    totalReviews?: number;
    size?: "sm" | "md" | "lg";
    showNumber?: boolean;
    className?: string;
}

export function RatingStars({
                                rating,
                                totalReviews,
                                size = "md",
                                showNumber = true,
                                className,
                            }: RatingStarsProps) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    const sizeClasses = {
        sm: "w-3 h-3",
        md: "w-4 h-4",
        lg: "w-5 h-5",
    };

    const StarIcon = ({ filled, half }: { filled: boolean; half?: boolean }) => (
        <svg
            className={cn(
                sizeClasses[size],
                filled ? "text-yellow-400" : "text-gray-300",
                half && "text-yellow-400"
            )}
            fill={filled || half ? "currentColor" : "none"}
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
        >
            {half ? (
                <path
                    fill="currentColor"
                    d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                    clipRule="evenodd"
                    fillRule="evenodd"
                />
            ) : (
                <path
                    fill={filled ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="1.5"
                    d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                />
            )}
        </svg>
    );

    return (
        <div className={cn("flex items-center gap-1", className)}>
            <div className="flex gap-0.5">
                {Array.from({ length: fullStars }).map((_, i) => (
                    <StarIcon key={`full-${i}`} filled={true} />
                ))}
                {hasHalfStar && <StarIcon filled={true} half={true} />}
                {Array.from({ length: emptyStars }).map((_, i) => (
                    <StarIcon key={`empty-${i}`} filled={false} />
                ))}
            </div>

            {showNumber && (
                <span className="text-xs text-gray-500 ml-1">
          {rating.toFixed(1)}
                    {totalReviews !== undefined && ` (${totalReviews})`}
        </span>
            )}
        </div>
    );
}