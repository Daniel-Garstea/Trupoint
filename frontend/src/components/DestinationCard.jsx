import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function DestinationCard({ destination, className = "", testid }) {
  return (
    <Link
      to={`/destinations/${destination.id}`}
      data-testid={testid || `destination-card-${destination.id}`}
      className={`group relative block h-full overflow-hidden bg-ink ${className}`}
    >
      <div className="img-frame absolute inset-0">
        <img
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-ink/10" aria-hidden="true" />

      <span className="absolute left-5 top-5 rounded-full border border-cream/25 bg-ink/25 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream backdrop-blur-sm font-poppins">
        {destination.category}
      </span>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-cream/70 font-poppins">{destination.country}</p>
          <h3 className="mt-1.5 font-sora text-2xl sm:text-3xl font-medium tracking-tight text-cream">{destination.name}</h3>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/70 font-poppins opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 hidden sm:block">
            {destination.tagline}
          </p>
        </div>
        <span className="mb-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/40 text-cream transition-all duration-300 group-hover:bg-cream group-hover:text-ink group-hover:rotate-45">
          <ArrowUpRight size={18} strokeWidth={1.5} />
        </span>
      </div>
    </Link>
  );
}
