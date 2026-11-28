import { useParams, Link } from "react-router-dom";
import { Check, X as XIcon, Clock, Users, Compass } from "lucide-react";
import PageHero from "@/components/PageHero";
import InquiryForm from "@/components/InquiryForm";
import PackageCard from "@/components/PackageCard";
import { FadeUp, SectionHeading, ArrowLink } from "@/components/Reveal";
import { BtnPrimary } from "@/components/Buttons";
import { getPackage, PACKAGES } from "@/data/packages";
import { getDestination } from "@/data/destinations";

export default function PackageDetail() {
  const { id } = useParams();
  const pkg = getPackage(id);

  if (!pkg) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-cream px-6 pt-20">
        <div className="text-center">
          <h1 className="font-sora text-3xl font-semibold text-ink">Package not found</h1>
          <p className="mt-3 text-muted font-poppins">The package you are looking for does not exist.</p>
          <BtnPrimary to="/packages" testid="pkg-not-found-back" className="mt-8">
            All packages
          </BtnPrimary>
        </div>
      </section>
    );
  }

  const destination = pkg.destinationId ? getDestination(pkg.destinationId) : null;
  const related = PACKAGES.filter((p) => p.id !== pkg.id && (p.category === pkg.category || p.destinationId === pkg.destinationId)).slice(0, 2);

  return (
    <>
      <PageHero
        image={pkg.image}
        crumb={pkg.title}
        eyebrow={`${pkg.category} · ${pkg.days} days`}
        title={pkg.title}
        lede={pkg.tagline}
      />

      {/* Facts bar */}
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 relative z-10 -mt-12">
        <FadeUp>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 rounded-xl border border-sand bg-white p-6 sm:p-8 shadow-[0_24px_60px_-30px_rgba(13,26,24,0.25)]" data-testid="package-facts-bar">
            {[
              { icon: Clock, label: "Duration", value: `${pkg.days} days` },
              { icon: Users, label: "Group size", value: pkg.groupSize },
              { icon: Compass, label: "Category", value: pkg.category },
              { icon: null, label: "Illustrative price", value: `from ${pkg.priceFrom}` },
            ].map((f, i) => (
              <div key={f.label}>
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-muted font-poppins">
                  {f.icon && <f.icon size={13} strokeWidth={1.75} className="text-forest" />}
                  {f.label}
                </p>
                <p className="mt-1.5 font-sora text-lg font-semibold text-ink">{f.value}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>

      {/* Overview + included */}
      <section className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 py-20 lg:py-28" data-testid="package-overview">
        <div className="grid gap-14 lg:grid-cols-[1fr_420px] lg:gap-20">
          <div>
            <SectionHeading eyebrow="The trip" title="An overview." />
            <div className="mt-8 space-y-6 max-w-2xl">
              {pkg.overview.map((p, i) => (
                <FadeUp key={i} delay={i * 0.08}>
                  <p className="text-base sm:text-lg leading-relaxed text-ink/80 font-poppins">{p}</p>
                </FadeUp>
              ))}
            </div>
            {destination && (
              <FadeUp delay={0.2} className="mt-10">
                <Link
                  to={`/destinations/${destination.id}`}
                  data-testid="package-destination-link"
                  className="group inline-flex items-center gap-3 rounded-xl border border-sand bg-white px-6 py-5 transition-colors hover:border-ink/30"
                >
                  <div className="img-frame w-20">
                    <img src={destination.image} alt={destination.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted font-poppins">The destination</p>
                    <p className="mt-1 font-sora text-base font-medium text-ink group-hover:text-forest transition-colors">
                      {destination.name}, {destination.country}
                    </p>
                  </div>
                </Link>
              </FadeUp>
            )}
          </div>

          <FadeUp delay={0.12}>
            <aside className="rounded-xl border border-sand bg-white p-8 lg:sticky lg:top-28" data-testid="package-included">
              <h3 className="font-sora text-xl font-medium tracking-tight text-ink">What's included</h3>
              <ul className="mt-6 space-y-3.5">
                {pkg.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink/85 font-poppins">
                    <Check size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-forest" />
                    {item}
                  </li>
                ))}
              </ul>
              <h3 className="mt-9 font-sora text-xl font-medium tracking-tight text-ink">Not included</h3>
              <ul className="mt-5 space-y-3">
                {pkg.excluded.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted font-poppins">
                    <XIcon size={15} strokeWidth={2} className="mt-0.5 shrink-0 text-muted/60" />
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          </FadeUp>
        </div>
      </section>

      {/* Itinerary */}
      <section className="bg-white py-20 lg:py-28" data-testid="package-itinerary">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <SectionHeading eyebrow="Day by day" title="A sense of the rhythm." lede="Sample itinerary - we shape the final version around your dates and pace." />
          <div className="mt-14 max-w-3xl">
            {pkg.itinerary.map((step, i) => (
              <FadeUp key={step.title} delay={Math.min(i * 0.06, 0.3)} className="relative border-l border-sand pl-10 pb-12 last:pb-0">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-forest" aria-hidden="true" />
                <span className="text-xs font-semibold text-forest font-poppins">
                  {String(i + 1).padStart(2, "0")}
                  {pkg.days > pkg.itinerary.length && i === pkg.itinerary.length - 1 ? " · onwards" : ""}
                </span>
                <h3 className="mt-2 font-sora text-xl font-medium tracking-tight text-ink">{step.title}</h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted font-poppins">{step.text}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 py-20 lg:py-28" data-testid="package-inquiry">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24 items-start">
          <div>
            <SectionHeading
              eyebrow="Request this trip"
              title="Like the shape of this one?"
              lede={`Tell us what to adjust - dates, pace, rooms - and we will refine ${pkg.title} around you. Nothing is booked through the website; every inquiry is handled personally.`}
            />
            <FadeUp delay={0.2} className="mt-8">
              <p className="text-sm leading-relaxed text-muted font-poppins max-w-md">
                Price shown ({pkg.priceFrom} per person) is illustrative for this sample package. You will always
                receive a clear, itemised quote before anything is confirmed.
              </p>
            </FadeUp>
          </div>
          <FadeUp delay={0.12}>
            <div className="rounded-xl border border-sand bg-white p-6 sm:p-10">
              <InquiryForm context={pkg.title} testidPrefix="package-inquiry" />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-ink py-20 lg:py-28" data-testid="package-related">
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading dark eyebrow="Keep exploring" title="Related sample packages." />
              <FadeUp delay={0.15}>
                <ArrowLink to="/packages" dark testid="package-all-packages-link">
                  All holiday packages
                </ArrowLink>
              </FadeUp>
            </div>
            <div className="mt-12 space-y-6">
              {related.map((p, i) => (
                <FadeUp key={p.id} delay={i * 0.08}>
                  <PackageCard pkg={p} />
                </FadeUp>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
