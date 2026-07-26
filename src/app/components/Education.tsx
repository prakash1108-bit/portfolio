import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-28 px-6 bg-ink-2 border-b border-line"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading index="07" eyebrow="Education" headingId="education-heading">
          Where the foundations were laid.
        </SectionHeading>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 rounded-2xl border border-line bg-surface/40 p-7 md:p-8 flex items-start gap-5 hover:border-line-strong transition-colors duration-300"
        >
          <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl border border-line text-accent bg-surface/60">
            <GraduationCap className="w-6 h-6" />
          </span>
          <div className="flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-display font-semibold text-lg text-fg">
                Bachelor of Computer Application (IT)
              </h3>
              <span className="font-mono text-xs text-accent">Jun 2018 — Mar 2021</span>
            </div>
            <p className="text-fg-muted text-sm mt-1">Harivandana College · Rajkot, India</p>
            <p className="text-fg-dim text-sm mt-3 leading-relaxed">
              The degree taught me the fundamentals — but honestly, most of what I use every day
              I learned by breaking things after class and figuring out how to fix them.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
