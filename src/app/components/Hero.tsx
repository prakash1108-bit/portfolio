import { useRef } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, FileText, Code2, Cpu, Globe } from 'lucide-react';
import { useMousePosition } from '../hooks/useMousePosition';
import { useTextScramble } from '../hooks/useTextScramble';
import MagneticButton from './MagneticButton';
import FloatingElement from './FloatingElement';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { x, y } = useMousePosition(containerRef);

  const scrambledName = useTextScramble({
    text: 'Prakash',
    delay: 500,
    revealDuration: 1500,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.4,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.215, 0.61, 0.355, 1] as const },
    },
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0F1E]"
    >
      {/* Ambient cursor glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 opacity-40"
        style={{
          background: `radial-gradient(700px at ${x}px ${y}px, rgba(34, 211, 238, 0.12), transparent 80%)`,
        }}
      />

      {/* Subtle grid texture */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(148,163,184,1) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial bg glows */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-[100px]" />
        <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-fuchsia-500/4 rounded-full blur-[90px]" />
      </div>

      {/* Floating background icons */}
      <div className="pointer-events-none hidden lg:block absolute inset-0 z-0">
        <FloatingElement depth={1} className="top-[12%] left-[8%] text-cyan-500/10" floatAmplitude={18}>
          <Code2 size={90} />
        </FloatingElement>
        <FloatingElement depth={3} className="bottom-[15%] right-[7%] text-violet-500/10" floatAmplitude={25}>
          <Cpu size={120} />
        </FloatingElement>
        <FloatingElement depth={2} className="top-[20%] right-[12%] text-fuchsia-500/10" floatAmplitude={12}>
          <Globe size={80} />
        </FloatingElement>
      </div>

      {/* ── MAIN CONTENT — fully centered ── */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Status badge */}
        <motion.div variants={itemVariants} className="flex items-center gap-2 mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
          </span>
          <span className="text-cyan-400 font-mono text-xs tracking-[0.25em] uppercase">
            Available for new projects
          </span>
        </motion.div>

        {/* Greeting + Name */}
        <motion.h1
          variants={itemVariants}
          className="font-display text-6xl md:text-8xl lg:text-9xl font-bold text-slate-100 leading-[1.05] mb-6"
        >
          <span className="block text-slate-400 text-3xl md:text-4xl font-light tracking-wide mb-3">
            Hello, I'm
          </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400">
            {scrambledName}
          </span>
        </motion.h1>

        {/* Role tag line */}
        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-3 mb-8">
          {['Backend Engineer', 'Laravel Expert', 'AI Integration'].map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 rounded-full border border-slate-700/60 bg-slate-800/40 text-slate-400 text-sm font-mono tracking-wide backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Bio — human, personal */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mb-4 leading-[1.85]"
        >
          I've spent the last few years obsessing over one thing — building backend systems that
          actually hold up when things get real. Whether it's a complex API, a Laravel monolith
          crying for structure, or getting AI to do something genuinely useful, I enjoy making it work cleanly.
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-base text-slate-500 max-w-xl mb-12 leading-relaxed italic"
        >
          I'm not here to write beautiful code for its own sake. I'm here to solve real problems —
          the kind that matter to the people using what I build.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4 mb-12">
          <MagneticButton
            as="a"
            href="#projects"
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-violet-500 text-white rounded-full font-semibold hover:opacity-90 transition-opacity shadow-xl shadow-cyan-500/20"
          >
            See What I've Built
          </MagneticButton>

          <MagneticButton
            as="button"
            className="px-8 py-4 border border-slate-700 text-slate-300 rounded-full font-semibold hover:bg-slate-800/60 hover:border-slate-600 transition-all flex items-center gap-2 backdrop-blur-sm"
          >
            <FileText size={17} />
            Download CV
          </MagneticButton>
        </motion.div>

        {/* Divider + Socials */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-6"
        >
          <span className="h-[1px] w-10 bg-slate-800" />
          <a
            href="#"
            aria-label="GitHub"
            className="text-slate-600 hover:text-cyan-400 transition-colors duration-300"
          >
            <Github size={22} />
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            className="text-slate-600 hover:text-cyan-400 transition-colors duration-300"
          >
            <Linkedin size={22} />
          </a>
          <a
            href="mailto:hello@prakash.dev"
            aria-label="Email"
            className="text-slate-600 hover:text-cyan-400 transition-colors duration-300"
          >
            <Mail size={22} />
          </a>
          <span className="h-[1px] w-10 bg-slate-800" />
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] font-mono uppercase tracking-[0.35em] text-slate-600">
          Scroll
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-slate-600 to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 40] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
            className="absolute top-0 left-0 w-full h-1/3 bg-cyan-400 blur-[1px]"
          />
        </div>
      </motion.div>
    </section>
  );
}