import { useReducedMotion } from 'motion/react';

/*
 * Circuit-style tracers over the hero grid: a glowing violet dot rides along a
 * grid line, trailing a short comet, while a few cells softly light up. Purely
 * ambient and cheap (a dozen elements, compositor transforms). Hidden entirely
 * when the visitor prefers reduced motion.
 */

const GRID = 64; // must match the hero grid backgroundSize

// Horizontal tracers — { top %, duration s, delay s }
const hBeams = [
  { top: '22%', dur: 6.5, delay: 0 },
  { top: '52%', dur: 8.5, delay: 2.4 },
  { top: '78%', dur: 7.5, delay: 4.1 },
];
// Vertical tracers — { left %, duration s, delay s }
const vBeams = [
  { left: '30%', dur: 9, delay: 1.2 },
  { left: '68%', dur: 7, delay: 3.6 },
];
// Cells that pulse (aligned to the grid), in px from top-left
const cells = [
  { x: 4, y: 3, dur: 5, delay: 0.5 },
  { x: 9, y: 6, dur: 6.5, delay: 2.2 },
  { x: 6, y: 8, dur: 5.5, delay: 3.8 },
];

export default function GridBeams() {
  const reduce = useReducedMotion();
  if (reduce) return null;

  const mask = 'radial-gradient(120% 100% at 50% 30%, #000 35%, transparent 78%)';

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      {/* Softly glowing cells */}
      {cells.map((c, i) => (
        <span
          key={`c${i}`}
          className="absolute rounded-[2px]"
          style={{
            left: c.x * GRID,
            top: c.y * GRID,
            width: GRID,
            height: GRID,
            background:
              'linear-gradient(135deg, rgba(139,92,246,0.16), rgba(139,92,246,0.04))',
            boxShadow: 'inset 0 0 0 1px rgba(167,139,250,0.22)',
            animation: `cell-glow ${c.dur}s ease-in-out ${c.delay}s infinite`,
          }}
        />
      ))}

      {/* Horizontal tracers */}
      {hBeams.map((b, i) => (
        <div key={`h${i}`} className="absolute inset-x-0" style={{ top: b.top }}>
          <div
            className="relative h-px w-[190px]"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(167,139,250,0.65) 80%, rgba(196,181,253,0.95))',
              animation: `beam-x ${b.dur}s linear ${b.delay}s infinite`,
            }}
          >
            <span
              className="absolute right-0 top-1/2 -translate-y-1/2 w-[3px] h-[3px] rounded-full bg-[#ddd6fe]"
              style={{ boxShadow: '0 0 8px 2px rgba(167,139,250,0.8)' }}
            />
          </div>
        </div>
      ))}

      {/* Vertical tracers */}
      {vBeams.map((b, i) => (
        <div key={`v${i}`} className="absolute inset-y-0" style={{ left: b.left }}>
          <div
            className="relative w-px h-[190px]"
            style={{
              background:
                'linear-gradient(180deg, transparent, rgba(167,139,250,0.65) 80%, rgba(196,181,253,0.95))',
              animation: `beam-y ${b.dur}s linear ${b.delay}s infinite`,
            }}
          >
            <span
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[3px] h-[3px] rounded-full bg-[#ddd6fe]"
              style={{ boxShadow: '0 0 8px 2px rgba(167,139,250,0.8)' }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
