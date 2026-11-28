import PageHero from "@/components/PageHero";
import { FadeUp } from "@/components/Reveal";
import { img } from "@/data/site";

const SECTIONS = [
  {
    heading: "1. About these terms",
    body: [
      "These Terms and Conditions govern the use of the Trupoint website. The site is currently a design preview, and this document is sample template content - replace it with your own reviewed legal text before going live.",
    ],
  },
  {
    heading: "2. Bookings and inquiries",
    body: [
      "Nothing on this website constitutes a confirmed booking. Destinations and packages are presented as curated examples with clearly labelled illustrative prices. Availability, prices and itineraries are only ever confirmed in a personal quotation.",
      "No payment is taken through this website, and no request submitted here creates a contract with a travel provider.",
    ],
  },
  {
    heading: "3. Use of the website",
    body: [
      "The content of this site - photography, writing and design - is provided for information. You may browse and share links freely; you may not reproduce the content commercially without permission.",
    ],
  },
  {
    heading: "4. Accuracy of information",
    body: [
      "We work hard to keep descriptions useful and current, but sample itineraries and prices are illustrative. Travel information such as entry requirements, seasons and local conditions should always be confirmed with the relevant authorities and providers before travel.",
    ],
  },
  {
    heading: "5. Liability",
    body: [
      "To the extent permitted by law, Trupoint is not liable for indirect losses arising from the use of this preview website. Once live services begin, this section should be reviewed with appropriate insurance and consumer-protection terms for your jurisdiction.",
    ],
  },
  {
    heading: "6. Contact",
    body: ["Questions about these terms can be sent once contact details are published on the contact page."],
  },
];

export default function Terms() {
  return (
    <>
      <PageHero
        image={img("photo-1787945834037-3287069ebaf6", 2400)}
        crumb="Terms and Conditions"
        eyebrow="Legal"
        title="Terms and Conditions"
        height="h-[46vh] min-h-[380px]"
      />
      <section className="mx-auto w-full max-w-[760px] px-6 sm:px-10 py-16 lg:py-24" data-testid="terms-content">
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
