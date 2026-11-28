import PageHero from "@/components/PageHero";
import { FadeUp, SectionHeading } from "@/components/Reveal";
import { BtnPrimary, BtnGhost } from "@/components/Buttons";
import { WHY_POINTS, ABOUT_HERO, STORY_IMAGES } from "@/data/content";

export default function About() {
  return (
    <>
      <PageHero
        image={ABOUT_HERO}
        crumb="About Us"
        eyebrow="About Trupoint"
        title="Travel is not just about where you go. It's about what you discover along the way."
      />

      <section className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 py-20 lg:py-28" data-testid="about-story">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHeading eyebrow="Our approach" title="A short list, properly chosen." />
            <div className="mt-8 space-y-6 max-w-xl">
              <FadeUp>
                <p className="text-base sm:text-lg leading-relaxed text-ink/80 font-poppins">
                  Trupoint is a travel and holiday agency built around a simple idea: a good trip is not a longer
                  list, it is a better match. We keep a deliberately small collection of destinations we believe in,
                  and we take the time to understand how you like to travel before recommending any of them.
                </p>
              </FadeUp>
              <FadeUp delay={0.1}>
                <p className="text-base leading-relaxed text-muted font-poppins">
                  Maybe you want a week that moves slowly - one village, one coastline, mornings that repeat
                  themselves in the best way. Maybe you want the balloons at dawn and the trail by noon. Either way,
                  the planning starts with a conversation, not a catalogue.
                </p>
              </FadeUp>
              <FadeUp delay={0.18}>
                <p className="text-base leading-relaxed text-muted font-poppins">
                  We do not pretend to be everything for everyone. We help you discover remarkable places, choose
                  well among them, and organise the details - so the trip feels like it was designed around you.
                  Because it was.
                </p>
              </FadeUp>
            </div>
          </div>
          <FadeUp delay={0.1}>
            <div className="img-frame img-zoom-host">
              <img
                src={STORY_IMAGES.main}
                alt="Aerial view of a turquoise bay meeting a sandy beach"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="img-frame img-zoom-host mt-6 w-2/3 ml-auto">
              <img
                src={STORY_IMAGES.secondary}
                alt="A hiker beside a cairn on a summit"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28" data-testid="about-values">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <SectionHeading
            eyebrow="What we stand for"
            title="Four things we promise to keep."
          />
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_POINTS.map((point, i) => (
              <FadeUp key={point.title} delay={i * 0.08} className="border-t border-sand pt-8">
                <span className="text-xs font-semibold text-forest font-poppins">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-sora text-lg font-medium tracking-tight text-ink">{point.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted font-poppins">{point.text}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 lg:py-32" data-testid="about-quote">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 text-center">
          <FadeUp>
            <p className="mx-auto max-w-3xl font-sora text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight leading-[1.25] text-cream">
              &ldquo;We would rather recommend fewer places, properly, than many places poorly.&rdquo;
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-cream/50 font-poppins">
              The Trupoint promise
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 py-20 lg:py-28 text-center" data-testid="about-cta">
        <FadeUp>
          <h2 className="mx-auto max-w-2xl font-sora text-3xl sm:text-4xl font-medium tracking-tight text-ink leading-[1.12]">
            Tell us how you like to travel. We will take it from there.
          </h2>
        </FadeUp>
        <FadeUp delay={0.12} className="mt-9 flex justify-center gap-4">
          <BtnPrimary to="/contact" testid="about-cta-primary">
            Plan Your Trip
          </BtnPrimary>
          <BtnGhost to="/destinations" testid="about-cta-secondary">
            Explore Destinations
          </BtnGhost>
        </FadeUp>
      </section>
    </>
  );
}
