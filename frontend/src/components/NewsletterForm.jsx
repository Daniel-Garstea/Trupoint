import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setDone(true);
  };

  return (
    <div data-testid="newsletter-section">
      {done ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          data-testid="newsletter-success"
          className="mx-auto max-w-md rounded-xl border border-cream/25 bg-cream/10 px-6 py-8 text-center"
        >
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-cream text-forest">
            <Check size={20} strokeWidth={2} />
          </span>
          <p className="mt-4 font-sora text-lg font-medium text-cream">Thank you.</p>
          <p className="mt-2 text-sm leading-relaxed text-cream/70 font-poppins">
            Your email looks valid - but this is a design preview, so nothing has been sent or stored yet.
          </p>
        </motion.div>
      ) : (
        <form onSubmit={submit} noValidate className="mx-auto flex max-w-xl flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              data-testid="newsletter-email-input"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              placeholder="Your email address"
              aria-invalid={!!error}
              className={`w-full rounded-full border bg-cream/10 px-6 py-3.5 text-sm font-poppins text-cream placeholder:text-cream/40 focus:outline-none transition-colors ${
                error ? "border-cream" : "border-cream/30 focus:border-cream/70"
              }`}
            />
            {error && (
              <p data-testid="newsletter-error" role="alert" className="mt-2 pl-2 text-left text-xs text-cream/80 font-poppins">
                {error}
              </p>
            )}
          </div>
          <button
            type="submit"
            data-testid="newsletter-submit-button"
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-cream px-7 py-3.5 text-sm font-medium font-poppins text-ink transition-colors duration-300 hover:bg-white"
          >
            Subscribe
            <ArrowRight size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </form>
      )}
    </div>
  );
}
