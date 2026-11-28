import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SearchPanel from "@/components/SearchPanel";
import Marquee from "@/components/Marquee";
import DestinationCard from "@/components/DestinationCard";
import PackageCard from "@/components/PackageCard";
import NewsletterForm from "@/components/NewsletterForm";
import { FadeUp, SectionHeading, ArrowLink } from "@/components/Reveal";
import { BtnPrimary, BtnGhost } from "@/components/Buttons";
import { DESTINATIONS } from "@/data/destinations";
import { PACKAGES } from "@/data/packages";
import { ARTICLES } from "@/data/journal";
import { EXPERIENCES, WHY_POINTS, TESTIMONIALS, HERO_IMAGE, STORY_IMAGES } from "@/data/content";

const container = "mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16";

function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 180]);
  const scale = useTransform(scrollY, [0, 900], [1.05, 1.16]);
  const lines = ["Find your", "place in", "the world."];

  return (
    <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink" data-testid="home-hero">
      <motion.img
        src={HERO_IMAGE}
        alt="Positano on the Amalfi Coast at dusk, its cliffside lights reflecting on the sea"
        style={reduce ? { scale: 1.05 } : { y, scale }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-ink/35" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/45 via-transparent to-transparent" aria-hidden="true" />

      <div className={`${container} relative z-10 flex h-full flex-col justify-end pb-32 sm:pb-36`}>
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="flex items-center gap-4"
        >
          <span className="h-px w-10 bg-forest" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cream/85 font-poppins">
            Your next journey starts here
          </p>
        </motion.div>

        <h1 className="mt-6 font-sora font-semibold tracking-tight text-cream text-5xl sm:text-7xl lg:text-[5.5rem] leading-[1.03]">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "112%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.35 + i * 0.13, ease: [0.16, 1, 0.3, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-md text-base sm:text-lg leading-relaxed text-cream/80 font-poppins"
        >
          Discover remarkable destinations and thoughtfully selected holidays designed around the way you want to
          travel.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <BtnPrimary to="/destinations" testid="hero-cta-explore">
            Explore Destinations
          </BtnPrimary>
          <BtnGhost to="/contact" dark testid="hero-cta-plan">
            Plan Your Journey
          </BtnGhost>
        </motion.div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-10 right-6 sm:right-16 z-10 hidden sm:flex flex-col items-center gap-3"
        aria-hidden="true"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cream/60 font-poppins">Scroll</span>
        <span className="scroll-line block h-12 w-px bg-cream/60" />
      </motion.div>
    </section>
  );
}

function DestinationsSection() {
  const spans = [
    "md:col-span-7 h-[420px] sm:h-[540px] lg:h-[640px]",
    "md:col-span-5 h-[420px] sm:h-[540px] lg:h-[640px]",
    "md:col-span-5 h-[420px] sm:h-[540px]",
    "md:col-span-7 h-[420px] sm:h-[540px]",
    "md:col-span-7 h-[420px] sm:h-[500px]",
    "md:col-span-5 h-[420px] sm:h-[500px]",
  ];
  return (
    <section className={`${container} py-24 lg:py-32`} data-testid="home-destinations-section">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SectionHeading
          eyebrow="Curated for your next escape"
          title="Places worth discovering."
          lede="Explore destinations that offer something unforgettable."
        />
        <FadeUp delay={0.2}>
          <ArrowLink to="/destinations" testid="home-destinations-viewall">
            View all destinations
          </ArrowLink>
        </FadeUp>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-12 lg:gap-7">
        {DESTINATIONS.map((d, i) => (
          <FadeUp key={d.id} delay={(i % 2) * 0.1} className={spans[i]}>
            <DestinationCard destination={d} />
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="bg-white py-24 lg:py-32 overflow-hidden" data-testid="home-story-section">
      <div className={`${container} grid items-center gap-16 lg:grid-cols-2 lg:gap-24`}>
        <FadeUp className="relative">
          <div className="img-frame img-zoom-host w-[82%]">
            <img
              src={STORY_IMAGES.main}
              alt="Aerial view of a turquoise bay and sandy beach"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="img-frame img-zoom-host absolute bottom-[-8%] right-0 w-[46%] border-[10px] border-white shadow-[0_30px_60px_-30px_rgba(13,26,24,0.35)]">
            <img
              src={STORY_IMAGES.secondary}
              alt="A hiker standing beside a cairn on a mountain summit"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </FadeUp>

        <div>
          <SectionHeading
            eyebrow="The Trupoint philosophy"
            title="Travel is not just about where you go. It's about what you discover along the way."
          />
          <FadeUp delay={0.2}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted font-poppins">
              We help travelers discover destinations and organize their holidays. We keep a deliberately short list
              of places we believe in, and we take the time to understand how you like to travel before recommending
              any of them.
            </p>
          </FadeUp>
          <FadeUp delay={0.28}>
            <ul className="mt-8 space-y-4">
              {[
                "One honest conversation about how you travel",
                "A short list of places that fit - never a catalogue",
                "Planning support from the first idea to the final detail",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3.5 text-sm font-poppins text-ink">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </FadeUp>
          <FadeUp delay={0.36} className="mt-9">
            <ArrowLink to="/about" testid="home-story-about-link">
              More about Trupoint
            </ArrowLink>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function PackagesSection() {
  return (
    <section className={`${container} py-24 lg:py-32`} data-testid="home-packages-section">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SectionHeading
          eyebrow="Travel, made simple"
          title="Your next getaway, thoughtfully planned."
          lede="A few of our sample packages - each one a starting point we refine around you."
        />
        <FadeUp delay={0.2}>
          <ArrowLink to="/packages" testid="home-packages-viewall">
            Browse all holiday packages
          </ArrowLink>
        </FadeUp>
      </div>
      <div className="mt-14 space-y-6">
        {PACKAGES.slice(0, 3).map((pkg, i) => (
          <FadeUp key={pkg.id} delay={i * 0.08}>
            <PackageCard pkg={pkg} />
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function ExperiencesSection() {
  return (
    <section id="experiences" className="bg-white py-24 lg:py-32 scroll-mt-20" data-testid="home-experiences-section">
      <div className={`${container}`}>
        <SectionHeading
          eyebrow="Ways to travel"
          title="Experiences that shape a trip."
          lede="Different journeys ask for different tempos. Find the one that sounds like you."
        />
        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCES.map((exp, i) => (
            <FadeUp key={exp.id} delay={(i % 3) * 0.1} className={i % 3 === 1 ? "lg:mt-16" : ""}>
              <Link to="/destinations" data-testid={`experience-card-${exp.id}`} className="group block">
                <div className="img-frame">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <div className="mt-5 flex items-baseline gap-3">
                  <span className="text-xs font-semibold text-forest font-poppins">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-sora text-xl font-medium tracking-tight text-ink transition-colors duration-300 group-hover:text-forest">
                    {exp.title}
                  </h3>
                </div>
                <p className="mt-2 pl-8 text-sm leading-relaxed text-muted font-poppins">{exp.description}</p>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhySection() {
  return (
    <section className="bg-ink py-24 lg:py-32" data-testid="home-why-section">
      <div className={container}>
        <SectionHeading
          dark
          eyebrow="Why choose Trupoint"
          title="A short list, chosen carefully."
          lede="We would rather recommend fewer places, properly, than many places poorly."
        />
        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_POINTS.map((point, i) => (
            <FadeUp key={point.title} delay={i * 0.08} className="border-t border-cream/15 pt-8">
              <span className="text-xs font-semibold text-cream/40 font-poppins">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-sora text-lg font-medium tracking-tight text-cream">{point.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/60 font-poppins">{point.text}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className={`${container} py-24 lg:py-32`} data-testid="home-testimonials-section">
      <SectionHeading
        eyebrow="Sample testimonials · illustrative content"
        title="Travel stories, told simply."
      />
      <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <FadeUp key={t.name} delay={i * 0.1} className="flex flex-col border-t border-sand pt-8">
            <span className="font-sora text-5xl leading-none text-forest" aria-hidden="true">
              &ldquo;
            </span>
            <p className="mt-4 flex-1 text-base leading-relaxed text-ink/85 font-poppins">{t.quote}</p>
            <div className="mt-7 flex items-center gap-3">
              <span className="font-sora text-base font-semibold text-ink">{t.name}</span>
              <span className="h-1 w-1 rounded-full bg-sand" />
              <span className="text-sm text-muted font-poppins">{t.trip}</span>
              <span className="ml-auto rounded-full bg-sand/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted font-poppins">
                Sample
              </span>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function JournalSection() {
  const [featured, ...rest] = ARTICLES;
  return (
    <section className="bg-white py-24 lg:py-32" data-testid="home-journal-section">
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Travel inspiration"
            title="The Trupoint journal."
            lede="Notes on places, pacing and planning - written to be useful, not to fill a page."
          />
          <FadeUp delay={0.2}>
            <ArrowLink to="/journal" testid="home-journal-viewall">
              All stories
            </ArrowLink>
          </FadeUp>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <FadeUp className="lg:col-span-7">
            <Link to={`/journal/${featured.id}`} data-testid="journal-featured-article" className="group block">
              <div className="img-frame">
                <img
                  src={featured.image}
                  alt={featured.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest font-poppins">
                {featured.category} · {featured.readTime}
              </p>
              <h3 className="mt-3 font-sora text-2xl sm:text-3xl font-medium tracking-tight text-ink transition-colors duration-300 group-hover:text-forest">
                {featured.title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted font-poppins">{featured.excerpt}</p>
            </Link>
          </FadeUp>

          <div className="flex flex-col gap-8 lg:col-span-5">
            {rest.map((a, i) => (
              <FadeUp key={a.id} delay={0.1 + i * 0.08}>
                <Link to={`/journal/${a.id}`} data-testid={`journal-article-${a.id}`} className="group grid grid-cols-[110px_1fr] gap-5 items-center">
                  <div className="img-frame">
                    <img src={a.image} alt={a.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-forest font-poppins">
                      {a.category} · {a.readTime}
                    </p>
                    <h3 className="mt-2 font-sora text-base sm:text-lg font-medium leading-snug tracking-tight text-ink transition-colors duration-300 group-hover:text-forest">
                      {a.title}
                    </h3>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  return (
    <section className="bg-forest py-24 lg:py-28" data-testid="home-newsletter-section">
      <div className={`${container} text-center`}>
        <FadeUp>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cream/60 font-poppins">Newsletter</p>
        </FadeUp>
        <FadeUp delay={0.08}>
          <h2 className="mx-auto mt-4 max-w-2xl font-sora text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-cream leading-[1.12]">
            A little inspiration for your next journey.
          </h2>
        </FadeUp>
        <FadeUp delay={0.16}>
          <p className="mx-auto mt-5 max-w-xl text-base text-cream/70 font-poppins">
            Discover new destinations, thoughtful travel ideas, and holiday inspiration.
          </p>
        </FadeUp>
        <FadeUp delay={0.24} className="mt-10">
          <NewsletterForm />
        </FadeUp>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <div className={`${container} relative z-10 -mt-24`}>
        <FadeUp delay={0.2} y={40}>
          <SearchPanel />
        </FadeUp>
      </div>
      <div className="mt-20">
        <Marquee />
      </div>
      <DestinationsSection />
      <StorySection />
      <PackagesSection />
      <ExperiencesSection />
      <WhySection />
      <TestimonialsSection />
      <JournalSection />
      <NewsletterSection />
    </>
  );
}
