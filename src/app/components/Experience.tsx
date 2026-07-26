import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';

interface Role {
  role: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  problem: string;
  solution: string;
  impact: string;
  technologies: string[];
}

const experiences: Role[] = [
  {
    role: 'Software Engineer',
    company: 'Artisans Commerce Cloud',
    period: 'Apr 2025 — Present',
    location: 'Rajkot, India',
    current: true,
    problem:
      'Business users can\'t find knowledge scattered across an enterprise platform, and the admin experience had aged badly.',
    solution:
      'Led a UI/UX modernization in React, TypeScript and Tailwind, and built the semantic search and retrieval pipeline behind an in-product RAG assistant.',
    impact:
      'A cohesive dark-mode design system now in place across the admin surface, and a retrieval pipeline that only answers when it is grounded. The assistant is still in development — built with product, design and engineering.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'NestJS', 'PostgreSQL', 'pgvector', 'LLM APIs'],
  },
  {
    role: 'Web Developer',
    company: '7Technosoft Solutions',
    period: 'Nov 2024 — Apr 2025 · 6 mo',
    location: 'Rajkot, India · On-site',
    problem:
      'An e-commerce store needed dependable third-party integrations and accurate inventory; a Student Help Desk needed to connect students with administrators.',
    solution:
      'Built secure RESTful APIs, optimized MySQL queries, wired up third-party integrations, and added JS/jQuery/AJAX front-end enhancements.',
    impact:
      'Smoother inventory management and a working help-desk admin panel bridging students and staff.',
    technologies: ['Bootstrap', 'Tailwind CSS', 'MySQL', 'REST APIs', 'jQuery/AJAX'],
  },
  {
    role: 'Web Developer',
    company: 'Encircle Technologies Pvt. Ltd.',
    period: 'Apr 2024 — Nov 2024 · 8 mo',
    location: 'Rajkot, India · On-site',
    problem:
      'A live Laravel rental-property platform needed ongoing stability and features, while an internal HRMS needed new capabilities.',
    solution:
      'Maintained and enhanced the Laravel platform, and built HRMS features plus API integrations on a Node.js and React stack.',
    impact:
      'Kept a production product healthy while shipping improvements, and extended an internal tool the team leaned on daily.',
    technologies: ['Laravel', 'Node.js', 'React', 'Bootstrap', 'Tailwind CSS', 'MySQL'],
  },
  {
    role: 'Web Developer',
    company: 'thirstyDevs infotech',
    period: 'Jul 2022 — Apr 2024 · 1 yr 10 mo',
    location: 'Rajkot, India',
    problem: 'Clients needed complete web applications built and shipped — usually with me as the only developer.',
    solution:
      'Independently built three apps end-to-end: an event platform with a mobile API, PopSugar (a social app), and BlogPilot (AI content generation).',
    impact:
      'Delivered 3 production apps single-handedly, owning each from database schema to deployment. This is where I learned how to actually ship.',
    technologies: ['Laravel', 'MySQL', 'Bootstrap', 'jQuery', 'AJAX'],
  },
];

function Row({ label, text, accent }: { label: string; text: string; accent: string }) {
  return (
    <div className="grid grid-cols-[76px_1fr] gap-3">
      <span className={`font-mono text-[10px] uppercase tracking-widest pt-0.5 ${accent}`}>{label}</span>
      <p className="text-sm text-fg-muted leading-relaxed">{text}</p>
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-28 px-6 bg-ink border-b border-line"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading index="06" eyebrow="Experience" headingId="experience-heading">
          Where I've worked, and what I actually did there.
        </SectionHeading>

        <div className="relative mt-16 pl-8 md:pl-10">
          {/* Timeline rail */}
          <div className="absolute left-[7px] md:left-[9px] top-2 bottom-2 w-px bg-line-strong" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-10 last:mb-0"
            >
              {/* Node */}
              <span
                className={`absolute -left-8 md:-left-10 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-ink ${
                  exp.current ? 'bg-signal' : 'bg-accent'
                }`}
              >
                {exp.current && (
                  <span className="absolute inset-0 rounded-full bg-signal animate-ping opacity-60" />
                )}
              </span>

              <div className="rounded-2xl border border-line bg-surface/40 p-6 md:p-7 hover:border-line-strong transition-colors duration-300">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-1">
                  <h3 className="font-display font-semibold text-lg text-fg">
                    {exp.role} <span className="text-fg-dim font-normal">· {exp.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-accent">{exp.period}</span>
                </div>
                <p className="text-xs text-fg-dim mb-5">{exp.location}</p>

                <div className="space-y-3.5 mb-6">
                  <Row label="Problem" text={exp.problem} accent="text-amber-300/70" />
                  <Row label="Solution" text={exp.solution} accent="text-accent" />
                  <Row label="Impact" text={exp.impact} accent="text-signal/80" />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((t) => (
                    <span key={t} className="px-2.5 py-0.5 rounded border border-line text-[11px] text-fg-dim font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
