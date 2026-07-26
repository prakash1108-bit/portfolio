import { useRef, useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Github, Linkedin, Mail, ArrowUpRight, MapPin } from 'lucide-react';
import { useMousePosition } from '../hooks/useMousePosition';
import MagneticButton from './MagneticButton';
import HeroAura from './HeroAura';
import GridBeams from './GridBeams';
import Orb from './Orb';

/** Live clock for Prakash's timezone (IST), refreshed each minute. */
function useLocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'Asia/Kolkata',
      }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { x, y } = useMousePosition(containerRef);
  const reduce = useReducedMotion();
  const localTime = useLocalTime();

  const reveal = {
    hidden: { opacity: 0, y: reduce ? 0 : 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: 0.1 + i * 0.09, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-ink"
    >
      {/* Ambient single-violet aurora (toned-down ColorBends) */}
      <HeroAura />

      {/* Mouse-reactive glow — a single, restrained light source */}
      {!reduce && (
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-60"
          style={{
            background: `radial-gradient(600px at ${x}px ${y}px, rgba(139,92,246,0.10), transparent 75%)`,
          }}
        />
      )}

      {/* Fine grid */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />

      {/* Circuit tracers running along the grid */}
      <GridBeams />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-28 lg:py-0 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
        {/* ── Left: introduction ── */}
        <div className="lg:col-span-7 order-2 lg:order-1">

          {/* Where I am and what time it is here. Deliberately no availability
              badge — a stale "open to work" pill is worse than none at all. */}
          <motion.div
            custom={0}
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-5 text-xs font-mono text-fg-dim"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={12} aria-hidden="true" />
              Rajkot, India
              {localTime && (
                <>
                  <span aria-hidden="true" className="text-fg-dim/50">·</span>
                  <span>{localTime} IST</span>
                </>
              )}
            </span>
          </motion.div>

          {/* Handwritten greeting — the one personal flourish */}
          <motion.p
            custom={1}
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="font-hand text-3xl md:text-4xl text-accent mb-1 -rotate-1 origin-left"
          >
            Hey, I'm
          </motion.p>

          {/* Name */}
          <motion.h1
            custom={2}
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="font-display font-extrabold text-accent leading-[0.95] tracking-tight text-6xl md:text-7xl lg:text-8xl mb-6"
          >
            Prakash
            <span className="block text-fg-muted/70 font-semibold text-4xl md:text-5xl lg:text-6xl mt-1">
              Mansuriya
            </span>
          </motion.h1>

          {/* One-line positioning statement */}
          <motion.p
            custom={3}
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="text-xl md:text-2xl text-fg font-display font-medium mb-5 max-w-2xl"
          >
            I build backends for business software — and the retrieval layer that{' '}
            <span className="text-accent">keeps its AI honest</span>.
          </motion.p>

          {/* Bio */}
          <motion.p
            custom={4}
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="text-base md:text-lg text-fg-muted max-w-xl mb-9 leading-relaxed"
          >
            Four years in, mostly backend — Laravel, NestJS, PostgreSQL, and REST APIs
            other people's products depend on. React and TypeScript when the front end
            needs building too. The last year has gone to retrieval: embeddings, pgvector,
            and the unglamorous work of getting a model to say <em>I don't know</em>{' '}
            instead of inventing an answer. I like the problems where the hard part is the
            data, not the framework.
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={5}
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-fg text-ink font-medium text-sm hover:bg-white transition-colors"
            >
              See what I've built
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-line-strong text-fg font-medium text-sm hover:bg-surface transition-colors"
            >
              Get in touch
            </MagneticButton>
          </motion.div>

          {/* Socials */}
          <motion.div
            custom={6}
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-5"
          >
            <span className="h-px w-8 bg-line-strong" />
            {[
              { icon: Github, href: 'https://github.com/prakash1108-bit', label: 'GitHub' },
              { icon: Linkedin, href: 'https://linkedin.com/in/prakash-mansuriya-88a31b205', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:prakashmansuriya.pm@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="text-fg-dim hover:text-fg transition-colors"
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* ── Right: orb + currently building ── */}
        <motion.div
          className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center lg:items-end gap-4"
          initial={{ opacity: 0, y: reduce ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Interactive WebGL orb — reacts to hover. Under reduced-motion we
              fall back to a calm static gradient sphere. */}
          <div className="relative w-full max-w-[520px] aspect-square">
            {reduce ? (
              <div
                className="absolute inset-0 rounded-full opacity-80"
                style={{
                  background:
                    'radial-gradient(circle at 38% 35%, rgba(139,92,246,0.55), rgba(59,130,246,0.25) 45%, transparent 70%)',
                }}
              />
            ) : (
              <Orb hoverIntensity={0.5} rotateOnHover forceHoverState={false} />
            )}
          </div>

          {/* Currently building */}
          <div className="w-full max-w-[520px] rounded-xl border border-line bg-surface/60 backdrop-blur-sm p-4 flex items-start gap-3">
            <span className="mt-1 shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-accent/80 rotate-0">
              Now
            </span>
            <div className="min-w-0">
              {/* TODO(prakash): the internal name is generalised until you've cleared
                  publishing it with your manager — the feature isn't released yet. */}
              <p className="text-sm text-fg font-medium">
                Building an in-product RAG assistant for an enterprise knowledge platform
              </p>
              <p className="text-xs text-fg-dim mt-0.5">
                pgvector semantic search · cosine-distance gating · NestJS
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-fg-dim">Scroll</span>
        <div className="w-px h-9 bg-gradient-to-b from-line-strong to-transparent relative overflow-hidden">
          {!reduce && (
            <motion.div
              animate={{ y: [0, 36] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
              className="absolute top-0 left-0 w-full h-1/3 bg-accent"
            />
          )}
        </div>
      </motion.div>
    </section>
  );
}
