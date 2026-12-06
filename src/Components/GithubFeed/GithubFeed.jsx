import './GithubFeed.css';
import { FiArrowUpRight, FiGithub, FiStar } from 'react-icons/fi';
import { formatRelative } from '../../hooks/useGithub';
import { GITHUB_USER } from '../../data/portfolio';

const LANGUAGE_COLORS = {
  Python: '#3572A5',
  'Jupyter Notebook': '#DA5B0B',
  JavaScript: '#E5C454',
  TypeScript: '#3178C6',
  HTML: '#E34C26',
  CSS: '#7C5CBF',
  'C#': '#178600',
  C: '#8A8A8A',
  Java: '#B07219',
};
const FALLBACK_COLOR = '#7A8A7F';
const RECENT_REPO_COUNT = 6;
const PROFILE_URL = `https://github.com/${GITHUB_USER}`;

function languageMix(repos) {
  const counts = repos.reduce((acc, repo) => {
    if (repo.language) acc[repo.language] = (acc[repo.language] ?? 0) + 1;
    return acc;
  }, {});
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([language, count]) => ({ language, count, pct: total ? (count / total) * 100 : 0 }));
}

function LoadingLines({ count }) {
  return (
    <ul className="gh-loading" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} style={{ width: `${55 + ((i * 17) % 40)}%` }} />
      ))}
    </ul>
  );
}

function ActivityLog({ github }) {
  if (github.status === 'loading') return <LoadingLines count={7} />;
  if (github.status === 'error' || github.activity.length === 0) {
    return (
      <p className="gh-empty">
        Live activity isn't available right now (GitHub limits anonymous requests). See it on{' '}
        <a href={PROFILE_URL} target="_blank" rel="noreferrer">my GitHub profile</a>.
      </p>
    );
  }
  return (
    <ol className="gh-log">
      {github.activity.map((item) => (
        <li key={item.id}>
          <a className="gh-log-row" href={item.url} target="_blank" rel="noreferrer">
            <span className="gh-sha">{item.sha}</span>
            <span className="gh-log-text">
              <span className="gh-repo">{item.repoName}</span> {item.message}
            </span>
            <time className="gh-time" dateTime={item.createdAt}>{formatRelative(item.createdAt)}</time>
          </a>
        </li>
      ))}
    </ol>
  );
}

function RecentRepos({ github }) {
  if (github.status === 'loading') return <LoadingLines count={6} />;
  if (github.status === 'error') return null;
  return (
    <ul className="gh-repos">
      {github.repos.slice(0, RECENT_REPO_COUNT).map((repo) => (
        <li key={repo.name}>
          <a className="gh-repo-card" href={repo.url} target="_blank" rel="noreferrer">
            <span className="gh-repo-name">
              {repo.name}
              <FiArrowUpRight aria-hidden="true" />
            </span>
            {repo.description && <span className="gh-repo-desc">{repo.description}</span>}
            <span className="gh-repo-meta">
              {repo.language && (
                <span>
                  <i style={{ background: LANGUAGE_COLORS[repo.language] ?? FALLBACK_COLOR }} aria-hidden="true" />
                  {repo.language}
                </span>
              )}
              {repo.stars > 0 && (
                <span>
                  <FiStar aria-hidden="true" /> {repo.stars}
                </span>
              )}
              <span>pushed {formatRelative(repo.pushedAt)}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function LanguageBar({ repos }) {
  const mix = languageMix(repos);
  if (mix.length === 0) return null;
  return (
    <div className="gh-langs">
      <div className="gh-langs-bar" role="img" aria-label={mix.map((m) => `${m.language} ${Math.round(m.pct)}%`).join(', ')}>
        {mix.map((m) => (
          <span key={m.language} style={{ width: `${m.pct}%`, background: LANGUAGE_COLORS[m.language] ?? FALLBACK_COLOR }} />
        ))}
      </div>
      <ul className="gh-langs-legend">
        {mix.map((m) => (
          <li key={m.language}>
            <i style={{ background: LANGUAGE_COLORS[m.language] ?? FALLBACK_COLOR }} aria-hidden="true" />
            {m.language} <span>{Math.round(m.pct)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function GithubFeed({ github }) {
  return (
    <section className="section" id="activity">
      <div className="section-head">
        <h2 className="section-title">
          <span className="prompt">~/</span>activity
        </h2>
        <p className="section-note">Pulled live from the GitHub API each time the page loads.</p>
      </div>

      <div className="gh-grid">
        <div className="window gh-window">
          <div className="window-bar">
            <span className="window-dots" aria-hidden="true"><span /><span /><span /></span>
            git log --all --oneline
          </div>
          <div className="gh-window-body">
            <ActivityLog github={github} />
          </div>
        </div>

        <div className="gh-side">
          <div className="gh-side-head">
            <h3 className="gh-side-title">Recently pushed</h3>
            <a className="gh-profile" href={PROFILE_URL} target="_blank" rel="noreferrer">
              <FiGithub aria-hidden="true" /> All repositories
            </a>
          </div>
          <RecentRepos github={github} />
          {github.status === 'ready' && <LanguageBar repos={github.repos} />}
        </div>
      </div>
    </section>
  );
}
