import './CommandPalette.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowRight, FiCopy, FiFolder, FiGithub, FiHash, FiLinkedin, FiLock, FiMoon, FiSearch, FiSend, FiSun,
} from 'react-icons/fi';
import { useMail } from '../../hooks/useMail';
import useCopyEmail from '../../hooks/useCopyEmail';
import { IS_MAC, SECTIONS } from '../Navbar/Navbar';
import { PROJECTS, SOCIALS } from '../../data/portfolio';

const SOCIAL_ICONS = { github: FiGithub, linkedin: FiLinkedin };

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function openExternal(href) {
  window.open(href, '_blank', 'noopener,noreferrer');
}

function buildCommands({ theme, onToggleTheme, openMail, copy }) {
  return [
    { id: 'go-top', group: 'Go to', label: 'Top', Icon: FiHash, run: () => scrollToId('top') },
    ...SECTIONS.map((s) => ({ id: `go-${s.id}`, group: 'Go to', label: s.label.charAt(0).toUpperCase() + s.label.slice(1), Icon: FiHash, run: () => scrollToId(s.id) })),
    { id: 'theme', group: 'Actions', label: theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode', Icon: theme === 'dark' ? FiSun : FiMoon, run: () => onToggleTheme() },
    { id: 'message', group: 'Actions', label: 'Send me a message', Icon: FiSend, run: () => openMail() },
    { id: 'copy', group: 'Actions', label: 'Copy my email address', Icon: FiCopy, run: copy },
    ...SOCIALS.map((s) => ({ id: `social-${s.id}`, group: 'Links', label: `Open ${s.label}`, Icon: SOCIAL_ICONS[s.id], run: () => openExternal(s.href) })),
    ...PROJECTS.map((p) => ({
      id: `project-${p.id}`,
      group: 'Projects',
      label: p.private ? `${p.title} (private)` : p.title,
      hint: p.github ? 'Open repository' : 'Show details',
      Icon: p.private ? FiLock : FiFolder,
      keywords: `${p.stack.join(' ')} ${p.summary}`,
      run: () => (p.github ? openExternal(p.github) : scrollToId('projects')),
    })),
  ];
}

function matches(command, query) {
  if (!query) return true;
  const haystack = `${command.group} ${command.label} ${command.keywords ?? ''}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token));
}

export default function CommandPalette({ open, onOpenChange, onToggleTheme, theme }) {
  const { openMail } = useMail();
  const { copy } = useCopyEmail();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const commands = useMemo(() => buildCommands({ theme, onToggleTheme, openMail, copy }), [theme, onToggleTheme, openMail, copy]);
  const results = useMemo(() => commands.filter((c) => matches(c, query)), [commands, query]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const execute = (command) => {
    if (!command) return;
    onOpenChange(false);
    setTimeout(command.run, 60);
  };

  const onInputKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      execute(results[activeIndex]);
    } else if (e.key === 'Escape') {
      onOpenChange(false);
    }
  };

  let lastGroup = null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cp-backdrop"
          onMouseDown={(e) => e.target === e.currentTarget && onOpenChange(false)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <motion.div
            className="window cp-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="cp-input-row">
              <FiSearch aria-hidden="true" />
              <input
                ref={inputRef}
                className="cp-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Search sections, projects and actions"
                role="combobox"
                aria-expanded="true"
                aria-controls="cp-results"
                aria-activedescendant={results[activeIndex] ? `cp-${results[activeIndex].id}` : undefined}
              />
              <span className="kbd">esc</span>
            </div>

            <ul className="cp-results" id="cp-results" role="listbox" ref={listRef}>
              {results.length === 0 && <li className="cp-empty">No matches. Try "pytorch", "quant" or "theme".</li>}
              {results.map((command, index) => {
                const showGroup = command.group !== lastGroup;
                lastGroup = command.group;
                const { Icon } = command;
                return (
                  <li key={command.id} role="presentation">
                    {showGroup && <p className="cp-group">{command.group}</p>}
                    <div
                      id={`cp-${command.id}`}
                      role="option"
                      aria-selected={index === activeIndex}
                      data-active={index === activeIndex}
                      className="cp-item"
                      onMouseMove={() => setActiveIndex(index)}
                      onClick={() => execute(command)}
                    >
                      <Icon aria-hidden="true" className="cp-item-icon" />
                      <span className="cp-item-label">{command.label}</span>
                      {command.hint && <span className="cp-item-hint">{command.hint}</span>}
                      <FiArrowRight aria-hidden="true" className="cp-item-go" />
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="cp-footer">
              <span><span className="kbd">↑</span> <span className="kbd">↓</span> move</span>
              <span><span className="kbd">enter</span> run</span>
              <span><span className="kbd">{IS_MAC ? '⌘' : 'Ctrl'}</span> <span className="kbd">K</span> toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
