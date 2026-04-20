import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Download } from 'lucide-react';

export default function Hero() {
  const [currentSkill, setCurrentSkill] = useState(0);
  const skills = ['Laravel Expert', 'API Architect', 'AI Integration Specialist', 'Backend Engineer'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSkill((prev) => (prev + 1) % skills.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A]">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#22D3EE]/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#8B5CF6]/20 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>
      </div>

      <div className="absolute inset-0 opacity-10">
        <pre className="text-[#22D3EE] text-xs md:text-sm overflow-hidden">
          {`
  <?php
    namespace App\\Http\\Controllers;

    class ArtisanController extends Controller {
        public function craft() {
            return response()->json([
                'developer' => 'Prakash',
                'expertise' => ['Laravel', 'AI', 'APIs'],
                'passion' => 'Clean Code'
            ]);
        }
    }
          `}
        </pre>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[#22D3EE] mb-4 tracking-wider">WELCOME TO MY PORTFOLIO</p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-6 text-[#E2E8F0]">
            Hi, I'm <span className="bg-gradient-to-r from-[#22D3EE] via-[#8B5CF6] to-[#6366F1] bg-clip-text text-transparent font-bold">Prakash</span>
          </h1>

          <div className="h-16 md:h-20 mb-8">
            <motion.h2
              key={currentSkill}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-2xl md:text-4xl text-[#E2E8F0]"
            >
              {skills[currentSkill]}
            </motion.h2>
          </div>

          <p className="text-lg md:text-xl text-[#94A3B8] mb-10 max-w-3xl mx-auto">
            Crafting scalable backend systems & AI-powered applications with clean, optimized Laravel code
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="#projects"
              className="px-8 py-4 bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] text-white rounded-lg hover:shadow-lg hover:shadow-[#22D3EE]/50 transition-all duration-300 transform hover:scale-105"
            >
              View Projects
            </a>
            <button className="px-8 py-4 border-2 border-[#22D3EE] text-[#22D3EE] rounded-lg hover:bg-[#22D3EE]/10 transition-all duration-300 flex items-center justify-center gap-2">
              <Download size={20} />
              Download Resume
            </button>
          </div>

          <div className="flex gap-6 justify-center">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-[#E2E8F0] hover:text-[#22D3EE] transition-colors">
              <Github size={28} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-[#E2E8F0] hover:text-[#22D3EE] transition-colors">
              <Linkedin size={28} />
            </a>
            <a href="mailto:prakash@example.com" className="text-[#E2E8F0] hover:text-[#22D3EE] transition-colors">
              <Mail size={28} />
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#22D3EE] rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-[#22D3EE] rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
