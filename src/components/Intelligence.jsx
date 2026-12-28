import { CalendarRange, Wrench, ScanSearch, GitBranch } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const CAPABILITIES = [
  {
    index: '01',
    code: 'PROD / 01',
    title: 'Production Intelligence',
    description:
      'Understanding schedules, resources, constraints, and production workflows to keep plans aligned with real floor conditions.',
    icon: CalendarRange,
  },
  {
    index: '02',
    code: 'MAINT / 02',
    title: 'Maintenance Intelligence',
    description:
      'Supporting equipment monitoring, maintenance decisions, and operational continuity across critical industrial assets.',
    icon: Wrench,
  },
  {
    index: '03',
    code: 'QUAL / 03',
    title: 'Quality Intelligence',
    description:
      'Helping identify patterns, anomalies, and opportunities for quality improvement across processes and production runs.',
    icon: ScanSearch,
  },
  {
    index: '04',
    code: 'ORCH / 04',
    title: 'Operational Orchestration',
    description:
      'Connecting workflows, information, and human decisions across industrial systems into a coordinated operating layer.',
    icon: GitBranch,
  },
];

export function Intelligence() {
  const headerReveal = useReveal();
  const gridReveal = useReveal();

  return (
    <section
      id="intelligence"
      className="df-section bg-[var(--color-bg-secondary)] border-b border-[var(--color-border)]"
    >
      <div className="df-container">
        <div
          ref={headerReveal.ref}
          className={`df-reveal ${
            headerReveal.isVisible ? 'is-visible' : ''
          } flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 md:mb-16`}
        >
          <div>
            <div className="df-label mb-5">
              <span className="df-label-diamond df-label-diamond-accent" aria-hidden="true" />
              <span>03 / Intelligence</span>
            </div>
            <h2 className="df-section-title text-[var(--color-ink)] max-w-[16ch]">
              From information to intelligent action.
            </h2>
          </div>

          <p className="df-body-lg max-w-[44ch] lg:text-right">
            Envisioned capability domains guiding our research and engineering
            towards autonomous manufacturing operations.
          </p>
        </div>

        {/* Structured 2x2 Engineering Grid */}
        <div
          ref={gridReveal.ref}
          className={`df-reveal df-reveal-delay-1 ${
            gridReveal.isVisible ? 'is-visible' : ''
          } grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--color-border)] bg-white`}
        >
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <article
                key={cap.index}
                className="group relative border-r border-b border-[var(--color-border)] p-8 lg:p-11 transition-colors duration-200 hover:bg-[#FAFBFD]"
              >
                {/* Subtle isometric corner accent on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-16 w-16 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  style={{
                    backgroundImage:
                      'linear-gradient(135deg, transparent 50%, rgba(33,197,217,0.06) 50%)',
                  }}
                />

                <div className="flex items-start justify-between gap-4 mb-10">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-ink)] transition-all duration-200 group-hover:border-[var(--color-ink)] group-hover:-translate-y-0.5">
                      <Icon className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-silver)]">
                      {cap.code}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-text-secondary)]">
                    <span
                      className="h-1.5 w-1.5 rotate-45 border border-[var(--color-silver)] transition-colors duration-200 group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                    Focus area
                  </span>
                </div>

                <h3 className="text-[22px] sm:text-[24px] font-medium text-[var(--color-ink)] tracking-[-0.02em] mb-3">
                  {cap.title}
                </h3>

                <p className="text-[15px] leading-[1.65] text-[var(--color-text-secondary)] max-w-[46ch]">
                  {cap.description}
                </p>

                <div className="mt-8 pt-5 border-t border-[var(--color-border)]/70 flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[var(--color-silver)]">
                  <span>Envisioned capability</span>
                  <span className="text-[var(--color-text-secondary)] group-hover:text-[var(--color-ink)] transition-colors">
                    {cap.index} / 04
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
