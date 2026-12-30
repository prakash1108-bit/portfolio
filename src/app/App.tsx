import { useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Award, BrainCircuit, Briefcase, Check, Code2, Database, Github, Linkedin, Mail, MapPin, Menu, Rocket, Send, Server, Sparkles, X, Zap } from 'lucide-react';
import { BEATS, DEMO, FEATURED, METHOD, PRINCIPLES, PROFILE, PROJECTS, STATEMENTS, TOPOLOGY, TRAJECTORY, WEB3FORMS_KEY } from './data/content';
import '../styles/redesign.css';

const COLORS = ['#a78bfa', '#f472b6', '#22d3ee', '#fbbf24', '#34d399', '#fb7185', '#60a5fa', '#facc15'];
const TECH = ['Laravel', 'React', 'Node.js', 'NestJS', 'TypeScript', 'PHP', 'MySQL', 'PostgreSQL', 'pgvector', 'RAG Pipelines', 'LLM APIs', 'Tailwind CSS', 'Docker', 'REST APIs'];

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(0); const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => { const p = Math.min(1, (t - t0) / 1400); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function tilt(e: MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateY(-6px)`;
}
const untilt = (e: MouseEvent<HTMLDivElement>) => { e.currentTarget.style.transform = ''; };

const NAV = [['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Experience', 'experience'], ['Contact', 'contact']] as const;
const ICONS = [Server, Database, BrainCircuit, Award];

export default function App() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: globalThis.MouseEvent) => { if (glowRef.current) { glowRef.current.style.left = `${e.clientX}px`; glowRef.current.style.top = `${e.clientY}px`; } };
    window.addEventListener('mousemove', move); return () => window.removeEventListener('mousemove', move);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setSent('sending');
    const fd = new FormData(e.currentTarget); fd.append('access_key', WEB3FORMS_KEY);
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });
      const j = await r.json() as { success?: boolean };
      setSent(j.success ? 'done' : 'error');
    } catch { setSent('error'); }
  }

  const orbit = [['Laravel', '#fb7185', '2%', '38%'], ['React', '#22d3ee', '38%', '-3%'], ['Node.js', '#34d399', '76%', '8%'], ['RAG / AI', '#f472b6', '82%', '58%'], ['TypeScript', '#60a5fa', '58%', '90%'], ['PostgreSQL', '#a78bfa', '8%', '82%']] as const;

  return (
    <>
      <div className="aurora" /><div className="gridbg" /><div ref={glowRef} className="glow" />
      <nav className="nav">
        <a className="logo" href="#home">Prakash<b>.</b>dev</a>
        <div className={`links${open ? ' open' : ''}`}>
          {NAV.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="hirebtn" href="#contact" onClick={() => setOpen(false)}>Hire Me</a>
        </div>
        <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>

      <main className="wrap">
        <section className="hero" id="home">
          <Reveal>
            <span className="badge"><span className="dot" /> Open to freelance projects</span>
            <h1 className="name">Hi, I’m <span className="grad">Prakash Mansuriya</span></h1>
            <div className="role">Full-Stack Developer · Laravel · React · Node · AI / RAG</div>
            <p className="sub">I build fast, reliable web apps and <b>AI systems that answer from your real data — not hallucinations.</b> 5 years shipping production software from Rajkot, India, for teams and clients who need it done right.</p>
            <div className="ctas">
              <a className="btn btn-p" href="#contact">Hire Me <ArrowRight size={19} /></a>
              <a className="btn btn-g" href="#projects">View My Work <Rocket size={19} /></a>
            </div>
            <div className="socials">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href={`mailto:${PROFILE.email}`} aria-label="Email"><Mail /></a>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="stats">
              {([[5, '+', 'Years Experience'], [15, '+', 'Technologies'], [4, '', 'Featured Projects'], [5, '', 'Roles & Counting']] as const).map(([n, s, l], i) => (
                <div className="stat" key={l}><div className="n" style={{ color: COLORS[i] }}><Counter to={n} suffix={s} /></div><div className="l">{l}</div></div>
              ))}
            </div>
          </Reveal>
        </section>
      </main>

      <div className="marquee"><div className="track">{[...TECH, ...TECH].map((t, i) => <span key={i} style={{ color: COLORS[i % COLORS.length] }}>{t} ✦</span>)}</div></div>

      <main className="wrap">
        <section id="about">
          <Reveal><div className="kicker">About Me</div><h2 className="title">Backend brain. <span className="grad">Product heart.</span></h2>
          <p className="lead">{STATEMENTS[0].annotation} {STATEMENTS[2].annotation}</p></Reveal>
          <div className="cards">
            {PRINCIPLES.map((p, i) => { const Icon = ICONS[i]; return (
              <Reveal key={p.id} delay={i * 90}><div className="card" onMouseMove={tilt} onMouseLeave={untilt}>
                <div className="icon" style={{ background: `linear-gradient(135deg,${COLORS[i]},${COLORS[i + 2]})` }}><Icon /></div>
                <h3>{p.title}</h3><p>{p.description}</p>
              </div></Reveal>); })}
          </div>
          <Reveal><p className="lead" style={{ marginTop: 36, fontStyle: 'italic' }}>“{PROFILE.statement}” — currently {PROFILE.live.label.toLowerCase()} ({PROFILE.live.detail}).</p></Reveal>
        </section>

        <section id="skills">
          <Reveal><div className="kicker">My Skills</div><h2 className="title">Everything orbits <span className="grad">around shipping.</span></h2>
          <p className="lead">Five years across backend, frontend, data and AI — hover the pills, everything here is production-proven.</p></Reveal>
          <div className="orbitwrap"><div className="orbit">
            <div className="ring" /><div className="ring ring2" />
            <div className="core">FULL-STACK<br />+ AI / RAG</div>
            {orbit.map(([name, c, left, top]) => <span key={name} className="orb" style={{ background: c, left, top }}>{name}</span>)}
          </div></div>
          <div className="skillgrid">
            {TOPOLOGY.map((layer, li) => (
              <Reveal key={layer.id} delay={li * 80}><div className="skill">
                <h3 style={{ color: COLORS[li] }}>{layer.title}</h3>
                {layer.nodes.map((n, ni) => <span key={n.id} className="pill" title={n.role} style={{ background: COLORS[(li + ni) % COLORS.length] }}>{n.name}</span>)}
              </div></Reveal>
            ))}
          </div>
        </section>

        <section id="projects">
          <Reveal><div className="kicker">Featured Project</div><h2 className="title">Proof, <span className="grad">not promises.</span></h2></Reveal>
          <Reveal><div className="feature">
            <span className="badge"><Sparkles size={15} /> {FEATURED.employer}</span>
            <h3>{FEATURED.title}</h3>
            <p className="lead" style={{ maxWidth: 'none' }}>{FEATURED.summary} {FEATURED.constraint}</p>
            <div className="chips">{FEATURED.tech.map(t => <span key={t} className="chip">{t}</span>)}
              <span className="chip">Embedding: {FEATURED.params.embedding}</span><span className="chip">Index: {FEATURED.params.index}</span>
              <span className="chip">Gate: cosine ≥ {FEATURED.params.threshold}</span></div>
            <div className="steps">{BEATS.map(b => <div className="step" key={b.id}><b>{b.no}</b><h4>{b.title}</h4><p>{b.caption}</p></div>)}</div>
            <p className="lead" style={{ marginTop: 28, maxWidth: 'none' }}>Live behaviour: “{DEMO.query}” → answered from {DEMO.passed} verified chunks of {DEMO.scanned.toLocaleString()} scanned, with sources. “{DEMO.rejectQuery}” → <b style={{ color: '#fff' }}>{DEMO.rejectAnswer}</b> {DEMO.rejectNote}</p>
          </div></Reveal>

          <div className="cards">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.id} delay={i * 100}><div className="card" onMouseMove={tilt} onMouseLeave={untilt}>
                <div className="projvisual" style={{ background: `linear-gradient(135deg,${COLORS[i + 1]},${COLORS[i + 4]})` }}>{p.title}</div>
                <div className="kicker" style={{ color: COLORS[i + 1] }}>{p.context} · {p.role}</div>
                <h3 style={{ marginTop: 8 }}>{p.title}</h3><p>{p.blurb}</p>
                <div className="chips">{p.tech.map(t => <span key={t} className="chip">{t}</span>)}</div>
              </div></Reveal>
            ))}
          </div>
        </section>

        <section id="experience">
          <Reveal><div className="kicker">Experience</div><h2 className="title">The journey <span className="grad">so far.</span></h2></Reveal>
          <div className="timeline">
            {[...TRAJECTORY].reverse().map(r => (
              <Reveal key={r.id}><div className="titem">
                <span className="per">{r.period}{r.current ? ' · Current' : ''}</span>
                <h3>{r.role}</h3><div className="co">{r.company} · {r.location}</div>
                <p>{r.description}</p>
                {r.tech.length > 0 && <div className="chips">{r.tech.map(t => <span key={t} className="chip">{t}</span>)}</div>}
              </div></Reveal>
            ))}
          </div>

          <Reveal><div className="kicker" style={{ marginTop: 40 }}>How I Work</div><h2 className="title">My process, <span className="grad">5 steps.</span></h2></Reveal>
          <div className="method">
            {METHOD.map((m, i) => <Reveal key={m.id} delay={i * 80}><div className="mstep">
              <div className="no" style={{ color: COLORS[i] }}>{m.id}</div><h3>{m.title}</h3><p>{m.description}</p>
            </div></Reveal>)}
          </div>
        </section>

        <section id="contact">
          <Reveal><div className="kicker">Contact</div><h2 className="title">Let’s build <span className="grad">something great.</span></h2>
          <p className="lead">Open to freelance projects — web apps, APIs, dashboards, and AI/RAG features. Tell me what you’re building and where it hurts.</p></Reveal>
          <div className="contact">
            <Reveal><div className="cinfo">
              <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk'", fontSize: 24, marginTop: 0 }}>Get in touch</h3>
              <div className="crow"><Mail color="#f472b6" /><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></div>
              <div className="crow"><MapPin color="#22d3ee" /> {PROFILE.location} · IST (UTC+5:30)</div>
              <div className="crow"><Briefcase color="#fbbf24" /> Open to freelance projects</div>
              <div className="crow"><Zap color="#34d399" /> Replies within 24 hours</div>
              <div className="socials" style={{ justifyContent: 'flex-start' }}>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              </div>
            </div></Reveal>
            <Reveal delay={120}><form className="form" onSubmit={submit}>
              <input name="name" placeholder="Your name" required />
              <input name="email" type="email" placeholder="Your email" required />
              <textarea name="message" rows={5} placeholder="What are you building, and where does it hurt?" required />
              <button className="btn btn-p" type="submit" disabled={sent === 'sending'} style={{ border: 0, cursor: 'pointer', width: '100%', justifyContent: 'center' }}>
                {sent === 'done' ? <><Check size={19} /> Message Sent!</> : sent === 'sending' ? 'Sending…' : <><Send size={19} /> Send Message</>}
              </button>
              {sent === 'error' && <p style={{ color: '#fb7185' }}>Something went wrong — email me directly at {PROFILE.email}</p>}
            </form></Reveal>
          </div>
        </section>

        <footer>
          <Code2 color="#a78bfa" style={{ margin: '0 auto 14px' }} />
          <div style={{ color: '#fff', fontWeight: 700, fontSize: 18 }}>Prakash Mansuriya</div>
          <p>Full-Stack Developer · Laravel · React · Node · AI/RAG · Rajkot, India</p>
          <a href="#home" style={{ color: '#f472b6', fontWeight: 700, textDecoration: 'none' }}>Back to top <ArrowUpRight size={15} style={{ verticalAlign: -2 }} /></a>
        </footer>
      </main>
    </>
  );
}
