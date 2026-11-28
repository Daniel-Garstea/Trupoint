import { Link } from "react-router-dom";
import PageHero from "@/components/PageHero";
import { FadeUp } from "@/components/Reveal";
import { ARTICLES } from "@/data/journal";
import { img } from "@/data/site";

export default function Journal() {
  const [featured, ...rest] = ARTICLES;
  return (
    <>
      <PageHero
        image={img("photo-1787339791438-7bb1513a9a26", 2400)}
        crumb="Journal"
        eyebrow="The Trupoint journal"
        title="Travel inspiration."
        lede="Notes on places, pacing and planning - written to be useful, not to fill a page."
      />

      <section className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 py-16 lg:py-24" data-testid="journal-list">
        <FadeUp>
          <Link to={`/journal/${featured.id}`} data-testid="journal-featured" className="group block">
            <div className="img-frame">
              <img
                src={featured.image}
                alt={featured.title}
                loading="lazy"
                className="aspect-[21/9] w-full object-cover"
              />
            </div>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest font-poppins">
              {featured.category} · {featured.readTime}
            </p>
            <h2 className="mt-3 max-w-3xl font-sora text-2xl sm:text-4xl font-medium tracking-tight leading-[1.15] text-ink transition-colors duration-300 group-hover:text-forest">
              {featured.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-muted font-poppins">{featured.excerpt}</p>
          </Link>
        </FadeUp>

        <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3" data-testid="journal-grid">
          {rest.map((a, i) => (
            <FadeUp key={a.id} delay={i * 0.08}>
              <Link to={`/journal/${a.id}`} data-testid={`journal-item-${a.id}`} className="group block">
                <div className="img-frame">
                  <img src={a.image} alt={a.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </div>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest font-poppins">
                  {a.category} · {a.readTime}
                </p>
                <h3 className="mt-2.5 font-sora text-xl font-medium tracking-tight leading-snug text-ink transition-colors duration-300 group-hover:text-forest">
                  {a.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted font-poppins">{a.excerpt}</p>
              </Link>
            </FadeUp>
          ))}
        </div>
      </section>
    </>
  );
}
