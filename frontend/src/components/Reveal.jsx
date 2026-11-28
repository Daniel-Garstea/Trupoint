import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const FadeUp = ({ children, delay = 0, className = "", y = 32, testid }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      data-testid={testid}
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

export const SectionHeading = ({ eyebrow, title, lede, dark = false, align = "left", className = "" }) => (
  <div className={`${align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-3xl"} ${className}`}>
    {eyebrow && (
      <FadeUp>
        <p className={`text-xs font-semibold uppercase tracking-[0.25em] ${dark ? "text-cream/60" : "text-forest"}`}>
          {eyebrow}
        </p>
      </FadeUp>
    )}
    <FadeUp delay={0.08}>
      <h2
        className={`font-sora font-medium tracking-tight leading-[1.12] text-3xl sm:text-4xl lg:text-5xl mt-4 ${
          dark ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>
    </FadeUp>
    {lede && (
      <FadeUp delay={0.16}>
        <p className={`mt-5 text-base sm:text-lg leading-relaxed ${dark ? "text-cream/70" : "text-muted"}`}>{lede}</p>
      </FadeUp>
    )}
  </div>
);

export const ArrowLink = ({ to, children, dark = false, testid }) => (
  <Link
    data-testid={testid}
    to={to}
    className={`group/arrow inline-flex items-center gap-2.5 text-sm font-medium font-poppins transition-colors ${
      dark ? "text-cream hover:text-cream/80" : "text-ink hover:text-forest"
    }`}
  >
    <span className="link-line">{children}</span>
    <ArrowRight
      size={16}
      strokeWidth={1.75}
      className="transition-transform duration-300 ease-out group-hover/arrow:translate-x-1"
    />
  </Link>
);
