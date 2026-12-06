import './Navbar.css';
import { useEffect, useState } from 'react';
import { FiMoon, FiSun, FiMenu, FiSend } from 'react-icons/fi';
import { useMail } from '../../hooks/useMail';

export const SECTIONS = [
  { id: 'projects', label: 'projects' },
  { id: 'activity', label: 'activity' },
  { id: 'experience', label: 'experience' },
  { id: 'contact', label: 'contact' },
];

export const IS_MAC = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

function useScrollState() {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? window.scrollY / total : 0);
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { progress, scrolled };
}

function useActiveSection() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ['top', ...SECTIONS.map((s) => s.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Navbar({ theme, onToggleTheme, onOpenPalette }) {
  const { progress, scrolled } = useScrollState();
  const active = useActiveSection();
  const { openMail } = useMail();

  const handleTheme = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onToggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
      <nav className="nav-inner" aria-label="Main">
        <a className="nav-logo" href="#top" aria-label="Back to top">
          <span className="nav-logo-path">~/</span>subrat<span className="nav-caret" aria-hidden="true" />
        </a>

        <ul className="nav-links">
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className={`nav-link${active === id ? ' nav-link--active' : ''}`} aria-current={active === id ? 'true' : undefined}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button className="nav-palette" onClick={onOpenPalette} aria-label="Open command palette">
            <span className="nav-palette-text">Jump to</span>
            <span className="kbd">{IS_MAC ? '⌘' : 'Ctrl'} K</span>
          </button>
          <button className="nav-icon" onClick={handleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          <button className="nav-icon nav-menu" onClick={onOpenPalette} aria-label="Open menu">
            <FiMenu />
          </button>
          <button className="btn btn--primary nav-message" onClick={() => openMail()}>
            <FiSend aria-hidden="true" /> Message
          </button>
        </div>
      </nav>
      <div className="nav-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  );
}
