import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
  ];

  return (
    <>
      {/* ─── Google Fonts ─── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400&display=swap');

        :root {
          --nav-font: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          --mono-font: 'DM Mono', 'SF Mono', monospace;
          --cyan:   #22D3EE;
          --violet: #8B5CF6;
          --slate:  #E2E8F0;
        }

        /* ── pill nav wrapper ── */
        .nav-pill {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 9999;
          padding: 14px 24px 0;
          pointer-events: none;
        }

        .nav-pill > * { pointer-events: auto; }

        /* ── frosted inner bar ── */
        .nav-bar {
          max-width: 900px;
          margin: 0 auto;
          height: 54px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          border-radius: 18px;
          background: rgba(15, 23, 42, 0.52);
          backdrop-filter: blur(28px) saturate(180%);
          -webkit-backdrop-filter: blur(28px) saturate(180%);
          border: 0.5px solid rgba(255, 255, 255, 0.09);
          box-shadow:
            0 4px 32px rgba(0, 0, 0, 0.32),
            inset 0 1px 0 rgba(255, 255, 255, 0.06);
          transition:
            background 0.4s cubic-bezier(.4,0,.2,1),
            border-color 0.4s cubic-bezier(.4,0,.2,1),
            box-shadow 0.4s cubic-bezier(.4,0,.2,1);
        }

        .nav-bar.scrolled {
          background: rgba(8, 15, 30, 0.80);
          border-color: rgba(34, 211, 238, 0.14);
          box-shadow:
            0 8px 48px rgba(0, 0, 0, 0.52),
            0 0 0 0.5px rgba(34, 211, 238, 0.06),
            inset 0 1px 0 rgba(255, 255, 255, 0.05);
        }

        /* ── logo ── */
        .nav-logo {
          font-family: var(--mono-font);
          font-size: 13px;
          font-weight: 400;
          color: rgba(226, 232, 240, 0.9);
          letter-spacing: 0.02em;
          cursor: pointer;
          user-select: none;
          display: flex;
          align-items: center;
          gap: 1px;
          flex-shrink: 0;
        }
        .nav-logo .br   { color: rgba(34, 211, 238, 0.72); }
        .nav-logo .nm   {
          background: linear-gradient(115deg, #E2E8F0 0%, #94A3B8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 500;
          letter-spacing: 0.05em;
        }
        .nav-logo .sl   { color: rgba(139, 92, 246, 0.75); margin-left: 1px; }

        /* ── center links ── */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 2px;
          list-style: none;
          margin: 0; padding: 0;
        }
        .nav-links a {
          display: block;
          font-family: var(--nav-font);
          font-size: 13px;
          font-weight: 400;
          letter-spacing: 0.01em;
          color: rgba(226, 232, 240, 0.58);
          text-decoration: none;
          padding: 6px 14px;
          border-radius: 10px;
          transition: color 0.18s ease, background 0.18s ease;
          white-space: nowrap;
        }
        .nav-links a:hover,
        .nav-links a.active {
          color: rgba(255, 255, 255, 0.95);
          background: rgba(255, 255, 255, 0.072);
        }

        /* ── right CTA ── */
        .nav-right {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }
        .btn-contact {
          font-family: var(--nav-font);
          font-size: 12.5px;
          font-weight: 500;
          letter-spacing: 0.015em;
          color: rgba(8, 15, 30, 0.92);
          background: rgba(226, 232, 240, 0.90);
          border: none;
          border-radius: 10px;
          padding: 7px 18px;
          cursor: pointer;
          white-space: nowrap;
          transition: background 0.18s ease, transform 0.18s ease;
          line-height: 1;
        }
        .btn-contact:hover {
          background: #fff;
          transform: translateY(-0.5px);
        }
        .btn-contact:active { transform: translateY(0); }

        /* ── mobile toggle ── */
        .mobile-toggle {
          display: none;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          background: rgba(255,255,255,0.06);
          border: 0.5px solid rgba(255,255,255,0.10);
          border-radius: 9px;
          cursor: pointer;
          color: rgba(226,232,240,0.80);
          transition: background 0.18s ease;
          flex-shrink: 0;
        }
        .mobile-toggle:hover { background: rgba(255,255,255,0.10); }

        /* ── mobile dropdown ── */
        .mobile-menu {
          position: fixed;
          top: 84px;
          left: 16px;
          right: 16px;
          background: rgba(8, 15, 30, 0.90);
          backdrop-filter: blur(32px) saturate(180%);
          -webkit-backdrop-filter: blur(32px) saturate(180%);
          border: 0.5px solid rgba(255, 255, 255, 0.09);
          border-radius: 18px;
          padding: 8px;
          z-index: 9998;
          box-shadow: 0 20px 60px rgba(0,0,0,0.55);
          opacity: 0;
          transform: translateY(-8px) scale(0.98);
          pointer-events: none;
          transition:
            opacity 0.22s cubic-bezier(.4,0,.2,1),
            transform 0.22s cubic-bezier(.4,0,.2,1);
        }
        .mobile-menu.open {
          opacity: 1;
          transform: translateY(0) scale(1);
          pointer-events: auto;
        }
        .mobile-menu a {
          display: flex;
          align-items: center;
          font-family: var(--nav-font);
          font-size: 14px;
          font-weight: 400;
          color: rgba(226, 232, 240, 0.65);
          padding: 11px 16px;
          border-radius: 11px;
          text-decoration: none;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .mobile-menu a:hover {
          background: rgba(255, 255, 255, 0.07);
          color: rgba(255, 255, 255, 0.95);
        }
        .mobile-menu-divider {
          height: 0.5px;
          background: rgba(255,255,255,0.07);
          margin: 6px 0;
        }
        .mobile-contact-btn {
          display: block;
          font-family: var(--nav-font);
          font-size: 14px;
          font-weight: 500;
          text-align: center;
          color: rgba(8,15,30,0.92);
          background: rgba(226,232,240,0.90);
          border-radius: 11px;
          padding: 12px 16px;
          text-decoration: none;
          margin: 2px 0 2px;
          transition: background 0.18s ease;
        }
        .mobile-contact-btn:hover { background: #fff; }

        /* ── responsive ── */
        @media (max-width: 720px) {
          .nav-links  { display: none; }
          .btn-contact { display: none; }
          .mobile-toggle { display: flex; }
          .nav-bar { padding: 0 18px; }
        }
      `}</style>

      {/* ── Pill Nav ── */}
      <div className="nav-pill">
        <div className={`nav-bar${isScrolled ? ' scrolled' : ''}`}>

          {/* Logo */}
          <div className="nav-logo">
            <span className="br">&lt;</span>
            <span className="nm">Prakash</span>
            <span className="sl"> /</span>
            <span className="br">&gt;</span>
          </div>

          {/* Desktop links */}
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className={activeItem === item.name ? 'active' : ''}
                  onClick={() => setActiveItem(item.name)}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="nav-right">
            <button className="btn-contact">
              Contact
            </button>
            <button
              className="mobile-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile dropdown ── */}
      <div className={`mobile-menu${isMobileMenuOpen ? ' open' : ''}`}>
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onClick={() => {
              setActiveItem(item.name);
              setIsMobileMenuOpen(false);
            }}
          >
            {item.name}
          </a>
        ))}
        <div className="mobile-menu-divider" />
        <a
          href="#contact"
          className="mobile-contact-btn"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          Contact
        </a>
      </div>
    </>
  );
}