import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";

export default function PackageCard({ pkg, testid }) {
  return (
    <Link
      to={`/packages/${pkg.id}`}
      data-testid={testid || `package-card-${pkg.id}`}
      className="group grid grid-cols-1 sm:grid-cols-[300px_1fr] lg:grid-cols-[360px_1fr] gap-0 border border-sand bg-white overflow-hidden transition-colors duration-300 hover:border-ink/30"
    >
      <div className="img-frame relative h-56 sm:h-full sm:min-h-[220px]">
        <img src={pkg.image} alt={pkg.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest font-poppins">
            <span>{pkg.category}</span>
            <span className="h-1 w-1 rounded-full bg-sand" />
            <span className="inline-flex items-center gap-1.5 text-muted">
              <Clock size={13} strokeWidth={1.75} />
              {pkg.days} days
            </span>
          </div>
          <h3 className="mt-3 font-sora text-xl sm:text-2xl font-medium tracking-tight text-ink transition-colors duration-300 group-hover:text-forest">
            {pkg.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted font-poppins max-w-xl">{pkg.tagline}</p>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted font-poppins">Illustrative price</p>
            <p className="mt-1 font-sora text-xl font-semibold text-ink">
              from {pkg.priceFrom}
              <span className="ml-1.5 text-xs font-normal text-muted font-poppins">per person</span>
            </p>
          </div>
          <span className="inline-flex items-center gap-2 text-sm font-medium font-poppins text-ink">
            <span className="link-line">View Details</span>
            <ArrowRight size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
