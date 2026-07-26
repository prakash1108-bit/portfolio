import { motion } from 'motion/react';
import { MapPin, Building2, Clock, Sparkles, GraduationCap, Coffee } from 'lucide-react';
import SectionHeading from './SectionHeading';

export default function About() {
  const facts = [
    { icon: <MapPin className="w-4 h-4" />, label: 'Based in', value: 'Rajkot, Gujarat, India' },
    { icon: <Building2 className="w-4 h-4" />, label: 'Currently', value: 'Software Engineer @ Artisans Commerce Cloud' },
    { icon: <Clock className="w-4 h-4" />, label: 'Experience', value: '4 years, full-stack & AI' },
    { icon: <GraduationCap className="w-4 h-4" />, label: 'Learning', value: 'Agentic RAG & evals' },
    { icon: <Coffee className="w-4 h-4" />, label: 'Fun fact', value: 'I debug best at 1am with chai, not coffee' },
  ];

  const tools = ['Laravel', 'NestJS', 'PostgreSQL', 'pgvector', 'React', 'TypeScript'];

  /* Numbers a recruiter scans for, each one traceable to the timeline below —
     nothing here is rounded up. */
  const signals = [
    { value: '4 yrs', label: 'Writing production code since 2022' },
    { value: '4 teams', label: 'Agency, product and solo client work' },
    { value: '1 yr', label: 'On retrieval and RAG, shipped not sandboxed' },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-28 px-6 bg-ink-2 border-y border-line"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="01" eyebrow="About" headingId="about-heading">
          A short version of how I got here.
        </SectionHeading>

        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-px mt-12 rounded-2xl border border-line bg-line overflow-hidden"
        >
          {signals.map((s) => (
            <div key={s.value} className="bg-surface/50 px-6 py-5">
              <dt className="font-display font-bold text-2xl text-fg">{s.value}</dt>
              <dd className="text-xs text-fg-dim mt-1 leading-relaxed">{s.label}</dd>
            </div>
          ))}
        </motion.dl>

        <div className="grid lg:grid-cols-12 gap-12 mt-14">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6 text-lg text-fg-muted leading-relaxed"
          >
            <p>
              I got into development the way a lot of people do — I wanted to change something
              on a website and had no idea how. That small itch turned into staying up far too
              late figuring out <span className="text-fg">why</span> things worked, not just
              that they did. Years later, that's still the part I love.
            </p>
            <p>
              I gravitated to the <span className="text-fg">backend</span> because that's where
              the real decisions live — data models, the queries that either fly or crawl, the
              quiet reliability of an API that just doesn't break. I spent my first years
              shipping Laravel apps end-to-end for clients, owning everything from the schema to
              the deploy. You learn fast when there's no one else to hand the bug to.
            </p>
            <p>
              <span className="text-fg">Laravel</span> is what made that possible — migrations,
              Eloquent, queues, and documentation that answers the question before you've
              finished asking it. One person can carry a whole application with it, and for
              two years that person was me. <span className="text-fg">React</span> I came to
              sideways, because someone had to build the front end too. I stayed for a less
              romantic reason: typed components make a UI something you can change six months
              later without holding your breath.
            </p>
            <p>
              About a year ago I fell down the <span className="text-fg">AI</span> rabbit hole —
              and unlike a lot of the hype, it stuck. Embeddings, vector search, getting an LLM
              to answer from <em>your</em> data instead of making things up. Building the
              retrieval pipeline behind a production RAG assistant is the most fun I've had
              engineering in years.
            </p>
            <p>
              What keeps me building is simple: software is only good if it makes someone's day
              a little easier. I'd rather ship the boring thing that works than the clever thing
              that impresses other engineers.
            </p>
          </motion.div>

          {/* Quick facts panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-line bg-surface/60 p-6 lg:sticky lg:top-28">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-fg-dim mb-5">
                The quick facts
              </p>
              <dl className="space-y-4">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-start gap-3">
                    <span className="mt-0.5 text-accent">{f.icon}</span>
                    <div>
                      <dt className="text-xs text-fg-dim">{f.label}</dt>
                      <dd className="text-sm text-fg">{f.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="mt-6 pt-6 border-t border-line">
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-fg-dim mb-3">
                  <Sparkles className="w-3 h-3 text-accent" /> Tools I reach for daily
                </p>
                <div className="flex flex-wrap gap-2">
                  {tools.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full border border-line text-xs text-fg-muted font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
