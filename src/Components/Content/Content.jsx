import './Content.css';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiSend } from 'react-icons/fi';
import NeuralField from '../NeuralField/NeuralField';
import useMagnetic from '../../hooks/useMagnetic';
import { useMail } from '../../hooks/useMail';
import { NEOFETCH, PROFILE } from '../../data/portfolio';

const COMMAND = 'whoami';
const TYPE_DELAY_MS = 75;
const NAME_DELAY_MS = 38;
const ASCII_LOGO = [
  '█████  █████ ',
  '██     ██  ██',
  '█████  █████ ',
  '   ██  ██  ██',
  '█████  █████ ',
];

function useTypedSequence() {
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [command, setCommand] = useState(reduceMotion ? COMMAND : '');
  const [name, setName] = useState(reduceMotion ? PROFILE.name : '');
  const [done, setDone] = useState(reduceMotion);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timers = [];
    const commandStart = 350;
    COMMAND.split('').forEach((_, i) => {
      timers.push(setTimeout(() => setCommand(COMMAND.slice(0, i + 1)), commandStart + i * TYPE_DELAY_MS));
    });
    const nameStart = commandStart + COMMAND.length * TYPE_DELAY_MS + 260;
    PROFILE.name.split('').forEach((_, i) => {
      timers.push(setTimeout(() => setName(PROFILE.name.slice(0, i + 1)), nameStart + i * NAME_DELAY_MS));
    });
    timers.push(setTimeout(() => setDone(true), nameStart + PROFILE.name.length * NAME_DELAY_MS + 120));
    return () => timers.forEach(clearTimeout);
  }, [reduceMotion]);

  return { command, name, done };
}

const reveal = (delay) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

function Neofetch({ repoCount }) {
  const rows = [...NEOFETCH];
  rows.splice(5, 0, {
    key: 'repos',
    value: repoCount === null ? 'fetching from GitHub…' : `${repoCount} public, live from GitHub`,
    tone: repoCount === null ? 'dim' : undefined,
  });

  return (
    <div className="window hero-neofetch">
      <div className="window-bar">
        <span className="window-dots" aria-hidden="true"><span /><span /><span /></span>
        subrat@loras: ~ — neofetch
      </div>
      <div className="neofetch-body">
        <pre className="neofetch-logo" aria-hidden="true">{ASCII_LOGO.join('\n')}</pre>
        <dl className="neofetch-info">
          <div className="neofetch-head">
            <span className="neofetch-user">subrat</span>@<span className="neofetch-user">loras</span>
          </div>
          {rows.map(({ key, value, tone }) => (
            <div className="neofetch-row" key={key}>
              <dt>{key}</dt>
              <dd className={tone ? `neofetch-${tone}` : undefined}>{value}</dd>
            </div>
          ))}
          <div className="neofetch-swatches" aria-hidden="true">
            {['--loss', '--amber', '--signal', '--text-dim', '--line-strong', '--text'].map((v) => (
              <span key={v} style={{ background: `var(${v})` }} />
            ))}
          </div>
        </dl>
      </div>
    </div>
  );
}

export default function Hero({ repoCount }) {
  const { command, name, done } = useTypedSequence();
  const { openMail } = useMail();
  const primaryRef = useMagnetic();
  const secondaryRef = useMagnetic();

  return (
    <section className="hero" id="top">
      <NeuralField />
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-prompt" aria-hidden="true">
            <span className="hero-prompt-user">subrat@loras</span>:<span className="hero-prompt-path">~</span>$ {command}
            {!name && <span className="hero-caret" />}
          </p>
          <h1 className="hero-name" aria-label={PROFILE.name}>
            <span aria-hidden="true">{name}</span>
            {name && <span className="hero-caret hero-caret--big" aria-hidden="true" />}
          </h1>

          {done && (
            <>
              <motion.p className="hero-role" {...reveal(0)}>
                {PROFILE.role}
              </motion.p>
              <motion.p className="hero-summary" {...reveal(0.08)}>
                {PROFILE.summary}
              </motion.p>
              <motion.div className="hero-actions" {...reveal(0.16)}>
                <a ref={primaryRef} className="btn btn--primary" href="#projects">
                  See projects <FiArrowDown aria-hidden="true" />
                </a>
                <button ref={secondaryRef} className="btn btn--ghost" onClick={() => openMail()}>
                  <FiSend aria-hidden="true" /> Message me
                </button>
              </motion.div>
              <motion.p className="hero-hint" {...reveal(0.24)}>
                Move your cursor through the network. Click empty space to send a pulse.
              </motion.p>
            </>
          )}
        </div>

        {done && (
          <motion.div className="hero-side" {...reveal(0.12)}>
            <Neofetch repoCount={repoCount} />
          </motion.div>
        )}
      </div>
    </section>
  );
}
