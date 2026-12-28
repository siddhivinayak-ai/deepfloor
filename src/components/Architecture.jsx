import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';

/**
 * Conceptual 4-layer Exploded-View CAD stack inspired directly by the
 * DeepFloor 3x3 isometric diamond logo. Hovering or selecting any layer
 * smoothly parts adjacent layers vertically and illuminates the central
 * signal axis connecting industrial systems to human-guided decisions.
 */
const LAYERS = [
  {
    id: 'human',
    index: '04',
    order: 3,
    title: 'Human-guided decisions and actions',
    shortLabel: 'Human Decisions',
    description:
      'Operators, engineers, and plant leaders retain clarity, oversight, and control over critical outcomes.',
    accent: true,
    yOffset: 88,
  },
  {
    id: 'agents',
    index: '03',
    order: 2,
    title: 'Intelligent agents',
    shortLabel: 'Agentic Layer',
    description:
      'Specialized reasoning agents collaborate across production, maintenance, and quality workflows.',
    accent: true,
    yOffset: 168,
  },
  {
    id: 'context',
    index: '02',
    order: 1,
    title: 'Data and operational context',
    shortLabel: 'Context Layer',
    description:
      'Unified representation of schedules, machine states, dependencies, and process knowledge.',
    accent: false,
    yOffset: 248,
  },
  {
    id: 'systems',
    index: '01',
    order: 0,
    title: 'Industrial systems',
    shortLabel: 'Floor Systems',
    description:
      'Existing floor equipment, sensors, control systems, and enterprise manufacturing software.',
    accent: false,
    yOffset: 328,
  },
];

// Diamond geometry centered at x=240 for each stacked plane
const DX = 144;
const DY = 52;
const CX = 240;
const EXPLODE_SHIFT = 16; // Vertical CAD separation distance (px)

function layerPoints(cy) {
  return `${CX},${cy - DY} ${CX + DX},${cy} ${CX},${cy + DY} ${CX - DX},${cy}`;
}

function innerLines(cy) {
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
  const [selectedLayer, setSelectedLayer] = useState('agents');
  const [hoveredLayer, setHoveredLayer] = useState(null);
  const headerReveal = useReveal();
  const diagramReveal = useReveal();

  const activeId = hoveredLayer ?? selectedLayer;
  const activeLayerObj =
    LAYERS.find((l) => l.id === activeId) ?? LAYERS[1];

  // Computes exploded vertical shift relative to the active layer
  const getShiftY = (layerOrder) => {
    if (layerOrder > activeLayerObj.order) return -EXPLODE_SHIFT;
    if (layerOrder < activeLayerObj.order) return EXPLODE_SHIFT;
    return 0;
  };

  const handleLayerKeyDown = (e, id) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedLayer(id);
    }
  };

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
          {/* Left: Exploded-View CAD Stack */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div className="w-full max-w-[560px]">
              <div
                className="relative w-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/55 p-4 sm:p-6 df-corner-ticks overflow-hidden"
                onMouseLeave={() => setHoveredLayer(null)}
              >
                <div
                  aria-hidden="true"
                  className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-silver)] mb-1"
                >
                  <span>EXPLODED STACK / CAD VIEW</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] opacity-85" />
                    L01 — L04
                  </span>
                </div>

                <svg
                  viewBox="0 0 500 426"
                  className="w-full h-auto"
                  role="group"
                  aria-label="Interactive four-layer exploded isometric diagram: Industrial systems, Data and operational context, Intelligent agents, and Human-guided decisions and actions"
                >
                  {/* Side CAD registration axes */}
                  <g stroke="#CBD5E1" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.65">
                    <line x1={CX - DX} y1={52} x2={CX - DX} y2={372} />
                    <line x1={CX + DX} y1={52} x2={CX + DX} y2={372} />
                  </g>

                  {/* Base vertical center signal bus (monochrome rail) */}
                  <line
                    x1={CX}
                    y1={36}
                    x2={CX}
                    y2={390}
                    stroke="#AEB8C4"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                    opacity="0.7"
                  />

                  {/* Illuminated cyan signal axis connecting active layer vertically */}
                  <line
                    x1={CX}
                    y1={LAYERS[LAYERS.length - 1].yOffset + getShiftY(0)}
                    x2={CX}
                    y2={LAYERS[0].yOffset + getShiftY(3)}
                    stroke="#21C5D9"
                    strokeWidth="1.5"
                    opacity="0.38"
                    style={{
                      transition: 'all 420ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <line
                    x1={CX}
                    y1={LAYERS[LAYERS.length - 1].yOffset + getShiftY(0)}
                    x2={CX}
                    y2={LAYERS[0].yOffset + getShiftY(3)}
                    stroke="#21C5D9"
                    strokeWidth="1.8"
                    className="df-animate-signal"
                    opacity="0.9"
                  />

                  {/* Render bottom-to-top so upper layers sit visually above */}
                  {[...LAYERS].reverse().map((layer) => {
                    const isActive = activeId === layer.id;
                    const shiftY = getShiftY(layer.order);
                    const stroke = isActive
                      ? '#21C5D9'
                      : '#0A0A0A';
                    const lines = innerLines(layer.yOffset);

                    return (
                      <g
                        key={layer.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`Layer ${layer.index}: ${layer.title}`}
                        aria-pressed={selectedLayer === layer.id}
                        onMouseEnter={() => setHoveredLayer(layer.id)}
                        onFocus={() => setHoveredLayer(layer.id)}
                        onBlur={() => setHoveredLayer(null)}
                        onClick={() => setSelectedLayer(layer.id)}
                        onKeyDown={(e) => handleLayerKeyDown(e, layer.id)}
                        className="cursor-pointer outline-none"
                        style={{
                          transform: `translateY(${shiftY}px)`,
                          opacity: isActive ? 1 : 0.62,
                          transition:
                            'transform 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 260ms ease',
                        }}
                      >
                        {/* Translucent isometric plane */}
                        <polygon
                          points={layerPoints(layer.yOffset)}
                          fill={isActive ? '#21C5D9' : '#FFFFFF'}
                          fillOpacity={isActive ? 0.14 : 0.9}
                          stroke={stroke}
                          strokeWidth={isActive ? 2.2 : 1.25}
                          strokeLinejoin="miter"
                          style={{
                            transition:
                              'fill 260ms ease, fill-opacity 260ms ease, stroke 260ms ease',
                          }}
                        />

                        {/* Inner 3x3 floor grid derived from DeepFloor logo */}
                        <g
                          stroke={stroke}
                          strokeWidth={isActive ? 1.0 : 0.65}
                          opacity={isActive ? 0.68 : 0.32}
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

                        {/* Center signal axis node */}
                        {isActive && (
                          <circle
                            cx={CX}
                            cy={layer.yOffset}
                            r="11"
                            fill="#21C5D9"
                            fillOpacity="0.18"
                            className="df-animate-node-slow pointer-events-none"
                          />
                        )}
                        <circle
                          cx={CX}
                          cy={layer.yOffset}
                          r={isActive ? 4.8 : 2.8}
                          fill={isActive ? '#21C5D9' : '#0A0A0A'}
                          stroke="#FFFFFF"
                          strokeWidth="1.4"
                        />

                        {/* Minimal right-side index callout */}
                        <line
                          x1={CX + DX + 6}
                          y1={layer.yOffset}
                          x2={CX + DX + 30}
                          y2={layer.yOffset}
                          stroke={isActive ? '#21C5D9' : '#CBD5E1'}
                          strokeWidth={isActive ? 1.4 : 1}
                        />
                        <text
                          x={CX + DX + 36}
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

                <div
                  aria-hidden="true"
                  className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-secondary)]/70 mt-1"
                >
                  <span>Select a layer to inspect</span>
                  <span>ACTIVE: L{activeLayerObj.index}</span>
                </div>
              </div>

              {/* Minimal 1-line readout bar beneath exploded stack */}
              <div
                aria-live="polite"
                className="border-x border-b border-[var(--color-border)] bg-white px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3"
              >
                <div className="inline-flex items-center gap-2 shrink-0">
                  <span
                    className="h-1.5 w-1.5 rotate-45 bg-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--color-ink)]">
                    L{activeLayerObj.index}
                  </span>
                  <span className="text-[var(--color-border)]" aria-hidden="true">
                    /
                  </span>
                  <span className="text-[12px] font-medium text-[var(--color-ink)]">
                    {activeLayerObj.shortLabel}
                  </span>
                </div>
                <span className="text-[12px] text-[var(--color-text-secondary)] sm:truncate">
                  {activeLayerObj.description}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Interactive layer breakdown list */}
          <div className="lg:col-span-5">
            <ul className="border-t border-[var(--color-border)]" role="list">
              {LAYERS.map((layer) => {
                const isActive = activeId === layer.id;
                return (
                  <li
                    key={layer.id}
                    className="border-b border-[var(--color-border)]"
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredLayer(layer.id)}
                      onMouseLeave={() => setHoveredLayer(null)}
                      onFocus={() => setHoveredLayer(layer.id)}
                      onBlur={() => setHoveredLayer(null)}
                      onClick={() => setSelectedLayer(layer.id)}
                      aria-pressed={selectedLayer === layer.id}
                      className={`relative w-full text-left py-5 px-4 transition-colors duration-200 flex items-start gap-4 cursor-pointer ${
                        isActive
                          ? 'bg-[var(--color-bg-secondary)]'
                          : 'bg-transparent hover:bg-[var(--color-bg-secondary)]/50'
                      }`}
                    >
                      {/* Subtle left active accent bar */}
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 bottom-0 w-[2px] transition-opacity duration-200"
                        style={{
                          backgroundColor: '#21C5D9',
                          opacity: isActive ? 1 : 0,
                        }}
                      />

                      <span className="mt-1.5 flex items-center gap-2 shrink-0">
                        <span
                          className={`h-2 w-2 rotate-45 border transition-colors duration-200 ${
                            isActive
                              ? 'border-[var(--color-accent)] bg-[var(--color-accent)]'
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
