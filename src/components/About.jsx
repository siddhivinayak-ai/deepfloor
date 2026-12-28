import { ArrowRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Data',
    description: 'Signals from machines, schedules, quality records, and shop-floor systems.',
  },
  {
    index: '02',
    title: 'Understanding',
    description: 'Structured operational context that connects events across workflows.',
  },
  {
    index: '03',
    title: 'Decision',
    description: 'Reasoning over constraints, priorities, and human-defined guardrails.',
  },
  {
    index: '04',
    title: 'Action',
    description: 'Coordinated execution across people, processes, and industrial software.',
  },
];

export function About() {
  const headingReveal = useReveal();
  const bodyReveal = useReveal();
  const flowReveal = useReveal();

  return (
    <section
      id="about"
      className="df-section bg-[var(--color-bg)] border-b border-[var(--color-border)]"
    >
      <div className="df-container">
        <div
          ref={headingReveal.ref}
          className={`df-reveal ${headingReveal.isVisible ? 'is-visible' : ''}`}
        >
          <div className="df-label mb-5">
            <span className="df-label-diamond" aria-hidden="true" />
            <span>02 / About</span>
          </div>

          <h2 className="df-section-title text-[var(--color-ink)] max-w-[18ch] mb-12 md:mb-16">
            Manufacturing deserves intelligent systems.
          </h2>
        </div>

        {/* Two-column editorial narrative */}
        <div
          ref={bodyReveal.ref}
          className={`df-reveal df-reveal-delay-1 ${
            bodyReveal.isVisible ? 'is-visible' : ''
          } grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 pb-14 md:pb-20 border-b border-[var(--color-border)]`}
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-secondary)] mb-4">
              The challenge
            </p>
            <p className="df-body-lg text-[var(--color-ink)]/85">
              Manufacturers operate across interconnected machines, production
              schedules, people, data, and software. Yet many operational
              decisions still depend on disconnected information and manual
              coordination.
            </p>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-secondary)] mb-4">
              Our direction
            </p>
            <p className="df-body-lg text-[var(--color-ink)]/85">
              DeepFloor aims to develop intelligent agents that understand
              industrial workflows, analyse operational data, support
              decision-making, and coordinate actions across manufacturing
              operations.
            </p>
          </div>
        </div>

        {/* Minimal Process Flow: Data -> Understanding -> Decision -> Action */}
        <div
          ref={flowReveal.ref}
          className={`df-reveal df-reveal-delay-2 ${
            flowReveal.isVisible ? 'is-visible' : ''
          } pt-14 md:pt-16`}
        >
          <div className="flex items-center justify-between mb-8">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-secondary)]">
              Operational intelligence loop
            </span>
            <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.12em] text-[var(--color-silver)]">
              Conceptual flow
            </span>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-4 gap-0 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/45">
            {PROCESS_STEPS.map((step, i) => {
              const isLast = i === PROCESS_STEPS.length - 1;
              return (
                <li
                  key={step.index}
                  className={`group relative p-6 lg:p-7 transition-colors duration-200 hover:bg-white ${
                    !isLast
                      ? 'border-b md:border-b-0 md:border-r border-[var(--color-border)]'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-medium tracking-[0.12em] text-[var(--color-text-secondary)] group-hover:text-[var(--color-ink)] transition-colors">
                      {step.index}
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rotate-45 border transition-colors duration-200 ${
                        isLast
                          ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/20'
                          : 'border-[var(--color-silver)] group-hover:border-[var(--color-accent)]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex items-center gap-2 mb-2.5">
                    <h3 className="text-[19px] font-medium text-[var(--color-ink)] tracking-[-0.015em]">
                      {step.title}
                    </h3>
                  </div>

                  <p className="text-[14px] leading-[1.6] text-[var(--color-text-secondary)]">
                    {step.description}
                  </p>

                  {/* Connector arrow on desktop */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="hidden md:flex absolute -right-[11px] top-1/2 -translate-y-1/2 z-10 h-[21px] w-[21px] items-center justify-center bg-white border border-[var(--color-border)] text-[var(--color-silver)]"
                    >
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
