import { render, screen } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  window.matchMedia = window.matchMedia || ((query) => ({
    matches: false, media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {},
  }));
  global.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
  global.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
  global.fetch = () => Promise.resolve({ ok: false, json: () => Promise.resolve([]) });
  HTMLCanvasElement.prototype.getContext = () => null;
});

test('renders the projects section', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /projects/i })).toBeInTheDocument();
});
