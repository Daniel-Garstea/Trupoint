import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { X } from "lucide-react";
import PageHero from "@/components/PageHero";
import PackageCard from "@/components/PackageCard";
import { FadeUp } from "@/components/Reveal";
import { PACKAGES } from "@/data/packages";
import { getDestination } from "@/data/destinations";

const price = (p) => parseFloat(p.replace(/[$,]/g, ""));

export default function Packages() {
  const [searchParams, setSearchParams] = useSearchParams();
  const destParam = searchParams.get("destination") || "";
  const typeParam = searchParams.get("type") || "";
  const month = searchParams.get("month");
  const travelers = searchParams.get("travelers");

  const [type, setType] = useState(typeParam);
  const [dest, setDest] = useState(destParam);
  const [sort, setSort] = useState("featured");

  useEffect(() => setType(typeParam), [typeParam]);
  useEffect(() => setDest(destParam), [destParam]);

  const categories = ["All packages", ...new Set(PACKAGES.map((p) => p.category))];
  const destOptions = [{ id: "", name: "All destinations" }, ...PACKAGES.filter((p) => p.destinationId).map((p) => ({
    id: p.destinationId,
    name: `${getDestination(p.destinationId)?.name || p.destinationId}`,
  }))];

  let list = PACKAGES.filter(
    (p) => (!type || type === "All packages" || p.category === type) && (!dest || p.destinationId === dest)
  );
  if (sort === "price-asc") list = [...list].sort((a, b) => price(a.priceFrom) - price(b.priceFrom));
  if (sort === "price-desc") list = [...list].sort((a, b) => price(b.priceFrom) - price(a.priceFrom));
  if (sort === "duration") list = [...list].sort((a, b) => b.days - a.days);

  const clearAll = () => {
    setSearchParams({});
    setType("All packages");
    setDest("");
  };

  const chips = [
    dest && getDestination(dest) && { label: getDestination(dest).name, clear: () => setDest("") },
    type && type !== "All packages" && { label: type, clear: () => { setType("All packages"); if (typeParam) setSearchParams({}); } },
    month && month !== "Flexible" && { label: month },
    travelers && { label: travelers },
  ].filter(Boolean);

  return (
    <>
      <PageHero
        image="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=2400&q=80"
        crumb="Holiday Packages"
        eyebrow="Travel, made simple"
        title="Your next getaway, thoughtfully planned."
        lede="Sample packages, clearly labelled with illustrative prices - each one a starting point we refine around you."
      />

      <section className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 py-16 lg:py-24">
        <div className="flex flex-wrap gap-2.5" data-testid="packages-category-pills">
          {categories.map((c) => (
            <button
              key={c}
              data-testid={`packages-pill-${c.toLowerCase().replace(/[^a-z]+/g, "-")}`}
              onClick={() => {
                setType(c);
                if (typeParam) setSearchParams(c === "All packages" ? { destination: dest } : { type: c, destination: dest });
              }}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium font-poppins transition-colors duration-300 ${
                type === c || (c === "All packages" && !type)
                  ? "border-forest bg-forest text-cream"
                  : "border-sand bg-white text-ink hover:border-ink/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4" data-testid="packages-toolbar">
          <div>
            <label htmlFor="pkg-dest" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.15em] text-muted font-poppins">
              Destination
            </label>
            <select
              id="pkg-dest"
              data-testid="packages-destination-select"
              value={dest}
              onChange={(e) => setDest(e.target.value)}
              className="rounded-lg border border-sand bg-white px-4 py-2.5 text-sm font-medium font-poppins text-ink focus:border-forest focus:outline-none cursor-pointer"
            >
              {destOptions.map((d, i) => (
                <option key={`${d.id}-${i}`} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="pkg-sort" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.15em] text-muted font-poppins">
              Sort by
            </label>
            <select
              id="pkg-sort"
              data-testid="packages-sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-lg border border-sand bg-white px-4 py-2.5 text-sm font-medium font-poppins text-ink focus:border-forest focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="duration">Duration</option>
            </select>
          </div>
          <p data-testid="packages-count" className="ml-auto text-sm text-muted font-poppins">
            Showing {list.length} of {PACKAGES.length} sample packages
          </p>
        </div>

        {chips.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-2.5" data-testid="packages-search-chips">
            <span className="text-xs text-muted font-poppins">Your search:</span>
            {chips.map((chip, i) => (
              <span key={i} className="inline-flex items-center gap-2 rounded-full bg-ink text-cream px-3.5 py-1.5 text-xs font-medium font-poppins">
                {chip.label}
                {chip.clear && (
                  <button onClick={chip.clear} data-testid={`packages-chip-clear-${i}`} aria-label={`Remove ${chip.label}`} className="text-cream/60 hover:text-cream">
                    <X size={12} strokeWidth={2} />
                  </button>
                )}
              </span>
            ))}
            <button data-testid="packages-clear-all" onClick={clearAll} className="text-xs font-medium text-forest font-poppins link-line">
              Clear all
            </button>
          </div>
        )}

        {list.length > 0 ? (
          <div className="mt-12 space-y-6">
            {list.map((pkg, i) => (
              <FadeUp key={pkg.id} delay={Math.min(i * 0.06, 0.3)}>
                <PackageCard pkg={pkg} />
              </FadeUp>
            ))}
          </div>
        ) : (
          <div data-testid="packages-empty-state" className="mt-12 rounded-xl border border-sand bg-white px-8 py-16 text-center">
            <p className="font-sora text-xl font-medium text-ink">No sample packages match that search.</p>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted font-poppins">
              We have not attached a sample package to that combination yet - but we can still plan that trip with
              you. Clear the filters or ask us directly.
            </p>
            <button
              data-testid="packages-reset-button"
              onClick={clearAll}
              className="mt-7 rounded-full border border-ink/25 px-6 py-3 text-sm font-medium font-poppins text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
            >
              Clear filters
            </button>
          </div>
        )}

        <p className="mt-14 rounded-xl border border-sand bg-white px-6 py-5 text-xs leading-relaxed text-muted font-poppins" data-testid="packages-disclaimer">
          Note: these are clearly labelled sample packages with illustrative prices. Nothing here reflects live
          availability, and no booking is made through this site - every inquiry is handled personally.
        </p>
      </section>
    </>
  );
}
