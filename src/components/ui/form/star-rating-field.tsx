import { cn } from "@/lib/utils";
import { Star } from "lucide-react";
import { useState } from "react";

interface StarRatingFieldProps {
  label?: string;
  value?: number;
  onChange?: (value: number) => void;
  className?: string;
}

export default function StarRatingField({
  label,
  value = 0,
  onChange,
  className,
}: StarRatingFieldProps) {
  const [hover, setHover] = useState(0);

  return (
    <div className={cn("flex flex-col items-start gap-2", className)}>
      {label && (
        <label className="text-Grey-900 text-sm font-medium">{label}</label>
      )}
      <div className="flex">
        {[...Array(5)].map((_, index) => {
          index += 1;
          return (
            <button
              type="button"
              key={index}
              className={cn(
                "cursor-pointer transition-colors duration-200",
                index <= (hover || value) ? "text-Yellow-100" : "text-Grey-25",
              )}
              onClick={() => onChange?.(index)}
              onMouseEnter={() => setHover(index)}
              onMouseLeave={() => setHover(0)}
            >
              <Star className="size-8 fill-current md:size-10" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
