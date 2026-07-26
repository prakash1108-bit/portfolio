import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Work', href: '#projects', id: 'projects' },
  { name: 'Experience', href: '#experience', id: 'experience' },
];

export default function Navigation() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  // Reveal the bar once the hero has mostly scrolled away
  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY >= window.innerHeight - 140);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Track which section is in view for the active link state
  useEffect(() => {
    const ids = ['home', 'about', 'projects', 'experience', 'contact'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isVisible) setIsMobileMenuOpen(false);
  }, [isVisible]);

  return (
    <div
      className={`fixed top-4 inset-x-0 z-[9999] px-4 flex justify-center transition-all duration-500 ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-24 opacity-0 pointer-events-none'
      }`}
      style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
    >
      <nav
        aria-label="Primary"
        className="w-full max-w-3xl flex items-center justify-between gap-2 h-14 pl-5 pr-2.5 rounded-2xl border border-line bg-ink/70 backdrop-blur-xl shadow-2xl shadow-black/40"
      >
        {/* Logo */}
        <a href="#home" className="flex items-center gap-0.5 font-mono text-sm text-fg shrink-0" aria-label="Home">
          <span className="text-accent">&lt;</span>
          <span className="font-semibold tracking-wide">Prakash</span>
          <span className="text-accent">/&gt;</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className={`block px-3.5 py-2 rounded-lg text-sm transition-colors ${
                  active === item.id
                    ? 'text-fg bg-surface-2'
                    : 'text-fg-dim hover:text-fg hover:bg-surface'
                }`}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Right */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-fg text-ink text-sm font-medium hover:bg-white transition-colors"
          >
            Contact
          </a>
          <button
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg border border-line text-fg hover:bg-surface transition-colors"
            onClick={() => setIsMobileMenuOpen((o) => !o)}
            aria-label="Toggle navigation"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden absolute top-[72px] inset-x-4 rounded-2xl border border-line bg-ink/95 backdrop-blur-xl p-2 shadow-2xl shadow-black/50 transition-all duration-200 ${
          isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className={`block px-4 py-3 rounded-xl text-sm transition-colors ${
              active === item.id ? 'text-fg bg-surface-2' : 'text-fg-muted hover:text-fg hover:bg-surface'
            }`}
          >
            {item.name}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setIsMobileMenuOpen(false)}
          className="block text-center px-4 py-3 mt-1 rounded-xl bg-fg text-ink text-sm font-medium"
        >
          Contact
        </a>
      </div>
    </div>
  );
}
