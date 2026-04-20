import { motion } from 'motion/react';
import { BookOpen, Sparkles, Target, TrendingUp } from 'lucide-react';

export default function CodePhilosophy() {
  const principles = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: 'Laravel Best Practices',
      description: 'Following official documentation and community standards for maintainable, idiomatic code',
      gradient: 'from-[#22D3EE] to-[#06B6D4]',
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Clean & Scalable',
      description: 'Writing code that\'s easy to understand, test, and extend without unnecessary complexity',
      gradient: 'from-[#8B5CF6] to-[#6366F1]',
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Performance First',
      description: 'Optimizing database queries, caching strategies, and API responses for maximum efficiency',
      gradient: 'from-[#EC4899] to-[#8B5CF6]',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Continuous Learning',
      description: 'Staying updated with latest Laravel features and modern development practices',
      gradient: 'from-[#10B981] to-[#22D3EE]',
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-[#1E293B] to-[#0F172A] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <pre className="text-[#22D3EE] text-xs">
          {`
class Developer extends Artisan {
    protected $principles = [
        'clean' => true,
        'scalable' => true,
        'documented' => true
    ];

    public function code() {
        return $this->think()
            ->plan()
            ->implement()
            ->test()
            ->refactor();
    }
}
          `.repeat(10)}
        </pre>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
            Code Philosophy
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] mx-auto mb-6"></div>
          <p className="text-xl text-[#E2E8F0] max-w-3xl mx-auto mb-4">
            "I believe in writing <span className="text-[#22D3EE]">clean</span>, <span className="text-[#8B5CF6]">maintainable</span>, and <span className="text-[#EC4899]">scalable</span> Laravel code."
          </p>
          <p className="text-[#94A3B8] max-w-2xl mx-auto">
            My approach to development is rooted in simplicity, efficiency, and adherence to proven patterns.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {principles.map((principle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-gradient-to-br from-[#1E293B] to-[#0F172A] p-6 rounded-xl border border-[#22D3EE]/20 hover:border-[#22D3EE]/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${principle.gradient} text-white group-hover:scale-110 transition-transform duration-300`}>
                  {principle.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl text-[#E2E8F0] mb-2">{principle.title}</h3>
                  <p className="text-[#94A3B8]">{principle.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 p-8 bg-gradient-to-br from-[#1E293B] to-[#0F172A] rounded-xl border border-[#22D3EE]/30"
        >
          <div className="flex items-start gap-4">
            <div className="text-6xl">💡</div>
            <div className="flex-1">
              <h3 className="text-2xl text-[#E2E8F0] mb-4">My Development Mantra</h3>
              <div className="space-y-3 text-[#94A3B8]">
                <p className="flex items-start gap-2">
                  <span className="text-[#22D3EE] mt-1">▸</span>
                  <span>Use Laravel's official documentation as the source of truth</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#22D3EE] mt-1">▸</span>
                  <span>Optimize logic and reduce unnecessary complexity</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#22D3EE] mt-1">▸</span>
                  <span>Write code that future developers (including myself) will thank me for</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#22D3EE] mt-1">▸</span>
                  <span>Test thoroughly, deploy confidently, iterate continuously</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
