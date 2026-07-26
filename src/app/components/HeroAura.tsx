/*
 * A restrained, single-hue ambient background for the hero — the toned-down
 * take on the "ColorBends" idea. Three soft violet light-fields drift slowly
 * behind the content. No WebGL, no animation loop in JS: it's all compositor
 * transforms, and the global prefers-reduced-motion rule freezes it flat.
 */
export default function HeroAura() {
  const mask =
    'radial-gradient(125% 105% at 50% 0%, #000 38%, transparent 80%)';

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      {/* Top-center bloom — the brightest, sits behind the name */}
      <div
        className="absolute left-1/2 -top-[28%] -translate-x-1/2 w-[70vw] h-[70vw] max-w-[820px] max-h-[820px] rounded-full blur-[130px] opacity-[0.20]"
        style={{
          background: 'radial-gradient(circle at center, #8b5cf6, transparent 62%)',
          animation: 'aurora-a 28s ease-in-out infinite',
        }}
      />
      {/* Left drift — lighter violet for depth */}
      <div
        className="absolute top-[6%] -left-[12%] w-[55vw] h-[55vw] max-w-[640px] max-h-[640px] rounded-full blur-[120px] opacity-[0.14]"
        style={{
          background: 'radial-gradient(circle at center, #a78bfa, transparent 65%)',
          animation: 'aurora-b 34s ease-in-out infinite',
        }}
      />
      {/* Lower-right anchor — deeper indigo to ground the wash */}
      <div
        className="absolute -bottom-[24%] -right-[8%] w-[60vw] h-[60vw] max-w-[720px] max-h-[720px] rounded-full blur-[140px] opacity-[0.12]"
        style={{
          background: 'radial-gradient(circle at center, #6d28d9, transparent 66%)',
          animation: 'aurora-a 40s ease-in-out infinite reverse',
        }}
      />
    </div>
  );
}
