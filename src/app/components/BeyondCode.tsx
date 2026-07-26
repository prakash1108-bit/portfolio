import { motion } from 'motion/react';
import { Terminal, FlaskConical, Compass, CheckCircle2, CircleDot, Circle } from 'lucide-react';
import SectionHeading from './SectionHeading';

const roadmap = [
  { label: 'RAG pipelines with pgvector & Qdrant', state: 'done' as const },
  { label: 'Evals — measuring answer quality, not vibes', state: 'doing' as const },
  { label: 'Agentic workflows & tool-calling', state: 'doing' as const },
  { label: 'Fine-tuning small models for retrieval', state: 'next' as const },
];

const experiments = [
  'Local LLMs with Ollama',
  'Streaming responses over SSE',
  'Hybrid search (keyword + vector)',
  'Prompt caching to cut token cost',
];

const setup = [
  { k: 'Editor', v: 'VS Code, Dracula-ish, ligatures on' },
  { k: 'Terminal', v: 'zsh + a tmux habit I can\'t quit' },
  { k: 'Machine', v: 'Docker for everything, no exceptions' },
  { k: 'Fuel', v: 'Chai. Always chai.' },
];

const stateIcon = {
  done: <CheckCircle2 className="w-4 h-4 text-signal" />,
  doing: <CircleDot className="w-4 h-4 text-accent" />,
  next: <Circle className="w-4 h-4 text-fg-dim" />,
};

const card =
  'rounded-2xl border border-line bg-surface/50 p-6 hover:border-line-strong transition-colors duration-300';

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function BeyondCode() {
  return (
    <section id="craft" aria-labelledby="craft-heading" className="py-28 px-6 bg-ink">
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="02" eyebrow="How I work" headingId="craft-heading">
          The stuff a résumé leaves out.
        </SectionHeading>

        {/* Bento grid — intentionally uneven */}
        <div className="grid md:grid-cols-3 gap-5 mt-14">
          {/* Learning roadmap — tall, spans two rows on desktop */}
          <Reveal className={`${card} md:col-span-2`}>
            <div className="flex items-center gap-2 mb-5">
              <Compass className="w-4 h-4 text-accent" />
              <h3 className="font-display font-semibold text-fg">What I'm learning right now</h3>
            </div>
            <ul className="space-y-3">
              {roadmap.map((r) => (
                <li key={r.label} className="flex items-center gap-3">
                  {stateIcon[r.state]}
                  <span className={r.state === 'next' ? 'text-fg-dim' : 'text-fg-muted'}>
                    {r.label}
                  </span>
                  {r.state === 'doing' && (
                    <span className="ml-auto font-mono text-[10px] uppercase tracking-widest text-accent/80">
                      in progress
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Experiments */}
          <Reveal delay={0.05} className={card}>
            <div className="flex items-center gap-2 mb-5">
              <FlaskConical className="w-4 h-4 text-accent" />
              <h3 className="font-display font-semibold text-fg">Currently tinkering with</h3>
            </div>
            <ul className="space-y-2.5">
              {experiments.map((e) => (
                <li key={e} className="flex items-start gap-2 text-sm text-fg-muted">
                  <span className="text-accent mt-1.5 block w-1 h-1 rounded-full bg-accent shrink-0" />
                  {e}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Setup */}
          <Reveal delay={0.1} className={card}>
            <div className="flex items-center gap-2 mb-5">
              <Terminal className="w-4 h-4 text-accent" />
              <h3 className="font-display font-semibold text-fg">My setup</h3>
            </div>
            <dl className="space-y-3">
              {setup.map((s) => (
                <div key={s.k} className="flex flex-col">
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-fg-dim">{s.k}</dt>
                  <dd className="text-sm text-fg-muted">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Principles — wide */}
          <Reveal delay={0.05} className={`${card} md:col-span-2`}>
            <h3 className="font-display font-semibold text-fg mb-5">A few things I hold to</h3>
            <div className="grid sm:grid-cols-3 gap-5">
              {[
                { n: '01', t: 'Boring is a feature', d: 'The obvious solution that works beats the clever one that impresses.' },
                { n: '02', t: 'Read the docs, twice', d: 'Most bugs are answered in the framework\'s own manual.' },
                { n: '03', t: 'Ship, then refine', d: 'Working code in front of a user teaches more than a perfect plan.' },
              ].map((p) => (
                <div key={p.n}>
                  <span className="font-mono text-xs text-accent">{p.n}</span>
                  <h4 className="text-sm font-medium text-fg mt-1 mb-1">{p.t}</h4>
                  <p className="text-xs text-fg-dim leading-relaxed">{p.d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
