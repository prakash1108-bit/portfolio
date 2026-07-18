import { motion } from 'motion/react';
import { Briefcase, Code, Rocket, Layers } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      icon: <Briefcase className="w-5 h-5" />,
      role: 'Software Engineer',
      company: 'Artisans Commerce Cloud',
      period: 'Apr 2025 - Present',
      location: 'Rajkot, Gujarat, India',
      responsibilities: [
        'Contribute to an enterprise knowledge management platform serving business users',
        'Led UI/UX modernization initiatives using React, TypeScript, and Tailwind CSS',
        'Implemented AI-powered capabilities including semantic search and intelligent knowledge retrieval',
        'Collaborate across product, design, and engineering teams to deliver scalable features',
      ],
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'NestJS', 'PostgreSQL', 'pgvector', 'LLM APIs'],
    },
    {
      icon: <Code className="w-5 h-5" />,
      role: 'Web Developer',
      company: '7Technosoft Solutions',
      period: 'Nov 2024 - Apr 2025 · 6 mo',
      location: 'Rajkot, Gujarat, India · On-site',
      responsibilities: [
        'Contributed to an e-commerce store: third-party API integrations and inventory management improvements',
        'Contributed to a Student Help Desk admin panel connecting students and administrators via APIs',
        'Optimized MySQL queries and implemented secure RESTful APIs',
        'Built JS/jQuery/AJAX front-end enhancements',
      ],
      technologies: ['Bootstrap', 'Tailwind CSS', 'MySQL', 'REST APIs', 'jQuery/AJAX'],
    },
    {
      icon: <Rocket className="w-5 h-5" />,
      role: 'Web Developer',
      company: 'Encircle Technologies Private Limited',
      period: 'Apr 2024 - Nov 2024 · 8 mo',
      location: 'Rajkot, Gujarat, India · On-site',
      responsibilities: [
        'Maintained and enhanced a Laravel-based rental property management platform: bug fixes, feature updates, ongoing improvements',
        'Collaborated on an internal HRMS system built with Node.js and React: feature development and API integrations',
      ],
      technologies: ['Laravel', 'Node.js', 'React', 'Bootstrap', 'Tailwind CSS', 'MySQL'],
    },
    {
      icon: <Layers className="w-5 h-5" />,
      role: 'Web Developer',
      company: 'thirstyDevs infotech',
      period: 'Jul 2022 - Apr 2024 · 1 yr 10 mo',
      location: 'Rajkot, Gujarat, India',
      responsibilities: [
        'Independently built and shipped 3 client web apps end-to-end: an event management platform with mobile API integration, a Facebook-clone social app ("PopSugar"), and BlogPilot (a blogging platform with AI-powered content generation)',
        'Owned each project end-to-end using Laravel, Tailwind/Bootstrap, JavaScript, jQuery, and AJAX',
      ],
      technologies: ['Laravel', 'MySQL', 'Bootstrap', 'jQuery', 'AJAX'],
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
                    <div className="flex items-start justify-between mb-4 gap-3">
                      <div>
                        <h3 className="text-xl text-[#F5F3FF] mb-1">{exp.role}</h3>
                        <p className="text-[#C084FC]">{exp.company}</p>
                        <p className="text-[#A59BB5] text-xs mt-1">{exp.location}</p>
                      </div>
                      <div className="flex items-center gap-2 text-[#A59BB5] text-sm bg-[#05010A]/60 px-3 py-1 rounded-full border border-[#7B2EFF]/10 whitespace-nowrap">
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
