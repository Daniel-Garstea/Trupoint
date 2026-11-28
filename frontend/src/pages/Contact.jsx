import { Mail, Phone, MapPin, Clock, Instagram, Youtube, Linkedin } from "lucide-react";
import PageHero from "@/components/PageHero";
import InquiryForm from "@/components/InquiryForm";
import { FadeUp, SectionHeading } from "@/components/Reveal";
import { CONTACT_PLACEHOLDERS } from "@/data/site";
import { img } from "@/data/site";

export default function Contact() {
  return (
    <>
      <PageHero
        image={img("photo-1749996676201-904052362506", 2400)}
        crumb="Contact"
        eyebrow="Contact"
        title="Tell us where you dream of going."
        lede="Share a few lines about the trip in your head - we will help you shape it into an itinerary."
      />

      <section className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 py-20 lg:py-28" data-testid="contact-main">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-start">
          <div>
            <SectionHeading
              eyebrow="Start the conversation"
              title="A real person reads every message."
              lede="Tell us who is travelling, how you like to move, and what matters most. We will come back with honest ideas - not a brochure."
            />

            <div className="mt-12 space-y-5" data-testid="contact-details">
              {[
                { icon: Mail, label: "Email", value: CONTACT_PLACEHOLDERS.email },
                { icon: Phone, label: "Phone", value: CONTACT_PLACEHOLDERS.phone },
                { icon: MapPin, label: "Office", value: CONTACT_PLACEHOLDERS.office },
                { icon: Clock, label: "Hours", value: CONTACT_PLACEHOLDERS.hours },
              ].map((row, i) => (
                <FadeUp key={row.label} delay={i * 0.06} className="flex items-center gap-4 border-b border-sand pb-5 last:border-0">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-sand bg-white text-forest">
                    <row.icon size={17} strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted font-poppins">{row.label}</p>
                    <p className="mt-0.5 text-sm font-medium font-poppins text-ink">{row.value}</p>
                  </div>
                </FadeUp>
              ))}
            </div>

            <FadeUp delay={0.2} className="mt-10">
              <p className="text-xs leading-relaxed text-muted font-poppins" data-testid="contact-placeholder-note">
                These contact details are placeholders - Trupoint is a design preview, so no real email address,
                phone number or office is published yet.
              </p>
            </FadeUp>
          </div>

          <FadeUp delay={0.12}>
            <div className="rounded-xl border border-sand bg-white p-6 sm:p-10">
              <InquiryForm testidPrefix="contact" />
              <div className="mt-8 flex items-center gap-4 border-t border-sand pt-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted font-poppins">Elsewhere</span>
                <div className="flex gap-3">
                  {[Instagram, Youtube, Linkedin].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      data-testid={`contact-social-${i}`}
                      aria-label="Social profile (placeholder link)"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-sand text-muted transition-colors hover:border-ink hover:text-ink"
                    >
                      <Icon size={15} strokeWidth={1.5} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
