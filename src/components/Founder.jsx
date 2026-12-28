import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useReveal } from '../hooks/useReveal';

export function Founder() {
  const reveal = useReveal();
  const { name, role, linkedinUrl, photoPath } = SITE_CONFIG.founder;

  return (
    <section
      id="founder"
      className="df-section bg-[var(--color-bg-secondary)] border-b border-[var(--color-border)]"
    >
      <div className="df-container">
        <div
          ref={reveal.ref}
          className={`df-reveal ${reveal.isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center`}
        >
          {/* Left: Refined B&W Founder Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <figure className="w-full max-w-[360px]">
              <div className="relative df-corner-ticks border border-[var(--color-border)] bg-white p-2.5">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#111318]">
                  <img
                    src={photoPath}
                    alt={`${name}, ${role} of DeepFloor`}
                    width={960}
                    height={1200}
                    loading="lazy"
                    className="h-full w-full object-cover object-top grayscale contrast-[1.12] brightness-[0.98] transition-all duration-500 hover:contrast-[1.06] hover:brightness-[1.02]"
                  />
                  {/* Subtle monochrome edge vignette for editorial depth */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, transparent 62%, rgba(10,10,10,0.34) 100%)',
                    }}
                  />
                </div>
              </div>

              <figcaption className="mt-3.5 flex items-center justify-between text-[11px] uppercase tracking-[0.13em] text-[var(--color-text-secondary)]">
                <span className="inline-flex items-center gap-2 text-[var(--color-ink)] font-medium">
                  <span
                    className="h-1.5 w-1.5 rotate-45 bg-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  {name}
                </span>
                <span>{role}</span>
              </figcaption>
            </figure>
          </div>

          {/* Right: Grounded Founder Note */}
          <div className="lg:col-span-7">
            <div className="df-label mb-5">
              <span className="df-label-diamond" aria-hidden="true" />
              <span>Founder / Note</span>
            </div>

            <h2 className="df-section-title text-[var(--color-ink)] mb-7 max-w-[18ch]">
              Built with curiosity for how things actually get made.
            </h2>

            <div className="space-y-5 text-[16px] sm:text-[17px] leading-[1.72] text-[var(--color-ink)]/80 max-w-[56ch]">
              <p>
                Manufacturing is one of the most complex coordination problems
                in the physical world. Every day, machines, schedules, quality
                checks, and people have to stay in sync — yet the software
                around them still leaves most of the thinking and stitching to
                manual effort.
              </p>
              <p>
                I started DeepFloor to explore a simpler idea: what happens when
                intelligent agents actually understand the context of the
                factory floor and help teams act with clarity, instead of adding
                another dashboard to stare at?
              </p>
              <p className="text-[var(--color-text-secondary)]">
                We&apos;re early, building carefully, and always happy to talk
                with plant leaders, engineers, and curious builders who care
                about the future of real-world industry.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-4 max-w-[56ch]">
              <div>
                <p className="text-[15px] font-medium text-[var(--color-ink)]">
                  {name}
                </p>
                <p className="text-[12px] uppercase tracking-[0.12em] text-[var(--color-text-secondary)] mt-0.5">
                  Founder, DeepFloor
                </p>
              </div>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="df-btn-secondary py-2.5 px-4 text-[13px]"
              >
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
