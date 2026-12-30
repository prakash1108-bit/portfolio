import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { field, morph, type FormationName } from './fieldState';

gsap.registerPlugin(ScrollTrigger);

/**
 * Wires a section's scroll progress to a formation morph.
 *
 * This is the whole contract between the DOM and the WebGL layer: a section
 * says "between these two formations, driven by my own scroll", and never
 * touches OGL. Under reduced motion the trigger is not scrubbed — the target
 * formation is simply set on entry.
 */
export function useFieldMorph(
  ref: React.RefObject<HTMLElement | null>,
  from: FormationName,
  to: FormationName,
  opts: { start?: string; end?: string; onUpdate?: (p: number) => void } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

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
            trigger: el,
            start: 'top 70%',
            onEnter: () => {
              morph(from, to, 1);
              opts.onUpdate?.(1);
            },
            onEnterBack: () => {
              morph(from, to, 1);
              opts.onUpdate?.(1);
            },
          });
          return () => st.kill();
        }

        const st = ScrollTrigger.create({
          trigger: el,
          start: opts.start ?? 'top bottom',
          end: opts.end ?? 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            morph(from, to, self.progress);
            opts.onUpdate?.(self.progress);
          },
        });
        return () => st.kill();
      },
    );

    return () => mm.revert();
    // Formation identities are static per call site.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** True when the user has asked for reduced motion. */
export function prefersReduced() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
