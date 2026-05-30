import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface RatingProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onChange"
> {
  value: number;
  max?: number;
  readonly?: boolean;
  onChange?: (value: number) => void;
  size?: number;
  starClassName?: string;
  fillColor?: string;
  emptyColor?: string;
}

export function Rating({
  value = 0,
  max = 5,
  readonly = false,
  onChange,
  size = 20,
  starClassName,
  fillColor = "text-yellow-400 fill-yellow-400",
  emptyColor = "text-foreground-neutral-disabled fill-transparent",
  className,
  ...props
}: RatingProps) {
  const [hoverValue, setHoverValue] = React.useState<number | null>(null);

  const currentValue = hoverValue !== null ? hoverValue : value;

  const handleStarClick = (index: number) => {
    if (readonly || !onChange) return;
    onChange(index + 1);
  };

  const handleStarMouseEnter = (index: number) => {
    if (readonly || !onChange) return;
    setHoverValue(index + 1);
  };

  const handleStarMouseLeave = () => {
    if (readonly || !onChange) return;
    setHoverValue(null);
  };

  return (
    <div
      className={cn("flex items-center gap-1", className)}
      onMouseLeave={handleStarMouseLeave}
      {...props}
    >
      {Array.from({ length: max }).map((_, index) => {
        const starNumber = index + 1;
        const isFilled = starNumber <= currentValue;
        const isPartiallyFilled = !isFilled && starNumber - 0.5 <= currentValue;

        return (
          <button
            key={index}
            type="button"
            disabled={readonly}
            onClick={() => handleStarClick(index)}
            onMouseEnter={() => handleStarMouseEnter(index)}
            className={cn(
              "p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm transition-transform duration-100",
              !readonly && "cursor-pointer hover:scale-110",
              starClassName,
            )}
            style={{ width: size + 4, height: size + 4 }}
            aria-label={`Star ${starNumber}`}
            aria-checked={isFilled}
            aria-posinset={starNumber}
            aria-setsize={max}
            aria-readonly={readonly}
            aria-current={isFilled ? "page" : undefined}
          >
            {isPartiallyFilled ? (
              <div className="relative" style={{ width: size, height: size }}>
                <Star
                  size={size}
                  className={cn("absolute top-0 left-0", emptyColor)}
                />
                <div className="absolute top-0 left-0 overflow-hidden w-1/2">
                  <Star size={size} className={cn(fillColor)} />
                </div>
              </div>
            ) : (
              <Star
                size={size}
                className={cn(
                  isFilled ? fillColor : emptyColor,
                  "transition-colors",
                )}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
