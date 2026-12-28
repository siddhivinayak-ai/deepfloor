import { useCallback, useRef, useState } from 'react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';

/**
 * Generates an isometric diamond grid coordinate helper.
 * Matches the proportions of the DeepFloor logo: an isometric 2D diamond plane
 * where each tile spans dx half-width and dy half-height.
 */
const CX = 280;
const CY = 215;
const TILE_W = 46; // horizontal half-step
const TILE_H = 26; // vertical half-step

function isoPoint(u, v, z = 0) {
  return {
    x: CX + (u - v) * TILE_W,
    y: CY + (u + v) * TILE_H - z,
  };
}

function tilePolygon(u, v, z = 0, inset = 0.06) {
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

// Selected tiles in the elevated central 3x3 core (echoing the DeepFloor logo)
const CORE_INDICES = [-1, 0, 1];

// Nodes representing intelligent agents positioned on key tile centers
const AGENT_NODES = [
  { u: 0.5, v: 0.5, z: 34, label: 'ORCH', primary: true, delay: '0s' },
  { u: -0.5, v: 0.5, z: 34, label: 'PROD', primary: false, delay: '1.1s' },
  { u: 1.5, v: -0.5, z: 34, label: 'QUAL', primary: true, delay: '2.2s' },
  { u: -0.5, v: -0.5, z: 34, label: 'MAINT', primary: false, delay: '3.0s' },
];

export function Hero() {
  const visualRef = useRef(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = useCallback((e) => {
    const rect = visualRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y, active: true });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setGlowPos((prev) => ({ ...prev, active: false }));
  }, []);

  // Build crisp signal paths between agent nodes on the elevated plane
  const centerNode = isoPoint(0.5, 0.5, 34);
  const prodNode = isoPoint(-0.5, 0.5, 34);
  const qualNode = isoPoint(1.5, -0.5, 34);
  const maintNode = isoPoint(-0.5, -0.5, 34);
  const outerEast = isoPoint(2.5, 0.5, 0);
  const outerSouth = isoPoint(0.5, 2.5, 0);
  const outerWest = isoPoint(-1.5, 0.5, 0);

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
              <a href="#contact" className="df-btn-primary">
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href="#vision" className="df-btn-secondary">
                <span>Explore Our Vision</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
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

          {/* Right column: Engineered isometric diamond floor-grid visualization */}
          <div className="lg:col-span-6 xl:col-span-6 flex items-center justify-center">
            <div
              ref={visualRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="relative w-full max-w-[560px] aspect-[560/440] df-corner-ticks border border-[var(--color-border)]/70 bg-[var(--color-bg-secondary)]/50 overflow-hidden"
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

              {/* Subtle technical index overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3.5 left-4 right-4 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-silver)]"
              >
                <span>FLOOR GRID / ISO 3×3</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] opacity-80" />
                  CONCEPTUAL MODEL
                </span>
              </div>

              <svg
                viewBox="0 0 560 440"
                className="w-full h-full df-animate-float"
                role="img"
                aria-label="Isometric diamond floor-grid visualization representing DeepFloor's intelligent agent layer over manufacturing operations"
              >
                <defs>
                  <linearGradient id="df-core-stroke" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0A0A0A" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#101827" stopOpacity="0.72" />
                  </linearGradient>
                  <linearGradient id="df-cyan-fade" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#21C5D9" stopOpacity="0.1" />
                    <stop offset="50%" stopColor="#21C5D9" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#21C5D9" stopOpacity="0.1" />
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
                          fillOpacity={isCenterBand ? 0.03 : 0.4}
                          stroke={isCenterBand ? '#AEB8C4' : '#DCE1E7'}
                          strokeWidth="0.9"
                        />
                      );
                    })
                  )}
                </g>

                {/* Vertical projection pillars connecting base floor to elevated intelligence grid */}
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

                {/* Subtle signal lines linking outer base floor up into center core */}
                <g fill="none" stroke="#21C5D9" strokeWidth="1.2" opacity="0.45">
                  <path
                    d={`M ${outerEast.x} ${outerEast.y - 10} L ${centerNode.x} ${centerNode.y}`}
                    className="df-animate-signal"
                    style={{ animationDelay: '0s' }}
                  />
                  <path
                    d={`M ${outerSouth.x} ${outerSouth.y - 10} L ${centerNode.x} ${centerNode.y}`}
                    className="df-animate-signal"
                    style={{ animationDelay: '1.8s' }}
                  />
                  <path
                    d={`M ${outerWest.x} ${outerWest.y - 10} L ${maintNode.x} ${maintNode.y}`}
                    className="df-animate-signal"
                    style={{ animationDelay: '3.2s' }}
                  />
                </g>

                {/* Layer 2: Elevated 3x3 isometric diamond grid (direct echo of DeepFloor logo) */}
                <g>
                  {/* Thick outer diamond frame matching logo weight */}
                  <polygon
                    points={`${isoPoint(-1, -1, 34).x},${isoPoint(-1, -1, 34).y} ${isoPoint(2, -1, 34).x},${isoPoint(2, -1, 34).y} ${isoPoint(2, 2, 34).x},${isoPoint(2, 2, 34).y} ${isoPoint(-1, 2, 34).x},${isoPoint(-1, 2, 34).y}`}
                    fill="#FFFFFF"
                    fillOpacity="0.88"
                    stroke="url(#df-core-stroke)"
                    strokeWidth="2.8"
                    strokeLinejoin="miter"
                  />

                  {/* Subtle breathing tiles inside the 3x3 core */}
                  {CORE_INDICES.map((u) =>
                    CORE_INDICES.map((v) => {
                      const isCenter = u === 0 && v === 0;
                      const isQual = u === 1 && v === -1;
                      return (
                        <polygon
                          key={`core-${u}-${v}`}
                          points={tilePolygon(u, v, 34, 0.05)}
                          fill={isCenter || isQual ? '#21C5D9' : '#0A0A0A'}
                          className="df-animate-tile"
                          style={{
                            fillOpacity: isCenter ? 0.14 : isQual ? 0.08 : 0.025,
                            animationDelay: `${((u + 1) * 3 + (v + 1)) * 0.45}s`,
                          }}
                          stroke="none"
                        />
                      );
                    })
                  )}

                  {/* Crisp inner 3x3 grid lines */}
                  {[0, 1].map((idx) => {
                    const a = isoPoint(idx, -1, 34);
                    const b = isoPoint(idx, 2, 34);
                    const c = isoPoint(-1, idx, 34);
                    const d = isoPoint(2, idx, 34);
                    return (
                      <g key={`gridline-${idx}`} stroke="#0A0A0A" strokeWidth="1.5">
                        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
                        <line x1={c.x} y1={c.y} x2={d.x} y2={d.y} />
                      </g>
                    );
                  })}
                </g>

                {/* Inter-agent coordination traces */}
                <g fill="none" stroke="url(#df-cyan-fade)" strokeWidth="1.4">
                  <line
                    x1={prodNode.x}
                    y1={prodNode.y}
                    x2={centerNode.x}
                    y2={centerNode.y}
                  />
                  <line
                    x1={centerNode.x}
                    y1={centerNode.y}
                    x2={qualNode.x}
                    y2={qualNode.y}
                  />
                  <line
                    x1={maintNode.x}
                    y1={maintNode.y}
                    x2={centerNode.x}
                    y2={centerNode.y}
                  />
                </g>

                {/* Illuminated agent nodes */}
                {AGENT_NODES.map((node) => {
                  const pt = isoPoint(node.u, node.v, node.z);
                  return (
                    <g key={node.label}>
                      {node.primary && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="13"
                          fill="#21C5D9"
                          fillOpacity="0.14"
                          className="df-animate-node-slow"
                          style={{ animationDelay: node.delay }}
                        />
                      )}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={node.primary ? 5.2 : 3.8}
                        fill={node.primary ? '#21C5D9' : '#0A0A0A'}
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                        className="df-animate-node"
                        style={{ animationDelay: node.delay }}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Bottom technical coordinate bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-secondary)]/80"
              >
                <span>AGENTIC LAYER</span>
                <span>01 / 04 LAYERS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
