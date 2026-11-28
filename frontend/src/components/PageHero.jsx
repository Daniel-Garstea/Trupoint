import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageHero({ image, eyebrow, title, lede, crumb, height = "h-[68vh] min-h-[480px]" }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);

  return (
    <section className={`relative ${height} flex items-end overflow-hidden bg-ink`} data-testid="page-hero">
      <motion.img
        src={image}
        alt=""
        style={reduce ? {} : { y, scale: 1.08 }}
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-ink/40" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 pb-14 lg:pb-20 pt-32">
        <div className="flex items-center gap-2 text-cream/60 text-xs font-poppins">
          <Link to="/" data-testid="page-hero-crumb-home" className="hover:text-cream transition-colors">
            Home
          </Link>
          <ChevronRight size={12} />
          <span className="text-cream/90">{crumb}</span>
        </div>
        {eyebrow && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-cream/70"
          >
            {eyebrow}
          </motion.p>
        )}
        <div className="mt-4 overflow-hidden">
          <motion.h1
            initial={reduce ? false : { y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="font-sora font-semibold tracking-tight leading-[1.05] text-cream text-4xl sm:text-6xl lg:text-7xl max-w-4xl"
          >
            {title}
          </motion.h1>
        </div>
        {lede && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-base sm:text-lg text-cream/75 font-poppins leading-relaxed"
          >
            {lede}
          </motion.p>
        )}
      </div>
    </section>
  );
}
