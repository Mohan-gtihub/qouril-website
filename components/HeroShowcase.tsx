import AppMockup from "./AppMockup";

export default function HeroShowcase() {
  return (
    <figure className="relative isolate mx-auto mt-12 max-w-[1120px] px-4 sm:mt-16 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -inset-y-10 -z-10 rounded-[52px] bg-[radial-gradient(ellipse_at_42%_25%,rgba(96,128,223,.14),transparent_62%)]"
      />
      <AppMockup />
      <figcaption className="mt-3 text-center text-xs text-ink-muted">
        Interactive product preview with sample data
      </figcaption>
    </figure>
  );
}
