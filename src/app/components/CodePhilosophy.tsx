import { motion } from 'motion/react';
import { BookOpen, Sparkles, Target, TrendingUp } from 'lucide-react';

export default function CodePhilosophy() {
  const principles = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: 'Laravel Best Practices',
      description: 'Following official documentation and community standards for maintainable, idiomatic code',
      gradient: 'from-[#7B2EFF] to-[#9F5BFF]',
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Clean & Scalable',
      description: 'Writing code that\'s easy to understand, test, and extend without unnecessary complexity',
      gradient: 'from-[#9F5BFF] to-[#C084FC]',
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Performance First',
      description: 'Optimizing database queries, caching strategies, and API responses for maximum efficiency',
      gradient: 'from-[#C084FC] to-[#B026FF]',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Continuous Learning',
      description: 'Staying updated with latest Laravel features and modern development practices',
      gradient: 'from-[#B026FF] to-[#7B2EFF]',
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-[#0B0215] to-[#140028] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <pre className="text-[#7B2EFF] text-xs">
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
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#7B2EFF] to-[#B026FF] bg-clip-text text-transparent">
            Code Philosophy
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#7B2EFF] to-[#B026FF] mx-auto mb-6"></div>
          <p className="text-xl text-[#D8C7FF] max-w-3xl mx-auto mb-4">
            "I believe in writing <span className="text-[#7B2EFF]">clean</span>, <span className="text-[#9F5BFF]">maintainable</span>, and <span className="text-[#C084FC]">scalable</span> Laravel code."
          </p>
          <p className="text-[#A59BB5] max-w-2xl mx-auto">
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
              className="group bg-gradient-to-br from-[#05010A] to-[#0B0215] p-6 rounded-xl border border-[#7B2EFF]/20 hover:border-[#7B2EFF]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#7B2EFF]/20"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${principle.gradient} text-white group-hover:scale-110 transition-transform duration-300`}>
                  {principle.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl text-[#F5F3FF] mb-2">{principle.title}</h3>
                  <p className="text-[#A59BB5]">{principle.description}</p>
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
          className="mt-12 p-8 bg-gradient-to-br from-[#05010A] to-[#0B0215] rounded-xl border border-[#7B2EFF]/30 hover:border-[#7B2EFF]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#7B2EFF]/20"
        >
          <div className="flex items-start gap-4">
            <div className="text-6xl">💡</div>
            <div className="flex-1">
              <h3 className="text-2xl text-[#F5F3FF] mb-4">My Development Mantra</h3>
              <div className="space-y-3 text-[#A59BB5]">
                <p className="flex items-start gap-2">
                  <span className="text-[#7B2EFF] mt-1">▸</span>
                  <span>Use Laravel's official documentation as the source of truth</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#7B2EFF] mt-1">▸</span>
                  <span>Optimize logic and reduce unnecessary complexity</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#7B2EFF] mt-1">▸</span>
                  <span>Write code that future developers (including myself) will thank me for</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#7B2EFF] mt-1">▸</span>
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
