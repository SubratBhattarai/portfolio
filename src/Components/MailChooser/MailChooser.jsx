import './MailChooser.css';
import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PiMicrosoftOutlookLogo } from 'react-icons/pi';
import { SiGmail } from 'react-icons/si';
import { FiMail, FiX, FiCopy, FiCheck, FiArrowUpRight } from 'react-icons/fi';
import { buildMailLinks } from '../../hooks/useMail';
import useCopyEmail from '../../hooks/useCopyEmail';
import { EMAIL } from '../../data/portfolio';

const OPTION_ICONS = {
  'outlook-work': PiMicrosoftOutlookLogo,
  'outlook-personal': PiMicrosoftOutlookLogo,
  gmail: SiGmail,
  'mail-app': FiMail,
};

export default function MailChooser({ draft, onClose }) {
  const open = draft !== null;
  const dialogRef = useRef(null);
  const { copied, copy } = useCopyEmail();
  const links = buildMailLinks(draft ?? {});

  useEffect(() => {
    if (!open) return undefined;
    const previouslyFocused = document.activeElement;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll('a, button');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    requestAnimationFrame(() => dialogRef.current?.querySelector('a')?.focus());
    return () => {
      document.removeEventListener('keydown', onKey);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  const hasDraft = Boolean(draft?.body);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="mc-backdrop"
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            ref={dialogRef}
            className="window mc-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mc-title"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="window-bar mc-bar">
              <span className="window-dots" aria-hidden="true"><span /><span /><span /></span>
              open --with
              <button className="mc-close" onClick={onClose} aria-label="Close">
                <FiX />
              </button>
            </div>

            <div className="mc-body">
              <h2 className="mc-title" id="mc-title">Send me a message</h2>
              <p className="mc-sub">
                {hasDraft
                  ? 'Pick where to send from. Your note and subject are filled in.'
                  : 'Pick where to send from. My address goes in the To field.'}
              </p>

              <ul className="mc-options">
                {links.map(({ id, label, hint, href }) => {
                  const Icon = OPTION_ICONS[id];
                  const external = !href.startsWith('mailto:');
                  return (
                    <li key={id}>
                      <a
                        className="mc-option"
                        href={href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noreferrer' : undefined}
                        onClick={onClose}
                      >
                        <span className={`mc-icon mc-icon--${id}`}><Icon aria-hidden="true" /></span>
                        <span className="mc-text">
                          <span className="mc-label">{label}</span>
                          <span className="mc-hint">{hint}</span>
                        </span>
                        <FiArrowUpRight className="mc-arrow" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <button className="mc-copy" onClick={copy}>
                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                <span className="mc-copy-email">{EMAIL}</span>
                <span className="mc-copy-label">{copied ? 'Copied' : 'Copy address'}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
