import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../data/content';
import { field } from '../field/fieldState';
import { useFieldMorph } from '../field/useFieldSection';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * 004 / LEDGER
 *
 * The quietest section on the page, deliberately.
 *
 * Three real projects with no links, no screenshots and short blurbs do not
 * support case-study treatment, and inflating them would mean inventing
 * detail. So they are recorded as full-width register rows — not cards — and
 * 003 is left as the peak of the section.
 *
 * Since no real screenshots exist, each project gets a deterministic generated
 * glyph derived from its seed. It is obviously abstract: it never pretends to
 * be a product UI.
 */

function Glyph({ seed, lit }: { seed: number; lit: boolean }) {
  // Deterministic from the seed — same project, same mark, every render.
  const pts = Array.from({ length: 9 }, (_, i) => {
    const a = ((seed * (i + 3)) % 97) / 97;
    const b = ((seed * (i + 7) + 13) % 89) / 89;
    return [12 + a * 76, 12 + b * 76] as const;
  });
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');

  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
      <path
        d={d}
        fill="none"
        stroke={lit ? '#FF5A1F' : 'rgba(233,239,244,0.18)'}
        strokeWidth="1"
        style={{ transition: 'stroke 300ms var(--ease-mech)' }}
      />
      {pts.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={lit ? 1.8 : 1.2}
          fill={lit ? '#FF5A1F' : 'rgba(233,239,244,0.3)'}
          style={{ transition: 'all 300ms var(--ease-mech)' }}
        />
      ))}
    </svg>
  );
}

export default function Ledger() {
  const ref = useRef<HTMLElement>(null);
  const [hover, setHover] = useState<string | null>(null);

  // The field recedes so the DOM leads this section.
  useFieldMorph(ref, 'corpus', 'ambient', {
    start: 'top bottom',
    end: 'top center',
    onUpdate: (p) => {
      field.opacity = 1 - p * 0.7;
      field.gateOn = 0;
      field.reject = 0;
    },
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.fromTo(
          '.lg-row',
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.56,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.lg-list', start: 'top 82%' },
          },
        );
        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      id="more-projects"
      ref={ref}
      aria-labelledby="more-projects-label"
      className="register relative z-10"
    >
      <div className="shell">
        <header className="mb-10 flex items-baseline gap-4 border-b border-rule pb-4">
          <span className="t-section-no text-heat">003B</span>
          <h2 id="more-projects-label" className="t-label text-text-2">
            More Projects
          </h2>
          <span className="t-readout ml-auto hidden text-text-3 sm:inline">LEDGER</span>
        </header>

        <p className="sec-intro">Built end-to-end, <em>owned outright.</em></p>
        <div className="lg-list">
          {PROJECTS.map((proj) => {
            const lit = hover === proj.id;
            return (
              <article
                key={proj.id}
                className="lg-row grid-annot border-b border-rule py-10"
                onMouseEnter={() => setHover(proj.id)}
                onMouseLeave={() => setHover(null)}
              >
                <div className="col-span-12 mb-6 flex items-start gap-6 xl:col-span-3 xl:mb-0">
                  <div className="h-16 w-16 shrink-0">
                    <Glyph seed={proj.seed} lit={lit} />
                  </div>
                  <div>
                    <p className="t-readout text-text-3">{proj.no}</p>
                    <p className="t-readout mt-1 text-text-3">{proj.context}</p>
                  </div>
                </div>

                <div className="col-span-12 xl:col-span-6">
                  <h3
                    className="t-heading mb-3"
                    style={{
                      color: lit ? 'var(--color-heat)' : undefined,
                      transition: 'color var(--dur-micro) var(--ease-mech)',
                    }}
                  >
                    {proj.title}
                  </h3>
                  <p className="t-body max-w-xl">{proj.blurb}</p>
                </div>

                <div className="col-span-12 mt-5 xl:col-span-3 xl:mt-0">
                  <p className="t-label mb-3 text-text-3">{proj.role}</p>
                  <ul className="flex flex-wrap gap-x-4 gap-y-1">
                    {proj.tech.map((t) => (
                      <li key={t} className="t-readout text-text-3">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <p className="t-readout mt-6 max-w-lg text-text-3">
          No screenshots are shown for these. The marks above are generated from each
          project&rsquo;s identifier, not mockups of a product.
        </p>
      </div>
    </section>
  );
}
