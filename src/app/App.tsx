import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowUp, ArrowUpRight, Braces, Check, Code2, Copy, Database, Github, Linkedin,
  Mail, Menu, Send, Sparkles, X,
} from 'lucide-react';
import {
  PROFILE, PRINCIPLES, TOPOLOGY, FEATURED, BEATS, DEMO, PROJECTS,
  TRAJECTORY, METHOD, WEB3FORMS_KEY,
} from './data/content';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroScene from './HeroScene';
import '../styles/portfolio.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Point 6 — GSAP ScrollTrigger scene direction.
 * Scroll = scene change (night -> dawn -> night), scrubbed, never
 * scroll-jacking: no pins, native scroll speed untouched.
 * Background warms subtly through mid sections and cools back at
 * contact, staying inside 60-30-10 (ink dominant, orange sparse).
 */
function useScrollScenes() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        reduced: '(prefers-reduced-motion: reduce)',
        desktop: '(min-width: 721px)',
      },
      (ctx) => {
        const { reduced, desktop } = ctx.conditions as {
          motion: boolean; reduced: boolean; desktop: boolean;
        };
        if (reduced) {
          gsap.set('.rv, .section h2, .kicker', { clearProps: 'all', opacity: 1 });
          gsap.set('.timeline-progress', { scaleY: 1 });
          return;
        }

        /* Scene light: one scrubbed timeline across the whole page.
           Ink #0c0b09 (hero/night) warms to a dawn-tinted #1a130c
           around Projects, then settles back to ink at Contact. */
        const scene = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: '.site', start: 'top top', end: 'bottom bottom', scrub: 0.6,
          },
        });
        scene
          .to('.site', { '--scene-bg': '#100d0a', '--scene-glow': 0.5, duration: 1 })
          .to('.site', { '--scene-bg': '#161009', '--scene-glow': 0.85, duration: 1 })
          .to('.site', { '--scene-bg': '#1a130c', '--scene-glow': 1, duration: 1 })
          .to('.site', { '--scene-bg': '#120e0a', '--scene-glow': 0.6, duration: 1 })
          .to('.site', { '--scene-bg': '#0c0b09', '--scene-glow': 0.35, duration: 1 });

        /* Scroll progress bar, scrubbed (replaces scroll listener). */
        gsap.fromTo('.scroll-progress', { scaleX: 0 }, {
          scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: '.site', start: 'top top', end: 'bottom bottom', scrub: 0.3 },
        });

        /* Hero parallax layers drift apart as you leave. */
        gsap.to('.hero-bg', {
          yPercent: desktop ? 18 : 8, ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        });
        gsap.to('.hero-visual', {
          y: desktop ? -64 : -24, ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        });
        gsap.to('.hero-copy', {
          y: desktop ? 40 : 16, opacity: 0.25, ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        });

        /* Heading mask reveals + kicker slide, per section. */
        gsap.utils.toArray<HTMLElement>('.section').forEach((sec) => {
          const head = sec.querySelector('h2');
          const kicker = sec.querySelector('.kicker');
          if (kicker) {
            gsap.from(kicker, {
              x: -32, opacity: 0, duration: 0.7, ease: 'power3.out',
              scrollTrigger: { trigger: sec, start: 'top 78%' },
            });
          }
          if (head) {
            gsap.from(head, {
              y: 72, opacity: 0, clipPath: 'inset(0 0 100% 0)',
              duration: 1, ease: 'power4.out',
              scrollTrigger: { trigger: sec, start: 'top 78%' },
            });
            /* Headings drift slower than body = depth. */
            gsap.to(head, {
              yPercent: desktop ? -18 : -6, ease: 'none',
              scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true },
            });
          }
        });

        /* Generic reveals (was IntersectionObserver one-shot). */
        gsap.utils.toArray<HTMLElement>('.rv').forEach((el) => {
          if (el.matches('h2, .kicker, .project, .featured, .tl-item')) return;
          gsap.from(el, {
            y: 40, opacity: 0, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          });
        });

        /* Featured RAG: card rises scrubbed, beats light up in
           sequence as the pipeline progresses, params stagger in. */
        gsap.from('.featured', {
          y: 80, opacity: 0, ease: 'none',
          scrollTrigger: { trigger: '.featured', start: 'top 92%', end: 'top 55%', scrub: true },
        });
        gsap.from('.params > div', {
          y: 24, opacity: 0, stagger: 0.12, duration: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: '.params', start: 'top 88%' },
        });
        gsap.to('.beats li', {
          backgroundColor: 'rgba(255,107,44,.16)', color: '#f5efe6',
          stagger: 0.5, ease: 'none',
          scrollTrigger: { trigger: '.featured', start: 'top 70%', end: 'bottom 45%', scrub: true },
        });

        /* Project cards: stagger scrub into place, then clear
           transforms so pointer tilt owns them afterwards. */
        gsap.from('.project', {
          y: 96, opacity: 0, rotate: desktop ? 1.5 : 0, stagger: 0.18, ease: 'none',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.project-grid', start: 'top 95%', end: 'top 45%', scrub: true },
        });

        /* Timeline spine draws itself; items slide from their side. */
        gsap.fromTo('.timeline-progress', { scaleY: 0 }, {
          scaleY: 1, ease: 'none',
          scrollTrigger: { trigger: '.timeline', start: 'top 75%', end: 'bottom 55%', scrub: true },
        });
        gsap.utils.toArray<HTMLElement>('.tl-item').forEach((el) => {
          gsap.from(el, {
            x: desktop ? (el.classList.contains('right') ? 64 : -64) : 0,
            y: desktop ? 0 : 40, opacity: 0, duration: 0.9, ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: el, start: 'top 86%' },
          });
          const dot = el.querySelector('.tl-dot');
          if (dot) {
            gsap.from(dot, {
              scale: 0, backgroundColor: '#ff6b2c', duration: 0.5, ease: 'back.out(2.5)',
              scrollTrigger: { trigger: el, start: 'top 70%' },
            });
          }
        });

        /* Method steps cascade; contact heading scales in. */
        gsap.from('.method-grid article', {
          y: 48, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: '.method-grid', start: 'top 88%' },
        });
      },
    );
    return () => mm.revert();
  }, []);
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1400);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches) return;
    document.documentElement.classList.add('has-cursor');
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; };
    const over = (e: PointerEvent) => {
      const hot = (e.target as HTMLElement).closest('a,button,[data-hot]');
      ring.current?.classList.toggle('hot', !!hot);
    };
    const down = () => ring.current?.classList.add('press');
    const up = () => ring.current?.classList.remove('press');
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px)`;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener('pointermove', move); addEventListener('pointerover', over);
    addEventListener('pointerdown', down); addEventListener('pointerup', up); loop();
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); removeEventListener('pointerover', over);
      removeEventListener('pointerdown', down); removeEventListener('pointerup', up); document.documentElement.classList.remove('has-cursor'); };
  }, []);
  return (<><div ref={dot} className="cur-dot" aria-hidden="true" /><div ref={ring} className="cur-ring" aria-hidden="true" /></>);
}

function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="mag"
      onPointerMove={(e) => {
        const el = ref.current; if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.28}px,${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
      }}
      onPointerLeave={() => { if (ref.current) ref.current.style.transform = ''; }}>
      {children}
    </div>
  );
}

/** Point 7: ripple originating at the press point. */
function ripple(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const d = Math.max(r.width, r.height) * 2;
  const span = document.createElement('span');
  span.className = 'ripple';
  span.style.width = span.style.height = `${d}px`;
  span.style.left = `${e.clientX - r.left - d / 2}px`;
  span.style.top = `${e.clientY - r.top - d / 2}px`;
  el.appendChild(span);
  setTimeout(() => span.remove(), 650);
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => { setShow(scrollY > 640); ticking = false; });
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    return () => removeEventListener('scroll', onScroll);
  }, []);
  return (
    <a href="#top" aria-label="Back to top"
      className={show ? 'back-top show' : 'back-top'} onPointerDown={ripple}>
      <ArrowUp size={20} />
    </a>
  );
}

const ROLES = ['Laravel APIs', 'React interfaces', 'Node services', 'AI / RAG systems'];
const NAV = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Contact', '#contact']] as const;
const TIER_W: Record<string, number> = { core: 95, working: 85, supporting: 70 };

export default function App() {
  useScrollScenes();
  const [loaded, setLoaded] = useState(false);
  const [count, setCount] = useState(0);
  const [role, setRole] = useState(0);
  const [menu, setMenu] = useState(false);
  const [layer, setLayer] = useState(0);
  const [demo, setDemo] = useState<'idle' | 'good' | 'bad'>('idle');
  const [sent, setSent] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [copied, setCopied] = useState(false);
  const [scanning, setScanning] = useState<null | 'good' | 'bad'>(null);
  const [activeNav, setActiveNav] = useState('');

  useEffect(() => {
    const t0 = performance.now();
    const id = setInterval(() => {
      const p = Math.min(1, (performance.now() - t0) / 900);
      setCount(Math.round(p * 100));
      if (p >= 1) { clearInterval(id); setTimeout(() => setLoaded(true), 120); }
    }, 30);
    return () => clearInterval(id);
  }, []);
  useEffect(() => { const id = setInterval(() => setRole((r) => (r + 1) % ROLES.length), 2400); return () => clearInterval(id); }, []);

  /* Point 7: nav reflects the section currently in view. */
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActiveNav(`#${e.target.id}`); }),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    NAV.forEach(([, href]) => { const el = document.querySelector(href); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); }
    catch { /* clipboard unavailable: still show feedback */ }
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };

  /* Demo: brief gate-scan so the answer feels computed, not pasted. */
  const runDemo = (kind: 'good' | 'bad') => {
    if (scanning) return;
    setDemo('idle'); setScanning(kind);
    setTimeout(() => { setScanning(null); setDemo(kind); }, 650);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setSent('sending');
    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.append('access_key', WEB3FORMS_KEY);
    fd.append('subject', 'New message from portfolio');
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });
      setSent(r.ok ? 'done' : 'error');
      if (r.ok) form.reset();
    } catch { setSent('error'); }
  };

  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateY(${(px - 0.5) * 14}deg) rotateX(${(0.5 - py) * 14}deg) translateY(-8px)`;
    el.style.setProperty('--gx', `${px * 100}%`); el.style.setProperty('--gy', `${py * 100}%`);
  };
  const untilt = (e: React.PointerEvent<HTMLDivElement>) => { e.currentTarget.style.transform = ''; };

  return (
    <div className="site">
      <Cursor />
      <div className="scene-glow" aria-hidden="true" />
      <div className="scroll-progress" />
      {!loaded && (
        <div className="preloader" aria-hidden="true">
          <div className="pre-name">PRAKASH<span>.</span></div>
          <div className="pre-count">{count}%</div>
          <div className="pre-bar"><i style={{ width: `${count}%` }} /></div>
        </div>
      )}

      <header className="nav">
        <a href="#top" className="logo">PM<span>.</span></a>
        <nav className={menu ? 'links open' : 'links'}>
          {NAV.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenu(false)}
              className={activeNav === href ? 'active' : undefined}
              aria-current={activeNav === href ? 'true' : undefined}>{label}</a>
          ))}
          <a href="#contact" className="nav-cta" onClick={() => setMenu(false)}>Hire Me</a>
        </nav>
        <button className={menu ? 'burger open' : 'burger'} aria-label="Toggle menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          {menu ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <section id="top" className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="badge"><i /> Open to freelance projects · Rajkot, India</p>
            <h1>
              <span className="line"><span>PRAKASH</span></span>
              <span className="line outline"><span>MANSURIYA</span></span>
            </h1>
            <p className="hero-role">
              Full-Stack Developer building{' '}
              <span className="rotator" key={role}>{ROLES[role]}</span>
            </p>
            <p className="hero-sub">
              5 years shipping production web apps — Laravel &amp; NestJS backends,
              React &amp; TypeScript frontends, and RAG pipelines that answer only
              from your data.
            </p>
            <div className="hero-ctas">
              <Magnetic><a href="#contact" className="btn primary" onPointerDown={ripple}>Hire Me <ArrowUpRight size={18} /></a></Magnetic>
              <Magnetic><a href="#projects" className="btn ghost" onPointerDown={ripple}>View My Work</a></Magnetic>
            </div>
            <div className="hero-socials">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
              <a href={`mailto:${PROFILE.email}`} aria-label="Email"><Mail size={20} /></a>
            </div>
          </div>
          <div className="hero-visual">
            <HeroScene />
          </div>
        </div>
        <div className="hero-stats">
          <div><strong><Counter to={5} suffix="+" /></strong><span>Years experience</span></div>
          <div><strong><Counter to={15} suffix="+" /></strong><span>Technologies</span></div>
          <div><strong><Counter to={4} suffix="" /></strong><span>Featured projects</span></div>
          <div><strong><Counter to={5} suffix="" /></strong><span>Companies &amp; roles</span></div>
        </div>
        <a href="#about" className="scroll-cue" aria-label="Scroll down"><ArrowDown size={18} /></a>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <span key={n}>LARAVEL ✦ REACT ✦ NODE.JS ✦ TYPESCRIPT ✦ NESTJS ✦ POSTGRESQL ✦ MYSQL ✦ RAG ✦ PGVECTOR ✦ REST APIS ✦&nbsp;</span>
          ))}
        </div>
      </div>

      <section id="about" className="section about">
        <p className="kicker rv">01 — About</p>
        <h2 className="rv">Backend brain.<br /><em>Product heart.</em></h2>
        <div className="about-grid">
          <div className="rv">
            <p className="lead">
              I gravitated to the backend early — that&rsquo;s where the real decisions
              live: data models, queries that fly or crawl, APIs that just don&rsquo;t break.
            </p>
            <p>
              From full-stack Laravel apps shipped end-to-end, to React/TypeScript
              interfaces, to a production RAG assistant gated at 0.78 cosine similarity —
              I build systems that are boring in the best way: predictable, typed, and
              still easy to change six months later.
            </p>
            <div className="about-tags">
              <span><Code2 size={16} /> Clean architecture</span>
              <span><Database size={16} /> Data-first design</span>
              <span><Sparkles size={16} /> Grounded AI</span>
              <span><Braces size={16} /> Typed contracts</span>
            </div>
          </div>
          <div className="principles">
            {PRINCIPLES.map((p) => (
              <article key={p.id} className="principle rv" data-hot>
                <span>{p.id}</span>
                <div><h3>{p.title}</h3><p>{p.description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="section skills">
        <p className="kicker rv">02 — Skills</p>
        <h2 className="rv">My stack, <em>layer by layer.</em></h2>
        <p className="section-sub rv">Tap a layer — every tool here is one I use in production.</p>
        <div className="skill-tabs rv" role="tablist" aria-label="Skill layers">
          {TOPOLOGY.map((l, i) => (
            <button key={l.id} role="tab" aria-selected={layer === i}
              className={layer === i ? 'tab active' : 'tab'}
              onClick={() => setLayer(i)}>
              {l.title}
            </button>
          ))}
        </div>
        <div className="skill-panel" key={layer}>
          {TOPOLOGY[layer].nodes.map((n, i) => (
            <article key={n.id} className="skill-card" style={{ animationDelay: `${i * 90}ms` }} data-hot>
              <div className="skill-head"><h3>{n.name}</h3><span>{TIER_W[n.tier]}%</span></div>
              <p>{n.role}</p>
              <div className="bar"><i style={{ width: `${TIER_W[n.tier]}%` }} /></div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="section projects">
        <p className="kicker rv">03 — Projects</p>
        <h2 className="rv">Work that <em>ships.</em></h2>

        <article className="featured rv">
          <div className="featured-copy">
            <p className="feat-tag">★ Featured · {FEATURED.employer}</p>
            <h3>{FEATURED.title}</h3>
            <p>{FEATURED.summary}</p>
            <p className="muted">{FEATURED.constraint}</p>
            <div className="tags">{FEATURED.tech.map((x) => <span key={x}>{x}</span>)}</div>
            <div className="params">
              <div><span>Embedding</span><strong>{FEATURED.params.embedding}</strong></div>
              <div><span>Index</span><strong>{FEATURED.params.index}</strong></div>
              <div><span>Metric</span><strong>{FEATURED.params.metric}</strong></div>
              <div><span>Gate</span><strong>{FEATURED.params.threshold}</strong></div>
            </div>
          </div>
          <div className="demo" data-hot>
            <p className="demo-title">Try the gate — live behaviour</p>
            <div className="demo-btns">
              <button className={demo === 'good' || scanning === 'good' ? 'on' : ''} onClick={() => runDemo('good')}>“{DEMO.query}”</button>
              <button className={demo === 'bad' || scanning === 'bad' ? 'on' : ''} onClick={() => runDemo('bad')}>“{DEMO.rejectQuery}”</button>
            </div>
            {scanning && (
              <div className="demo-out scanning" aria-live="polite">
                <p><span className="spinner" aria-hidden="true" /> Embedding query · scanning {DEMO.scanned.toLocaleString()} chunks · gate 0.78…</p>
                <div className="scan-bar"><i /></div>
              </div>
            )}
            {!scanning && demo === 'idle' && <p className="demo-out muted">Pick a question. The system only answers when sources clear the 0.78 gate.</p>}
            {demo === 'good' && (
              <div className="demo-out good">
                <p><Check size={16} /> {DEMO.passed} of {DEMO.scanned.toLocaleString()} chunks cleared the gate</p>
                <p className="demo-answer">{DEMO.answer}</p>
                <p className="muted">Sources: {DEMO.sources.join(' · ')}</p>
              </div>
            )}
            {demo === 'bad' && (
              <div className="demo-out bad">
                <p><X size={16} /> {DEMO.rejectNote}</p>
                <p className="demo-answer">“{DEMO.rejectAnswer}”</p>
              </div>
            )}
            <ol className="beats">
              {BEATS.map((b) => <li key={b.id}><span>{b.no}</span>{b.title}</li>)}
            </ol>
          </div>
        </article>

        <div className="project-grid">
          {PROJECTS.map((p) => (
            <article key={p.id} className="project rv"
              onPointerMove={tilt} onPointerLeave={untilt} data-hot>
              <div className="project-visual" aria-hidden="true">
                <span className="glyph">{p.title.split(' ').map((w) => w[0]).join('')}</span>
                <span className="orbit" />
              </div>
              <p className="project-context">{p.context} · {p.role}</p>
              <h3>{p.title}</h3>
              <p>{p.blurb}</p>
              <div className="tags">{p.tech.map((x) => <span key={x}>{x}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section experience">
        <p className="kicker rv">04 — Experience</p>
        <h2 className="rv">The journey <em>so far.</em></h2>
        <div className="timeline">
          <span className="timeline-progress" aria-hidden="true" />
          {[...TRAJECTORY].reverse().map((r, i) => (
            <article key={r.id} className={`tl-item rv ${i % 2 ? 'right' : 'left'}`}>
              <span className="tl-dot" />
              <p className="tl-period">{r.period}{r.current ? ' · Current' : ''}</p>
              <h3>{r.role}</h3>
              <p className="tl-company">{r.company} · {r.location}</p>
              <p>{r.description}</p>
              {r.tech.length > 0 && <div className="tags">{r.tech.map((x) => <span key={x}>{x}</span>)}</div>}
            </article>
          ))}
        </div>

        <div className="method rv">
          <h3>How I work</h3>
          <div className="method-grid">
            {METHOD.map((m) => (
              <article key={m.id} data-hot>
                <span>{m.id}</span><h4>{m.title}</h4><p>{m.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <p className="kicker rv">05 — Contact</p>
        <h2 className="contact-big rv">LET&rsquo;S BUILD<br /><em>something great.</em></h2>
        <div className="contact-grid">
          <div className="rv">
            <p className="lead">Have a project, a product idea, or a system that needs to stop hallucinating?</p>
            <p>I take on part-time freelance and project-based work alongside my full-time role — clear scope, honest timelines, production-quality code.</p>
            <div className="mail-row">
              <a className="contact-mail" href={`mailto:${PROFILE.email}`}>{PROFILE.email} <ArrowUpRight size={18} /></a>
              <button type="button" className={copied ? 'copy-btn copied' : 'copy-btn'} onClick={copyEmail} aria-live="polite">
                {copied ? <><Check size={15} /> Copied</> : <><Copy size={15} /> Copy</>}
              </button>
            </div>
            <div className="hero-socials">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
              <a href={`mailto:${PROFILE.email}`} aria-label="Email"><Mail size={20} /></a>
            </div>
            <p className="muted">Rajkot, India · IST (UTC+5:30) · Remote friendly</p>
          </div>
          <form className="contact-form rv" onSubmit={submit}>
            <label>Your name<input name="name" required placeholder="Jane Smith" autoComplete="name" /></label>
            <label>Email<input name="email" type="email" required placeholder="jane@company.com" autoComplete="email" /></label>
            <label>Message<textarea name="message" required rows={5} placeholder="What are you building, and where does it hurt?" /></label>
            <button className={`btn primary${sent === 'done' ? ' sent' : ''}`} type="submit"
              disabled={sent === 'sending'} onPointerDown={ripple}>
              {sent === 'sending'
                ? <><span className="spinner light" aria-hidden="true" /> Sending…</>
                : sent === 'done'
                  ? <><Check size={18} className="sent-check" /> Message sent</>
                  : <>Send Message <Send size={17} /></>}
            </button>
            <p className="form-status" aria-live="polite">
              {sent === 'done' && 'Thanks — I usually reply within a day.'}
            </p>
            {sent === 'error' && <p className="form-error" role="alert">Something failed — email me directly at {PROFILE.email}</p>}
          </form>
        </div>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Prakash Mansuriya</span>
        <span>Built with React, TypeScript &amp; too much coffee</span>
        <a href="#top">Back to top ↑</a>
      </footer>
      <BackToTop />
    </div>
  );
}
