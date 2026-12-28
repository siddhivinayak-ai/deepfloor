import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';

/**
 * Conceptual 4-layer stack diagram inspired directly by the DeepFloor
 * 3x3 isometric diamond logo. Hovering or focusing a layer highlights it
 * cleanly without relying on fake metrics or complex dashboards.
 */
const LAYERS = [
  {
    id: 'human',
    index: '04',
    title: 'Human-guided decisions and actions',
    description:
      'Operators, engineers, and plant leaders retain clarity, oversight, and control over critical outcomes.',
    accent: true,
    yOffset: 78,
  },
  {
    id: 'agents',
    index: '03',
    title: 'Intelligent agents',
    description:
      'Specialized reasoning agents collaborate across production, maintenance, and quality workflows.',
    accent: true,
    yOffset: 158,
  },
  {
    id: 'context',
    index: '02',
    title: 'Data and operational context',
    description:
      'Unified representation of schedules, machine states, dependencies, and process knowledge.',
    accent: false,
    yOffset: 238,
  },
  {
    id: 'systems',
    index: '01',
    title: 'Industrial systems',
    description:
      'Existing floor equipment, sensors, control systems, and enterprise manufacturing software.',
    accent: false,
    yOffset: 318,
  },
];

// Diamond geometry centered at x=250 for each stacked plane
const DX = 148;
const DY = 56;
const CX = 250;

function layerPoints(cy) {
  return `${CX},${cy - DY} ${CX + DX},${cy} ${CX},${cy + DY} ${CX - DX},${cy}`;
}

function innerLines(cy) {
  // 3x3 division points along the edges of the isometric diamond
  const top = { x: CX, y: cy - DY };
  const right = { x: CX + DX, y: cy };
  const bottom = { x: CX, y: cy + DY };
  const left = { x: CX - DX, y: cy };

  const lerp = (a, b, t) => ({
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  });

  return [1 / 3, 2 / 3].flatMap((t) => {
    const pTR = lerp(top, right, t);
    const pLB = lerp(left, bottom, t);
    const pTL = lerp(top, left, t);
    const pRB = lerp(right, bottom, t);
    return [
      { x1: pTR.x, y1: pTR.y, x2: pLB.x, y2: pLB.y },
      { x1: pTL.x, y1: pTL.y, x2: pRB.x, y2: pRB.y },
    ];
  });
}

export function Architecture() {
  const [activeLayer, setActiveLayer] = useState('agents');
  const headerReveal = useReveal();
  const diagramReveal = useReveal();

  return (
    <section
      id="architecture"
      className="df-section bg-[var(--color-bg)] border-b border-[var(--color-border)]"
    >
      <div className="df-container">
        <div
          ref={headerReveal.ref}
          className={`df-reveal ${
            headerReveal.isVisible ? 'is-visible' : ''
          } max-w-[680px] mb-12 md:mb-16`}
        >
          <div className="df-label mb-5">
            <span className="df-label-diamond" aria-hidden="true" />
            <span>Architecture / How Intelligence Works</span>
          </div>
          <h2 className="df-section-title text-[var(--color-ink)] mb-5">
            Four layers connecting the floor to decisions.
          </h2>
          <p className="df-body-lg">
            A structured architecture designed to bring reasoning into industrial
            environments without replacing the people or systems that keep
            operations running.
          </p>
        </div>

        <div
          ref={diagramReveal.ref}
          className={`df-reveal df-reveal-delay-1 ${
            diagramReveal.isVisible ? 'is-visible' : ''
          } grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center`}
        >
          {/* Left: Layered isometric diamond illustration */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div className="relative w-full max-w-[540px] border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/55 p-4 sm:p-6 df-corner-ticks">
              <div
                aria-hidden="true"
                className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-silver)] mb-2"
              >
                <span>SYSTEM STACK / CONCEPT</span>
                <span>L01 — L04</span>
              </div>

              <svg
                viewBox="0 0 500 410"
                className="w-full h-auto"
                role="img"
                aria-label="Four-layer isometric diamond diagram: Industrial systems, Data and operational context, Intelligent agents, and Human-guided decisions and actions"
              >
                {/* Vertical alignment guide axis */}
                <g stroke="#AEB8C4" strokeWidth="0.9" strokeDasharray="3 4" opacity="0.55">
                  <line x1={CX} y1={22} x2={CX} y2={382} />
                  <line x1={CX - DX} y1={78} x2={CX - DX} y2={318} />
                  <line x1={CX + DX} y1={78} x2={CX + DX} y2={318} />
                </g>

                {/* Render bottom-to-top so upper layers sit visually above */}
                {[...LAYERS].reverse().map((layer) => {
                  const isActive = activeLayer === layer.id;
                  const stroke = isActive
                    ? layer.accent
                      ? '#21C5D9'
                      : '#0A0A0A'
                    : '#0A0A0A';
                  const lines = innerLines(layer.yOffset);

                  return (
                    <g
                      key={layer.id}
                      onMouseEnter={() => setActiveLayer(layer.id)}
                      onClick={() => setActiveLayer(layer.id)}
                      className="cursor-pointer transition-opacity duration-200"
                      style={{ opacity: isActive ? 1 : 0.72 }}
                    >
                      {/* Translucent isometric plane */}
                      <polygon
                        points={layerPoints(layer.yOffset)}
                        fill={
                          isActive
                            ? layer.accent
                              ? '#21C5D9'
                              : '#0A0A0A'
                            : '#FFFFFF'
                        }
                        fillOpacity={isActive ? (layer.accent ? 0.14 : 0.06) : 0.86}
                        stroke={stroke}
                        strokeWidth={isActive ? 2.2 : 1.35}
                        strokeLinejoin="miter"
                      />

                      {/* Inner 3x3 floor grid derived from DeepFloor logo */}
                      <g
                        stroke={stroke}
                        strokeWidth={isActive ? 1.0 : 0.7}
                        opacity={isActive ? 0.65 : 0.35}
                      >
                        {lines.map((l, idx) => (
                          <line
                            key={idx}
                            x1={l.x1}
                            y1={l.y1}
                            x2={l.x2}
                            y2={l.y2}
                          />
                        ))}
                      </g>

                      {/* Center intersection indicator */}
                      <circle
                        cx={CX}
                        cy={layer.yOffset}
                        r={isActive ? 4.2 : 2.6}
                        fill={isActive && layer.accent ? '#21C5D9' : '#0A0A0A'}
                        stroke="#FFFFFF"
                        strokeWidth="1.2"
                      />

                      {/* Minimal right-side layer index callout */}
                      <line
                        x1={CX + DX + 6}
                        y1={layer.yOffset}
                        x2={CX + DX + 28}
                        y2={layer.yOffset}
                        stroke={isActive ? stroke : '#CBD5E1'}
                        strokeWidth="1"
                      />
                      <text
                        x={CX + DX + 34}
                        y={layer.yOffset + 4}
                        fontSize="11"
                        fontWeight={isActive ? '600' : '500'}
                        letterSpacing="0.1em"
                        fill={isActive ? '#0A0A0A' : '#94A3B8'}
                        fontFamily="Inter, sans-serif"
                      >
                        L{layer.index}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right: Interactive layer breakdown list */}
          <div className="lg:col-span-5">
            <ul className="border-t border-[var(--color-border)]" role="list">
              {LAYERS.map((layer) => {
                const isActive = activeLayer === layer.id;
                return (
                  <li
                    key={layer.id}
                    className="border-b border-[var(--color-border)]"
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveLayer(layer.id)}
                      onFocus={() => setActiveLayer(layer.id)}
                      onClick={() => setActiveLayer(layer.id)}
                      aria-pressed={isActive}
                      className={`w-full text-left py-5 px-4 transition-colors duration-200 flex items-start gap-4 cursor-pointer ${
                        isActive ? 'bg-[var(--color-bg-secondary)]' : 'bg-transparent hover:bg-[var(--color-bg-secondary)]/50'
                      }`}
                    >
                      <span className="mt-1.5 flex items-center gap-2 shrink-0">
                        <span
                          className={`h-2 w-2 rotate-45 border transition-colors duration-200 ${
                            isActive
                              ? layer.accent
                                ? 'border-[var(--color-accent)] bg-[var(--color-accent)]'
                                : 'border-[var(--color-ink)] bg-[var(--color-ink)]'
                              : 'border-[var(--color-silver)]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-[11px] font-medium tracking-[0.12em] text-[var(--color-text-secondary)]">
                          {layer.index}
                        </span>
                      </span>

                      <span>
                        <span
                          className={`block text-[17px] font-medium tracking-[-0.015em] mb-1.5 transition-colors ${
                            isActive
                              ? 'text-[var(--color-ink)]'
                              : 'text-[var(--color-ink)]/75'
                          }`}
                        >
                          {layer.title}
                        </span>
                        <span className="block text-[14px] leading-[1.6] text-[var(--color-text-secondary)]">
                          {layer.description}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
