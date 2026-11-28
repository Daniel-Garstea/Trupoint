import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export const BtnPrimary = ({ to, children, onClick, testid, className = "", type }) => {
  const cls = `group inline-flex items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-sm font-medium font-poppins text-cream transition-colors duration-300 hover:bg-forest-dark ${className}`;
  if (to)
    return (
      <Link data-testid={testid} to={to} className={cls}>
        {children}
        <ArrowRight size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    );
  return (
    <button data-testid={testid} onClick={onClick} type={type || "button"} className={cls}>
      {children}
      <ArrowRight size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
};

export const BtnGhost = ({ to, children, onClick, testid, dark = false, className = "" }) => {
  const cls = `group inline-flex items-center justify-center gap-2.5 rounded-full border px-7 py-3.5 text-sm font-medium font-poppins transition-colors duration-300 ${
    dark
      ? "border-cream/40 text-cream hover:border-cream hover:bg-cream hover:text-ink"
      : "border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-cream"
  } ${className}`;
  if (to)
    return (
      <Link data-testid={testid} to={to} className={cls}>
        {children}
      </Link>
    );
  return (
    <button data-testid={testid} onClick={onClick} type="button" className={cls}>
      {children}
    </button>
  );
};
