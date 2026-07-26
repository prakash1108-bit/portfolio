import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative py-14 px-6 bg-ink border-t border-line">
      <div className="max-w-6xl mx-auto">
        {/* Easter egg: the way I actually think about the craft */}
        <pre className="font-mono text-[11px] leading-relaxed text-fg-dim/70 overflow-x-auto mb-10">
{`$ whoami
> prakash — full-stack engineer, backend at heart, curious about AI
$ cat principles.txt
> ship the boring thing that works. read the docs. leave it cleaner than you found it.`}
        </pre>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pt-8 border-t border-line">
          <div>
            <div className="flex items-center gap-1 font-mono text-sm text-fg mb-2">
              <span className="text-accent">&lt;</span>
              <span className="font-semibold tracking-wide">Prakash</span>
              <span className="text-accent">/&gt;</span>
            </div>
            <p className="text-xs text-fg-dim">
              © {year} Prakash Mansuriya · Built with React, TypeScript & Tailwind, deployed on Cloudflare Pages.
            </p>
          </div>

          <div className="flex items-center gap-6 flex-wrap">
            <nav aria-label="Footer" className="flex items-center gap-x-5 gap-y-2 flex-wrap">
              {[
                { label: 'About', href: '#about' },
                { label: 'Work', href: '#projects' },
                { label: 'Case study', href: '#case-study' },
                { label: 'Contact', href: '#contact' },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-xs font-mono uppercase tracking-widest text-fg-dim hover:text-fg transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <a
              href="#home"
              aria-label="Back to top"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-line text-fg-muted hover:text-fg hover:border-line-strong transition-colors"
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
