import { FloorGridMark } from './BrandMark';
import { useReveal } from '../hooks/useReveal';

export function Vision() {
  const reveal = useReveal();

  return (
    <section
      id="vision"
      className="relative overflow-hidden bg-[var(--color-navy)] text-white py-24 sm:py-32 lg:py-36"
    >
      {/* Subtle animated isometric diamond floor-grid background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          className="absolute -inset-24 w-[calc(100%+12rem)] h-[calc(100%+12rem)] opacity-[0.18] df-animate-vision-grid"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="df-vision-diamond-grid"
              width="96"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 96 28 L 48 56 L 0 28 Z"
                fill="none"
                stroke="#AEB8C4"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#df-vision-diamond-grid)" />
        </svg>

        {/* Restrained vignette + subtle cyan depth highlight */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 60% at 78% 50%, rgba(33, 197, 217, 0.11), transparent 65%), linear-gradient(180deg, rgba(10,10,10,0.45) 0%, rgba(16,24,39,0.2) 50%, rgba(10,10,10,0.55) 100%)',
          }}
        />
      </div>

      <div className="df-container relative z-10">
        <div
          ref={reveal.ref}
          className={`df-reveal ${reveal.isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-12 items-end`}
        >
          <div className="lg:col-span-8">
            <div className="df-label df-label-dark mb-6">
              <span className="df-label-diamond df-label-diamond-accent" aria-hidden="true" />
              <span>04 / Vision</span>
            </div>

            <h2 className="df-section-title text-white max-w-[16ch] mb-7">
              The factory of tomorrow is intelligent.
            </h2>

            <p className="text-[17px] sm:text-[19px] leading-[1.68] text-[var(--color-silver)] max-w-[54ch] font-light">
              We believe manufacturing will evolve from systems that simply
              collect information into environments that understand, reason, and
              act — while keeping people at the centre of critical decisions.
            </p>
          </div>

          {/* Right minimal geometric emblem derived from logo */}
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="border border-white/15 bg-white/[0.03] px-6 py-5 flex items-center gap-4">
              <FloorGridMark
                className="w-12 h-9 shrink-0"
                strokeColor="#FFFFFF"
                accentCenter={true}
              />
              <div className="text-[11px] uppercase tracking-[0.14em] leading-[1.6] text-[var(--color-silver)]">
                <span className="block text-white font-medium">Autonomous</span>
                <span>Human-centered</span>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal principle strip */}
        <div className="mt-16 pt-8 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-[13px] text-[var(--color-silver)]">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--color-accent)] shrink-0" aria-hidden="true" />
            <span>Understand operational context</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rotate-45 border border-white/40 shrink-0" aria-hidden="true" />
            <span>Reason over constraints</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rotate-45 border border-white/40 shrink-0" aria-hidden="true" />
            <span>Act with human oversight</span>
          </div>
        </div>
      </div>
    </section>
  );
}
