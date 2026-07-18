import { useRef } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Code2, Cpu, Globe } from 'lucide-react';
import { useMousePosition } from '../hooks/useMousePosition';
import { useTextScramble } from '../hooks/useTextScramble';
import MagneticButton from './MagneticButton';
import FloatingElement from './FloatingElement';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { x, y, normalizedX, normalizedY } = useMousePosition(containerRef);

  // Gentle 3D rotation based on mouse position relative to container
  const rotateX = (normalizedY - 0.5) * -15; // -7.5 to 7.5 degrees
  const rotateY = (normalizedX - 0.5) * 15;  // -7.5 to 7.5 degrees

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
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#05010A]"
    >
      {/* Ambient cursor glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 opacity-40"
        style={{
          background: `radial-gradient(700px at ${x}px ${y}px, rgba(123, 46, 255, 0.15), transparent 80%)`,
        }}
      />

      {/* Subtle grid texture */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(123,46,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(123,46,255,0.15) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial bg glows */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7B2EFF]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-[#B026FF]/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-[#9F5BFF]/10 rounded-full blur-[90px]" />
      </div>

      {/* Floating background icons */}
      <div className="pointer-events-none hidden lg:block absolute inset-0 z-0">
        <FloatingElement depth={1} className="top-[12%] left-[8%] text-[#7B2EFF]/20" floatAmplitude={18}>
          <Code2 size={90} />
        </FloatingElement>
        <FloatingElement depth={3} className="bottom-[15%] right-[7%] text-[#B026FF]/20" floatAmplitude={25}>
          <Cpu size={120} />
        </FloatingElement>
        <FloatingElement depth={2} className="top-[20%] right-[12%] text-[#C084FC]/20" floatAmplitude={12}>
          <Globe size={80} />
        </FloatingElement>
      </div>

      {/* ── MAIN CONTENT — Responsive Split Grid ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 lg:py-0 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center min-h-screen">
        
        {/* Left column: Bio & Text Content */}
        <motion.div
          className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left order-2 lg:order-1"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Greeting + Name */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-[#F5F3FF] leading-[1.05] mb-6"
          >
            <span className="block text-[#D8C7FF] text-2xl md:text-3xl font-light tracking-wide mb-3">
              Hello, I'm
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7B2EFF] via-[#9F5BFF] to-[#C084FC]">
              {scrambledName}
            </span>
          </motion.h1>

          {/* Role tag line */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
            {['Full-Stack Engineer', 'Laravel & NestJS', 'RAG / AI Integration'].map((tag) => (
              <span
                key={tag}
                className="px-4 py-1.5 rounded-full border border-[#7B2EFF]/30 bg-[#0B0215]/60 text-[#D8C7FF] text-sm font-mono tracking-wide backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* Bio — human, personal */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-[#A59BB5] max-w-2xl mb-4 leading-[1.85]"
          >
            I'm a full-stack engineer who builds across the whole stack — Laravel and NestJS on the
            backend, React and TypeScript on the front. Over the past year that's grown into an AI/RAG
            specialization: semantic search, vector databases, and getting LLMs to do something
            genuinely useful in production.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-base text-[#A59BB5]/80 max-w-xl mb-12 leading-relaxed italic"
          >
            I'm not here to write beautiful code for its own sake. I'm here to solve real problems —
            the kind that matter to the people using what I build.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center lg:justify-start gap-4 mb-12">
            <MagneticButton
              as="a"
              href="#projects"
              className="px-8 py-4 bg-gradient-to-r from-[#7B2EFF] to-[#B026FF] text-[#F5F3FF] rounded-full font-semibold hover:opacity-90 transition-opacity shadow-xl shadow-[#7B2EFF]/25"
            >
              See What I've Built
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#contact"
              className="px-8 py-4 border border-[#7B2EFF]/40 text-[#D8C7FF] rounded-full font-semibold bg-[#0B0215]/50 hover:bg-[#7B2EFF]/20 hover:border-[#7B2EFF] transition-all flex items-center gap-2 backdrop-blur-sm shadow-lg shadow-[#7B2EFF]/10"
            >
              Get In Touch
            </MagneticButton>
          </motion.div>

          {/* Divider + Socials */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center lg:justify-start gap-6 w-full"
          >
            <span className="h-[1px] w-10 bg-[#7B2EFF]/30" />
            <a
              href="https://github.com/prakash1108-bit"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#A59BB5] hover:text-[#C084FC] transition-colors duration-300"
            >
              <Github size={22} />
            </a>
            <a
              href="https://linkedin.com/in/prakash-mansuriya-88a31b205"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#A59BB5] hover:text-[#C084FC] transition-colors duration-300"
            >
              <Linkedin size={22} />
            </a>
            <a
              href="mailto:prakashmansuriya.pm@gmail.com"
              aria-label="Email"
              className="text-[#A59BB5] hover:text-[#C084FC] transition-colors duration-300"
            >
              <Mail size={22} />
            </a>
            <span className="h-[1px] w-10 bg-[#7B2EFF]/30" />
          </motion.div>
        </motion.div>

        {/* Right column: Interactive 3D Card Display */}
        <motion.div
          className="lg:col-span-5 flex justify-center items-center relative min-h-[320px] lg:min-h-[450px] w-full order-1 lg:order-2"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Cyber glow background */}
          <div className="absolute w-[280px] h-[280px] bg-[#7B2EFF]/15 rounded-full blur-[80px] animate-pulse pointer-events-none" />

          {/* Perspective wrap for 3D tilt */}
          <div className="relative w-full max-w-[380px] aspect-square [perspective:1200px] flex items-center justify-center">
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 6,
                ease: 'easeInOut',
              }}
              className="w-[88%] h-[88%] relative rounded-3xl border border-[#7B2EFF]/35 bg-gradient-to-br from-[#120626]/85 to-[#05010A]/95 p-1.5 backdrop-blur-md shadow-2xl shadow-[#7B2EFF]/20 overflow-hidden flex items-center justify-center group"
            >
              {/* Inner futuristic border flash */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#7B2EFF]/5 to-transparent pointer-events-none" />

              {/* 3D Image Asset */}
              <img
                src="/images/hero-3d.png"
                alt="Cybernetic Core 3D Abstract Render"
                className="w-full h-full object-cover rounded-2xl transform scale-102 group-hover:scale-105 transition-transform duration-700 select-none"
                style={{
                  transform: 'translateZ(25px)',
                }}
              />

              {/* Tech corner accents */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#C084FC]/60" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#C084FC]/60" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#C084FC]/60" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#C084FC]/60" />
            </motion.div>
          </div>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none"
      >
        <span className="text-[9px] font-mono uppercase tracking-[0.35em] text-[#A59BB5]">
          Scroll
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-[#7B2EFF]/50 to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 40] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
            className="absolute top-0 left-0 w-full h-1/3 bg-[#C084FC] blur-[1px]"
          />
        </div>
      </motion.div>
    </section>
  );
}