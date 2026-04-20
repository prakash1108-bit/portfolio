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
      gradient: 'from-[#22D3EE] to-[#8B5CF6]',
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
      gradient: 'from-[#8B5CF6] to-[#EC4899]',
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
      gradient: 'from-[#EC4899] to-[#F59E0B]',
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
      gradient: 'from-[#10B981] to-[#22D3EE]',
      highlight: 'Scale: Processing 5K+ orders daily',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-gradient-to-b from-[#1E293B] to-[#0F172A]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] mx-auto mb-4"></div>
          <p className="text-[#94A3B8] max-w-2xl mx-auto">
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
              className="group relative bg-gradient-to-br from-[#1E293B] to-[#0F172A] rounded-xl border border-[#22D3EE]/20 hover:border-[#22D3EE]/50 transition-all duration-300 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

              <div className="relative p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${project.gradient} text-white`}>
                    {project.icon}
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 text-[#94A3B8] hover:text-[#22D3EE] transition-colors">
                      <Github size={20} />
                    </button>
                    <button className="p-2 text-[#94A3B8] hover:text-[#22D3EE] transition-colors">
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>

                <h3 className="text-2xl text-[#E2E8F0] mb-3">{project.title}</h3>
                <p className="text-[#94A3B8] mb-4 leading-relaxed">{project.description}</p>

                <div className="mb-4">
                  <h4 className="text-[#22D3EE] text-sm mb-2">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="text-[#94A3B8] text-sm flex items-start gap-2">
                        <span className="text-[#22D3EE] mt-1">▸</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4 p-3 bg-[#0F172A]/50 rounded-lg border border-[#22D3EE]/10">
                  <p className="text-[#22D3EE] text-sm">
                    <span className="text-[#94A3B8]">⚡</span> {project.highlight}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-[#0F172A]/50 text-[#22D3EE] text-sm rounded-full border border-[#22D3EE]/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button className="mt-6 w-full py-3 bg-gradient-to-r from-[#22D3EE]/10 to-[#8B5CF6]/10 border border-[#22D3EE]/30 text-[#22D3EE] rounded-lg hover:from-[#22D3EE]/20 hover:to-[#8B5CF6]/20 transition-all duration-300 group-hover:border-[#22D3EE]/50">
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
