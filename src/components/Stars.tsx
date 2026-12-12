import { Star } from "lucide-react";

export function Stars({ n }: { n: number }) {
  return (
    <span className="stars" role="img" aria-label={`Rated ${n} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => <Star key={i} size={16} aria-hidden="true" fill={i < n ? "currentColor" : "none"} />)}
    </span>
  );
}
