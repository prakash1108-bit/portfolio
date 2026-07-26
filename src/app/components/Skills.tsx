import { motion } from 'motion/react';
import { Server, Layout, Database, Brain, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';

type Tier = 'Expert' | 'Proficient' | 'Familiar';

// Expert = filled, Proficient = outlined, Familiar = dim. Legibility over decoration.
const tierStyles: Record<Tier, string> = {
  Expert: 'bg-accent-soft text-fg border-accent/40',
  Proficient: 'text-fg-muted border-line-strong',
  Familiar: 'text-fg-dim border-line',
};

export default function Skills() {
  const categories = [
    {
      icon: <Server className="w-4 h-4" />,
      title: 'Backend',
      note: 'where I feel most at home',
      skills: [
        { name: 'Laravel', tier: 'Expert' as Tier },
        { name: 'PHP', tier: 'Expert' as Tier },
        { name: 'REST APIs', tier: 'Expert' as Tier },
        { name: 'NestJS', tier: 'Proficient' as Tier },
        { name: 'Node.js', tier: 'Proficient' as Tier },
      ],
    },
    {
      icon: <Brain className="w-4 h-4" />,
      title: 'AI & Retrieval',
      note: 'the year-deep rabbit hole',
      skills: [
        { name: 'RAG Systems', tier: 'Proficient' as Tier },
        { name: 'Embeddings', tier: 'Proficient' as Tier },
        { name: 'Semantic Search', tier: 'Proficient' as Tier },
        { name: 'LLM APIs (OpenAI)', tier: 'Proficient' as Tier },
      ],
    },
    {
      icon: <Database className="w-4 h-4" />,
      title: 'Data',
      note: 'relational and vector',
      skills: [
        { name: 'MySQL', tier: 'Expert' as Tier },
        { name: 'PostgreSQL', tier: 'Proficient' as Tier },
        { name: 'pgvector', tier: 'Proficient' as Tier },
        { name: 'Qdrant', tier: 'Proficient' as Tier },
      ],
    },
    {
      icon: <Layout className="w-4 h-4" />,
      title: 'Frontend',
      note: 'enough to ship the whole thing',
      skills: [
        { name: 'React', tier: 'Proficient' as Tier },
        { name: 'TypeScript', tier: 'Proficient' as Tier },
        { name: 'Tailwind CSS', tier: 'Proficient' as Tier },
      ],
    },
    {
      icon: <Wrench className="w-4 h-4" />,
      title: 'Tooling',
      note: 'the daily drivers',
      skills: [
        { name: 'Git', tier: 'Expert' as Tier },
        { name: 'Postman', tier: 'Proficient' as Tier },
        { name: 'Docker', tier: 'Familiar' as Tier },
      ],
    },
  ];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-28 px-6 bg-ink-2 border-y border-line"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="03" eyebrow="Toolkit" headingId="skills-heading">
          Tech I actually enjoy reaching for.
        </SectionHeading>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 mt-6 mb-12 font-mono text-[11px] text-fg-dim">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded border border-accent/40 bg-accent-soft" /> daily / expert
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded border border-line-strong" /> proficient
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded border border-line" /> familiar
          </span>
        </div>

        <div className="divide-y divide-line">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="grid md:grid-cols-12 gap-4 py-7 items-start"
            >
              <div className="md:col-span-4 flex items-center gap-3">
                <span className="flex items-center justify-center w-9 h-9 rounded-lg border border-line text-accent bg-surface/60">
                  {cat.icon}
                </span>
                <div>
                  <h3 className="text-fg font-display font-semibold">{cat.title}</h3>
                  <p className="text-xs text-fg-dim">{cat.note}</p>
                </div>
              </div>
              <div className="md:col-span-8 flex flex-wrap gap-2.5 md:pt-1.5">
                {cat.skills.map((s) => (
                  <span
                    key={s.name}
                    className={`px-3.5 py-1.5 rounded-lg border text-sm ${tierStyles[s.tier]}`}
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
