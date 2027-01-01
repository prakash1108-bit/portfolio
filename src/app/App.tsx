import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowUpRight, Braces, Check, Code2, Database, Github, Linkedin,
  Mail, Menu, Send, Sparkles, X,
} from 'lucide-react';
import {
  PROFILE, PRINCIPLES, TOPOLOGY, FEATURED, BEATS, DEMO, PROJECTS,
  TRAJECTORY, METHOD, WEB3FORMS_KEY,
} from './data/content';
import '../styles/portfolio.css';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.rv');
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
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

function HeroObject() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext('2d'); if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = (1 + Math.sqrt(5)) / 2;
    const V: number[][] = [
      [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
      [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
      [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
    ].map((v) => { const l = Math.hypot(...v); return v.map((x) => x / l); });
    const E: [number, number][] = [];
    for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) {
      const d = Math.hypot(V[i][0] - V[j][0], V[i][1] - V[j][1], V[i][2] - V[j][2]);
      if (d < 1.2) E.push([i, j]);
    }
    const cols = ['#ff6b2c', '#e3b341', '#35c4b5', '#f5efe6']; // design tokens: accent/gold/support/paper
    let mx = 0, my = 0, tx = 0, ty = 0, raf = 0, ang = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / innerWidth - 0.5) * 1.4;
      ty = (e.clientY / innerHeight - 0.5) * 1.4;
    };
    addEventListener('pointermove', onMove);
    const draw = () => {
      const s = cv.width, c = s / 2, R = s * 0.34;
      ctx.clearRect(0, 0, s, s);
      mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
      if (!reduced) ang += 0.004;
      const ay = ang + mx, ax = ang * 0.6 + my;
      const P = V.map(([x, y, z]) => {
        const x1 = x * Math.cos(ay) + z * Math.sin(ay);
        const z1 = -x * Math.sin(ay) + z * Math.cos(ay);
        const y1 = y * Math.cos(ax) - z1 * Math.sin(ax);
        const z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
        const sc = 1.6 / (1.6 - z2 * 0.55);
        return [c + x1 * R * sc, c + y1 * R * sc, z2] as const;
      });
      const g = ctx.createRadialGradient(c, c, 0, c, c, R * 0.75);
      g.addColorStop(0, 'rgba(255,107,44,.50)');
      g.addColorStop(0.55, 'rgba(227,179,65,.16)');
      g.addColorStop(1, 'rgba(53,196,181,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c, c, R * 0.75, 0, 7); ctx.fill();
      E.forEach(([i, j], k) => {
        ctx.strokeStyle = cols[k % cols.length];
        ctx.globalAlpha = 0.35 + (P[i][2] + 1) * 0.3;
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(P[i][0], P[i][1]); ctx.lineTo(P[j][0], P[j][1]); ctx.stroke();
      });
      ctx.globalAlpha = 1;
      P.forEach(([x, y, z], k) => {
        ctx.fillStyle = cols[k % cols.length];
        ctx.beginPath(); ctx.arc(x, y, 3 + (z + 1) * 1.6, 0, 7); ctx.fill();
      });
      ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(c, c, R * 1.28, R * 0.42, -0.5 + mx * 0.2, 0, 7); ctx.stroke();
      raf = requestAnimationFrame(draw);
    };
    const size = () => { const r = cv.getBoundingClientRect(); cv.width = cv.height = Math.min(720, Math.max(280, r.width * devicePixelRatio)); };
    size(); addEventListener('resize', size); draw();
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', onMove); removeEventListener('resize', size); };
  }, []);
  return <canvas ref={ref} className="hero-obj" aria-hidden="true" />;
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
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px)`;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener('pointermove', move); addEventListener('pointerover', over); loop();
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); removeEventListener('pointerover', over); document.documentElement.classList.remove('has-cursor'); };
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

const ROLES = ['Laravel APIs', 'React interfaces', 'Node services', 'AI / RAG systems'];
const NAV = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Contact', '#contact']] as const;
const SKILL_COLORS = ['var(--color-accent)', 'var(--color-support)', 'var(--color-gold)', 'var(--color-accent-hover)', 'var(--color-support)'];
const PROJECT_COLORS = ['var(--color-accent)', 'var(--color-support)', 'var(--color-gold)'];
const TIER_W: Record<string, number> = { core: 95, working: 85, supporting: 70 };

export default function App() {
  useReveal();
  const [loaded, setLoaded] = useState(false);
  const [count, setCount] = useState(0);
  const [role, setRole] = useState(0);
  const [menu, setMenu] = useState(false);
  const [layer, setLayer] = useState(0);
  const [demo, setDemo] = useState<'idle' | 'good' | 'bad'>('idle');
  const [sent, setSent] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [progress, setProgress] = useState(0);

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
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setProgress(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    };
    addEventListener('scroll', on, { passive: true }); on();
    return () => removeEventListener('scroll', on);
  }, []);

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
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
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
            <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>
          ))}
          <a href="#contact" className="nav-cta" onClick={() => setMenu(false)}>Hire Me</a>
        </nav>
        <button className="burger" aria-label="Toggle menu" onClick={() => setMenu(!menu)}>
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
              <Magnetic><a href="#contact" className="btn primary">Hire Me <ArrowUpRight size={18} /></a></Magnetic>
              <Magnetic><a href="#projects" className="btn ghost">View My Work</a></Magnetic>
            </div>
            <div className="hero-socials">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
              <a href={`mailto:${PROFILE.email}`} aria-label="Email"><Mail size={20} /></a>
            </div>
          </div>
          <div className="hero-visual">
            <HeroObject />
            <span className="chip c1">Laravel</span>
            <span className="chip c2">React</span>
            <span className="chip c3">Node.js</span>
            <span className="chip c4">pgvector · RAG</span>
            <span className="chip c5">TypeScript</span>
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
            {PRINCIPLES.map((p, i) => (
              <article key={p.id} className="principle rv" style={{ '--pc': SKILL_COLORS[i] } as React.CSSProperties} data-hot>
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
              style={{ '--pc': SKILL_COLORS[i] } as React.CSSProperties}
              onClick={() => setLayer(i)}>
              {l.title}
            </button>
          ))}
        </div>
        <div className="skill-panel" key={layer} style={{ '--pc': SKILL_COLORS[layer] } as React.CSSProperties}>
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
              <button className={demo === 'good' ? 'on' : ''} onClick={() => setDemo('good')}>“{DEMO.query}”</button>
              <button className={demo === 'bad' ? 'on' : ''} onClick={() => setDemo('bad')}>“{DEMO.rejectQuery}”</button>
            </div>
            {demo === 'idle' && <p className="demo-out muted">Pick a question. The system only answers when sources clear the 0.78 gate.</p>}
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
          {PROJECTS.map((p, i) => (
            <article key={p.id} className="project rv"
              style={{ '--pc': PROJECT_COLORS[i] } as React.CSSProperties}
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
          {[...TRAJECTORY].reverse().map((r, i) => (
            <article key={r.id} className={`tl-item rv ${i % 2 ? 'right' : 'left'}`}
              style={{ '--pc': SKILL_COLORS[i % SKILL_COLORS.length] } as React.CSSProperties}>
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
            {METHOD.map((m, i) => (
              <article key={m.id} style={{ '--pc': SKILL_COLORS[i] } as React.CSSProperties} data-hot>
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
            <a className="contact-mail" href={`mailto:${PROFILE.email}`}>{PROFILE.email} <ArrowUpRight size={18} /></a>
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
            <button className="btn primary" type="submit" disabled={sent === 'sending'}>
              {sent === 'sending' ? 'Sending…' : sent === 'done' ? 'Message sent ✓' : <>Send Message <Send size={17} /></>}
            </button>
            {sent === 'error' && <p className="form-error">Something failed — email me directly at {PROFILE.email}</p>}
          </form>
        </div>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Prakash Mansuriya</span>
        <span>Built with React, TypeScript &amp; too much coffee</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
