import { useParams, Link } from "react-router-dom";
import { ChevronRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import InquiryForm from "@/components/InquiryForm";
import PackageCard from "@/components/PackageCard";
import { FadeUp, SectionHeading, ArrowLink } from "@/components/Reveal";
import { BtnPrimary } from "@/components/Buttons";
import { DESTINATIONS, getDestination } from "@/data/destinations";
import { packagesForDestination, PACKAGES } from "@/data/packages";

export default function DestinationDetail() {
  const { id } = useParams();
  const destination = getDestination(id);

  if (!destination) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-cream px-6 pt-20">
        <div className="text-center">
          <h1 className="font-sora text-3xl font-semibold text-ink">Destination not found</h1>
          <p className="mt-3 text-muted font-poppins">The destination you are looking for does not exist.</p>
          <BtnPrimary to="/destinations" testid="dest-not-found-back" className="mt-8">
            All destinations
          </BtnPrimary>
        </div>
      </section>
    );
  }

  const related = packagesForDestination(destination.id);
  const others = DESTINATIONS.filter((d) => d.id !== destination.id).slice(0, 3);

  return (
    <>
      <PageHero
        image={destination.hero}
        crumb={destination.name}
        eyebrow={`${destination.country} · ${destination.category}`}
        title={destination.name}
        lede={destination.tagline}
      />

      {/* Intro + travel info */}
      <section className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 py-20 lg:py-28" data-testid="destination-intro">
        <div className="grid gap-14 lg:grid-cols-[1fr_380px] lg:gap-20">
          <div>
            <SectionHeading eyebrow="About the destination" title={`Why ${destination.name}?`} />
            <div className="mt-8 space-y-6 max-w-2xl">
              {destination.intro.map((p, i) => (
                <FadeUp key={i} delay={i * 0.08}>
                  <p className="text-base sm:text-lg leading-relaxed text-ink/80 font-poppins">{p}</p>
                </FadeUp>
              ))}
            </div>

            <div className="mt-14" data-testid="destination-highlights">
              <FadeUp>
                <h3 className="font-sora text-2xl font-medium tracking-tight text-ink">Highlights</h3>
              </FadeUp>
              <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {destination.highlights.map((h, i) => (
                  <FadeUp key={h.title} delay={(i % 2) * 0.08} className="border-t border-sand pt-6">
                    <span className="text-xs font-semibold text-forest font-poppins">{String(i + 1).padStart(2, "0")}</span>
                    <h4 className="mt-3 font-sora text-lg font-medium tracking-tight text-ink">{h.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted font-poppins">{h.text}</p>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>

          <FadeUp delay={0.15}>
            <aside className="lg:sticky lg:top-28 rounded-xl border border-sand bg-white p-8" data-testid="destination-travel-info">
              <h3 className="font-sora text-xl font-medium tracking-tight text-ink">Travel information</h3>
              <dl className="mt-6 space-y-4">
                {destination.info.map((row) => (
                  <div key={row.label} className="border-b border-sand/70 pb-4 last:border-0 last:pb-0">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted font-poppins">{row.label}</dt>
                    <dd className="mt-1 text-sm font-medium font-poppins text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <BtnPrimary to="/contact" testid="destination-plan-cta" className="mt-8 w-full">
                Plan this trip
              </BtnPrimary>
            </aside>
          </FadeUp>
        </div>
      </section>

      {/* Gallery */}
      <section className={`${"mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16"}`} data-testid="destination-gallery">
        <div className="grid gap-5 lg:gap-7 sm:grid-cols-3">
          {destination.gallery.map((src, i) => (
            <FadeUp key={src} delay={i * 0.08} className={i === 0 ? "sm:col-span-2" : ""}>
              <div className="img-frame img-zoom-host">
                <img
                  src={src}
                  alt={`${destination.name} - view ${i + 1}`}
                  loading="lazy"
                  className={`w-full object-cover ${i === 0 ? "aspect-[16/10] sm:aspect-[16/13.2]" : "aspect-[4/3] sm:aspect-auto sm:h-full"}`}
                />
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Recommended experiences */}
      <section className="bg-white py-20 lg:py-28 mt-20 lg:mt-28" data-testid="destination-experiences">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <SectionHeading eyebrow="While you are there" title="Recommended experiences." />
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {destination.experiences.map((exp, i) => (
              <FadeUp key={exp.title} delay={i * 0.08} className="border-t border-sand pt-6">
                <span className="text-xs font-semibold text-forest font-poppins">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-3 font-sora text-lg font-medium tracking-tight text-ink">{exp.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted font-poppins">{exp.text}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Related packages */}
      <section className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 py-20 lg:py-28" data-testid="destination-related-packages">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Ready-made trips" title="Sample packages for this destination." />
          <FadeUp delay={0.15}>
            <ArrowLink to="/packages" testid="destination-all-packages-link">
              All holiday packages
            </ArrowLink>
          </FadeUp>
        </div>
        <div className="mt-12 space-y-6">
          {related.length > 0 ? (
            related.map((pkg, i) => (
              <FadeUp key={pkg.id} delay={i * 0.08}>
                <PackageCard pkg={pkg} />
              </FadeUp>
            ))
          ) : (
            <p className="rounded-xl border border-sand bg-white px-6 py-10 text-sm text-muted font-poppins" data-testid="destination-no-packages">
              We have no sample package for {destination.name} yet - but we can still plan a trip there. Send an
              inquiry below, or <Link to="/packages" className="text-forest font-medium link-line">browse other packages</Link>.
            </p>
          )}
        </div>
      </section>

      {/* Inquiry */}
      <section className="bg-ink py-20 lg:py-28" data-testid="destination-inquiry">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHeading
              dark
              eyebrow="Start planning"
              title={`Tell us how you would travel ${destination.name}.`}
              lede="Share a few details and we will shape trip ideas around your pace, your people and your budget."
            />
            <FadeUp delay={0.2}>
              <ul className="mt-10 space-y-4">
                {["A reply shaped by a person, not a template", "Sample itineraries you can bend", "No obligation, no pressure"].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm text-cream/75 font-poppins">
                    <Check size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-cream/50" />
                    {t}
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>
          <FadeUp delay={0.15}>
            <div className="rounded-xl bg-cream p-6 sm:p-10">
              <InquiryForm context={destination.name} testidPrefix="destination-inquiry" />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Other destinations */}
      <section className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 py-20 lg:py-28" data-testid="destination-other-destinations">
        <SectionHeading eyebrow="Keep exploring" title="Other places worth discovering." />
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {others.map((d, i) => (
            <FadeUp key={d.id} delay={i * 0.08}>
              <Link to={`/destinations/${d.id}`} data-testid={`destination-other-${d.id}`} className="group block">
                <div className="img-frame">
                  <img src={d.image} alt={`${d.name}, ${d.country}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </div>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest font-poppins">{d.country}</p>
                <h4 className="mt-1.5 font-sora text-lg font-medium tracking-tight text-ink group-hover:text-forest transition-colors">{d.name}</h4>
              </Link>
            </FadeUp>
          ))}
        </div>
        <div className="mt-12 flex items-center gap-2 text-sm text-muted font-poppins">
          <Link to="/destinations" data-testid="destination-crumb-back" className="link-line">All destinations</Link>
          <ChevronRight size={14} />
          <span>{destination.name}</span>
        </div>
      </section>
    </>
  );
}
