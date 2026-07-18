import { motion } from 'motion/react';
import { Code2, Zap, Target, Layers } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: '3+ Years Experience',
      description: 'Full-stack web & SaaS development',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'AI + Backend Integration',
      description: 'RAG systems & vector databases',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Scalable Systems Design',
      description: 'Clean architecture principles',
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: 'Modern Frontend',
      description: 'React, TypeScript & NestJS APIs',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-[#05010A] to-[#0B0215]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#7B2EFF] to-[#B026FF] bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#7B2EFF] to-[#B026FF] mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative w-64 h-64 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-[#7B2EFF] to-[#B026FF] rounded-full blur-2xl opacity-30"></div>
              <div className="relative w-full h-full bg-gradient-to-br from-[#7B2EFF]/20 to-[#B026FF]/20 rounded-full border-2 border-[#7B2EFF]/30 flex items-center justify-center backdrop-blur-sm">
                <div className="w-48 h-48 bg-gradient-to-br from-[#140028] to-[#05010A] rounded-full flex items-center justify-center border border-[#7B2EFF]/20">
                  <span className="text-6xl bg-gradient-to-r from-[#7B2EFF] to-[#B026FF] bg-clip-text text-transparent">P</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#D8C7FF] text-lg leading-relaxed mb-6">
              I'm a <span className="text-[#C084FC]">Full-Stack Software Engineer</span> with 3+ years of experience building scalable web applications, enterprise SaaS products, and AI-powered solutions — from Laravel and NestJS on the backend to React and TypeScript on the front.
            </p>
            <p className="text-[#A59BB5] leading-relaxed mb-6">
              I specialize in building <span className="text-[#C084FC]">REST APIs</span>, implementing <span className="text-[#C084FC]">RAG systems</span> with embeddings and vector databases like PostgreSQL/pgvector and Qdrant, and integrating AI capabilities into production applications.
            </p>
            <p className="text-[#A59BB5] leading-relaxed">
              My approach is simple: write clean, maintainable code that solves real problems. I believe in leveraging each framework's ecosystem and conventions to build solutions that are both elegant and performant.
            </p>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-[#0B0215] to-[#140028] p-6 rounded-xl border border-[#7B2EFF]/20 hover:border-[#7B2EFF]/50 transition-all duration-300 group hover:shadow-lg hover:shadow-[#7B2EFF]/20"
            >
              <div className="text-[#7B2EFF] mb-4 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-[#F5F3FF] mb-2">{item.title}</h3>
              <p className="text-[#A59BB5] text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
