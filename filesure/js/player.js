// The story player: a pile of boxes, the words for the chosen year, and a chart
// of every year. Tap a year, drag the boxes, use the arrow keys, or press play.

import { h, icon } from './dom.js';
import { pile } from './pile.js';
import { chartScale, chartLabel, money, list } from './format.js';

const STEP = 3500; // milliseconds each year stays up while playing

export function player(record, story) {
  const chapters = story.chapters;
  const withMoney = chapters.filter((c) => c.year && !c.year.missing);
  const corrected = withMoney.filter((c) => c.year.changes.length);
  const sizes = withMoney.flatMap((c) => [c.year, c.year.asFiled]);
  const scale = chartScale(sizes.flatMap((v) => [v.revenue, v.profit]));
  const range = {
    revenue: extent(sizes.map((v) => v.revenue)),
    profit: extent(sizes.map((v) => v.profit)),
  };

  let current = chapters.length - 1;
  let mode = 'corrected';
  let timer = null;

  // ---------- chart ----------
  const columns = chapters.map((c, i) => {
    const hasMoney = c.year && !c.year.missing;
    const bars = hasMoney ? ['revenue', 'profit'].map((field) => {
      const value = h('span', { class: 'value' });
      const bar = h('span', { class: `bar ${field}` }, value);
      return { field, value, bar };
    }) : [];
    const spoken = h('span', { class: 'sr' });
    const plot = (field) => h('span', { class: `plot ${field}`, 'aria-hidden': 'true' },
      hasMoney ? bars.find((b) => b.field === field).bar
        : h('span', { class: 'gap' }, h('span', {}, 'No accounts')));
    const button = h('button', { type: 'button', class: 'col', onclick: () => { stop(); select(i); } },
      plot('revenue'), plot('profit'),
      spoken, h('span', { class: 'year', 'aria-hidden': 'true' }, h('span', {}, c.fy.slice(0, 4)), h('span', {}, `–${c.fy.slice(5)}`)));
    return { c, bars, button, spoken };
  });

  const wide = chapters.length > 14;
  const scroller = h('div', { class: 'scroller' },
    h('div', {
      class: `chart${range.profit.low < 0 ? ' has-loss' : ''}${wide ? ' wide' : ''}`,
      role: 'group',
      'aria-label': 'Revenue and profit by year. Use the left and right arrow keys to move between years.',
      style: { '--n': chapters.length, '--z': -range.profit.low / range.profit.span },
      onkeydown: onKey,
    },
    h('span', { class: 'band-name revenue' }, h('span', {}, h('b', {}, 'Revenue'), ` ${scale.name}`)),
    h('span', { class: 'band-name profit' }, h('span', {}, h('b', {}, 'Profit or loss'), ` ${scale.name}, larger scale`)),
    columns.map((x) => x.button)));

  function drawBars() {
    for (const { c, bars, spoken } of columns) {
      const shown = c.year && (mode === 'filed' ? c.year.asFiled : c.year);
      for (const { field, value, bar } of bars) {
        const v = shown[field];
        const { low, span } = range[field];
        const size = Math.abs(v) / span;
        const zero = -low / span;
        bar.style.setProperty('--from', v < 0 ? zero - size : zero);
        bar.style.setProperty('--size', size);
        bar.classList.toggle('down', v < 0);
        value.textContent = chartLabel(v, scale);
        value.classList.toggle('marked', c.year.changes.length > 0 && mode === 'corrected');
        value.classList.toggle('wrong', c.year.changes.length > 0 && mode === 'filed');
      }
      spoken.textContent = bars.length
        ? `${c.fy}: revenue ${money(shown.revenue)}, ${shown.profit < 0 ? 'loss' : 'profit'} ${money(Math.abs(shown.profit))}`
        : `${c.fy}: no accounts on file`;
    }
  }

  // ---------- switch between our figures and the filed ones ----------
  const modeNote = h('p', { class: 'mode-note', 'aria-live': 'polite' });
  const modeButtons = [['corrected', 'Corrected'], ['filed', 'As filed']].map(([key, label]) =>
    h('button', { type: 'button', 'data-mode': key, onclick: () => setMode(key) }, label));

  function setMode(next) {
    mode = next;
    modeButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    const names = list(corrected.slice(0, 6).map((c) => (mode === 'filed'
      ? `${c.fy} says ${money(c.year.asFiled.revenue)}` : c.fy)));
    modeNote.replaceChildren(...(mode === 'filed'
      ? [h('b', {}, 'Before our fixes: '), `${names}. Switch back to see the change.`]
      : [h('span', { class: 'marked' }, 'Marked figures'), ` were corrected or chosen by us: ${names}.`]));
    drawBars();
    drawPanel();
  }

  // ---------- the pile of boxes and the words beside it ----------
  const small = matchMedia('(max-width: 44rem)');
  const years = withMoney.map((c) => c.year);
  const makePile = () => pile(years, small.matches ? 12 : 13);
  let stack = makePile();
  const scene = h('div', { class: 'scene' }, stack.svg);
  small.addEventListener('change', () => {
    stack = makePile();
    scene.replaceChildren(stack.svg);
    drawPanel();
  });

  const when = h('p', { class: 'when' });
  const revenue = rolling();
  const profit = rolling();
  const profitName = h('dt', {}, 'Profit');
  const chips = { revenue: h('dd', { class: 'chip' }), profit: h('dd', { class: 'chip' }) };
  const numbers = h('dl', { class: 'numbers' },
    h('div', {}, h('dt', {}, 'Revenue'), revenue.el, chips.revenue),
    h('div', {}, profitName, profit.el, chips.profit));
  const words = h('div', { class: 'words', 'aria-live': 'polite' });
  const position = h('span', { class: 'position' });
  const back = h('button', { type: 'button', class: 'round', 'aria-label': 'Previous year', onclick: () => { stop(); select(current - 1); } }, icon('left'));
  const next = h('button', { type: 'button', class: 'round', 'aria-label': 'Next year', onclick: () => { stop(); select(current + 1); } }, icon('right'));

  function drawPanel() {
    const c = chapters[current];
    const year = c.year && !c.year.missing ? c.year : null;
    const shown = year && (mode === 'filed' ? year.asFiled : year);
    const changed = year && year.changes.length > 0;
    const filed = year && mode === 'filed'; // our sentences describe the corrected figures
    const flags = record.problems.filter((p) => p.fy === c.fy && p.kind !== 'repeat');

    when.textContent = c.fy;
    stack.show(shown);
    revenue.to(shown?.revenue);
    profit.to(shown && Math.abs(shown.profit));
    profitName.textContent = shown && shown.profit < 0 ? 'Loss' : 'Profit';
    profit.el.classList.toggle('loss', Boolean(shown && shown.profit < 0));
    numbers.classList.toggle('marked-row', Boolean(changed && !filed));
    numbers.classList.toggle('wrong-row', Boolean(changed && filed));
    for (const field of ['revenue', 'profit']) {
      const pct = filed ? null : c.growth?.[field];
      chips[field].textContent = pct ? `${pct < 0 ? 'Down' : 'Up'} ${Math.abs(pct).toLocaleString('en-IN')}%` : '';
      chips[field].classList.toggle('bad', pct < 0);
    }
    words.replaceChildren(h('div', { class: 'words-in' },
      h('h3', {}, filed ? 'What the filing says' : c.title),
      filed ? h('p', {}, `${money(shown.revenue)} of sales and a ${shown.profit < 0 ? 'loss' : 'profit'} of ${money(Math.abs(shown.profit))}${changed ? ', before our fix' : ''}.`)
        : c.text ? h('p', {}, c.text) : '',
      c.events.length ? h('ul', { class: 'events' }, c.events.map((e) => h('li', { class: e.minor ? 'minor' : null }, e.text))) : '',
      flags.map((p) => h('a', { class: `flag ${p.outcome}`, href: `#${p.anchor}` }, p.title))));
    position.textContent = `${current + 1} of ${chapters.length}`;
    back.disabled = current === 0;
    next.disabled = current === chapters.length - 1;
  }

  // Drag or swipe across the boxes to move through time.
  let grabbed = null;
  scene.addEventListener('pointerdown', (e) => { grabbed = e.clientX; stop(); });
  scene.addEventListener('pointermove', (e) => {
    if (grabbed === null || (e.pointerType === 'mouse' && !e.buttons)) return;
    const moved = e.clientX - grabbed;
    if (Math.abs(moved) < 45) return;
    grabbed = e.clientX;
    select(current + (moved < 0 ? 1 : -1));
  });
  for (const end of ['pointerup', 'pointercancel', 'pointerleave']) scene.addEventListener(end, () => { grabbed = null; });

  function select(i, focus = false) {
    if (i < 0 || i >= chapters.length) return;
    current = i;
    columns.forEach((x, n) => {
      x.button.setAttribute('aria-pressed', String(n === i));
      x.button.tabIndex = n === i ? 0 : -1;
    });
    progress.style.setProperty('--at', chapters.length > 1 ? i / (chapters.length - 1) : 1);
    drawPanel();
    keepInView();
    if (focus) columns[i].button.focus({ preventScroll: true });
    root.dispatchEvent(new CustomEvent('yearchange', { detail: chapters[i].fy }));
  }

  function keepInView() {
    if (!wide) return;
    const b = columns[current].button;
    scroller.scrollTo({ left: b.offsetLeft - scroller.clientWidth / 2 + b.offsetWidth / 2, behavior: calm() ? 'auto' : 'smooth' });
  }

  function onKey(event) {
    const to = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: chapters.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    stop();
    select(to, true);
  }

  // ---------- play ----------
  const playButton = h('button', { type: 'button', class: 'button solid play', onclick: () => (timer ? stop() : play()) });

  function play() {
    if (mode !== 'corrected') setMode('corrected');
    select(0);
    timer = setInterval(() => {
      if (!root.isConnected || current >= chapters.length - 1) stop();
      else select(current + 1);
    }, STEP);
    drawPlay();
  }
  function stop() {
    if (!timer) return;
    clearInterval(timer);
    timer = null;
    drawPlay();
  }
  function drawPlay() {
    playButton.replaceChildren(icon(timer ? 'pause' : 'play'), timer ? 'Pause' : 'Play the story');
    root.classList.toggle('playing', Boolean(timer));
  }

  const progress = h('div', { class: 'progress', 'aria-hidden': 'true' });
  const root = h('div', { class: 'player' }, progress,
    h('div', { class: 'controls' },
      playButton,
      corrected.length ? h('div', { class: 'segment', role: 'group', 'aria-label': 'Which figures to show' }, modeButtons) : ''),
    corrected.length ? modeNote : '',
    h('div', { class: 'stage' },
      h('div', { class: 'head' }, when, numbers),
      h('div', { class: 'show' }, scene,
        withMoney.length ? h('p', { class: 'legend' },
          h('span', { class: 'k sale' }, `One box is about ${money(stack.unit)} of revenue`),
          h('span', { class: 'k gain' }, 'Profit'),
          stack.losses ? h('span', { class: 'k lost' }, 'Loss') : '') : ''),
      h('div', { class: 'tell' }, words, h('div', { class: 'steps' }, back, position, next)),
      scroller));

  drawPlay();
  setMode('corrected');
  select(current);
  // Let the first pile drop in where it can be seen, not before.
  stack.show({ revenue: 0, profit: 0 });
  new IntersectionObserver((entries, watcher) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    watcher.disconnect();
    drawPanel();
  }, { threshold: 0.35 }).observe(scene);
  if (wide) requestAnimationFrame(keepInView);
  return {
    root,
    play,
    show(fy, figures) {
      const i = chapters.findIndex((c) => c.fy === fy);
      if (i < 0) return;
      stop();
      if (figures) setMode(figures);
      select(i);
    },
  };
}

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// A figure that rolls from its old value to the new one. Screen readers get the
// final value only.
function rolling() {
  const seen = h('span', { 'aria-hidden': 'true' });
  const heard = h('span', { class: 'sr' });
  const el = h('dd', { class: 'figure' }, seen, heard);
  let now = 0;
  let frame = 0;
  return {
    el,
    to(value) {
      cancelAnimationFrame(frame);
      el.classList.toggle('none', value == null);
      heard.textContent = value == null ? 'Not on file' : money(value);
      if (value == null) { seen.textContent = 'Not on file'; return; }
      if (calm() || document.hidden) { now = value; seen.textContent = money(value); return; }
      const from = now;
      const began = performance.now();
      const tick = (t) => {
        const p = Math.min(1, Math.max(0, (t - began) / 700));
        now = p === 1 ? value : from + (value - from) * (1 - (1 - p) ** 3);
        seen.textContent = money(Math.round(now));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    },
  };
}

function extent(values) {
  const low = Math.min(0, ...values);
  const high = Math.max(0, ...values);
  return { low, span: high - low || 1 };
}
