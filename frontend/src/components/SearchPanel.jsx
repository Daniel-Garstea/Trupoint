import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, CalendarDays, Users, Compass, ChevronDown, ArrowRight } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { HOLIDAY_TYPES, MONTHS, TRAVELER_OPTIONS } from "@/data/site";

const Field = ({ icon: Icon, label, htmlFor, children }) => (
  <div>
    <label htmlFor={htmlFor} className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-muted font-poppins">
      <Icon size={13} strokeWidth={1.75} className="text-forest" />
      {label}
    </label>
    <div className="relative">
      {children}
      <ChevronDown size={15} strokeWidth={1.75} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
    </div>
  </div>
);

const selectCls =
  "w-full appearance-none rounded-lg border border-sand bg-cream/60 py-3 pl-3.5 pr-9 text-sm font-medium font-poppins text-ink focus:border-forest focus:outline-none transition-colors cursor-pointer";

export default function SearchPanel() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [type, setType] = useState("");
  const [month, setMonth] = useState("Flexible");
  const [travelers, setTravelers] = useState("2 travelers");

  const submit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (type) params.set("type", type);
    params.set("month", month);
    params.set("travelers", travelers);
    navigate(`/packages?${params.toString()}`);
  };

  return (
    <form
      onSubmit={submit}
      data-testid="travel-search-panel"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr_auto] gap-4 lg:gap-5 items-end rounded-2xl border border-sand bg-white p-5 sm:p-6 lg:p-7 shadow-[0_24px_60px_-30px_rgba(13,26,24,0.25)]"
    >
      <Field icon={MapPin} label="Destination" htmlFor="search-destination">
        <select
          id="search-destination"
          data-testid="search-destination-input"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className={selectCls}
        >
          <option value="">Anywhere</option>
          {DESTINATIONS.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}, {d.country}
            </option>
          ))}
        </select>
      </Field>

      <Field icon={CalendarDays} label="Travel dates" htmlFor="search-month">
        <select id="search-month" data-testid="search-month-input" value={month} onChange={(e) => setMonth(e.target.value)} className={selectCls}>
          {MONTHS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </Field>

      <Field icon={Users} label="Travelers" htmlFor="search-travelers">
        <select
          id="search-travelers"
          data-testid="search-travelers-input"
          value={travelers}
          onChange={(e) => setTravelers(e.target.value)}
          className={selectCls}
        >
          {TRAVELER_OPTIONS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field icon={Compass} label="Holiday type" htmlFor="search-type">
        <select id="search-type" data-testid="search-type-input" value={type} onChange={(e) => setType(e.target.value)} className={selectCls}>
          <option value="">Any type</option>
          {HOLIDAY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <button
        type="submit"
        data-testid="search-submit-button"
        className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-forest px-8 py-3.5 text-sm font-medium font-poppins text-cream transition-colors duration-300 hover:bg-forest-dark sm:col-span-2 lg:col-span-1"
      >
        Find Your Trip
        <ArrowRight size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </form>
  );
}
