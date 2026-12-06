import './Experiences.css';
import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { EDUCATION, EXPERIENCES, PROFICIENCY } from '../../data/portfolio';

const BAR_CELLS = 20;
const FILL_STEP_MS = 28;

function AsciiBar({ name, pct, active }) {
  const target = Math.round((pct / 100) * BAR_CELLS);
  const [filled, setFilled] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setFilled(target);
      return undefined;
    }
    const id = setInterval(() => {
      setFilled((current) => {
        if (current >= target) {
          clearInterval(id);
          return current;
        }
        return current + 1;
      });
    }, FILL_STEP_MS);
    return () => clearInterval(id);
  }, [active, target]);

  return (
    <li className="ex-bar">
      <span className="ex-bar-name">{name}</span>
      <span className="ex-bar-cells" aria-hidden="true">
        {Array.from({ length: BAR_CELLS }, (_, i) => (
          <span key={i} className={i < filled ? 'ex-cell ex-cell--on' : 'ex-cell'} />
        ))}
      </span>
      <span className="ex-bar-pct">{pct}%</span>
    </li>
  );
}

export default function Experiences() {
  const barsRef = useRef(null);
  const barsInView = useInView(barsRef, { once: true, margin: '-80px' });

  return (
    <section className="section" id="experience">
      <div className="section-head">
        <h2 className="section-title">
          <span className="prompt">~/</span>experience
        </h2>
        <p className="section-note">Research, teaching, IT and operations roles, most recent first.</p>
      </div>

      <div className="ex-grid">
        <ol className="ex-timeline">
          {EXPERIENCES.map((e) => (
            <li key={`${e.role}-${e.period}`} className="ex-item">
              <div className="ex-when">
                <span className="ex-period">{e.period}</span>
                <span className="ex-location">{e.location}</span>
              </div>
              <div className="ex-body">
                <h3 className="ex-role">{e.role}</h3>
                <p className="ex-company">{e.company}</p>
                <ul className="ex-points">
                  {e.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ul className="ex-skills" aria-label="Skills used">
                  {e.skills.map((s) => (
                    <li key={s} className="tag">{s}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <aside className="ex-aside">
          <div className="window">
            <div className="window-bar">cat education.txt</div>
            <div className="ex-panel">
              <h3 className="ex-degree">{EDUCATION.degree}</h3>
              <p className="ex-school">{EDUCATION.school}</p>
              <dl className="ex-facts">
                <div>
                  <dt>years</dt>
                  <dd>{EDUCATION.period}</dd>
                </div>
                <div>
                  <dt>gpa</dt>
                  <dd className="ex-gpa">{EDUCATION.gpa}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="window">
            <div className="window-bar">./proficiency --bars</div>
            <ul className="ex-panel ex-bars" ref={barsRef}>
              {PROFICIENCY.map(({ name, pct }) => (
                <AsciiBar key={name} name={name} pct={pct} active={barsInView} />
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
