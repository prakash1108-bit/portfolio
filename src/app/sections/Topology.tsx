import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TOPOLOGY, ALL_NODES, type TechNode } from '../data/content';
import { morph, field } from '../field/fieldState';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * 002 / TOPOLOGY
 *
 * The stack as an actual graph, not a badge grid. Node positions are derived
 * from the real layer structure and the edges are the real `related` arrays
 * from the data — nothing here is drawn for looks.
 *
 * Edges draw themselves with stroke-dasharray (the mechanic borrowed from
 * Inspira UI's tracing-beam; none of its styling). Selecting a node heats it
 * and its neighbours and drops everything else to 0.18 opacity.
 */

const W = 1000;
const H = 560;

interface Placed extends TechNode {
  x: number;
  y: number;
  layer: string;
  layerTitle: string;
}

function usePlacement(): { nodes: Placed[]; edges: [Placed, Placed][] } {
  return useMemo(() => {
    const nodes: Placed[] = [];
    const rows = TOPOLOGY.length;

    TOPOLOGY.forEach((layer, li) => {
      const y = 70 + (li * (H - 140)) / (rows - 1);
      const n = layer.nodes.length;
      layer.nodes.forEach((node, ni) => {
        // Spread across the width, offsetting alternate rows so edges between
        // adjacent layers stay readable rather than stacking vertically.
        const span = W - 340;
        const x = 200 + (n === 1 ? span / 2 : (ni * span) / (n - 1)) + (li % 2 ? -34 : 34);
        nodes.push({ ...node, x, y, layer: layer.id, layerTitle: layer.title });
      });
    });

    const byId = new Map(nodes.map((n) => [n.id, n]));
    const seen = new Set<string>();
    const edges: [Placed, Placed][] = [];
    nodes.forEach((n) => {
      n.related.forEach((rid) => {
        const other = byId.get(rid);
        if (!other) return;
        const key = [n.id, rid].sort().join('|');
        if (seen.has(key)) return;
        seen.add(key);
        edges.push([n, other]);
      });
    });

    return { nodes, edges };
  }, []);
}

export default function Topology() {
  const ref = useRef<HTMLElement>(null);
  const { nodes, edges } = usePlacement();
  const [active, setActive] = useState<Placed | null>(null);

  const isLit = (id: string) =>
    !!active && (active.id === id || active.related.includes(id));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduced: '(prefers-reduced-motion: reduce)',
          full: '(prefers-reduced-motion: no-preference)',
        },
        (ctx) => {
          const { reduced } = ctx.conditions as { reduced: boolean; full: boolean };

          if (reduced) {
            gsap.set('.tp-edge', { strokeDashoffset: 0, opacity: 1 });
            gsap.set('.tp-node', { opacity: 1, scale: 1 });
            const st = ScrollTrigger.create({
              trigger: ref.current,
              start: 'top 70%',
              onEnter: () => morph('topology', 'topology', 0),
            });
            return () => st.kill();
          }

          const st = ScrollTrigger.create({
            trigger: ref.current,
            start: 'top top',
            end: '+=150%',
            pin: '.tp-pin',
            scrub: 0.6,
            anticipatePin: 1,
            onUpdate: (self) => {
              morph('orbit', 'topology', gsap.utils.clamp(0, 1, self.progress * 2.2));
              field.rotY = 0.6 - self.progress * 0.6;
              field.camZ = 16 + self.progress * 2;
            },
          });

          // Nodes appear layer by layer, then the edges trace between them.
          const tl = gsap.timeline({
            scrollTrigger: { trigger: ref.current, start: 'top 60%' },
          });
          tl.fromTo(
            '.tp-node',
            { opacity: 0, scale: 0.4 },
            { opacity: 1, scale: 1, duration: 0.5, stagger: 0.035, ease: 'power3.out' },
          ).fromTo(
            '.tp-edge',
            { strokeDashoffset: (_i: number, t: SVGPathElement) => t.getTotalLength() },
            { strokeDashoffset: 0, duration: 1.2, stagger: 0.03, ease: 'power2.inOut' },
            '-=0.3',
          );

          return () => st.kill();
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  // Arrow keys walk the graph along real edges rather than tab order.
  const onKeyDown = (e: React.KeyboardEvent, node: Placed) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const rel = node.related;
    if (!rel.length) return;
    e.preventDefault();
    const idx = e.key === 'ArrowRight' ? 0 : rel.length - 1;
    const nextId = rel[idx];
    document.getElementById(`tp-${nextId}`)?.focus();
  };

  return (
    <section
      id="skills"
      ref={ref}
      aria-labelledby="skills-label"
      className="register relative z-10"
    >
      <div className="tp-pin shell">
        <header className="mb-10 flex items-baseline gap-4 border-b border-rule pb-4">
          <span className="t-section-no text-heat">002</span>
          <h2 id="skills-label" className="t-label text-text-2">
            Skills
          </h2>
          <span className="t-readout ml-auto hidden text-text-3 sm:inline">TOPOLOGY · 15 TECHNOLOGIES</span>
        </header>

        <div className="grid-annot">
          <div className="col-span-12 mb-8 xl:col-span-3 xl:mb-0">
            <p className="t-heading mb-5 max-w-xs">
              Not a list of tools. A system with edges.
            </p>
            <div aria-live="polite" className="min-h-[120px]">
              {active ? (
                <>
                  <p className="t-label mb-2 text-heat">{active.name}</p>
                  <p className="t-readout leading-[1.8] text-text-3">{active.role}</p>
                  <p className="t-readout mt-3 text-text-3">
                    {active.layerTitle} · {active.tier}
                  </p>
                </>
              ) : (
                <p className="t-readout leading-[1.8] text-text-3">
                  Select a node to trace its role and its connections. Arrow keys walk the
                  edges.
                </p>
              )}
            </div>
          </div>

          <div className="col-span-12 xl:col-span-9">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="w-full"
              role="img"
              aria-label="Technology stack graph. A text list of every technology and its role follows."
            >
              {TOPOLOGY.map((layer, li) => {
                const y = 70 + (li * (H - 140)) / (TOPOLOGY.length - 1);
                return (
                  <g key={layer.id}>
                    <line
                      x1="0"
                      x2={W}
                      y1={y}
                      y2={y}
                      stroke="rgba(233,239,244,0.05)"
                      strokeWidth="1"
                    />
                    <text
                      x="0"
                      y={y - 14}
                      fill="#5E7183"
                      style={{
                        font: "700 11px 'Space Grotesk', sans-serif",
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {layer.title.toUpperCase()}
                    </text>
                  </g>
                );
              })}

              {edges.map(([a, b]) => {
                const lit = isLit(a.id) && isLit(b.id);
                const dim = !!active && !lit;
                const mx = (a.x + b.x) / 2;
                return (
                  <path
                    key={`${a.id}-${b.id}`}
                    className="tp-edge"
                    d={`M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`}
                    fill="none"
                    stroke={lit ? '#FF5A1F' : 'rgba(233,239,244,0.16)'}
                    strokeWidth={lit ? 1.4 : 1}
                    opacity={dim ? 0.18 : 1}
                    style={{ transition: 'stroke 160ms, opacity 160ms' }}
                  />
                );
              })}

              {nodes.map((n) => {
                const lit = isLit(n.id);
                const dim = !!active && !lit;
                const r = n.tier === 'core' ? 7 : n.tier === 'working' ? 5 : 3.5;
                return (
                  <g
                    key={n.id}
                    className="tp-node"
                    opacity={dim ? 0.18 : 1}
                    style={{ transition: 'opacity 160ms', transformBox: 'fill-box' }}
                  >
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={r}
                      fill={lit ? '#FF5A1F' : '#080B0F'}
                      stroke={lit ? '#FF5A1F' : 'rgba(233,239,244,0.4)'}
                      strokeWidth="1.2"
                    />
                    <text
                      x={n.x + r + 8}
                      y={n.y + 4}
                      fill={lit ? '#E9EFF4' : '#93A6B5'}
                      style={{ font: "400 12px 'JetBrains Mono', monospace" }}
                    >
                      {n.name}
                    </text>
                    {/* Real focusable control sitting over the drawn node */}
                    <circle
                      id={`tp-${n.id}`}
                      cx={n.x}
                      cy={n.y}
                      r={16}
                      fill="transparent"
                      tabIndex={0}
                      role="button"
                      aria-label={`${n.name}. ${n.role}. Layer ${n.layerTitle}.`}
                      onMouseEnter={() => setActive(n)}
                      onMouseLeave={() => setActive(null)}
                      onFocus={() => setActive(n)}
                      onBlur={() => setActive(null)}
                      onKeyDown={(e) => onKeyDown(e, n)}
                      style={{ cursor: 'pointer' }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* The same information in text, for screen readers and for the
                case where SVG is not rendered. */}
            <ul className="sr-only">
              {ALL_NODES.map((n) => (
                <li key={n.id}>
                  {n.name} — {n.role}. Connects to:{' '}
                  {n.related.length
                    ? n.related
                        .map((r) => ALL_NODES.find((x) => x.id === r)?.name ?? r)
                        .join(', ')
                    : 'nothing'}
                  .
                </li>
              ))}
            </ul>
            <ul className="skill-list-mobile">
              {TOPOLOGY.flatMap((l) => l.nodes.map((n) => ({ ...n, layerTitle: l.title }))).map((n) => (
                <li key={n.id}><span className="sn">{n.name}</span><span className="sr">{n.layerTitle}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
