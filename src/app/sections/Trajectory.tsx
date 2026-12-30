import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TRAJECTORY } from '../data/content';
import { field, morph } from '../field/fieldState';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * 005 / TRAJECTORY
 *
 * Not a vertical line with dates. On desktop the five entries move
 * right-to-left as you scroll down, the year set at hero scale.
 *
 * The narrative is carried by the field: over the five entries the cloud
 * drifts from the interface end toward the data/vector end, which is the
 * actual shape of the career (fundamentals -> full-stack -> backend/APIs ->
 * AI & retrieval). The `drift` value on each role drives the camera.
 */

export default function Trajectory() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduced: '(prefers-reduced-motion: reduce)',
          desktop: '(prefers-reduced-motion: no-preference) and (min-width: 1024px)',
          small: '(prefers-reduced-motion: no-preference) and (max-width: 1023px)',
        },
        (ctx) => {
          const c = ctx.conditions as Record<string, boolean>;

          if (c.reduced) {
            const st = ScrollTrigger.create({
              trigger: ref.current,
              start: 'top 70%',
              onEnter: () => morph('ambient', 'drift', 1),
            });
            return () => st.kill();
          }

          if (c.small) {
            // Vertical, but the field still drifts — same idea, different axis.
            const sts = TRAJECTORY.map((r, i) =>
              ScrollTrigger.create({
                trigger: `#traj-${r.id}`,
                start: 'top 70%',
                end: 'bottom 30%',
                onEnter: () => {
                  setCurrent(i);
                  morph('ambient', 'drift', 1);
                  field.rotY = r.drift * 0.5;
                },
                onEnterBack: () => setCurrent(i),
              }),
            );
            return () => sts.forEach((s) => s.kill());
          }

          const track = trackRef.current;
          if (!track) return;

          const distance = () => track.scrollWidth - window.innerWidth * 0.9;

          const st = ScrollTrigger.create({
            trigger: ref.current,
            start: 'top top',
            end: () => `+=${Math.max(distance(), 1) + window.innerHeight}`,
            pin: '.tj-pin',
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              gsap.set(track, { x: -p * distance() });
              const idx = Math.min(
                TRAJECTORY.length - 1,
                Math.floor(p * TRAJECTORY.length),
              );
              setCurrent(idx);
              morph('ambient', 'drift', Math.min(1, p * 3));
              // Career progression as a measurable drift through the field.
              field.rotY = p * 0.9;
              field.camY = -p * 1.4;
              field.opacity = 0.55 + p * 0.35;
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
      id="experience"
      ref={ref}
      aria-labelledby="experience-label"
      className="register relative z-10 overflow-hidden"
    >
      <div className="tj-pin">
        <div className="shell">
          <header className="mb-10 flex items-baseline gap-4 border-b border-rule pb-4">
            <span className="t-section-no text-heat">004</span>
            <h2 id="experience-label" className="t-label text-text-2">
              Experience
            </h2>
            <span className="t-readout ml-auto text-text-3">
              {TRAJECTORY[current]?.phase}
            </span>
          </header>
        </div>

        {/* Desktop: horizontal track. Small screens: normal vertical flow. */}
        <div
          ref={trackRef}
          className="flex flex-col gap-0 lg:w-max lg:flex-row lg:gap-0 lg:pl-[max(20px,5vw)]"
        >
          {TRAJECTORY.map((r, i) => (
            <article
              key={r.id}
              id={`traj-${r.id}`}
              className="border-t border-rule px-[max(20px,5vw)] py-10 lg:w-[min(640px,80vw)] lg:shrink-0 lg:border-l lg:border-t-0 lg:px-12 lg:py-4"
            >
              <div className="mb-4 flex items-center gap-3">
                {r.current && <span className="live-dot h-1.5 w-1.5 rounded-full bg-heat" />}
                <span className="t-label text-heat">{r.phase}</span>
              </div>

              <p
                className="t-hero mb-2"
                style={{
                  color: i === current ? 'var(--color-text)' : 'var(--color-text-3)',
                  transition: 'color var(--dur-ui) var(--ease-mech)',
                }}
              >
                {r.year}
              </p>
              <p className="t-readout mb-6 text-text-3">{r.period}</p>

              <h3 className="t-heading mb-1">{r.role}</h3>
              <p className="t-readout mb-6 text-text-2">
                {r.company} · {r.location}
              </p>

              <p className="t-body mb-6 max-w-xl">{r.description}</p>

              {r.tech.length > 0 && (
                <ul className="flex flex-wrap gap-x-4 gap-y-1">
                  {r.tech.map((t) => (
                    <li key={t} className="t-readout text-text-3">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
