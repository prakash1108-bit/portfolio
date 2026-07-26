import { motion } from 'motion/react';
import { Lock, ArrowRight, Lightbulb, AlertTriangle } from 'lucide-react';
import SectionHeading from './SectionHeading';

/** The RAG pipeline behind the featured project, drawn as a tiny diagram. */
function ArchitecturePreview() {
  const nodes = ['User question', 'Embed (OpenAI)', 'pgvector search', 'Threshold gate', 'LLM answer'];
  return (
    <div className="rounded-xl border border-line bg-[#0c0c0f] overflow-hidden">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-line">
        <span className="w-2.5 h-2.5 rounded-full bg-[#3a3a42]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#3a3a42]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#3a3a42]" />
        <span className="ml-3 font-mono text-[10px] text-fg-dim truncate">ask-the-guide · retrieval flow</span>
      </div>
      <div className="p-6">
        <div className="flex flex-col gap-2">
          {nodes.map((n, i) => (
            <div key={n} className="flex flex-col items-start gap-2">
              <div className="w-full rounded-lg border border-line bg-surface/60 px-4 py-2.5 font-mono text-xs text-fg-muted flex items-center justify-between">
                {n}
                {i === 2 && <span className="text-accent text-[10px]">cosine {'<=>'}</span>}
                {i === 3 && <span className="text-signal text-[10px]">score {'>'} 0.78</span>}
              </div>
              {i < nodes.length - 1 && (
                <span className="ml-4 text-fg-dim">
                  <ArrowRight className="w-3.5 h-3.5 rotate-90" />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const otherProjects = [
  {
    title: 'BlogPilot',
    company: 'thirstyDevs infotech',
    blurb: 'A blogging platform with AI-assisted content generation — owned end-to-end from schema to deploy.',
    lesson: 'Where AI-generated drafts help vs. where they get in a writer\'s way.',
    tech: ['Laravel', 'MySQL', 'AI Content Gen', 'Bootstrap'],
  },
  {
    title: 'PopSugar',
    company: 'thirstyDevs infotech',
    blurb: 'A Facebook-style social app: feed, profiles, and AJAX-driven interactions that feel real-time.',
    lesson: 'Making a page feel instant without a real-time backend.',
    tech: ['Laravel', 'MySQL', 'jQuery', 'AJAX'],
  },
  {
    title: 'Event Management Platform',
    company: 'thirstyDevs infotech',
    blurb: 'Event creation, scheduling, and attendee management with a REST API for a companion mobile app.',
    lesson: 'Designing an API that a mobile client I\'d never see could rely on.',
    tech: ['Laravel', 'MySQL', 'REST APIs', 'Bootstrap'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 bg-ink">
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="04" eyebrow="Selected work">
          A few things I've shipped.
        </SectionHeading>
        <p className="text-fg-muted mt-4 max-w-2xl">
          Production work — full-stack architecture, AI integration, and systems built to
          survive real users. Some are under NDA, so I'll tell you how they work instead.
        </p>

        {/* ── Featured ── */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 rounded-2xl border border-line bg-surface/40 overflow-hidden"
        >
          <div className="grid lg:grid-cols-2">
            {/* Left: story */}
            <div className="p-8 md:p-10">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
                  Featured
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-line text-fg-dim text-[10px] font-mono uppercase tracking-wide">
                  <Lock size={11} /> Private / client
                </span>
              </div>

              <h3 className="font-display font-bold text-2xl md:text-3xl text-fg leading-tight">
                Enterprise AI Knowledge Platform
              </h3>
              <p className="text-accent text-sm mt-1 mb-4">Artisans Commerce Cloud</p>
              <p className="text-fg-muted leading-relaxed mb-6">
                A full-stack enterprise SaaS for AI-powered knowledge capture and retrieval,
                with a premium dark-mode glassmorphism admin dashboard.
              </p>

              <div className="space-y-4 mb-6">
                <div className="flex gap-3">
                  <AlertTriangle className="w-4 h-4 text-amber-300/80 shrink-0 mt-0.5" />
                  <p className="text-sm text-fg-muted">
                    <span className="text-fg font-medium">The challenge — </span>
                    users couldn't find knowledge buried across the product, and naive keyword
                    search returned noise. An LLM alone would confidently make things up.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Lightbulb className="w-4 h-4 text-signal shrink-0 mt-0.5" />
                  <p className="text-sm text-fg-muted">
                    <span className="text-fg font-medium">What I built — </span>
                    “Ask the Guide,” a RAG chatbot with a pgvector semantic-search pipeline and
                    cosine-distance threshold gating, so it only answers when it's genuinely
                    grounded — and says so when it isn't.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {['React', 'TypeScript', 'Tailwind', 'NestJS', 'PostgreSQL', 'pgvector', 'LLM APIs'].map((t) => (
                  <span key={t} className="px-3 py-1 rounded-md border border-line text-xs text-fg-muted font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: architecture preview */}
            <div className="p-8 md:p-10 lg:border-l border-line bg-ink-2/50 flex items-center">
              <div className="w-full">
                <ArchitecturePreview />
                <p className="text-xs text-fg-dim mt-4 text-center font-mono">
                  retrieval-augmented generation, gated for trust
                </p>
              </div>
            </div>
          </div>
        </motion.article>

        {/* ── Other work ── */}
        <div className="mt-8 grid md:grid-cols-3 gap-5">
          {otherProjects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-2xl border border-line bg-surface/40 p-6 hover:border-line-strong hover:bg-surface/70 transition-colors duration-300 flex flex-col"
            >
              <h3 className="font-display font-semibold text-lg text-fg">{p.title}</h3>
              <p className="text-xs text-fg-dim mb-3">{p.company}</p>
              <p className="text-sm text-fg-muted leading-relaxed mb-4">{p.blurb}</p>
              <p className="text-xs text-fg-muted/90 mb-5 flex gap-2">
                <Lightbulb className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                <span><span className="text-fg-dim">Took away: </span>{p.lesson}</span>
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded border border-line text-[11px] text-fg-dim font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
