import { motion } from 'motion/react';
import type { ReactNode } from 'react';

interface Props {
  /** Two-digit section index, e.g. "01" */
  index: string;
  /** Small mono eyebrow label */
  eyebrow: string;
  /** The heading itself */
  children: ReactNode;
  /** Optional id, so the parent <section> can point aria-labelledby at it */
  headingId?: string;
  className?: string;
}

/**
 * Left-aligned section header with a numbered mono eyebrow.
 * Deliberately NOT centered — the centered-gradient-heading look is the
 * clearest "template" tell, so every section leads with this instead.
 */
export default function SectionHeading({
  index,
  eyebrow,
  children,
  headingId,
  className = '',
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      <div className="flex items-center gap-3 mb-4 font-mono text-xs">
        {/* Decorative counter and rule — meaningless read aloud, so hidden from AT */}
        <span aria-hidden="true" className="text-accent">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
        <span className="text-fg-dim uppercase tracking-[0.25em]">{eyebrow}</span>
      </div>
      <h2 id={headingId} className="font-display font-bold text-fg text-3xl md:text-4xl lg:text-5xl tracking-tight max-w-3xl">
        {children}
      </h2>
    </motion.div>
  );
}
