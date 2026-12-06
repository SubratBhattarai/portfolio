import './Projects.css';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiGithub, FiLock, FiChevronRight, FiArrowUpRight } from 'react-icons/fi';
import { PROJECTS, PROJECT_KINDS } from '../../data/portfolio';

const PERMS_PUBLIC = 'drwxr-xr-x';
const PERMS_PRIVATE = 'drwx------';

function ProjectRow({ project, open, onToggle }) {
  const panelId = `project-panel-${project.id}`;

  return (
    <li className={`pj-row${open ? ' pj-row--open' : ''}`}>
      <button className="pj-summary" onClick={onToggle} aria-expanded={open} aria-controls={panelId}>
        <span className={`pj-perms${project.private ? ' pj-perms--private' : ''}`} aria-hidden="true">
          {project.private ? PERMS_PRIVATE : PERMS_PUBLIC}
        </span>
        <span className="pj-main">
          <span className="pj-title">
            {project.title}
            {project.private && (
              <span className="pj-private">
                <FiLock aria-hidden="true" /> (private)
              </span>
            )}
          </span>
          <span className="pj-blurb">{project.summary}</span>
        </span>
        <span className="pj-kind">{PROJECT_KINDS[project.kind]}</span>
        <span className="pj-year">{project.year}</span>
        <FiChevronRight className="pj-chevron" aria-hidden="true" />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            className="pj-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pj-panel-inner">
              <ul className="pj-details">
                {project.details.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <div className="pj-panel-side">
                <ul className="pj-stack" aria-label="Tech stack">
                  {project.stack.map((s) => (
                    <li key={s} className="tag">{s}</li>
                  ))}
                </ul>
                {project.github ? (
                  <a className="btn btn--ghost pj-link" href={project.github} target="_blank" rel="noreferrer">
                    <FiGithub aria-hidden="true" /> View repository <FiArrowUpRight aria-hidden="true" />
                  </a>
                ) : (
                  <p className="pj-norepo">
                    {project.private ? 'Private repository. Ask me for a walkthrough.' : 'Repository not public yet.'}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function Projects() {
  const [openId, setOpenId] = useState(PROJECTS[0].id);

  return (
    <section className="section" id="projects">
      <div className="section-head">
        <h2 className="section-title">
          <span className="prompt">~/</span>projects
        </h2>
        <p className="section-note">
          {PROJECTS.length} projects, newest work first. Open a row for details and the repository.
        </p>
      </div>

      <div className="pj-colhead" aria-hidden="true">
        <span>perms</span>
        <span>name</span>
        <span>area</span>
        <span>year</span>
      </div>
      <ul className="pj-list">
        {PROJECTS.map((project) => (
          <ProjectRow
            key={project.id}
            project={project}
            open={openId === project.id}
            onToggle={() => setOpenId((current) => (current === project.id ? null : project.id))}
          />
        ))}
      </ul>
    </section>
  );
}
