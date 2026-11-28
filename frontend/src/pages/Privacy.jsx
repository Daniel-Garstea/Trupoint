import PageHero from "@/components/PageHero";
import { FadeUp } from "@/components/Reveal";
import { img } from "@/data/site";

const SECTIONS = [
  {
    heading: "1. Who we are",
    body: [
      "This Privacy Policy explains what happens to information you provide while using the Trupoint website. Trupoint is presented here as a design preview, and this policy is sample template content - replace it with your own reviewed legal text before going live.",
    ],
  },
  {
    heading: "2. Information we collect",
    body: [
      "In this preview, forms are not connected to a backend: inquiries, contact messages and newsletter sign-ups are validated in your browser only and are not sent to or stored on any server.",
      "When a backend is connected later, this section should describe exactly which data is collected (such as name, email address and travel preferences), why it is collected, and how long it is kept.",
    ],
  },
  {
    heading: "3. Cookies",
    body: [
      "This preview does not set tracking or advertising cookies. If analytics or consent-based cookies are added, a consent banner and this policy should be updated to reflect it.",
    ],
  },
  {
    heading: "4. Third-party services",
    body: [
      "The site loads fonts and photography from third-party providers. These providers may receive standard technical requests (such as your IP address) when content is loaded. No other third-party services are connected in this preview.",
    ],
  },
  {
    heading: "5. Your rights",
    body: [
      "Depending on where you live, you may have rights to access, correct or delete personal data held about you. Because this preview stores no personal data, there is currently nothing to access or delete. Contact details will be published here once the service goes live.",
    ],
  },
  {
    heading: "6. Changes to this policy",
    body: ["This policy may be updated as the website develops. The effective date will always be shown here."],
  },
];

export default function Privacy() {
  return (
    <>
      <PageHero
        image={img("photo-1749996676201-904052362506", 2400)}
        crumb="Privacy Policy"
        eyebrow="Legal"
        title="Privacy Policy"
        height="h-[46vh] min-h-[380px]"
      />
      <section className="mx-auto w-full max-w-[760px] px-6 sm:px-10 py-16 lg:py-24" data-testid="privacy-content">
        <FadeUp>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted font-poppins">
            Effective date: placeholder · Sample template content
          </p>
        </FadeUp>
        {SECTIONS.map((s, i) => (
          <FadeUp key={s.heading} delay={Math.min(i * 0.04, 0.2)} className="mt-12 first:mt-10">
            <h2 className="font-sora text-xl sm:text-2xl font-medium tracking-tight text-ink">{s.heading}</h2>
            {s.body.map((p, j) => (
              <p key={j} className="mt-4 text-base leading-[1.85] text-ink/75 font-poppins">
                {p}
              </p>
            ))}
          </FadeUp>
        ))}
      </section>
    </>
  );
}
