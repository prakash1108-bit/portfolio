import { motion } from 'motion/react';
import { ExternalLink, Github, Zap, Database, Brain } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Laravel RAG System',
      description: 'Advanced semantic search engine powered by embeddings and vector database for intelligent document retrieval.',
      tech: ['Laravel', 'Qdrant', 'AI Embeddings', 'REST API'],
      features: [
        'Semantic search using embeddings',
        'Qdrant vector database integration',
        'Markdown document ingestion',
        'Real-time API-based retrieval',
      ],
      icon: <Brain className="w-6 h-6" />,
      gradient: 'from-[#7B2EFF] to-[#9F5BFF]',
      highlight: 'Performance: 98% accuracy, <100ms response time',
    },
    {
      title: 'Multi-Tenant SaaS Platform',
      description: 'Scalable multi-tenant architecture with isolated databases and dynamic tenant provisioning.',
      tech: ['Laravel', 'MySQL', 'Redis', 'Queue Jobs'],
      features: [
        'Dynamic tenant database creation',
        'Role-based access control',
        'Automated billing integration',
        'Real-time analytics dashboard',
      ],
      icon: <Database className="w-6 h-6" />,
      gradient: 'from-[#9F5BFF] to-[#C084FC]',
      highlight: 'Architecture: Handles 10K+ concurrent users',
    },
    {
      title: 'AI-Powered Content API',
      description: 'RESTful API for AI content generation with local model integration and intelligent caching.',
      tech: ['Laravel', 'Local AI', 'Redis Cache', 'OpenAPI'],
      features: [
        'Local AI model integration',
        'Smart response caching',
        'Rate limiting & throttling',
        'Comprehensive API documentation',
      ],
      icon: <Zap className="w-6 h-6" />,
      gradient: 'from-[#C084FC] to-[#B026FF]',
      highlight: 'Optimization: 70% cost reduction via caching',
    },
    {
      title: 'E-Commerce REST API',
      description: 'High-performance e-commerce backend with inventory management and payment processing.',
      tech: ['Laravel', 'MySQL', 'Stripe', 'JWT Auth'],
      features: [
        'Secure payment gateway integration',
        'Real-time inventory tracking',
        'Order management system',
        'Advanced product filtering',
      ],
      icon: <Database className="w-6 h-6" />,
      gradient: 'from-[#B026FF] to-[#7B2EFF]',
      highlight: 'Scale: Processing 5K+ orders daily',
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
            A showcase of production-ready applications demonstrating expertise in backend architecture, AI integration, and scalable system design.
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
                  <div className="flex gap-2">
                    <button className="p-2 text-[#A59BB5] hover:text-[#C084FC] transition-colors">
                      <Github size={20} />
                    </button>
                    <button className="p-2 text-[#A59BB5] hover:text-[#C084FC] transition-colors">
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>

                <h3 className="text-2xl text-[#F5F3FF] mb-3">{project.title}</h3>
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

                <div className="mb-4 p-3 bg-[#05010A]/60 rounded-lg border border-[#7B2EFF]/10">
                  <p className="text-[#D8C7FF] text-sm">
                    <span className="text-[#7B2EFF]">⚡</span> {project.highlight}
                  </p>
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

                <button className="mt-6 w-full py-3 bg-gradient-to-r from-[#7B2EFF]/10 to-[#B026FF]/10 border border-[#7B2EFF]/30 text-[#D8C7FF] rounded-lg hover:from-[#7B2EFF]/20 hover:to-[#B026FF]/20 transition-all duration-300 group-hover:border-[#7B2EFF]/50 group-hover:text-[#F5F3FF]">
                  View Details →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
