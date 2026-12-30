import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { METHOD } from '../data/content';
import { field, morph } from '../field/fieldState';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * 006 / METHOD
 *
 * Five gates along a channel. Scrolling pushes a bundle of points through them
 * one at a time, and at each gate the bundle is visibly reshaped.
 *
 * VALIDATE is the only gate that *rejects* — which is the same behaviour as
 * beat 06 of section 003, and the same claim he makes about how he works. The
 * consistency is the point.
 */

export default function Method() {
  const ref = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);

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
            const st = ScrollTrigger.create({
              trigger: ref.current,
              start: 'top 70%',
              onEnter: () => morph('drift', 'pipeline', 1),
            });
            return () => st.kill();
          }

          const st = ScrollTrigger.create({
            trigger: ref.current,
            start: 'top top',
            end: '+=200%',
            pin: '.md-pin',
            scrub: 0.6,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              const idx = Math.min(METHOD.length - 1, Math.floor(p * METHOD.length));
              setStage(idx);
              morph('drift', 'pipeline', Math.min(1, p * 2.5));
              field.rotY = 0.9 - p * 0.9;
              field.opacity = 0.9;

              // The validate gate is the only one that rejects. Its own
              // sub-progress drives the gate closing and points falling.
              const validate = METHOD[idx].rejects;
              const localP = p * METHOD.length - idx;
              field.gateOn = validate ? Math.min(1, localP * 2) : 0;
              field.gate = 4.4 - (validate ? localP * 2.2 : 0);
              field.reject = validate ? Math.max(0, localP - 0.4) * 1.6 : 0;
              field.heat = validate ? 0.35 : 0;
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
      id="method"
      ref={ref}
      aria-labelledby="method-label"
      className="register relative z-10"
    >
      <div className="md-pin shell">
        <header className="mb-10 flex items-baseline gap-4 border-b border-rule pb-4">
          <span className="t-section-no text-heat">005</span>
          <h2 id="method-label" className="t-label text-text-2">
            How I Work
          </h2>
          <span className="t-readout ml-auto hidden text-text-3 sm:inline">METHOD</span>
        </header>

        <p className="sec-intro">Five gates. One <em>rejects.</em></p>
        <div className="grid-annot items-start">
          {/* The channel: five gates */}
          <div className="col-span-12 mb-10 xl:col-span-3 xl:mb-0">
            <ol className="flex flex-row justify-between gap-2 xl:flex-col xl:justify-start xl:gap-0">
              {METHOD.map((m, i) => {
                const on = i === stage;
                const past = i < stage;
                return (
                  <li key={m.id} className="xl:border-l xl:border-rule xl:py-3 xl:pl-4">
                    <span className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-px"
                        style={{
                          width: on ? 20 : 8,
                          background: on
                            ? 'var(--color-heat)'
                            : past
                              ? 'var(--color-text-3)'
                              : 'var(--color-rule-strong)',
                          transition: 'width var(--dur-micro) var(--ease-mech)',
                        }}
                      />
                      <span className="t-readout text-text-3">{m.id}</span>
                    </span>
                    <span
                      className="t-label mt-1 block"
                      style={{
                        color: on ? 'var(--color-heat)' : 'var(--color-text-3)',
                        transition: 'color var(--dur-micro) var(--ease-mech)',
                      }}
                    >
                      {m.title}
                    </span>
                    {m.rejects && (
                      <span className="t-readout mt-1 hidden text-text-3 xl:block">
                        rejects
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Desktop: one stage at a time. */}
          <div className="col-span-12 hidden min-h-[38vh] xl:col-span-9 xl:block xl:pl-8">
            <p className="t-statement mb-6 max-w-3xl">{METHOD[stage].title}</p>
            <p className="t-body-lg max-w-2xl">{METHOD[stage].description}</p>
            {METHOD[stage].rejects && (
              <p className="t-readout mt-8 border-l border-heat pl-4 text-text-2">
                The only stage that throws work away. A pipeline that cannot reject is
                not validating anything.
              </p>
            )}
          </div>

          {/* Small screens: all five, in full. */}
          <div className="col-span-12 xl:hidden">
            {METHOD.map((m) => (
              <article key={m.id} className="border-t border-rule py-7">
                <p className="t-label mb-3 text-heat">
                  {m.id} {m.title}
                </p>
                <p className="t-body max-w-xl">{m.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
