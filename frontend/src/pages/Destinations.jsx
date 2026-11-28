import { useState } from "react";
import PageHero from "@/components/PageHero";
import DestinationCard from "@/components/DestinationCard";
import { FadeUp, ArrowLink } from "@/components/Reveal";
import { DESTINATIONS } from "@/data/destinations";
import { img } from "@/data/site";

const regions = ["All regions", ...new Set(DESTINATIONS.map((d) => d.region))];
const types = ["All types", ...new Set(DESTINATIONS.map((d) => d.category))];

export default function Destinations() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All regions");
  const [type, setType] = useState("All types");

  const filtered = DESTINATIONS.filter((d) => {
    const q = query.trim().toLowerCase();
    const matchQ = !q || `${d.name} ${d.country}`.toLowerCase().includes(q);
    const matchR = region === "All regions" || d.region === region;
    const matchT = type === "All types" || d.category === type;
    return matchQ && matchR && matchT;
  });

  const reset = () => {
    setQuery("");
    setRegion("All regions");
    setType("All types");
  };

  return (
    <>
      <PageHero
        image={img("photo-1555979864-7a8f9b4fddf8", 2400)}
        crumb="Destinations"
        eyebrow="Curated for your next escape"
        title="Places worth discovering."
        lede="Every destination on this list has a reason to be on it. Explore the ones that pull at you."
      />

      <section className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 py-16 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between" data-testid="destinations-filter-bar">
          <div className="flex flex-wrap gap-4">
            <div>
              <label htmlFor="dest-search" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.15em] text-muted font-poppins">
                Search
              </label>
              <input
                id="dest-search"
                data-testid="destinations-search-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Amalfi, Bali, Alps..."
                className="w-56 rounded-lg border border-sand bg-white px-4 py-2.5 text-sm font-poppins text-ink placeholder:text-muted/60 focus:border-forest focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label htmlFor="dest-region" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.15em] text-muted font-poppins">
                Region
              </label>
              <select
                id="dest-region"
                data-testid="destinations-region-select"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="rounded-lg border border-sand bg-white px-4 py-2.5 text-sm font-medium font-poppins text-ink focus:border-forest focus:outline-none transition-colors cursor-pointer"
              >
                {regions.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="dest-type" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.15em] text-muted font-poppins">
                Trip style
              </label>
              <select
                id="dest-type"
                data-testid="destinations-type-select"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="rounded-lg border border-sand bg-white px-4 py-2.5 text-sm font-medium font-poppins text-ink focus:border-forest focus:outline-none transition-colors cursor-pointer"
              >
                {types.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <p data-testid="destinations-count" className="text-sm text-muted font-poppins">
            Showing {filtered.length} of {DESTINATIONS.length} destinations
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d, i) => (
              <FadeUp key={d.id} delay={(i % 3) * 0.08} className="h-[420px]">
                <DestinationCard destination={d} />
              </FadeUp>
            ))}
          </div>
        ) : (
          <div data-testid="destinations-empty-state" className="mt-12 rounded-xl border border-sand bg-white px-8 py-16 text-center">
            <p className="font-sora text-xl font-medium text-ink">No destinations match that search.</p>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted font-poppins">
              Try a different word, or clear the filters to see the full curated list.
            </p>
            <button
              data-testid="destinations-reset-button"
              onClick={reset}
              className="mt-7 rounded-full border border-ink/25 px-6 py-3 text-sm font-medium font-poppins text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
            >
              Clear filters
            </button>
          </div>
        )}

        <FadeUp className="mt-16 border-t border-sand pt-10 flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-lg text-sm leading-relaxed text-muted font-poppins">
            Looking for a ready-made trip instead? Our sample packages pair these destinations with itineraries,
            stays and pacing.
          </p>
          <ArrowLink to="/packages" testid="destinations-packages-link">
            Browse holiday packages
          </ArrowLink>
        </FadeUp>
      </section>
    </>
  );
}
