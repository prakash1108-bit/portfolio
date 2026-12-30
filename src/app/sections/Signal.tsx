import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STATEMENTS, PRINCIPLES } from '../data/content';
import { field, morph } from '../field/fieldState';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * 001 / SIGNAL
 *
 * Not a biography. Three statements, each holding the viewport in turn while
 * the field's orbit tightens by one step. The original paragraphs survive
 * intact — set small in the margin as the annotation for each statement.
 *
 * The four engineering principles are ticks on the orbit ring, not four cards.
 */

export default function Signal() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [principle, setPrinciple] = useState<string | null>(null);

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
            // All three statements are shown stacked; nothing is pinned or
            // cross-faded, and no information is lost.
            gsap.set('.sg-statement', { opacity: 1, position: 'relative' });
            const st = ScrollTrigger.create({
              trigger: ref.current,
              start: 'top 70%',
              onEnter: () => morph('orbit', 'orbit', 0),
            });
            return () => st.kill();
          }

          const st = ScrollTrigger.create({
            trigger: ref.current,
            start: 'top top',
            end: '+=120%',
            pin: '.sg-pin',
            scrub: 0.6,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              setActive(p < 0.34 ? 0 : p < 0.67 ? 1 : 2);
              // The orbit tightens one step per statement.
              field.camZ = 20 - p * 4;
              field.rotY = p * 0.6;
              morph('orbit', 'orbit', 0);
            },
          });

          return () => st.kill();
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-label"
      className="register relative z-10"
    >
      <div className="sg-pin shell">
        <header className="mb-14 flex items-baseline gap-4 border-b border-rule pb-4">
          <span className="t-section-no text-heat">001</span>
          <h2 id="about-label" className="t-label text-text-2">
            About
          </h2>
          <span className="t-readout ml-auto hidden text-text-3 sm:inline">SIGNAL</span>
        </header>

        <p className="sec-intro">Backend brain. <em>Product heart.</em></p>
        <div className="grid-annot min-h-[46vh] items-start">
          {/* Margin: the original paragraph for whichever statement is showing */}
          <div className="order-2 col-span-12 mt-10 xl:order-1 xl:col-span-3 xl:mt-2">
            {STATEMENTS.map((s, i) => (
              <p
                key={s.id}
                className="t-readout leading-[1.8] text-text-3"
                style={{
                  display: i === active ? 'block' : 'none',
                }}
              >
                {s.annotation}
              </p>
            ))}
          </div>

          {/* The statements themselves */}
          <div className="order-1 col-span-12 xl:order-2 xl:col-span-9 xl:pl-8">
            <div className="relative">
              {STATEMENTS.map((s, i) => (
                <p
                  key={s.id}
                  className="sg-statement t-statement absolute inset-x-0 top-0 max-w-4xl"
                  style={{
                    opacity: i === active ? 1 : 0,
                    transform: `translateY(${(i - active) * 14}px)`,
                    transition:
                      'opacity var(--dur-ui) var(--ease-mech), transform var(--dur-ui) var(--ease-mech)',
                    pointerEvents: i === active ? 'auto' : 'none',
                  }}
                >
                  {s.display}
                </p>
              ))}
              {/* Reserves the height so nothing shifts as statements swap */}
              <p className="t-statement invisible max-w-4xl" aria-hidden="true">
                {STATEMENTS[0].display}
              </p>
            </div>
          </div>
        </div>

        {/* Principles: ticks on the ring */}
        <div className="mt-12 border-t border-rule pt-6">
          <ul className="flex flex-col gap-0 sm:flex-row sm:gap-10">
            {PRINCIPLES.map((p) => (
              <li key={p.id} className="flex-1">
                <button
                  type="button"
                  onMouseEnter={() => setPrinciple(p.id)}
                  onMouseLeave={() => setPrinciple(null)}
                  onFocus={() => setPrinciple(p.id)}
                  onBlur={() => setPrinciple(null)}
                  aria-expanded={principle === p.id}
                  className="w-full py-3 text-left"
                >
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-3 w-px"
                      style={{
                        background:
                          principle === p.id ? 'var(--color-heat)' : 'var(--color-rule-strong)',
                        transition: 'background var(--dur-micro) var(--ease-mech)',
                      }}
                    />
                    <span className="t-readout text-text-3">{p.id}</span>
                    <span
                      className="t-label"
                      style={{
                        color:
                          principle === p.id ? 'var(--color-heat)' : 'var(--color-text-2)',
                        transition: 'color var(--dur-micro) var(--ease-mech)',
                      }}
                    >
                      {p.title}
                    </span>
                  </span>
                </button>
                <p
                  className="t-readout overflow-hidden leading-[1.7] text-text-3"
                  style={{
                    maxHeight: principle === p.id ? 160 : 0,
                    opacity: principle === p.id ? 1 : 0,
                    transition:
                      'max-height var(--dur-ui) var(--ease-mech), opacity var(--dur-ui) var(--ease-mech)',
                  }}
                >
                  {p.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
