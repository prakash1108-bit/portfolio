import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/content';
import { field, morph, setFormation } from '../field/fieldState';
import { prefersReduced } from '../field/useFieldSection';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * 000 / INDEX
 *
 * Deliberately not a hero. There is no centred name, no paragraph, no pair of
 * buttons and no decorative orb. The largest object on the page is a sentence;
 * his name is set small in the margin. Inverting that hierarchy is the first
 * thing a visitor notices.
 */

function useLocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: PROFILE.timezone,
      }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* Only three words are wired for hover. Making every word interactive would
   be noise; three makes it feel deliberate when it's found. */
const HOT_WORDS = new Set(['build', 'retrieval', 'honest.']);

export default function IndexSection() {
  const ref = useRef<HTMLElement>(null);
  const [booted, setBooted] = useState(false);
  const time = useLocalTime();
  const words = PROFILE.statement.split(' ');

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
            setFormation('diffuse');
            field.reveal = 1;
            gsap.set('.ig-line, .ig-meta, .ig-live, .ig-boot', { opacity: 1, y: 0 });
            setBooted(true);
            return;
          }

          gsap.set('.ig-line', { yPercent: 110 });
          gsap.set('.ig-meta, .ig-live', { opacity: 0, y: 12 });

          // Ignition: points fire outward from the origin, then the statement
          // is mask-revealed line by line. The boot readout covers the moment
          // the field module is still arriving over the network.
          const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

          tl.to(field, {
            reveal: 1,
            duration: 1.6,
            ease: 'power2.out',
            onUpdate: () => morph('diffuse', 'diffuse', 0),
          })
            .to('.ig-boot', { opacity: 0, duration: 0.4 }, 1.2)
            .add(() => setBooted(true), 1.3)
            .to('.ig-line', { yPercent: 0, duration: 1.1, stagger: 0.09 }, 1.35)
            .to('.ig-meta', { opacity: 1, y: 0, duration: 0.6 }, 1.9)
            .to('.ig-live', { opacity: 1, y: 0, duration: 0.6 }, 2.1);

          // Exit: the statement rises away while the cloud contracts toward
          // the orbit of 001. No fade-up-on-scroll anywhere.
          const st = ScrollTrigger.create({
            trigger: ref.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => {
              morph('diffuse', 'orbit', self.progress);
              field.camZ = 17 + self.progress * 3;
            },
          });

          gsap.to('.ig-stage', {
            yPercent: -18,
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });

          return () => {
            st.kill();
          };
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  const hoverWord = (on: boolean) => {
    if (prefersReduced()) return;
    gsap.to(field, { heat: on ? 0.55 : 0, duration: 0.5, ease: 'power2.out' });
  };

  return (
    <section
      id="index"
      ref={ref}
      aria-labelledby="index-label"
      className="relative z-10 min-h-screen"
    >
      <div className="shell flex min-h-screen flex-col justify-center py-24">
        <div className="ig-stage grid-annot items-end">
          {/* Annotation margin: the name, small, where a caption goes */}
          <div className="col-span-12 mb-10 flex flex-col gap-3 xl:col-span-3 xl:mb-0 xl:pb-3">
            <p className="ig-meta t-label text-text-2" id="index-label">
              {PROFILE.name}
            </p>
            <p className="ig-meta t-readout text-text-3">
              {PROFILE.role}
              <br />
              {PROFILE.location}
              {time && ` · ${time} IST`}
            </p>
          </div>

          {/* The statement — the largest object on the page */}
          <h1 className="col-span-12 xl:col-span-9">
            {!booted && (
              <span className="ig-boot t-readout block text-text-3">
                INITIALIZING FIELD · 40,000 VECTORS<span className="caret">_</span>
              </span>
            )}
            <span className="t-hero block">
              {words.map((w, i) => {
                const hot = HOT_WORDS.has(w.toLowerCase());
                return (
                  <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom">
                    <span
                      className="ig-line inline-block"
                      onMouseEnter={hot ? () => hoverWord(true) : undefined}
                      onMouseLeave={hot ? () => hoverWord(false) : undefined}
                      style={
                        hot
                          ? {
                              textDecoration: 'underline',
                              textDecorationColor: 'var(--color-heat)',
                              textDecorationThickness: '1px',
                              textUnderlineOffset: '0.18em',
                            }
                          : undefined
                      }
                    >
                      {w}
                    </span>
                    <span className="inline-block">&nbsp;</span>
                  </span>
                );
              })}
            </span>
          </h1>
        </div>

        {/* Live status — docks into the index rail once this section leaves */}
        <div className="ig-live mt-16 flex items-start gap-3 border-t border-rule pt-5 xl:mt-24">
          <span className="live-dot mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-heat" />
          <div>
            <p className="t-body max-w-xl text-text-2">{PROFILE.live.label}</p>
            <p className="t-readout mt-1.5 text-text-3">{PROFILE.live.detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
