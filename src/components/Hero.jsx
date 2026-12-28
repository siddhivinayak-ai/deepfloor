import { useCallback, useRef, useState } from 'react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';

/**
 * Generates an isometric diamond grid coordinate helper.
 * Matches the proportions of the DeepFloor logo: an isometric 2D diamond plane
 * where each tile spans dx half-width and dy half-height.
 */
const CX = 280;
const CY = 212;
const TILE_W = 46; // horizontal half-step
const TILE_H = 26; // vertical half-step

function isoPoint(u, v, z = 0) {
  return {
    x: CX + (u - v) * TILE_W,
    y: CY + (u + v) * TILE_H - z,
  };
}

function tilePolygon(u, v, z = 0, inset = 0.05) {
  const u0 = u + inset;
  const u1 = u + 1 - inset;
  const v0 = v + inset;
  const v1 = v + 1 - inset;
  const p0 = isoPoint(u0, v0, z);
  const p1 = isoPoint(u1, v0, z);
  const p2 = isoPoint(u1, v1, z);
  const p3 = isoPoint(u0, v1, z);
  return `${p0.x.toFixed(1)},${p0.y.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)} ${p3.x.toFixed(1)},${p3.y.toFixed(1)}`;
}

// 5x5 ambient floor grid centered on (0,0) -> indices -2..2
const GRID_INDICES = [-2, -1, 0, 1, 2];

// 9 interactive stations inside the elevated 3x3 isometric diamond core
const CORE_TILES = [
  {
    id: 'sched',
    u: -1,
    v: -1,
    code: 'SCHED',
    title: 'Production Scheduling',
    summary: 'Aligns plans and job sequencing with live floor constraints.',
    primary: false,
  },
  {
    id: 'assets',
    u: 0,
    v: -1,
    code: 'ASSETS',
    title: 'Equipment State',
    summary: 'Tracks machine readiness, utilization context, and dependencies.',
    primary: false,
  },
  {
    id: 'qual',
    u: 1,
    v: -1,
    code: 'QUAL',
    title: 'Quality Intelligence',
    summary: 'Surfaces patterns, drift, and anomalies across production runs.',
    primary: true,
  },
  {
    id: 'prod',
    u: -1,
    v: 0,
    code: 'PROD',
    title: 'Production Flow',
    summary: 'Understands line bottlenecks, resources, and work-in-progress.',
    primary: false,
  },
  {
    id: 'orch',
    u: 0,
    v: 0,
    code: 'ORCH',
    title: 'Operational Orchestration',
    summary: 'Coordinates agents, software, and human decisions across workflows.',
    primary: true,
  },
  {
    id: 'context',
    u: 1,
    v: 0,
    code: 'CONTEXT',
    title: 'Operational Context',
    summary: 'Connects scattered signals into a unified model of the floor.',
    primary: false,
  },
  {
    id: 'maint',
    u: -1,
    v: 1,
    code: 'MAINT',
    title: 'Maintenance Intelligence',
    summary: 'Supports condition awareness and continuity for critical assets.',
    primary: false,
  },
  {
    id: 'people',
    u: 0,
    v: 1,
    code: 'PEOPLE',
    title: 'Human Oversight',
    summary: 'Keeps operators and plant leaders central to critical decisions.',
    primary: false,
  },
  {
    id: 'action',
    u: 1,
    v: 1,
    code: 'ACTION',
    title: 'Coordinated Action',
    summary: 'Translates reasoning into clear next steps across plant systems.',
    primary: false,
  },
];

const CENTER_NODE = isoPoint(0.5, 0.5, 34);

export function Hero() {
  const visualRef = useRef(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, active: false });
  const [selectedId, setSelectedId] = useState('orch');
  const [hoveredId, setHoveredId] = useState(null);

  const activeId = hoveredId ?? selectedId;
  const activeTile =
    CORE_TILES.find((t) => t.id === activeId) ?? CORE_TILES[4];

  const handlePointerMove = useCallback((e) => {
    const rect = visualRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y, active: true });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setGlowPos((prev) => ({ ...prev, active: false }));
    setHoveredId(null);
  }, []);

  const handleTileKeyDown = (e, id) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedId(id);
    }
  };

  // Ambient base-floor signal lines feeding the elevated core
  const outerEast = isoPoint(2.5, 0.5, 0);
  const outerSouth = isoPoint(0.5, 2.5, 0);
  const outerWest = isoPoint(-1.5, 0.5, 0);
  const activePoint = isoPoint(activeTile.u + 0.5, activeTile.v + 0.5, 34);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[var(--color-bg)] border-b border-[var(--color-border)]"
    >
      {/* Subtle architectural background coordinate hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E5E7EB 1px, transparent 1px), linear-gradient(to bottom, #E5E7EB 1px, transparent 1px)',
          backgroundSize: '120px 120px',
          maskImage:
            'radial-gradient(ellipse 75% 70% at 50% 45%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 70% at 50% 45%, black 30%, transparent 100%)',
        }}
      />

      <div className="df-container relative z-10 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left column: Typography and CTAs */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start">
            <div className="df-label mb-6">
              <span className="df-label-diamond df-label-diamond-accent" aria-hidden="true" />
              <span>01 / Industrial Intelligence</span>
            </div>

            <h1 className="df-hero-title text-[var(--color-ink)] mb-6 max-w-[14ch]">
              Intelligence for the next generation of manufacturing.
            </h1>

            <p className="df-body-lg max-w-[50ch] mb-9">
              DeepFloor is building the intelligence layer for autonomous
              manufacturing, bringing Agentic AI into the systems that power
              industrial operations.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <a href="#contact" className="df-btn-primary group">
                <span>Get in Touch</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a href="#vision" className="df-btn-secondary group">
                <span>Explore Our Vision</span>
                <ArrowDownRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Restrained positioning metadata row */}
            <div className="mt-10 pt-6 border-t border-[var(--color-border)] w-full max-w-[460px] flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] tracking-[0.04em] text-[var(--color-text-secondary)]">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rotate-45 bg-[var(--color-ink)]" aria-hidden="true" />
                Agentic AI for Manufacturing
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rotate-45 border border-[var(--color-silver)]" aria-hidden="true" />
                Early-stage venture
              </span>
            </div>
          </div>

          {/* Right column: Interactive isometric diamond floor-grid visualization */}
          <div className="lg:col-span-6 xl:col-span-6 flex items-center justify-center">
            <div className="w-full max-w-[560px]">
              <div
                ref={visualRef}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                className="relative w-full aspect-[560/420] df-corner-ticks border border-[var(--color-border)]/80 bg-[var(--color-bg-secondary)]/55 overflow-hidden"
              >
                {/* Subtle cursor-responsive glow on desktop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300 hidden md:block"
                  style={{
                    opacity: glowPos.active ? 1 : 0,
                    background: `radial-gradient(240px circle at ${glowPos.x}% ${glowPos.y}%, rgba(33, 197, 217, 0.09), transparent 70%)`,
                  }}
                />

                {/* Top technical index bar */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 left-4 right-4 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-silver)]"
                >
                  <span>FLOOR GRID / ISO 3×3</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] opacity-85" />
                    INTERACTIVE MODEL
                  </span>
                </div>

                <svg
                  viewBox="0 0 560 420"
                  className="w-full h-full"
                  role="group"
                  aria-label="Interactive isometric 3x3 diamond floor grid representing DeepFloor capability nodes"
                >
                  <defs>
                    <linearGradient id="df-core-stroke" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#0A0A0A" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#101827" stopOpacity="0.72" />
                    </linearGradient>
                  </defs>

                  {/* Layer 1: Base 5x5 floor grid */}
                  <g>
                    {GRID_INDICES.map((u) =>
                      GRID_INDICES.map((v) => {
                        const isCenterBand = Math.abs(u) <= 1 && Math.abs(v) <= 1;
                        return (
                          <polygon
                            key={`base-${u}-${v}`}
                            points={tilePolygon(u, v, -10, 0.04)}
                            fill={isCenterBand ? '#0A0A0A' : '#FFFFFF'}
                            fillOpacity={isCenterBand ? 0.03 : 0.42}
                            stroke={isCenterBand ? '#AEB8C4' : '#DCE1E7'}
                            strokeWidth="0.9"
                          />
                        );
                      })
                    )}
                  </g>

                  {/* Vertical projection pillars connecting base floor to elevated grid */}
                  <g stroke="#AEB8C4" strokeWidth="0.85" strokeDasharray="3 4" opacity="0.65">
                    {[
                      [-1, -1],
                      [2, -1],
                      [2, 2],
                      [-1, 2],
                    ].map(([u, v]) => {
                      const bottom = isoPoint(u, v, -10);
                      const top = isoPoint(u, v, 34);
                      return (
                        <line
                          key={`pillar-${u}-${v}`}
                          x1={bottom.x}
                          y1={bottom.y}
                          x2={top.x}
                          y2={top.y}
                        />
                      );
                    })}
                  </g>

                  {/* Ambient signal pulses from outer floor up to core */}
                  <g fill="none" stroke="#21C5D9" strokeWidth="1.2" opacity="0.45">
                    <path
                      d={`M ${outerEast.x} ${outerEast.y - 10} L ${CENTER_NODE.x} ${CENTER_NODE.y}`}
                      className="df-animate-signal"
                      style={{ animationDelay: '0s' }}
                    />
                    <path
                      d={`M ${outerSouth.x} ${outerSouth.y - 10} L ${CENTER_NODE.x} ${CENTER_NODE.y}`}
                      className="df-animate-signal"
                      style={{ animationDelay: '1.8s' }}
                    />
                    <path
                      d={`M ${outerWest.x} ${outerWest.y - 10} L ${CENTER_NODE.x} ${CENTER_NODE.y}`}
                      className="df-animate-signal"
                      style={{ animationDelay: '3.2s' }}
                    />
                  </g>

                  {/* Layer 2: Elevated 3x3 base frame (direct echo of DeepFloor logo) */}
                  <polygon
                    points={`${isoPoint(-1, -1, 34).x},${isoPoint(-1, -1, 34).y} ${isoPoint(2, -1, 34).x},${isoPoint(2, -1, 34).y} ${isoPoint(2, 2, 34).x},${isoPoint(2, 2, 34).y} ${isoPoint(-1, 2, 34).x},${isoPoint(-1, 2, 34).y}`}
                    fill="#FFFFFF"
                    fillOpacity="0.9"
                    stroke="url(#df-core-stroke)"
                    strokeWidth="2.6"
                    strokeLinejoin="miter"
                  />

                  {/* Crisp inner 3x3 grid lines */}
                  {[0, 1].map((idx) => {
                    const a = isoPoint(idx, -1, 34);
                    const b = isoPoint(idx, 2, 34);
                    const c = isoPoint(-1, idx, 34);
                    const d = isoPoint(2, idx, 34);
                    return (
                      <g key={`gridline-${idx}`} stroke="#0A0A0A" strokeWidth="1.25" opacity="0.65">
                        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
                        <line x1={c.x} y1={c.y} x2={d.x} y2={d.y} />
                      </g>
                    );
                  })}

                  {/* Active trace linking selected tile directly to ORCH center */}
                  {activeTile.id !== 'orch' && (
                    <line
                      x1={CENTER_NODE.x}
                      y1={CENTER_NODE.y}
                      x2={activePoint.x}
                      y2={activePoint.y - 6}
                      stroke="#21C5D9"
                      strokeWidth="1.6"
                      strokeDasharray="4 3"
                      className="pointer-events-none transition-all duration-200"
                    />
                  )}

                  {/* Interactive 9 diamond tiles rendered in painter's order */}
                  {CORE_TILES.map((tile) => {
                    const isActive = tile.id === activeId;
                    const pt = isoPoint(tile.u + 0.5, tile.v + 0.5, 34);
                    return (
                      <g
                        key={tile.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${tile.code}: ${tile.title}. ${tile.summary}`}
                        aria-pressed={selectedId === tile.id}
                        onMouseEnter={() => setHoveredId(tile.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onFocus={() => setHoveredId(tile.id)}
                        onBlur={() => setHoveredId(null)}
                        onClick={() => setSelectedId(tile.id)}
                        onKeyDown={(e) => handleTileKeyDown(e, tile.id)}
                        className="cursor-pointer outline-none"
                        style={{
                          transform: isActive ? 'translateY(-6px)' : 'translateY(0px)',
                          transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      >
                        <polygon
                          points={tilePolygon(tile.u, tile.v, 34, 0.04)}
                          fill={
                            isActive
                              ? '#21C5D9'
                              : tile.primary
                                ? '#21C5D9'
                                : '#0A0A0A'
                          }
                          fillOpacity={
                            isActive ? 0.16 : tile.primary ? 0.06 : 0.015
                          }
                          stroke={isActive ? '#21C5D9' : 'transparent'}
                          strokeWidth={isActive ? 1.8 : 0}
                          style={{
                            transition:
                              'fill-opacity 180ms ease, stroke 180ms ease',
                          }}
                        />

                        {/* Node dot centered on each tile */}
                        {isActive && (
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="11"
                            fill="#21C5D9"
                            fillOpacity="0.16"
                            className="df-animate-node-slow pointer-events-none"
                          />
                        )}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isActive ? 4.8 : tile.primary ? 3.8 : 2.6}
                          fill={
                            isActive || tile.primary ? '#21C5D9' : '#0A0A0A'
                          }
                          fillOpacity={isActive ? 1 : tile.primary ? 0.85 : 0.45}
                          stroke="#FFFFFF"
                          strokeWidth={isActive ? 1.6 : 1.1}
                          className="pointer-events-none"
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Subtle bottom coordinate hint */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-secondary)]/70"
                >
                  <span>Hover or select a tile</span>
                  <span>9 NODES</span>
                </div>
              </div>

              {/* Precision 1-line engineering readout strip beneath the grid */}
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
                    {activeTile.code}
                  </span>
                  <span className="text-[var(--color-border)]" aria-hidden="true">
                    /
                  </span>
                  <span className="text-[12px] font-medium text-[var(--color-ink)]">
                    {activeTile.title}
                  </span>
                </div>
                <span className="text-[12px] text-[var(--color-text-secondary)] sm:truncate">
                  {activeTile.summary}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
