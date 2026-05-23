import { motion } from 'motion/react';
import { Briefcase, Code, Rocket } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      icon: <Briefcase className="w-5 h-5" />,
      role: 'Senior Laravel Developer',
      company: 'Tech Solutions Inc.',
      period: '2024 - Present',
      responsibilities: [
        'Architected and deployed AI-powered RAG system using Laravel and Qdrant vector database',
        'Led development of multi-tenant SaaS platform serving 10K+ concurrent users',
        'Optimized API response times by 60% through intelligent caching strategies',
        'Mentored junior developers on Laravel best practices and clean code principles',
      ],
      technologies: ['Laravel', 'Qdrant', 'MySQL', 'Redis', 'AI Integration'],
      impact: 'Reduced infrastructure costs by 40% while improving system performance',
    },
    {
      icon: <Code className="w-5 h-5" />,
      role: 'Laravel Developer',
      company: 'Digital Innovations Ltd.',
      period: '2023 - 2024',
      responsibilities: [
        'Developed scalable REST APIs for e-commerce platform handling 5K+ daily orders',
        'Implemented secure payment gateway integrations with Stripe and PayPal',
        'Built real-time inventory management system with event-driven architecture',
        'Collaborated with frontend team to design efficient API contracts',
      ],
      technologies: ['Laravel', 'MySQL', 'Payment APIs', 'Queue Jobs', 'WebSockets'],
      impact: 'Achieved 99.9% API uptime and <100ms average response time',
    },
    {
      icon: <Rocket className="w-5 h-5" />,
      role: 'Backend Developer',
      company: 'StartupHub',
      period: '2022 - 2023',
      responsibilities: [
        'Built MVP for SaaS application from ground up using Laravel',
        'Designed database schema and implemented efficient query optimization',
        'Created comprehensive API documentation using OpenAPI specification',
        'Integrated third-party services and AI APIs for content generation',
      ],
      technologies: ['Laravel', 'MySQL', 'REST APIs', 'Docker', 'CI/CD'],
      impact: 'Delivered MVP 2 weeks ahead of schedule, securing seed funding',
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-[#05010A]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#7B2EFF] to-[#B026FF] bg-clip-text text-transparent">
            Experience Timeline
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#7B2EFF] to-[#B026FF] mx-auto"></div>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#7B2EFF] via-[#B026FF] to-[#7B2EFF]"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative mb-12 ${index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'}`}
            >
              <div className={`flex items-center gap-4 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="flex-1">
                  <div className="bg-gradient-to-br from-[#0B0215] to-[#140028] p-6 rounded-xl border border-[#7B2EFF]/20 hover:border-[#7B2EFF]/50 transition-all duration-300 group hover:shadow-lg hover:shadow-[#7B2EFF]/20">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl text-[#F5F3FF] mb-1">{exp.role}</h3>
                        <p className="text-[#C084FC]">{exp.company}</p>
                      </div>
                      <div className="flex items-center gap-2 text-[#A59BB5] text-sm bg-[#05010A]/60 px-3 py-1 rounded-full border border-[#7B2EFF]/10">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${index % 2 === 0 ? 'from-[#7B2EFF] to-[#9F5BFF]' : 'from-[#9F5BFF] to-[#C084FC]'} text-white`}>
                          {exp.icon}
                        </div>
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-[#A59BB5] text-sm mb-2">Key Responsibilities:</h4>
                      <ul className="space-y-2">
                        {exp.responsibilities.map((resp, idx) => (
                          <li key={idx} className="text-[#A59BB5] text-sm flex items-start gap-2">
                            <span className="text-[#7B2EFF] mt-1">▸</span>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-4 p-3 bg-[#05010A]/60 rounded-lg border border-[#7B2EFF]/10">
                      <p className="text-[#D8C7FF] text-sm">
                        <span className="text-[#7B2EFF]">💡 Impact:</span> {exp.impact}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-[#05010A]/60 text-[#C084FC] text-xs rounded-full border border-[#7B2EFF]/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute left-0 md:left-1/2 top-8 w-4 h-4 bg-gradient-to-br from-[#7B2EFF] to-[#B026FF] rounded-full transform -translate-x-1/2 border-4 border-[#05010A]"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
