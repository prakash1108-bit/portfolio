import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';

/**
 * Strengths, stated as evidence rather than adjectives. Every line here has to
 * be defensible in an interview — if a claim can't point back to something in
 * the Experience or Case study sections, it doesn't belong on the page.
 * Deliberately not framed as a sales pitch: Prakash isn't job hunting, so this
 * reads as "here's how I work" rather than "here's why you should hire me".
 */
const strengths = [
  {
    n: '01',
    title: 'I ship the whole thing',
    body: 'Schema, API, front end, deploy. At thirstyDevs I was often the only developer on a project, which means nobody was downstream to catch what I missed.',
  },
  {
    n: '02',
    title: 'I default to the backend',
    body: 'Data models and query plans are where the expensive mistakes live. I would rather spend a day on the schema than a quarter working around it.',
  },
  {
    n: '03',
    title: 'I know where AI actually helps',
    body: 'A year of building retrieval in production, including the part where you tell a stakeholder that the model should refuse to answer. I can tell you when RAG is the wrong tool.',
  },
  {
    n: '04',
    title: 'I hand things over cleanly',
    body: "Typed contracts, boring names, and code the next person can read without me in the room. Most of my work has been on systems someone else maintained afterwards.",
  },
  {
    n: '05',
    title: 'I pick up stacks quickly',
    body: 'Laravel to NestJS, MySQL to Postgres and pgvector — each time on a live project with a deadline, not a tutorial.',
  },
  {
    n: '06',
    title: 'I tell you when I am stuck',
    body: "Early, with what I have tried. The expensive version of not knowing something is the week spent hiding it.",
  },
];

export default function WhyMe() {
  return (
    <section
      id="why-me"
      aria-labelledby="why-me-heading"
      className="py-28 px-6 bg-ink"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="08" eyebrow="Strengths" headingId="why-me-heading">
          What I'm like to build with.
        </SectionHeading>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {strengths.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-line bg-surface/40 p-6 hover:border-line-strong hover:bg-surface/70 transition-colors duration-300"
            >
              <span aria-hidden="true" className="font-mono text-xs text-accent">
                {s.n}
              </span>
              <h3 className="font-display font-semibold text-fg mt-2 mb-2">{s.title}</h3>
              <p className="text-sm text-fg-muted leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
