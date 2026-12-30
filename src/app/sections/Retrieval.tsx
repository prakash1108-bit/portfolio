import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BEATS, DEMO, FEATURED } from '../data/content';
import { field, morph } from '../field/fieldState';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * 003 / RETRIEVAL — the centrepiece.
 *
 * 400vh of pinned, scrubbed scroll running the real pipeline as six beats.
 * The scroll position *is* the query timeline: it types the question, computes
 * the distances, closes the threshold ring, drops what fails, and ends on the
 * case that actually matters — a question with no supporting context, answered
 * "I don't know."
 *
 * Every number shown is real and confirmed: text-embedding-3-small, HNSW,
 * cosine distance, threshold 0.78.
 *
 * The field is doing the work here, but nothing it shows is exclusive to it —
 * the counters and answers are live DOM text with aria-live, so the sequence
 * is fully legible without WebGL.
 */

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
/** Progress within a beat's own window. */
const local = (p: number, from: number, to: number) => clamp01((p - from) / (to - from));

export default function Retrieval() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduced: '(prefers-reduced-motion: reduce)',
          desktop: '(prefers-reduced-motion: no-preference) and (min-width: 768px)',
          mobile: '(prefers-reduced-motion: no-preference) and (max-width: 767px)',
        },
        (ctx) => {
          const c = ctx.conditions as Record<string, boolean>;

          /* Reduced motion: every beat is shown at once as static text.
             No pin, no scrub, no field animation. */
          if (c.reduced) {
            const st = ScrollTrigger.create({
              trigger: ref.current,
              start: 'top 70%',
              onEnter: () => morph('corpus', 'corpus', 0),
            });
            return () => st.kill();
          }

          /* Mobile: the same six beats, triggered on entry rather than
             scrubbed. The gate moment still happens — it just isn't
             hand-driven, because pinning 400vh on a phone is miserable. */
          if (c.mobile) {
            const sts = BEATS.map((b, i) =>
              ScrollTrigger.create({
                trigger: `#beat-${b.id}`,
                start: 'top 65%',
                end: 'bottom 35%',
                onEnter: () => setP((b.from + b.to) / 2),
                onEnterBack: () => setP((b.from + b.to) / 2),
                onLeaveBack: () => i === 0 && setP(0),
              }),
            );
            return () => sts.forEach((s) => s.kill());
          }

          const st = ScrollTrigger.create({
            trigger: ref.current,
            start: 'top top',
            end: '+=320%',
            pin: '.rt-pin',
            scrub: 0.6,
            anticipatePin: 1,
            onUpdate: (self) => setP(self.progress),
          });
          return () => st.kill();
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  /*
   * Drive the field from the current progress. Written imperatively rather
   * than through React state because these are shader uniforms, not UI.
   */
  useEffect(() => {
    {
      morph('topology', 'corpus', clamp01(p * 6));

      const inGate = p >= 0.3;
      field.gateOn = inGate ? clamp01((p - 0.3) / 0.08) : 0;

      // The threshold ring closes through beats 3 and 4, then closes further
      // in beat 6 so that nothing at all survives.
      const shrink = local(p, 0.3, 0.62);
      const rejectPhase = local(p, 0.82, 0.95);
      field.gate = 9 - shrink * 6.4 - rejectPhase * 1.7;

      field.reject = local(p, 0.45, 0.66);
      field.heat = Math.max(local(p, 0.15, 0.3) * 0.35, local(p, 0.6, 0.7) * 0.5);
      field.camZ = 17 - local(p, 0.3, 0.8) * 4;
      field.queryX = 0;
      field.queryY = 0;
      field.queryZ = 0;
    }
  }, [p]);

  const beat = BEATS.reduce((acc, b) => (p >= b.from ? b : acc), BEATS[0]);
  const isReject = p >= 0.82;

  /* Beat 2: the query types itself, driven by scroll position. */
  const typed = DEMO.query.slice(
    0,
    Math.round(local(p, 0.16, 0.29) * DEMO.query.length),
  );
  const rejectTyped = DEMO.rejectQuery.slice(
    0,
    Math.round(local(p, 0.83, 0.9) * DEMO.rejectQuery.length),
  );

  /* Beat 4: the counter falls from scanned to passed. */
  const gateT = local(p, 0.45, 0.62);
  const remaining = isReject
    ? Math.round(DEMO.scanned * (1 - local(p, 0.9, 0.97)))
    : Math.round(DEMO.scanned - (DEMO.scanned - DEMO.passed) * gateT);

  return (
    <section
      id="projects"
      ref={ref}
      aria-labelledby="projects-label"
      className="register relative z-10"
    >
      <div className="rt-pin shell">
        <header className="mb-8 flex items-baseline gap-4 border-b border-rule pb-4">
          <span className="t-section-no text-heat">003</span>
          <h2 id="projects-label" className="t-label text-text-2">
            Featured Project
          </h2>
          <span className="t-readout ml-auto text-text-3">{FEATURED.figure}</span>
        </header>

        <p className="sec-intro">Proof, <em>not promises.</em></p>
        <p className="sec-lead">Scroll — the pipeline runs as you do. Every number below is the real system: embedding model, index, and the 0.78 gate that decides what the AI is allowed to see.</p>
        <div className="grid-annot">
          {/* ── Annotation margin: figure caption, constraint, parameters ── */}
          <div className="col-span-12 mb-10 xl:col-span-3 xl:mb-0">
            <h3 className="t-heading mb-3">{FEATURED.title}</h3>
            <p className="t-readout mb-5 text-text-3">{FEATURED.employer}</p>
            <p className="t-readout mb-6 leading-[1.8] text-text-3">{FEATURED.constraint}</p>
            <dl className="border-t border-rule pt-4">
              {[
                ['embedding', FEATURED.params.embedding],
                ['index', FEATURED.params.index],
                ['metric', FEATURED.params.metric],
                ['threshold', String(FEATURED.params.threshold)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-1">
                  <dt className="t-readout text-text-3">{k}</dt>
                  <dd className="t-readout text-right text-text-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* ── Stage ── */}
          <div className="col-span-12 xl:col-span-9 xl:pl-8">
            {/* Beat strip */}
            <ol className="mb-10 flex flex-wrap gap-x-6 gap-y-2">
              {BEATS.map((b) => {
                const on = beat.id === b.id;
                return (
                  <li key={b.id} className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-px"
                      style={{
                        width: on ? 18 : 8,
                        background: on ? 'var(--color-heat)' : 'var(--color-rule-strong)',
                        transition: 'width var(--dur-micro) var(--ease-mech)',
                      }}
                    />
                    <span
                      className="t-label"
                      style={{
                        color: on ? 'var(--color-heat)' : 'var(--color-text-3)',
                        transition: 'color var(--dur-micro) var(--ease-mech)',
                      }}
                    >
                      {b.no} {b.title}
                    </span>
                  </li>
                );
              })}
            </ol>

            {/* Desktop stage: one beat at a time, driven by scroll */}
            <div className="hidden min-h-[46vh] md:block">
              <p className="t-readout mb-8 max-w-2xl leading-[1.9] text-text-2">
                {beat.caption}
              </p>

              {/* The query line */}
              {p >= 0.15 && (
                <div className="mb-8 border-l border-heat pl-4">
                  <p className="t-label mb-2 text-text-3">
                    {isReject ? 'Query · out of corpus' : 'Query'}
                  </p>
                  <p className="t-body-lg text-text">
                    {isReject ? rejectTyped : typed}
                    <span className="caret text-heat">|</span>
                  </p>
                </div>
              )}

              {/* Live counters */}
              {p >= 0.3 && (
                <div
                  aria-live="polite"
                  className="mb-8 flex flex-wrap items-baseline gap-x-10 gap-y-3 border-t border-rule pt-5"
                >
                  <span className="t-readout text-text-3">
                    scanned <span className="text-text">{DEMO.scanned.toLocaleString()}</span>
                  </span>
                  <span className="t-readout text-text-3">
                    above threshold{' '}
                    <span style={{ color: isReject ? 'var(--color-error)' : 'var(--color-heat)' }}>
                      {isReject ? 0 : remaining <= DEMO.passed ? DEMO.passed : remaining}
                    </span>
                  </span>
                  <span className="t-readout text-text-3">
                    cutoff <span className="text-measure">≥ {FEATURED.params.threshold}</span>
                  </span>
                </div>
              )}

              {/* The answer */}
              {p >= 0.66 && !isReject && (
                <div>
                  <p className="t-label mb-3 text-text-3">Answer · grounded</p>
                  <p className="t-statement mb-5 max-w-3xl">{DEMO.answer}</p>
                  <ul className="flex flex-wrap gap-x-6 gap-y-2">
                    {DEMO.sources.map((s) => (
                      <li key={s} className="t-readout text-text-3">
                        ↳ {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {isReject && p >= 0.9 && (
                <div>
                  <p className="t-label mb-3 text-text-3">Answer</p>
                  <p className="t-hero mb-5">{DEMO.rejectAnswer}</p>
                  <p className="t-readout max-w-lg text-text-3">{DEMO.rejectNote}</p>
                </div>
              )}
            </div>

            {/* Mobile stage: the same six beats as stacked panels */}
            <div className="md:hidden">
              {BEATS.map((b) => (
                <article
                  key={b.id}
                  id={`beat-${b.id}`}
                  className="min-h-[62vh] border-t border-rule py-10"
                >
                  <p className="t-label mb-4 text-heat">
                    {b.no} {b.title}
                  </p>
                  <p className="t-readout mb-6 leading-[1.9] text-text-2">{b.caption}</p>
                  {b.id === 'query' && (
                    <p className="t-body-lg border-l border-heat pl-4 text-text">{DEMO.query}</p>
                  )}
                  {b.id === 'gate' && (
                    <p className="t-readout text-text-3">
                      scanned {DEMO.scanned.toLocaleString()} · above threshold{' '}
                      <span className="text-heat">{DEMO.passed}</span> · cutoff{' '}
                      <span className="text-measure">≥ {FEATURED.params.threshold}</span>
                    </p>
                  )}
                  {b.id === 'synthesize' && (
                    <>
                      <p className="t-heading mb-4">{DEMO.answer}</p>
                      <ul className="flex flex-col gap-1">
                        {DEMO.sources.map((s) => (
                          <li key={s} className="t-readout text-text-3">
                            ↳ {s}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {b.id === 'reject' && (
                    <>
                      <p className="t-readout mb-3 text-text-3">{DEMO.rejectQuery}</p>
                      <p className="t-statement mb-3">{DEMO.rejectAnswer}</p>
                      <p className="t-readout text-text-3">{DEMO.rejectNote}</p>
                    </>
                  )}
                </article>
              ))}
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-rule pt-5">
              {FEATURED.tech.map((t) => (
                <li key={t} className="t-readout text-text-3">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
