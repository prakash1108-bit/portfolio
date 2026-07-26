import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

/*
 * A calm, editor-style panel showing a real snippet from Prakash's work:
 * the pgvector semantic-search query that powers the "Ask the Guide" RAG
 * chatbot. Lines reveal in sequence rather than typing character-by-character
 * — deliberate, not flashy.
 */

const kw = (t: string) => <span className="text-accent">{t}</span>;
const str = (t: string) => <span className="text-emerald-300/90">{t}</span>;
const fn = (t: string) => <span className="text-[#7dd3fc]">{t}</span>;
const num = (t: string) => <span className="text-amber-300/90">{t}</span>;
const com = (t: string) => <span className="text-fg-dim italic">{t}</span>;

const lines: ReactNode[] = [
  <>{com('// semantic-search.service.ts')}</>,
  <>{kw('const')} {'{ embedding } = '}{kw('await')} {fn('this.embed')}(query);</>,
  <>&nbsp;</>,
  <>{kw('const')} docs = {kw('await')} {fn('this.db.query')}(</>,
  <>{'  '}{str('`SELECT id, title,')}</>,
  <>{'  '}{str('        1 - (embedding <=> $1) AS score')}</>,
  <>{'  '}{str('   FROM documents')}</>,
  <>{'  '}{str('  ORDER BY embedding <=> $1 LIMIT ')}{str('8`')}, [embedding]);</>,
  <>&nbsp;</>,
  <>{kw('return')} docs.{fn('filter')}(d {'=>'} d.score {'>'} {num('0.78')});</>,
  <>{com('// → grounded answers, not hallucinations')}</>,
];

export default function Terminal() {
  const reduce = useReducedMotion();

  return (
    <div className="relative w-full max-w-[520px] rounded-xl border border-line bg-[#0c0c0f]/90 backdrop-blur-sm shadow-2xl shadow-black/40 overflow-hidden">
      {/* Soft accent edge-light along the top */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-line">
        <span className="w-3 h-3 rounded-full bg-[#3a3a42]" />
        <span className="w-3 h-3 rounded-full bg-[#3a3a42]" />
        <span className="w-3 h-3 rounded-full bg-[#3a3a42]" />
        <span className="ml-3 font-mono text-xs text-fg-dim tracking-tight">
          rag-pipeline
        </span>
        <span className="ml-auto font-mono text-[10px] text-fg-dim uppercase tracking-[0.2em]">
          nestjs
        </span>
      </div>

      {/* Code body */}
      <div className="px-4 py-5 font-mono text-[12.5px] leading-[1.9] text-fg-muted overflow-x-auto">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            className="flex whitespace-pre"
            initial={reduce ? false : { opacity: 0, x: -6 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="select-none w-6 shrink-0 text-right pr-3 text-fg-dim/50">
              {i + 1}
            </span>
            <span className="flex-1">
              {line}
              {i === lines.length - 1 && (
                <span className="terminal-caret ml-0.5 inline-block w-[7px] h-[15px] translate-y-[2px] bg-accent/80" />
              )}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
