import { useEffect, useState } from 'react';
import { SECTIONS, PROFILE, type SectionId } from '../data/content';

/*
 * Navigation as an index rail rather than a navbar.
 *
 * Collapsed it shows numbers and a scrub bar; hover or keyboard focus expands
 * it to labels. Everything is real anchors inside a real <nav>, so keyboard and
 * screen-reader behaviour is completely ordinary — the creative treatment is
 * purely visual.
 *
 * The live status strip at its foot is the hero's "currently building" line,
 * docked here after 000 scrolls away so the information persists.
 */

export default function IndexRail() {
  const [active, setActive] = useState<SectionId>('index');
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (e): e is HTMLElement => !!e,
    );

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id as SectionId);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => io.observe(el));

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? window.scrollY / max : 0);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const activeIndex = SECTIONS.findIndex((s) => s.id === active);

  return (
    <>
      {/* ── Desktop / tablet: right-edge rail ── */}
      <nav
        aria-label="Sections"
        className="fixed right-0 top-0 z-[60] hidden h-screen flex-col justify-center pr-5 md:flex"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
        }}
      >
        <ol className="flex flex-col items-end gap-1">
          {SECTIONS.map((s, i) => {
            const isActive = s.id === active;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="group flex items-center justify-end gap-3 py-2 pl-6"
                  style={{ transition: 'color var(--dur-micro) var(--ease-mech)' }}
                >
                  <span
                    className="t-label overflow-hidden whitespace-nowrap text-right"
                    style={{
                      maxWidth: open ? 140 : 0,
                      opacity: open ? 1 : 0,
                      color: isActive ? 'var(--color-heat)' : 'var(--color-text-3)',
                      transition:
                        'max-width var(--dur-ui) var(--ease-mech), opacity var(--dur-ui) var(--ease-mech), color var(--dur-micro) var(--ease-mech)',
                      transitionDelay: open ? `${i * 24}ms` : '0ms',
                    }}
                  >
                    {s.label}
                  </span>
                  <span
                    className="t-readout"
                    style={{
                      color: isActive ? 'var(--color-heat)' : 'var(--color-text-3)',
                      transition: 'color var(--dur-micro) var(--ease-mech)',
                    }}
                  >
                    {s.no}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px"
                    style={{
                      width: isActive ? 22 : 10,
                      background: isActive ? 'var(--color-heat)' : 'var(--color-rule-strong)',
                      transition: 'width var(--dur-micro) var(--ease-mech)',
                    }}
                  />
                </a>
              </li>
            );
          })}
        </ol>

        {/* Scrub bar — the page's actual scroll position */}
        <div aria-hidden="true" className="mt-6 flex justify-end pr-[1px]">
          <div className="relative h-24 w-px bg-rule-strong">
            <div
              className="absolute left-0 top-0 w-px bg-heat"
              style={{ height: `${progress * 100}%` }}
            />
          </div>
        </div>

        {/* Docked live status — carried over from the hero */}
        <div
          className="mt-6 flex items-center justify-end gap-2 pr-[1px]"
          style={{
            maxWidth: open ? 220 : 24,
            transition: 'max-width var(--dur-ui) var(--ease-mech)',
          }}
        >
          <span
            className="t-readout overflow-hidden text-right text-text-3"
            style={{ opacity: open ? 1 : 0, transition: 'opacity var(--dur-ui) var(--ease-mech)' }}
          >
            LIVE
          </span>
          <span className="live-dot h-1.5 w-1.5 shrink-0 rounded-full bg-heat" />
        </div>
      </nav>

      {/* ── Mobile: bottom scrub bar + full-screen index sheet ── */}
      <div className="fixed inset-x-0 bottom-0 z-[60] md:hidden">
        <button
          type="button"
          onClick={() => setSheet(true)}
          className="flex w-full items-center gap-3 border-t border-rule bg-void/90 px-5 py-3 backdrop-blur-sm"
          aria-label="Open section index"
        >
          <span className="t-readout text-heat">{SECTIONS[activeIndex]?.no ?? '000'}</span>
          <span className="t-label text-text-2">{SECTIONS[activeIndex]?.label ?? 'Index'}</span>
          <span aria-hidden="true" className="relative ml-auto h-px w-24 bg-rule-strong">
            <span
              className="absolute left-0 top-0 h-px bg-heat"
              style={{ width: `${progress * 100}%` }}
            />
          </span>
        </button>
      </div>

      {sheet && (
        <div className="fixed inset-0 z-[70] bg-void md:hidden">
          <div className="flex h-full flex-col px-6 py-10">
            <div className="mb-10 flex items-start justify-between">
              <p className="t-label text-text-3">Index</p>
              <button
                type="button"
                onClick={() => setSheet(false)}
                className="t-label text-text-2"
              >
                Close
              </button>
            </div>
            <ol className="flex flex-col gap-1">
              {SECTIONS.map((s) => (
                <li key={s.id} className="border-b border-rule">
                  <a
                    href={`#${s.id}`}
                    onClick={() => setSheet(false)}
                    className="flex items-baseline gap-4 py-4"
                  >
                    <span className="t-readout text-text-3">{s.no}</span>
                    <span
                      className="t-heading"
                      style={{ color: s.id === active ? 'var(--color-heat)' : undefined }}
                    >
                      {s.label}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <p className="t-readout mt-auto flex items-start gap-2 text-text-3">
              <span className="live-dot mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-heat" />
              {PROFILE.live.label}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
