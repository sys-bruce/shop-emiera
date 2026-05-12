import { cn } from "@/lib/utils/cn";

interface PriceDisplayProps {
    price: number;
    comparePrice?: number | null;
    currency?: string;
    className?: string;
    priceClassName?: string;
    compareClassName?: string;
}

export function PriceDisplay({
                                 price,
                                 comparePrice,
                                 currency = "KES",
                                 className,
                                 priceClassName,
                                 compareClassName,
                             }: PriceDisplayProps) {
    const formatPrice = (value: number) => {
        return new Intl.NumberFormat("en-KE", {
            style: "currency",
            currency: currency,
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value);
    };

    const hasDiscount = comparePrice && comparePrice > price;
    const discountPercent = hasDiscount
        ? Math.round(((comparePrice - price) / comparePrice) * 100)
        : 0;

    return (
        <div className={cn("flex items-center gap-2 flex-wrap", className)}>
      <span
          className={cn(
              "text-base font-semibold text-brand-purple-dark",
              hasDiscount && "text-red-600",
              priceClassName
          )}
      >
        {formatPrice(price)}
      </span>

            {hasDiscount && (
                <>
          <span
              className={cn(
                  "text-sm text-gray-400 line-through",
                  compareClassName
              )}
          >
            {formatPrice(comparePrice)}
          </span>
                    <span className="text-xs font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
            -{discountPercent}%
          </span>
                </>
            )}
        </div>
    );
}