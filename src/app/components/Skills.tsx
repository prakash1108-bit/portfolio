import { motion } from 'motion/react';
import { Code, Database, Brain, Wrench, Layout } from 'lucide-react';

type Tier = 'Expert' | 'Proficient' | 'Familiar';

const tierStyles: Record<Tier, string> = {
  Expert: 'text-[#C084FC] border-[#7B2EFF]/40 bg-[#7B2EFF]/10',
  Proficient: 'text-[#D8C7FF] border-[#7B2EFF]/20 bg-[#05010A]/40',
  Familiar: 'text-[#A59BB5] border-[#7B2EFF]/10 bg-[#05010A]/40',
};

export default function Skills() {
  const skillCategories = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Backend',
      color: 'from-[#7B2EFF] to-[#9F5BFF]',
      skills: [
        { name: 'Laravel', tier: 'Expert' as Tier },
        { name: 'PHP', tier: 'Expert' as Tier },
        { name: 'NestJS', tier: 'Proficient' as Tier },
        { name: 'Node.js', tier: 'Proficient' as Tier },
        { name: 'REST APIs', tier: 'Expert' as Tier },
      ],
    },
    {
      icon: <Layout className="w-8 h-8" />,
      title: 'Frontend',
      color: 'from-[#9F5BFF] to-[#C084FC]',
      skills: [
        { name: 'React', tier: 'Proficient' as Tier },
        { name: 'TypeScript', tier: 'Proficient' as Tier },
        { name: 'Tailwind CSS', tier: 'Proficient' as Tier },
      ],
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: 'Database',
      color: 'from-[#C084FC] to-[#B026FF]',
      skills: [
        { name: 'MySQL', tier: 'Expert' as Tier },
        { name: 'PostgreSQL', tier: 'Proficient' as Tier },
        { name: 'pgvector', tier: 'Proficient' as Tier },
        { name: 'Qdrant (Vector DB)', tier: 'Proficient' as Tier },
      ],
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI Integration',
      color: 'from-[#B026FF] to-[#7B2EFF]',
      skills: [
        { name: 'RAG Systems', tier: 'Proficient' as Tier },
        { name: 'Embeddings', tier: 'Proficient' as Tier },
        { name: 'Semantic Search', tier: 'Proficient' as Tier },
        { name: 'LLM APIs (OpenAI)', tier: 'Proficient' as Tier },
      ],
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Tools',
      color: 'from-[#7B2EFF] to-[#C084FC]',
      skills: [
        { name: 'Git', tier: 'Expert' as Tier },
        { name: 'Docker', tier: 'Familiar' as Tier },
        { name: 'Postman', tier: 'Proficient' as Tier },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-[#05010A]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#7B2EFF] to-[#B026FF] bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#7B2EFF] to-[#B026FF] mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="bg-gradient-to-br from-[#0B0215] to-[#140028] p-6 rounded-xl border border-[#7B2EFF]/20 hover:border-[#7B2EFF]/50 transition-all duration-300 group hover:shadow-lg hover:shadow-[#7B2EFF]/20"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`text-white p-3 rounded-lg bg-gradient-to-br ${category.color}`}>
                  {category.icon}
                </div>
                <h3 className="text-2xl text-[#F5F3FF]">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`px-4 py-2 rounded-lg border text-sm flex items-center gap-2 ${tierStyles[skill.tier]}`}
                  >
                    {skill.name}
                    <span className="text-[10px] font-mono uppercase tracking-wider opacity-60">
                      {skill.tier}
                    </span>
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
