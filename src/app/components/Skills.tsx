import { motion } from 'motion/react';
import { Code, Database, Brain, Wrench } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Backend',
      color: 'from-[#22D3EE] to-[#06B6D4]',
      skills: [
        { name: 'Laravel', level: 95 },
        { name: 'PHP', level: 90 },
        { name: 'REST APIs', level: 92 },
      ],
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: 'Database',
      color: 'from-[#8B5CF6] to-[#6366F1]',
      skills: [
        { name: 'MySQL', level: 88 },
        { name: 'Qdrant (Vector DB)', level: 85 },
        { name: 'Database Design', level: 87 },
      ],
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI Integration',
      color: 'from-[#EC4899] to-[#8B5CF6]',
      skills: [
        { name: 'Embeddings', level: 82 },
        { name: 'RAG Systems', level: 85 },
        { name: 'Local AI Models', level: 80 },
      ],
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Tools',
      color: 'from-[#10B981] to-[#059669]',
      skills: [
        { name: 'Git', level: 90 },
        { name: 'Postman', level: 88 },
        { name: 'Docker', level: 75 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-[#0F172A]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] p-6 rounded-xl border border-[#22D3EE]/20 hover:border-[#22D3EE]/50 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`text-white p-3 rounded-lg bg-gradient-to-br ${category.color}`}>
                  {category.icon}
                </div>
                <h3 className="text-2xl text-[#E2E8F0]">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-[#E2E8F0]">{skill.name}</span>
                      <span className="text-[#22D3EE]">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-[#1E293B] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.1 }}
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
