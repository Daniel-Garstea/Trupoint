import { Link } from "react-router-dom";
import { Instagram, Youtube, Linkedin, Mail, Phone, MapPin, Clock } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS, SOCIALS, CONTACT_PLACEHOLDERS } from "@/data/site";
import { DESTINATIONS } from "@/data/destinations";

const socialIcons = { Instagram, Pinterest: Instagram, YouTube: Youtube, LinkedIn: Linkedin };
const socialMeta = { Instagram: Instagram, Pinterest: Instagram, YouTube: Youtube, LinkedIn: Linkedin };

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer data-testid="site-footer" className="bg-ink text-cream">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 pt-20 lg:pt-28 pb-10">
        <div className="grid gap-14 lg:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo onDark />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/60 font-poppins">
              A travel and holiday agency helping you discover remarkable destinations and plan holidays designed
              around the way you want to travel.
            </p>
            <div className="mt-8 flex gap-3">
              {SOCIALS.map((s) => {
                const Icon = socialMeta[s.label] || Instagram;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    data-testid={`footer-social-${s.label.toLowerCase()}`}
                    aria-label={`${s.label} (placeholder link)`}
                    className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center text-cream/70 hover:text-ink hover:bg-cream transition-colors duration-300"
                  >
                    <Icon size={17} strokeWidth={1.5} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cream/50">Explore</p>
            <ul className="mt-6 space-y-3.5">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    data-testid={`footer-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm font-poppins text-cream/75 hover:text-cream transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cream/50">Destinations</p>
            <ul className="mt-6 space-y-3.5">
              {DESTINATIONS.map((d) => (
                <li key={d.id}>
                  <Link
                    to={`/destinations/${d.id}`}
                    data-testid={`footer-destination-${d.id}`}
                    className="text-sm font-poppins text-cream/75 hover:text-cream transition-colors"
                  >
                    {d.name}, {d.country}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cream/50">Contact</p>
            <ul className="mt-6 space-y-4 text-sm font-poppins text-cream/75">
              <li className="flex items-center gap-3">
                <Mail size={16} strokeWidth={1.5} className="text-cream/40 shrink-0" />
                {CONTACT_PLACEHOLDERS.email}
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} strokeWidth={1.5} className="text-cream/40 shrink-0" />
                {CONTACT_PLACEHOLDERS.phone}
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} strokeWidth={1.5} className="text-cream/40 shrink-0" />
                {CONTACT_PLACEHOLDERS.office}
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} strokeWidth={1.5} className="text-cream/40 shrink-0" />
                {CONTACT_PLACEHOLDERS.hours}
              </li>
            </ul>
            <p className="mt-5 text-xs text-cream/40 font-poppins">
              Contact details are placeholders - ready for your real business information.
            </p>
          </div>
        </div>

        <div className="mt-16 lg:mt-20 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p data-testid="footer-copyright" className="text-xs text-cream/50 font-poppins">
            © {year} Trupoint. All rights reserved.
          </p>
          <div className="flex gap-7">
            <Link to="/privacy" data-testid="footer-privacy-link" className="text-xs text-cream/50 hover:text-cream transition-colors font-poppins">
              Privacy Policy
            </Link>
            <Link to="/terms" data-testid="footer-terms-link" className="text-xs text-cream/50 hover:text-cream transition-colors font-poppins">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
