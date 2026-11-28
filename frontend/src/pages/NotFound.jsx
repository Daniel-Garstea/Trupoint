import { BtnPrimary } from "@/components/Buttons";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-cream px-6 pt-20" data-testid="not-found-page">
      <div className="text-center">
        <p className="font-sora text-7xl font-semibold text-forest">404</p>
        <h1 className="mt-6 font-sora text-2xl sm:text-3xl font-medium tracking-tight text-ink">
          This page seems to be off the map.
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted font-poppins">
          The link may be old, or the page may have moved. Let's get you back to solid ground.
        </p>
        <div className="mt-8 flex justify-center">
          <BtnPrimary to="/" testid="not-found-home-button">
            Back to home
          </BtnPrimary>
        </div>
      </div>
    </section>
  );
}
