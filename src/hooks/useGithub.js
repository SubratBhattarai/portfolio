import { useEffect, useState } from 'react';
import { GITHUB_USER } from '../data/portfolio';

const CACHE_KEY = 'sb-github-cache-v1';
const CACHE_TTL_MS = 15 * 60 * 1000;
const API = 'https://api.github.com';

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const cached = JSON.parse(raw);
    if (Date.now() - cached.savedAt > CACHE_TTL_MS) return null;
    return cached;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ...data, savedAt: Date.now() }));
  } catch {
    /* storage unavailable */
  }
}

function toRepo(raw) {
  return {
    name: raw.name,
    description: raw.description,
    language: raw.language,
    url: raw.html_url,
    pushedAt: raw.pushed_at,
    stars: raw.stargazers_count,
    fork: raw.fork,
  };
}

function describeEvent(event) {
  const repoName = event.repo.name.split('/')[1];
  const { payload = {} } = event;
  switch (event.type) {
    case 'PushEvent': {
      const commits = payload.commits ?? [];
      const sha = (payload.head ?? commits[commits.length - 1]?.sha ?? '').slice(0, 7);
      const branch = (payload.ref ?? '').replace('refs/heads/', '');
      const message = commits.length
        ? commits[commits.length - 1].message.split('\n')[0]
        : `pushed to ${branch || 'main'}`;
      return { sha, repoName, message };
    }
    case 'CreateEvent':
      return { sha: 'create', repoName, message: `created ${payload.ref_type}${payload.ref ? ` ${payload.ref}` : ''}` };
    case 'PullRequestEvent':
      return { sha: 'pr', repoName, message: `${payload.action} pull request: ${payload.pull_request?.title ?? ''}` };
    case 'IssuesEvent':
      return { sha: 'issue', repoName, message: `${payload.action} issue: ${payload.issue?.title ?? ''}` };
    case 'WatchEvent':
      return { sha: 'star', repoName, message: 'starred the repo' };
    case 'PublicEvent':
      return { sha: 'public', repoName, message: 'made the repo public' };
    default:
      return null;
  }
}

function toActivity(rawEvents) {
  return rawEvents
    .map((event) => {
      const described = describeEvent(event);
      return described ? { id: event.id, createdAt: event.created_at, url: `https://github.com/${event.repo.name}`, ...described } : null;
    })
    .filter(Boolean)
    .slice(0, 10);
}

export default function useGithub() {
  const [state, setState] = useState(() => {
    const cached = readCache();
    return cached ? { status: 'ready', repos: cached.repos, activity: cached.activity } : { status: 'loading', repos: [], activity: [] };
  });

  useEffect(() => {
    if (state.status === 'ready') return undefined;
    const controller = new AbortController();

    const load = async () => {
      try {
        const [reposRes, eventsRes] = await Promise.all([
          fetch(`${API}/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`, { signal: controller.signal }),
          fetch(`${API}/users/${GITHUB_USER}/events/public?per_page=40`, { signal: controller.signal }),
        ]);
        if (!reposRes.ok) throw new Error(`GitHub responded ${reposRes.status}`);
        const repos = (await reposRes.json()).map(toRepo).filter((r) => !r.fork);
        const activity = eventsRes.ok ? toActivity(await eventsRes.json()) : [];
        writeCache({ repos, activity });
        setState({ status: 'ready', repos, activity });
      } catch (error) {
        if (error.name === 'AbortError') return;
        setState({ status: 'error', repos: [], activity: [] });
      }
    };

    load();
    return () => controller.abort();
  }, [state.status]);

  return state;
}

export function formatRelative(isoDate) {
  const seconds = Math.max(0, (Date.now() - new Date(isoDate).getTime()) / 1000);
  const units = [
    ['y', 31536000],
    ['mo', 2592000],
    ['d', 86400],
    ['h', 3600],
    ['m', 60],
  ];
  for (const [label, size] of units) {
    if (seconds >= size) return `${Math.floor(seconds / size)}${label} ago`;
  }
  return 'just now';
}
