import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';
import FieldCanvas from './field/FieldCanvas';
import Reticle from './components/Reticle';
import Footer from './components/Footer';
import Signal from './sections/Signal';
import Topology from './sections/Topology';
import Retrieval from './sections/Retrieval';
import Ledger from './sections/Ledger';
import Trajectory from './sections/Trajectory';
import Method from './sections/Method';
import Query from './sections/Query';
import { PROFILE } from './data/content';
import { field, morph, setFormation } from './field/fieldState';
import { prefersReduced } from './field/useFieldSection';
import '../styles/premium.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * PREMIUM BUILD
 *
 * Structure and clarity from the redesign (Home / About / Skills / Projects /
 * Experience / Contact, Hire Me above the fold), craft from the original:
 * the OGL particle field morphing formation per section, pinned GSAP
 * scroll sequences, serif statements + mono readouts, registers separated
 * by animated partitions, and the reticle cursor. Colour is rationed —
 * orange is the signature, violet/cyan/amber tint one section each.
 */

const NAV = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Contact', 'contact'],
] as const;

const PARTITION = [
  'Laravel', 'React', 'Node.js', 'NestJS', 'TypeScript', 'RAG Pipelines',
  'pgvector', 'PostgreSQL', 'MySQL', 'LLM APIs', 'REST APIs', 'Docker',
] as const;

function useLocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit', minute: '2-digit', hour12: false, timeZone: PROFILE.timezone,
      }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* Magnetic pull toward the pointer, springing back on leave. Desktop only. */
function Magnet({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (e: MouseEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el || prefersReduced() || window.matchMedia('(pointer: coarse)').matches) return;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      x: (e.clientX - r.left - r.width / 2) * 0.32,
      y: (e.clientY - r.top - r.height / 2) * 0.32,
      duration: 0.4, ease: 'power3.out',
    });
  };
  const leave = () => {
    if (ref.current) gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
  };
  return (
    <span ref={ref} className="magnet" onMouseMove={move} onMouseLeave={leave}>
      {children}
    </span>
  );
}

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) { el.textContent = String(to); return; }
    const obj = { n: 0 };
    const tween = gsap.to(obj, {
      n: to, duration: 1.6, ease: 'power3.out', delay: 1.15,
      onUpdate: () => { el.textContent = String(Math.round(obj.n)); },
    });
    return () => { tween.kill(); };
  }, [to]);
  return <span ref={ref}>0</span>;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const time = useLocalTime();
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) {
        barRef.current.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className="pnav" aria-label="Primary">
      <div className="pnav-in">
        <a className="pnav-logo" href="#home" aria-label="Prakash Mansuriya — home">
          <span className="nm">Prakash<em>.</em></span>
          <span className="t-readout hidden text-text-3 md:inline">FULL-STACK / AI</span>
        </a>
        <div className={`pnav-links${open ? ' open' : ''}`}>
          {NAV.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
        <div className="pnav-meta">
          {time && <span className="pnav-clock">RAJKOT, IN · {time} IST</span>}
          <Magnet>
            <a className="btn-heat btn-sm" href="#contact">Hire Me</a>
          </Magnet>
          <button
            className="pnav-burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <div ref={barRef} className="pnav-progress" aria-hidden="true" />
    </nav>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const time = useLocalTime();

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
            field.opacity = 1;
            gsap.set('.hero .inner, .hero-fade', { opacity: 1, y: 0, yPercent: 0 });
            return;
          }

          field.opacity = 1;
          field.gateOn = 0;
          field.reject = 0;
          field.heat = 0;
          gsap.set('.hero-name .inner', { yPercent: 112 });
          gsap.set('.hero-fade', { opacity: 0, y: 18 });

          const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
          tl.to(field, {
            reveal: 1, duration: 1.7, ease: 'power2.out',
            onUpdate: () => morph('diffuse', 'diffuse', 0),
          })
            .to('.hero-name .inner', { yPercent: 0, duration: 1.15, stagger: 0.13 }, 0.55)
            .to('.hero-fade', { opacity: 1, y: 0, duration: 0.75, stagger: 0.09 }, 1.05);

          const st = ScrollTrigger.create({
            trigger: ref.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => {
              morph('diffuse', 'orbit', self.progress);
              field.camZ = 17 + self.progress * 3;
              field.opacity = 1;
            },
          });
          gsap.to('.hero-stage', {
            yPercent: -14, opacity: 0.15, ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
          });
          return () => { st.kill(); };
        },
      );
      return () => mm.revert();
    },
    { scope: ref },
  );

  const heat = (on: boolean) => {
    if (prefersReduced()) return;
    gsap.to(field, { heat: on ? 0.55 : 0, duration: 0.5, ease: 'power2.out' });
  };

  return (
    <section id="home" ref={ref} className="hero" aria-label="Introduction">
      <div className="shell hero-stage">
        <div className="hero-eyebrow hero-fade">
          <span className="avail">
            <span className="live-dot h-1.5 w-1.5 rounded-full" style={{ background: '#3fbfa9' }} />
            Open to freelance projects
          </span>
          <span className="t-readout text-text-3">
            {PROFILE.location}{time ? ` · ${time} IST` : ''} · 5 YEARS SHIPPING PRODUCTION SOFTWARE
          </span>
        </div>

        <h1 className="hero-name">
          <span className="line"><span className="inner">Prakash</span></span>
          <span className="line">
            <span className="inner">
              <span className="thin">Mansuriya</span>
              <em onMouseEnter={() => heat(true)} onMouseLeave={() => heat(false)}>.</em>
            </span>
          </span>
        </h1>

        <p className="hero-role hero-fade">
          Full-Stack Developer
          <span className="sep">/</span>Laravel<span className="sep">·</span>React
          <span className="sep">·</span>Node<span className="sep">·</span>
          <span className="alt">AI</span>/<span className="alt2">RAG</span>
        </p>

        <p className="hero-sub hero-fade">
          I build fast, reliable web apps — and{' '}
          <strong>AI systems that answer from your real data, not hallucinations.</strong>{' '}
          {PROFILE.statement} Currently {PROFILE.live.label.toLowerCase()}.
        </p>

        <div className="hero-ctas hero-fade">
          <Magnet>
            <a className="btn-heat" href="#contact">Hire Me <span aria-hidden="true">→</span></a>
          </Magnet>
          <Magnet>
            <a className="btn-ghost" href="#projects">View My Work</a>
          </Magnet>
          <div className="hero-socials">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={`mailto:${PROFILE.email}`}>Email ↗</a>
          </div>
        </div>

        <div className="hero-stats hero-fade">
          {([
            [5, '+', 'Years experience'],
            [15, '+', 'Technologies'],
            [4, '', 'Featured projects'],
            [5, '', 'Roles & counting'],
          ] as const).map(([n, suffix, label]) => (
            <div className="hero-stat" key={label}>
              <div className="n"><Counter to={n} />{suffix && <sup>{suffix}</sup>}</div>
              <div className="l">{label}</div>
            </div>
          ))}
        </div>

        <div className="scroll-cue hero-fade" aria-hidden="true">
          <span>Scroll</span><span className="track" /><span>001 / About</span>
        </div>
      </div>
    </section>
  );
}

function Partition() {
  const items = [...PARTITION, ...PARTITION];
  return (
    <div className="partition" aria-hidden="true">
      <div className="track">
        {items.map((t, i) => (
          <span className="item" key={`${t}-${i}`}>
            {t} <b>{String((i % PARTITION.length) + 1).padStart(2, '0')}</b>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <FieldCanvas />
      <div className="scrim-fixed" aria-hidden="true" />
      <Reticle />
      <Nav />
      <main>
        <Hero />
        <Partition />
        <Signal />
        <Topology />
        <Retrieval />
        <Ledger />
        <Trajectory />
        <Method />
        <Query />
      </main>
      <Footer />
    </>
  );
}
