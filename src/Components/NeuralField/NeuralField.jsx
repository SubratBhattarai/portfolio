import './NeuralField.css';
import { useEffect, useRef } from 'react';

const LINK_DISTANCE = 130;
const CURSOR_RADIUS = 170;
const AREA_PER_NODE = 11000;
const MAX_NODES = 140;
const MIN_NODES = 36;

function readColors() {
  const styles = getComputedStyle(document.documentElement);
  return {
    signal: styles.getPropertyValue('--signal').trim() || '#5BE38C',
    faint: styles.getPropertyValue('--text-faint').trim() || '#5E6E63',
    line: styles.getPropertyValue('--line-strong').trim() || '#2E3E34',
    amber: styles.getPropertyValue('--amber').trim() || '#F2B84B',
    onSignal: styles.getPropertyValue('--on-signal').trim() || '#04140A',
  };
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const value = parseInt(clean.length === 3 ? clean.replace(/./g, '$&$&') : clean, 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function createNodes(width, height) {
  const count = Math.max(MIN_NODES, Math.min(MAX_NODES, Math.round((width * height) / AREA_PER_NODE)));
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    glow: 0,
  }));
}

export default function NeuralField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let nodes = [];
    let ripples = [];
    let colors = readColors();
    let rgb = { signal: hexToRgb(colors.signal), faint: hexToRgb(colors.faint), amber: hexToRgb(colors.amber) };
    let frameId = null;
    let visible = true;
    const pointer = { x: -9999, y: -9999, inside: false };

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNodes(width, height);
      if (reduceMotion) draw();
    };

    const refreshColors = () => {
      colors = readColors();
      rgb = { signal: hexToRgb(colors.signal), faint: hexToRgb(colors.faint), amber: hexToRgb(colors.amber) };
      if (reduceMotion) draw();
    };

    const step = () => {
      for (const node of nodes) {
        if (pointer.inside) {
          const dx = node.x - pointer.x;
          const dy = node.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < CURSOR_RADIUS && dist > 0.01) {
            const force = (1 - dist / CURSOR_RADIUS) * 0.55;
            node.vx += (dx / dist) * force;
            node.vy += (dy / dist) * force;
          }
        }
        for (const ripple of ripples) {
          const dist = Math.hypot(node.x - ripple.x, node.y - ripple.y);
          if (Math.abs(dist - ripple.r) < 18) {
            node.glow = 1;
            const push = 1.4 * ripple.life;
            node.vx += ((node.x - ripple.x) / (dist || 1)) * push;
            node.vy += ((node.y - ripple.y) / (dist || 1)) * push;
          }
        }
        node.vx = node.vx * 0.94 + (Math.random() - 0.5) * 0.04;
        node.vy = node.vy * 0.94 + (Math.random() - 0.5) * 0.04;
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
        node.x = Math.max(0, Math.min(width, node.x));
        node.y = Math.max(0, Math.min(height, node.y));
        node.glow *= 0.95;
      }
      ripples = ripples
        .map((r) => ({ ...r, r: r.r + 7, life: r.life * 0.975 }))
        .filter((r) => r.life > 0.05 && r.r < Math.max(width, height));
    };

    const drawCrosshair = () => {
      if (!pointer.inside) return;
      ctx.save();
      ctx.setLineDash([3, 5]);
      ctx.strokeStyle = colors.line;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, pointer.y + 0.5);
      ctx.lineTo(width, pointer.y + 0.5);
      ctx.moveTo(pointer.x + 0.5, 0);
      ctx.lineTo(pointer.x + 0.5, height);
      ctx.stroke();
      ctx.restore();

      ctx.font = '500 10px "Martian Mono", monospace';
      const yLabel = (1 - pointer.y / height).toFixed(3);
      const xLabel = (pointer.x / width).toFixed(3);
      const yWidth = ctx.measureText(yLabel).width + 12;
      ctx.fillStyle = colors.signal;
      ctx.fillRect(width - yWidth, pointer.y - 9, yWidth, 18);
      ctx.fillRect(pointer.x - 24, 70, 48, 18);
      ctx.fillStyle = colors.onSignal;
      ctx.fillText(yLabel, width - yWidth + 6, pointer.y + 4);
      ctx.fillText(xLabel, pointer.x - 18, 83);
    };

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const [sr, sg, sb] = rgb.signal;
      const [fr, fg, fb] = rgb.faint;

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist > LINK_DISTANCE) continue;
          const base = 1 - dist / LINK_DISTANCE;
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          const near = pointer.inside ? Math.max(0, 1 - Math.hypot(mx - pointer.x, my - pointer.y) / (CURSOR_RADIUS * 1.4)) : 0;
          const glow = Math.max(near, (a.glow + b.glow) / 2);
          ctx.strokeStyle = glow > 0.05
            ? `rgba(${sr},${sg},${sb},${(base * (0.25 + glow * 0.75)).toFixed(3)})`
            : `rgba(${fr},${fg},${fb},${(base * 0.28).toFixed(3)})`;
          ctx.lineWidth = glow > 0.05 ? 1 + glow * 0.6 : 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (const node of nodes) {
        const near = pointer.inside ? Math.max(0, 1 - Math.hypot(node.x - pointer.x, node.y - pointer.y) / CURSOR_RADIUS) : 0;
        const glow = Math.max(near, node.glow);
        ctx.fillStyle = glow > 0.05 ? `rgba(${sr},${sg},${sb},${(0.45 + glow * 0.55).toFixed(3)})` : `rgba(${fr},${fg},${fb},0.6)`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.6 + glow * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const ripple of ripples) {
        const [ar, ag, ab] = rgb.amber;
        ctx.strokeStyle = `rgba(${ar},${ag},${ab},${(ripple.life * 0.5).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      drawCrosshair();
    }

    const loop = () => {
      step();
      draw();
      frameId = visible && !document.hidden ? requestAnimationFrame(loop) : null;
    };

    const start = () => {
      if (!reduceMotion && frameId === null && visible && !document.hidden) frameId = requestAnimationFrame(loop);
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = e.pointerType === 'mouse' && pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
    };

    const onPointerDown = (e) => {
      if (e.target.closest('a, button, input, textarea')) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
      ripples.push({ x, y, r: 0, life: 1 });
    };

    const onLeave = () => {
      pointer.inside = false;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas.parentElement);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    visibilityObserver.observe(canvas);
    const themeObserver = new MutationObserver(refreshColors);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const onVisibility = () => start();

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    resize();
    start();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="neural-field" aria-hidden="true" />;
}
