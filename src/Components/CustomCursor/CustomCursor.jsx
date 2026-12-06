import './CustomCursor.css';
import { useEffect, useRef, useState } from 'react';

const RING_LERP = 0.18;
const INTERACTIVE = 'a, button, [role="option"], summary, label';
const TEXT_INPUT = 'input, textarea';

function canUseCustomCursor() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function CustomCursor() {
  const [enabled] = useState(canUseCustomCursor);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const readoutRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    const mouse = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let frameId = null;

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      readoutRef.current.textContent = `${String(Math.round(mouse.x)).padStart(4, '0')} ${String(Math.round(mouse.y)).padStart(4, '0')}`;
      root.classList.remove('cursor-hidden');
    };

    const onOver = (e) => {
      const target = e.target;
      root.classList.toggle('cursor-hover', Boolean(target.closest?.(INTERACTIVE)));
      root.classList.toggle('cursor-text', Boolean(target.closest?.(TEXT_INPUT)));
    };

    const onDown = () => root.classList.add('cursor-down');
    const onUp = () => root.classList.remove('cursor-down');
    const onLeave = () => root.classList.add('cursor-hidden');

    const animate = () => {
      ring.x += (mouse.x - ring.x) * RING_LERP;
      ring.y += (mouse.y - ring.y) * RING_LERP;
      ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      frameId = requestAnimationFrame(animate);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('pointerup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      root.classList.remove('has-custom-cursor', 'cursor-hover', 'cursor-text', 'cursor-down', 'cursor-hidden');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="cursor" aria-hidden="true">
      <div ref={ringRef} className="cursor-ring">
        <span className="cursor-tick cursor-tick--t" />
        <span className="cursor-tick cursor-tick--r" />
        <span className="cursor-tick cursor-tick--b" />
        <span className="cursor-tick cursor-tick--l" />
      </div>
      <div ref={dotRef} className="cursor-dot">
        <span ref={readoutRef} className="cursor-readout" />
      </div>
    </div>
  );
}
