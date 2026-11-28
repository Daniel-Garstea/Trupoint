import { MARQUEE_ITEMS } from "@/data/site";

export default function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div data-testid="editorial-marquee" className="bg-ink text-cream py-6 overflow-hidden" aria-hidden="true">
      <div className="marquee-track items-center">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center shrink-0">
            {items.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center shrink-0">
                <span className="font-sora font-medium text-lg sm:text-xl tracking-tight px-8">{item}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cream/40" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
