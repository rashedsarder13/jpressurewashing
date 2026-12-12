import { Star } from "lucide-react";

/** Draws a fractional star rating, e.g. 4.9 of 5. */
export function Stars({ value, className = "h-5 w-5" }: { value: number; className?: string }) {
  const row = (filled: boolean) =>
    Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        aria-hidden="true"
        className={`${className} shrink-0 ${filled ? "fill-action-500 text-action-500" : "fill-current text-current opacity-25"}`}
      />
    ));
  return (
    <span className="relative inline-flex" role="img" aria-label={`${value} out of 5 stars`}>
      <span className="flex">{row(false)}</span>
      <span className="absolute inset-y-0 left-0 flex overflow-hidden" style={{ width: `${(value / 5) * 100}%` }}>
        {row(true)}
      </span>
    </span>
  );
}
