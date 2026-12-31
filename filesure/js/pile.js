// The pile of boxes: sales you can count. One box is a round amount of rupees,
// the green part is profit, and red crates beside the pile are a loss.

import { money } from './format.js';

const NS = 'http://www.w3.org/2000/svg';
const W = 30, H = 24, DX = 9, DY = 7; // front face, and how far the sides lean back
const MOST = 120;                     // never draw more boxes than this
const CRATES = 9;

function s(tag, props = {}, ...children) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(props)) el.setAttribute(k, v);
  el.append(...children);
  return el;
}

// The smallest of 1, 2, 5, 10, 20, 50... that keeps the pile countable.
export function boxSize(largest) {
  for (let ten = 1; ; ten *= 10) {
    for (const step of [1, 2, 5]) if (largest / (step * ten) <= MOST) return step * ten;
  }
}

function box(x, y, kind) {
  const part = s('rect', { class: 'part', x, y, width: W, height: H });
  const g = s('g', { class: `box ${kind}` },
    s('path', { class: 'lid', d: `M${x} ${y}l${DX} ${-DY}h${W}l${-DX} ${DY}z` }),
    s('path', { class: 'edge', d: `M${x + W} ${y}l${DX} ${-DY}v${H}l${-DX} ${DY}z` }),
    s('rect', { class: 'face', x, y, width: W, height: H }),
    part,
    s('path', { class: 'tape', d: `M${x + W / 2 - 3} ${y}h6v${H * 0.38}h-6z` }));
  part.style.transformOrigin = `${x}px ${y}px`;
  return { g, part };
}

export function pile(years, cols) {
  const largest = Math.max(1, ...years.flatMap((y) => [y.revenue, y.asFiled.revenue]));
  const unit = boxSize(largest);
  const count = (v) => (v > 0 ? Math.max(1, Math.round(v / unit)) : 0);
  const total = count(largest);
  const rows = Math.ceil(total / cols);
  const losses = years.some((y) => y.profit < 0);
  const width = Math.min(cols, total) * W;
  const full = width + DX + (losses ? 3 * W + 34 : 6);
  const floor = Math.max(rows, 4) * H + 34;

  // Drawn left to right and bottom to top, so nearer boxes cover the ones behind.
  const boxes = Array.from({ length: total }, (_, i) =>
    box((i % cols) * W + 2, floor - (Math.floor(i / cols) + 1) * H, 'sale'));
  const crates = losses ? Array.from({ length: CRATES }, (_, i) =>
    box(width + 32 + (i % 3) * W, floor - (Math.floor(i / 3) + 1) * H, 'crate')) : [];
  const extra = s('text', { class: 'extra', x: width + 32, y: floor - 3 * H - 14 });
  const unknown = s('g', { class: 'unknown' },
    s('rect', { x: 3, y: floor - 4 * H, width: Math.min(width, 9 * W), height: 4 * H - 2, rx: 6 }),
    s('text', { x: 3 + Math.min(width, 9 * W) / 2, y: floor - 2 * H + 12 }, '?'));
  const svg = s('svg', { viewBox: `0 0 ${full} ${floor + 8}`, class: 'pile', role: 'img' },
    s('path', { class: 'ground', d: `M0 ${floor + 1}H${full}` }),
    unknown, ...boxes.map((b) => b.g), ...crates.map((b) => b.g), extra);

  let shown = 0;
  function fill(list, on, from) {
    list.forEach((b, i) => {
      const visible = i < on;
      const wait = visible ? Math.max(0, i - from) : Math.max(0, from - i);
      b.g.style.setProperty('--wait', `${Math.min(wait * 9, 650)}ms`);
      b.g.classList.toggle('in', visible);
    });
  }

  // figures: { revenue, profit }, or null when the year has no accounts
  function show(figures) {
    const n = figures ? count(figures.revenue) : 0;
    fill(boxes, n, shown);
    // Profit takes the last boxes of the pile, part boxes included.
    let left = figures ? Math.max(0, figures.profit) / unit : 0;
    for (let i = boxes.length - 1; i >= 0; i -= 1) {
      const share = i < n ? Math.min(1, left) : 0;
      left -= share;
      boxes[i].part.style.transform = `scaleX(${share})`;
      boxes[i].g.classList.toggle('all-profit', share === 1);
    }
    const lost = figures ? Math.max(0, -figures.profit) / unit : 0;
    fill(crates, Math.min(CRATES, Math.ceil(lost)), 0);
    crates.forEach((b, i) => { b.part.style.transform = `scaleX(${Math.min(1, Math.max(0, lost - i))})`; });
    extra.textContent = lost > CRATES ? `+${Math.ceil(lost) - CRATES} more` : '';
    unknown.classList.toggle('in', !figures);
    svg.setAttribute('aria-label', figures
      ? `A pile of ${n} ${n === 1 ? 'box' : 'boxes'} for ${money(figures.revenue)} of sales, with a ${figures.profit < 0 ? 'loss' : 'profit'} of ${money(Math.abs(figures.profit))}.`
      : 'No pile, because there are no accounts for this year.');
    shown = n;
  }
  return { svg, unit, losses, show };
}
