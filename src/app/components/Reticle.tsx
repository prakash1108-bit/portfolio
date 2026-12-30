import { useEffect, useRef, useState } from 'react';

/*
 * The reticle replaces the pointer with a crosshair and a live distance
 * readout — the field's instrument, not a decorative blob.
 *
 * It never runs, and the native cursor is never hidden, when:
 *   - the pointer is coarse (touch),
 *   - prefers-reduced-motion is set,
 *   - the pointer has not yet moved,
 *   - the user is navigating by keyboard (any :focus-visible interaction).
 *
 * Position is written straight to the DOM via refs. Putting the pointer in
 * React state would re-render the tree on every mousemove.
 */

type Mode = 'default' | 'text' | 'link';

export default function Reticle() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const readRef = useRef<HTMLSpanElement>(null);
  const modeRef = useRef<Mode>('default');

  useEffect(() => {
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let raf = 0;
    let started = false;
    let target: HTMLElement | null = null;

    const activate = () => {
      if (started) return;
      started = true;
      setEnabled(true);
      document.documentElement.classList.add('reticle-active');
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      activate();
      x = e.clientX;
      y = e.clientY;

      const el = e.target as HTMLElement | null;
      const interactive = el?.closest('a, button, [role="button"], input, textarea, select');
      if (interactive instanceof HTMLElement) {
        const isField =
          interactive.tagName === 'INPUT' || interactive.tagName === 'TEXTAREA';
        modeRef.current = isField ? 'text' : 'link';
        target = isField ? null : interactive;
      } else {
        modeRef.current = el?.closest('p, h1, h2, h3, li') ? 'text' : 'default';
        target = null;
      }
    };

    // Keyboard navigation always wins. The moment focus becomes visible the
    // custom cursor stands down and the real one comes back.
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab' && started) {
        started = false;
        setEnabled(false);
        document.documentElement.classList.remove('reticle-active');
      }
    };

    const onLeave = () => {
      if (!started) return;
      started = false;
      setEnabled(false);
      document.documentElement.classList.remove('reticle-active');
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!started) return;

      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;

      const dot = dotRef.current;
      const box = boxRef.current;
      if (dot) {
        dot.style.transform = `translate3d(${cx - 7}px, ${cy - 7}px, 0)`;
        // Over prose the crosshair collapses to a text caret.
        dot.dataset.mode = modeRef.current;
      }

      if (box) {
        if (target) {
          const r = target.getBoundingClientRect();
          box.style.opacity = '1';
          box.style.transform = `translate3d(${r.left - 6}px, ${r.top - 6}px, 0)`;
          box.style.width = `${r.width + 12}px`;
          box.style.height = `${r.height + 12}px`;
        } else {
          box.style.opacity = '0';
        }
      }

      const read = readRef.current;
      if (read) {
        // Pointer distance from the field origin, in the same normalized
        // device units the shader works in. A real value, not a prop.
        const nx = (cx / window.innerWidth) * 2 - 1;
        const ny = -((cy / window.innerHeight) * 2 - 1);
        read.textContent = `d ${Math.hypot(nx, ny).toFixed(2)}`;
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mouseleave', onLeave);
      document.documentElement.classList.remove('reticle-active');
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      {/* Snap box — outlines whatever link or button is under the pointer */}
      <div
        ref={boxRef}
        className="absolute left-0 top-0 border border-heat opacity-0"
        style={{ transition: 'opacity 160ms cubic-bezier(0.2,0,0,1)' }}
      />
      {/* Crosshair + readout */}
      <div ref={dotRef} className="reticle absolute left-0 top-0" data-mode="default">
        <svg className="reticle-cross" width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 0v4M7 10v4M0 7h4M10 7h4" stroke="#93A6B5" strokeWidth="1" />
          <circle cx="7" cy="7" r="1" fill="#FF5A1F" />
        </svg>
        <svg
          className="reticle-caret absolute left-0 top-0"
          width="14"
          height="22"
          viewBox="0 0 14 22"
          fill="none"
        >
          <path d="M7 0v22" stroke="#E9EFF4" strokeWidth="2" />
        </svg>
        <span
          ref={readRef}
          className="t-readout reticle-read absolute left-5 top-3 whitespace-nowrap text-text-3"
        />
      </div>
    </div>
  );
}
