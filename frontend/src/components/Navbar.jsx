import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight, Instagram, Youtube, Linkedin } from "lucide-react";
import Logo from "./Logo";
import { BtnPrimary } from "./Buttons";
import { NAV_LINKS } from "@/data/site";

const LIGHT_PATHS = ["/privacy", "/terms"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open && window.__lenis) window.__lenis.stop();
    if (!open && window.__lenis) window.__lenis.start();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const lightPage = LIGHT_PATHS.some((p) => pathname.startsWith(p));
  const solid = scrolled || lightPage || open;

  return (
    <>
      <header
        data-testid="site-navbar"
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid && !open ? "bg-cream/90 backdrop-blur-md border-b border-sand text-ink" : "bg-transparent text-cream"
        }`}
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className={`flex items-center justify-between transition-all duration-500 ${scrolled ? "h-16" : "h-20"}`}>
            <Link to="/" data-testid="nav-logo-link" aria-label="Trupoint home">
              <Logo onDark={!solid} />
            </Link>

            <nav className="hidden lg:flex items-center gap-9" aria-label="Primary">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  data-testid={`nav-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={({ isActive }) =>
                    `link-line text-[13px] font-medium font-poppins tracking-wide transition-opacity hover:opacity-100 ${
                      isActive ? "opacity-100" : "opacity-75"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden lg:block">
              <BtnPrimary to="/contact" testid="nav-plan-trip-cta" className="!px-6 !py-3">
                Plan Your Trip
              </BtnPrimary>
            </div>

            <button
              data-testid={open ? "mobile-menu-close-button" : "mobile-menu-open-button"}
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="lg:hidden p-2 -mr-2"
            >
              {open ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-ink text-cream flex flex-col"
          >
            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 w-full flex-1 flex flex-col justify-center pt-20">
              <nav aria-label="Mobile" className="flex flex-col gap-2">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      to={link.to}
                      data-testid={`mobile-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                      className="group flex items-center justify-between border-b border-cream/10 py-5"
                    >
                      <span className="font-sora text-3xl sm:text-4xl font-medium tracking-tight">{link.label}</span>
                      <ArrowUpRight
                        size={24}
                        strokeWidth={1.5}
                        className="opacity-40 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-10 flex items-center justify-between"
              >
                <BtnPrimary to="/contact" testid="mobile-plan-trip-cta">
                  Plan Your Trip
                </BtnPrimary>
                <div className="flex gap-5 text-cream/60">
                  <a href="#" aria-label="Instagram (placeholder)" data-testid="mobile-social-instagram"><Instagram size={20} strokeWidth={1.5} /></a>
                  <a href="#" aria-label="YouTube (placeholder)" data-testid="mobile-social-youtube"><Youtube size={20} strokeWidth={1.5} /></a>
                  <a href="#" aria-label="LinkedIn (placeholder)" data-testid="mobile-social-linkedin"><Linkedin size={20} strokeWidth={1.5} /></a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
