import { motion } from 'motion/react';
import { Code2, Zap, Target } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: '3+ Years Experience',
      description: 'Professional Laravel development',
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
  ];

  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-[#0F172A] to-[#1E293B]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] mx-auto"></div>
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
              <div className="absolute inset-0 bg-gradient-to-br from-[#22D3EE] to-[#8B5CF6] rounded-full blur-2xl opacity-30"></div>
              <div className="relative w-full h-full bg-gradient-to-br from-[#22D3EE]/20 to-[#8B5CF6]/20 rounded-full border-2 border-[#22D3EE]/30 flex items-center justify-center backdrop-blur-sm">
                <div className="w-48 h-48 bg-gradient-to-br from-[#1E293B] to-[#0F172A] rounded-full flex items-center justify-center border border-[#22D3EE]/20">
                  <span className="text-6xl bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">P</span>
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
            <p className="text-[#E2E8F0] text-lg leading-relaxed mb-6">
              I'm a passionate <span className="text-[#22D3EE]">Laravel Developer</span> with over 3 years of experience building robust backend systems and AI-powered applications. My expertise lies in crafting clean, scalable architectures that follow Laravel best practices.
            </p>
            <p className="text-[#94A3B8] leading-relaxed mb-6">
              I specialize in building <span className="text-[#8B5CF6]">REST APIs</span>, implementing <span className="text-[#8B5CF6]">RAG systems</span> with embeddings and vector databases like Qdrant, and integrating AI capabilities into production applications.
            </p>
            <p className="text-[#94A3B8] leading-relaxed">
              My approach is simple: write clean, maintainable code that solves real problems. I believe in leveraging Laravel's official documentation and ecosystem to build solutions that are both elegant and performant.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] p-6 rounded-xl border border-[#22D3EE]/20 hover:border-[#22D3EE]/50 transition-all duration-300 group hover:shadow-lg hover:shadow-[#22D3EE]/20"
            >
              <div className="text-[#22D3EE] mb-4 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-[#E2E8F0] mb-2">{item.title}</h3>
              <p className="text-[#94A3B8] text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
