import { motion } from 'motion/react';
import { Lock, Sparkles, Users, CalendarClock } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Enterprise AI Knowledge Management Platform',
      subtitle: 'Artisans Commerce Cloud',
      description: 'Full-stack enterprise SaaS platform for AI-powered knowledge capture and retrieval, with a premium dark-mode glassmorphism UI across the admin dashboard.',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'NestJS', 'PostgreSQL', 'pgvector', 'LLM APIs'],
      features: [
        'Led a premium UI/UX modernization initiative: dark-mode glassmorphism design system',
        'Built an in-product AI User Guide — a RAG chatbot ("Ask the Guide")',
        'pgvector-based semantic search pipeline with cosine-distance threshold gating',
      ],
      icon: <Sparkles className="w-6 h-6" />,
      gradient: 'from-[#7B2EFF] to-[#9F5BFF]',
      access: 'private' as const,
    },
    {
      title: 'BlogPilot',
      subtitle: 'thirstyDevs infotech',
      description: 'Blogging platform with AI-powered content generation, built and shipped end-to-end.',
      tech: ['Laravel', 'MySQL', 'AI Content Generation', 'Bootstrap'],
      features: [
        'AI-assisted content generation for blog posts',
        'Full authoring and publishing workflow',
        'Owned end-to-end from schema to deployment',
      ],
      icon: <CalendarClock className="w-6 h-6" />,
      gradient: 'from-[#9F5BFF] to-[#C084FC]',
      access: 'none' as const,
    },
    {
      title: 'PopSugar',
      subtitle: 'thirstyDevs infotech',
      description: 'A Facebook-clone social networking app, built and shipped end-to-end.',
      tech: ['Laravel', 'MySQL', 'jQuery', 'AJAX'],
      features: [
        'Social feed, profiles, and interactions',
        'Real-time-feeling UI with AJAX-driven updates',
        'Owned end-to-end from schema to deployment',
      ],
      icon: <Users className="w-6 h-6" />,
      gradient: 'from-[#C084FC] to-[#B026FF]',
      access: 'none' as const,
    },
    {
      title: 'Event Management Platform',
      subtitle: 'thirstyDevs infotech',
      description: 'Event management platform with mobile API integration, built and shipped end-to-end.',
      tech: ['Laravel', 'MySQL', 'REST APIs', 'Bootstrap'],
      features: [
        'Event creation, scheduling, and attendee management',
        'Mobile API integration for a companion app',
        'Owned end-to-end from schema to deployment',
      ],
      icon: <CalendarClock className="w-6 h-6" />,
      gradient: 'from-[#B026FF] to-[#7B2EFF]',
      access: 'none' as const,
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-gradient-to-b from-[#0B0215] to-[#140028]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#7B2EFF] to-[#B026FF] bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#7B2EFF] to-[#B026FF] mx-auto mb-4"></div>
          <p className="text-[#A59BB5] max-w-2xl mx-auto">
            A showcase of production work demonstrating full-stack architecture, AI integration, and scalable system design.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-gradient-to-br from-[#05010A] to-[#0B0215] rounded-xl border border-[#7B2EFF]/20 hover:border-[#7B2EFF]/50 transition-all duration-300 overflow-hidden hover:shadow-lg hover:shadow-[#7B2EFF]/20"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

              <div className="relative p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${project.gradient} text-white`}>
                    {project.icon}
                  </div>
                  {project.access === 'private' && (
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#7B2EFF]/20 bg-[#05010A]/60 text-[#A59BB5] text-xs font-mono uppercase tracking-wide">
                      <Lock size={12} />
                      Private / Client Project
                    </span>
                  )}
                </div>

                <h3 className="text-2xl text-[#F5F3FF] mb-1">{project.title}</h3>
                <p className="text-[#C084FC] text-sm mb-3">{project.subtitle}</p>
                <p className="text-[#A59BB5] mb-4 leading-relaxed">{project.description}</p>

                <div className="mb-4">
                  <h4 className="text-[#C084FC] text-sm mb-2">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="text-[#A59BB5] text-sm flex items-start gap-2">
                        <span className="text-[#7B2EFF] mt-1">▸</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-[#05010A]/60 text-[#C084FC] text-sm rounded-full border border-[#7B2EFF]/20"
                    >
                      {tech}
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
