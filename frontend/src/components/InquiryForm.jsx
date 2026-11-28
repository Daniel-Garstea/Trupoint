import { useState } from "react";
import { motion } from "framer-motion";
import { Check, AlertCircle } from "lucide-react";

const inputCls = (err) =>
  `w-full rounded-lg border bg-white px-4 py-3 text-sm font-poppins text-ink placeholder:text-muted/60 focus:outline-none transition-colors ${
    err ? "border-ink" : "border-sand focus:border-forest"
  }`;

export default function InquiryForm({ context, testidPrefix = "inquiry" }) {
  const [values, setValues] = useState({ name: "", email: "", date: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => {
    setValues({ ...values, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: null });
  };

  const validate = () => {
    const errs = {};
    if (!values.name.trim()) errs.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errs.email = "Please enter a valid email address.";
    if (!values.message.trim()) errs.message = "A short message helps us prepare.";
    return errs;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSent(true);
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        data-testid={`${testidPrefix}-success`}
        className="rounded-xl border border-sand bg-white px-6 py-10 text-center"
      >
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-forest text-cream">
          <Check size={20} strokeWidth={2} />
        </span>
        <p className="mt-4 font-sora text-xl font-medium text-ink">Thank you, {values.name.split(" ")[0]}.</p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted font-poppins">
          {context ? <>Your inquiry about {context} has been prepared. </> : <>Your message has been prepared. </>}
          This is a design preview, so nothing has been sent or stored yet.
        </p>
        <button
          data-testid={`${testidPrefix}-reset-button`}
          onClick={() => {
            setSent(false);
            setValues({ name: "", email: "", date: "", message: "" });
          }}
          className="mt-6 text-sm font-medium font-poppins text-forest link-line"
        >
          Make another inquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate data-testid={`${testidPrefix}-form`} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${testidPrefix}-name`} className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.15em] text-muted font-poppins">
            Full name
          </label>
          <input
            id={`${testidPrefix}-name`}
            data-testid={`${testidPrefix}-name-input`}
            value={values.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            placeholder="Your name"
            className={inputCls(errors.name)}
          />
          <FieldError error={errors.name} id={`${testidPrefix}-name-error`} />
        </div>
        <div>
          <label htmlFor={`${testidPrefix}-email`} className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.15em] text-muted font-poppins">
            Email
          </label>
          <input
            id={`${testidPrefix}-email`}
            type="email"
            data-testid={`${testidPrefix}-email-input`}
            value={values.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            placeholder="you@example.com"
            className={inputCls(errors.email)}
          />
          <FieldError error={errors.email} id={`${testidPrefix}-email-error`} />
        </div>
      </div>

      <div>
        <label htmlFor={`${testidPrefix}-date`} className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.15em] text-muted font-poppins">
          Approximate travel dates <span className="normal-case tracking-normal text-muted/70">(optional)</span>
        </label>
        <input
          id={`${testidPrefix}-date`}
          data-testid={`${testidPrefix}-date-input`}
          value={values.date}
          onChange={set("date")}
          placeholder="e.g. mid-June, or early September"
          className={inputCls(false)}
        />
      </div>

      <div>
        <label htmlFor={`${testidPrefix}-message`} className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.15em] text-muted font-poppins">
          Your message
        </label>
        <textarea
          id={`${testidPrefix}-message`}
          data-testid={`${testidPrefix}-message-input`}
          value={values.message}
          onChange={set("message")}
          rows={5}
          aria-invalid={!!errors.message}
          placeholder="Tell us who is travelling, how you like to travel, and what matters most."
          className={`${inputCls(errors.message)} resize-none`}
        />
        <FieldError error={errors.message} id={`${testidPrefix}-message-error`} />
      </div>

      <button
        type="submit"
        data-testid={`${testidPrefix}-submit-button`}
        className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-forest px-8 py-3.5 text-sm font-medium font-poppins text-cream transition-colors duration-300 hover:bg-forest-dark"
      >
        Send Inquiry
      </button>
    </form>
  );
}

const FieldError = ({ error, id }) =>
  error ? (
    <p id={id} role="alert" data-testid={`${id}`} className="mt-1.5 flex items-center gap-1.5 text-xs text-ink font-poppins">
      <AlertCircle size={13} strokeWidth={1.75} />
      {error}
    </p>
  ) : null;
