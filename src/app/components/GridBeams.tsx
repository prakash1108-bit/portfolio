import { useReducedMotion } from 'motion/react';

/*
 * Circuit-style tracers over the hero grid: a glowing violet dot rides left to
 * right along a grid line, trailing a short comet. Purely ambient and cheap (a
 * few elements, compositor transforms). Hidden entirely when the visitor
 * prefers reduced motion.
 */

// Horizontal tracers — { top %, duration s, delay s }
const hBeams = [
  { top: '22%', dur: 6.5, delay: 0 },
  { top: '52%', dur: 8.5, delay: 2.4 },
  { top: '78%', dur: 7.5, delay: 4.1 },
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
    </div>
  );
}
