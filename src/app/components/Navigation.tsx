import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import GlassSurface from './GlassSurface';

export default function Navigation() {
  const [isVisible, setIsVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      // Show navbar only after crossing the Hero section
      // Provide a buffer of 120px so it transitions in smoothly as the hero section starts exiting
      setIsVisible(window.scrollY >= heroHeight - 120);
      setIsScrolled(window.scrollY > 30);
    };

    // Run once on mount to set initial state
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isVisible) {
      setIsMobileMenuOpen(false);
    }
  }, [isVisible]);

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
          --cyan:   #7B2EFF;
          --violet: #B026FF;
          --slate:  #F5F3FF;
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
          
          /* Start hidden: shifted up by 100% of height + padding, and transparent */
          transform: translateY(-100%);
          opacity: 0;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .nav-pill.visible {
          transform: translateY(0);
          opacity: 1;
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
          background: rgba(11, 2, 21, 0.52);
          border: 0.5px solid rgba(123, 46, 255, 0.2);
          box-shadow:
            0 4px 32px rgba(123, 46, 255, 0.15),
            0 0 2px 1px rgba(255, 255, 255, 0.15) inset,
            0 0 10px 4px rgba(255, 255, 255, 0.05) inset,
            inset 0 1px 0 rgba(192, 132, 252, 0.1);
          transition:
            background 0.4s cubic-bezier(.4,0,.2,1),
            border-color 0.4s cubic-bezier(.4,0,.2,1),
            box-shadow 0.4s cubic-bezier(.4,0,.2,1);
        }

        .nav-bar.scrolled {
          background: rgba(5, 1, 10, 0.85);
          border-color: rgba(123, 46, 255, 0.35);
          box-shadow:
            0 8px 48px rgba(123, 46, 255, 0.25),
            0 0 0 0.5px rgba(123, 46, 255, 0.2),
            0 0 2px 1px rgba(255, 255, 255, 0.25) inset,
            0 0 10px 4px rgba(255, 255, 255, 0.1) inset,
            inset 0 1px 0 rgba(192, 132, 252, 0.15);
        }

        .nav-bar .glass-surface__content {
          justify-content: space-between;
          padding: 0 24px;
        }

        /* ── logo ── */
        .nav-logo {
          font-family: var(--mono-font);
          font-size: 13px;
          font-weight: 400;
          color: rgba(245, 243, 255, 0.9);
          letter-spacing: 0.02em;
          cursor: pointer;
          user-select: none;
          display: flex;
          align-items: center;
          gap: 1px;
          flex-shrink: 0;
        }
        .nav-logo .br   { color: rgba(123, 46, 255, 0.8); }
        .nav-logo .nm   {
          background: linear-gradient(115deg, #F5F3FF 0%, #D8C7FF 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 500;
          letter-spacing: 0.05em;
        }
        .nav-logo .sl   { color: rgba(176, 38, 255, 0.8); margin-left: 1px; }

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
          color: rgba(165, 155, 181, 0.7);
          text-decoration: none;
          padding: 6px 14px;
          border-radius: 10px;
          transition: color 0.18s ease, background 0.18s ease;
          white-space: nowrap;
        }
        .nav-links a:hover,
        .nav-links a.active {
          color: rgba(245, 243, 255, 0.95);
          background: rgba(123, 46, 255, 0.15);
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
          color: #F5F3FF;
          background: linear-gradient(to right, #7B2EFF, #B026FF);
          border: none;
          border-radius: 10px;
          padding: 7px 18px;
          cursor: pointer;
          white-space: nowrap;
          transition: background 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;
          line-height: 1;
          box-shadow: 0 4px 15px rgba(123, 46, 255, 0.25);
        }
        .btn-contact:hover {
          background: linear-gradient(to right, #9F5BFF, #C084FC);
          transform: translateY(-0.5px);
          box-shadow: 0 6px 20px rgba(123, 46, 255, 0.4);
        }
        .btn-contact:active { transform: translateY(0); }

        /* ── mobile toggle ── */
        .mobile-toggle {
          display: none;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          background: rgba(123, 46, 255, 0.1);
          border: 0.5px solid rgba(123, 46, 255, 0.2);
          border-radius: 9px;
          cursor: pointer;
          color: #F5F3FF;
          transition: background 0.18s ease;
          flex-shrink: 0;
        }
        .mobile-toggle:hover { background: rgba(123, 46, 255, 0.25); }

        /* ── mobile dropdown ── */
        .mobile-menu {
          position: fixed;
          top: 84px;
          left: 16px;
          right: 16px;
          background: rgba(11, 2, 21, 0.95);
          border: 0.5px solid rgba(123, 46, 255, 0.25);
          border-radius: 18px;
          padding: 8px;
          z-index: 9998;
          box-shadow:
            0 20px 60px rgba(123, 46, 255, 0.25),
            0 0 2px 1px rgba(255, 255, 255, 0.15) inset;
          opacity: 0;
          transform: translateY(-8px) scale(0.98);
          pointer-events: none;
          transition:
            opacity 0.22s cubic-bezier(.4,0,.2,1),
            transform 0.22s cubic-bezier(.4,0,.2,1);
        }

        .mobile-menu .glass-surface__content {
          display: flex;
          flex-direction: column;
          align-items: stretch;
          padding: 8px;
          height: auto;
          width: 100%;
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
          color: rgba(165, 155, 181, 0.8);
          padding: 11px 16px;
          border-radius: 11px;
          text-decoration: none;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .mobile-menu a:hover {
          background: rgba(123, 46, 255, 0.15);
          color: #F5F3FF;
        }
        .mobile-menu-divider {
          height: 0.5px;
          background: rgba(123, 46, 255, 0.15);
          margin: 6px 0;
        }
        .mobile-contact-btn {
          display: block;
          font-family: var(--nav-font);
          font-size: 14px;
          font-weight: 500;
          text-align: center;
          color: #F5F3FF;
          background: linear-gradient(to right, #7B2EFF, #B026FF);
          border-radius: 11px;
          padding: 12px 16px;
          text-decoration: none;
          margin: 2px 0 2px;
          transition: background 0.18s ease, box-shadow 0.18s ease;
          box-shadow: 0 4px 15px rgba(123, 46, 255, 0.25);
        }
        .mobile-contact-btn:hover {
          background: linear-gradient(to right, #9F5BFF, #C084FC);
          box-shadow: 0 6px 20px rgba(123, 46, 255, 0.4);
        }

        /* ── responsive ── */
        @media (max-width: 720px) {
          .nav-links  { display: none; }
          .btn-contact { display: none; }
          .mobile-toggle { display: flex; }
          .nav-bar { padding: 0 18px; }
        }
      `}</style>

      {/* ── Pill Nav ── */}
      <div className={`nav-pill${isVisible ? ' visible' : ''}`}>
        <GlassSurface
          width="100%"
          height={54}
          borderRadius={18}
          blur={isScrolled ? 20 : 14}
          saturation={1.6}
          brightness={55}
          className={`nav-bar${isScrolled ? ' scrolled' : ''}`}
        >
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
        </GlassSurface>
      </div>

      {/* ── Mobile dropdown ── */}
      <GlassSurface
        width="calc(100% - 32px)"
        height="auto"
        borderRadius={18}
        blur={18}
        saturation={1.6}
        brightness={55}
        className={`mobile-menu${isMobileMenuOpen ? ' open' : ''}`}
      >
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
      </GlassSurface>
    </>
  );
}