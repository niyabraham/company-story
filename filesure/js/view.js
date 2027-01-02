// Step 4. Show: put the story on the page. Decides layout, never facts.

import { h, icon } from './dom.js';
import { player } from './player.js';
import { money, longDate, plural, capital } from './format.js';

const FIRST_YEARS = 12;
const FIRST_ROWS = 30;

export function showStory(main, record, story) {
  nameAnchors(record.problems);
  const play = story.chapters.length ? player(record, story) : null;
  main.replaceChildren(...[
    opening(record, story),
    play && h('section', { id: 'story', 'aria-labelledby': 'story-title' }, h('div', { class: 'wrap' },
      h('h2', { class: 'sr', id: 'story-title' }, 'The story, one year at a time'), play.root)),
    facts(record, story),
    record.years.length && glance(story, play),
    problems(record, play),
    filings(record),
  ].filter(Boolean));
}

function nameAnchors(list) {
  const used = new Set();
  for (const p of list) {
    p.anchor = `p-${p.kind}${p.fy ? `-${p.fy}` : ''}`;
    while (used.has(p.anchor)) p.anchor += 'x';
    used.add(p.anchor);
  }
}

// Stops a line from breaking inside 2019-20 or ₹18.4 lakh.
const unbroken = (text) => text.replace(/(\d{4}-)(\d{2})\b/g, '$1\u2060$2').replace(/ (lakh|crore)\b/g, '\u00a0$1');

function opening(record, story) {
  const fixed = record.problems.filter((p) => p.outcome === 'fixed').length;
  const open = record.problems.filter((p) => p.outcome === 'open').length;
  const parts = [fixed && `${plural(fixed, 'problem')} we fixed`, open && `${plural(open, 'problem')} we could not settle`].filter(Boolean);
  const { start, key, end } = story.headline;
  return h('section', { class: 'hero' }, h('div', { class: 'wrap' },
    h('p', { class: 'company' }, record.name),
    h('h1', {}, unbroken(start), h('span', {}, unbroken(key)), end),
    h('p', { class: 'summary' }, unbroken(story.summary.join(' '))),
    h('div', { class: 'actions' },
      parts.length ? h('a', { href: '#problems' }, `See ${parts.join(' and ')}`) : '')));
}

// Where the company stands after its last filing.
function facts(record, story) {
  const loan = record.problems.find((p) => p.kind === 'loan-order');
  return story.facts.length && h('section', { id: 'now' }, h('div', { class: 'wrap' },
    h('h2', {}, 'Where it stands now'),
    h('dl', { class: 'facts' }, story.facts.map((f) => h('div', {},
      h('dt', {}, f.label),
      h('dd', {}, f.value),
      f.doubt && loan ? h('dd', { class: 'small' }, h('a', { href: `#${loan.anchor}` }, 'Date in doubt')) : '')))));
}

function glance(story, play) {
  const rows = story.chapters.map((c, i) => {
    const y = c.year && !c.year.missing ? c.year : null;
    const cell = (v, pct) => [h('span', { class: y.changes.length ? 'marked' : null }, money(v)), pct != null ? h('span', { class: `pct ${pct < 0 ? 'bad' : 'good'}` }, `${pct < 0 ? '−' : '+'}${Math.abs(pct).toLocaleString('en-IN')}%`) : ''];
    const row = h('tr', { hidden: i >= FIRST_YEARS, 'data-fy': c.fy },
      h('th', { scope: 'row' }, h('button', { type: 'button', class: 'link', onclick: () => {
        play.show(c.fy);
        document.getElementById('story').scrollIntoView();
      } }, c.fy)),
      h('td', { 'data-label': 'Revenue' }, y ? cell(y.revenue, c.growth?.revenue) : h('span', { class: 'none' }, 'Not on file')),
      h('td', { 'data-label': 'Profit', class: y && y.profit < 0 ? 'loss' : null }, y ? cell(y.profit, c.growth?.profit) : h('span', { class: 'none' }, 'Not on file')),
      h('td', { class: 'happened' }, [c.title, ...c.events.filter((e) => !e.minor).map((e) => e.text)].join('. ')));
    return row;
  });
  play.root.addEventListener('yearchange', (event) => {
    rows.forEach((r) => r.classList.toggle('on', r.dataset.fy === event.detail));
  });
  return h('section', { id: 'years' }, h('div', { class: 'wrap' },
    h('h2', {}, 'Every year at a glance'),
    h('p', { class: 'lead' }, 'A financial year runs from April to March. Events are placed by the date they were filed.'),
    h('table', { class: 'card years' },
      h('thead', {}, h('tr', {}, ['Year', 'Revenue', 'Profit', 'What happened'].map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {}, rows)),
    more(rows, FIRST_YEARS, 'years'),
    story.unplaced.length ? h('div', { class: 'unplaced' },
      h('h3', {}, 'Not placed in any year'),
      h('ul', {}, story.unplaced.map((u) => h('li', {}, `${u.text}. `, h('a', { href: `#p-${u.doubt}` }, 'Why the date is in doubt'))))) : ''));
}

function more(items, limit, word) {
  if (items.length <= limit) return '';
  const button = h('button', { type: 'button', class: 'button more' }, `Show all ${items.length} ${word}`);
  button.addEventListener('click', () => {
    items.forEach((el) => { el.hidden = false; });
    items[limit].setAttribute('tabindex', '-1');
    items[limit].focus({ preventScroll: true });
    button.remove();
  });
  return button;
}

const GROUPS = { all: 'All', fixed: 'Fixed', open: 'Could not settle', note: 'Worth knowing' };
const TAG = { fixed: 'Fixed', open: 'Not settled', note: 'Good to know' };

function problems(record, play) {
  if (!record.problems.length) {
    return h('section', { id: 'problems', class: 'band' }, h('div', { class: 'wrap' },
      h('h2', {}, 'No problems found in the filings'),
      h('p', { class: 'lead' }, 'We checked for repeats, mixed units, missing years and dates that cannot be right.')));
  }
  const cards = record.problems.map((p) => problem(p, record, play));
  const count = (key) => record.problems.filter((p) => key === 'all' || p.outcome === key).length;
  const tabs = Object.entries(GROUPS).filter(([key]) => count(key)).map(([key, label]) =>
    h('button', { type: 'button', class: 'tab', 'data-group': key, 'aria-pressed': String(key === 'all'), onclick: () => filter(key) },
      label, h('span', { class: 'count' }, String(count(key)))));
  function filter(key) {
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.group === key)));
    cards.forEach((c) => { c.hidden = key !== 'all' && c.dataset.outcome !== key; });
  }
  return h('section', { id: 'problems', class: 'band' }, h('div', { class: 'wrap' },
    h('h2', {}, 'Problems hidden in the filings'),
    h('p', { class: 'lead' }, 'Each picture shows what was wrong. Open one to see what we did and how sure we are.'),
    h('div', { class: 'tabs', role: 'group', 'aria-label': 'Filter problems' }, tabs),
    h('div', { class: 'cases' }, cards)));
}

// From a problem, go straight to the proof: the year in the story, or the filings.
function proof(p, all, record, play) {
  const year = record.years.find((y) => y.fy === p.fy);
  const compare = play && p.outcome === 'fixed' && year?.changes.length;
  const ids = all.filter((id) => record.filings.some((r) => r.id === id));
  return h('div', { class: 'proof' },
    compare ? h('button', { type: 'button', class: 'button', onclick: () => {
      play.show(p.fy, 'filed');
      document.getElementById('story').scrollIntoView();
    } }, 'See it before the fix') : '',
    ids.length ? h('button', { type: 'button', class: 'button', onclick: () => findFilings(ids) },
      ids.length === 1 ? 'See the filing' : 'See the filings') : '');
}

function findFilings(ids) {
  const section = document.getElementById('filings');
  const search = section.querySelector('input');
  section.querySelector('details').open = true;
  search.value = ids.join(', ');
  search.dispatchEvent(new Event('input'));
  section.scrollIntoView();
  search.focus({ preventScroll: true });
}

function problem(p, record, play) {
  const all = [...new Set(p.ids)];
  const ids = all.length > 8 ? `${all.slice(0, 8).join(', ')} and ${all.length - 8} more` : all.join(', ');
  return h('details', { class: `case card ${p.outcome}`, id: p.anchor, 'data-outcome': p.outcome },
    h('summary', {},
      h('span', { class: 'picture' }, picture(p.picture)),
      h('span', { class: `tag ${p.outcome}` }, TAG[p.outcome]),
      h('h3', {}, p.title),
      h('span', { class: 'open-me' }, 'What we did')),
    h('div', { class: 'case-body' },
      h('p', {}, h('b', {}, 'We found: '), p.found),
      h('p', {}, h('b', {}, 'We did: '), p.did),
      h('p', { class: 'meta' }, `How sure: ${p.sure.toLowerCase()}.`, ids ? ` ${all.length > 1 ? 'Filings' : 'Filing'} ${ids}.` : ''),
      proof(p, all, record, play)));
}

// A small drawing of each problem, so it can be understood before it is read.
function picture(p) {
  switch (p?.type) {
    case 'swap': return h('span', { class: 'swap' }, h('s', {}, p.from), icon('right'), h('span', { class: 'marked' }, p.to));
    case 'join': return h('span', { class: 'swap' }, h('span', { class: 'from' }, p.from.map((t) => h('span', { class: 'bit' }, t))), icon('right'), h('span', { class: 'marked' }, p.to));
    case 'row': return h('span', { class: 'row' }, p.items.map((i) => h('span', { class: `bit ${i.state}` }, i.text)));
    case 'dots': return h('span', { class: 'dots' }, h('span', { class: 'dot-row' }, Array.from({ length: Math.min(p.total, 40) }, (_, i) => h('span', { class: i < p.on ? 'on' : null }))), `${p.on} of ${p.total} ${p.name}`);
    case 'line': return h('span', { class: 'dates' }, p.items.map((i) => h('span', { class: i.bad ? 'bad-end' : null }, h('b', {}, i.name), i.at)));
    default: return h('span', { class: 'bit gone' }, '?');
  }
}

function filings(record) {
  const rows = record.filings.slice().sort((a, b) => (a.filed ?? '9').localeCompare(b.filed ?? '9') || a.index - b.index);
  const trs = rows.map((r, i) => h('tr', { hidden: i >= FIRST_ROWS, class: r.dropped ? 'dropped' : null },
    h('th', { scope: 'row' }, r.id),
    h('td', { 'data-label': 'Filed' }, r.filed ? longDate(r.filed) : 'No usable date'),
    h('td', { 'data-label': 'Form' }, r.form, r.fy ? ` for ${r.fy}` : ''),
    h('td', { 'data-label': 'As filed' }, asFiled(r)),
    h('td', { 'data-label': 'Status' }, r.dropped ?? (r.dateDoubt ? 'Date in doubt' : 'Used'))));
  const none = h('p', { class: 'lead', hidden: true }, 'No filing matches. Try a year, such as 2019, or a form, such as loan.');
  const moreButton = more(trs, FIRST_ROWS, 'filings');
  const search = h('input', { type: 'search', id: 'find', placeholder: 'Try “loan” or “2019”', oninput: () => {
    // Commas mean “any of these”.
    const q = search.value.toLowerCase().split(',').map((t) => t.trim()).filter(Boolean);
    trs.forEach((tr, i) => { tr.hidden = q.length ? !q.some((t) => tr.textContent.toLowerCase().includes(t)) : Boolean(moreButton && moreButton.isConnected && i >= FIRST_ROWS); });
    none.hidden = trs.some((tr) => !tr.hidden);
  } });
  return h('section', { id: 'filings' }, h('div', { class: 'wrap' },
    h('details', {},
      h('summary', {}, h('h2', {}, 'All filings'), h('span', {}, `${capital(plural(rows.length, 'filing'))}, exactly as filed`)),
      h('label', { for: 'find' }, 'Find a filing'), search, none,
      h('table', { class: 'card' },
        h('thead', {}, h('tr', {}, ['Number', 'Filed', 'Form', 'As filed', 'Status'].map((t) => h('th', { scope: 'col' }, t)))),
        h('tbody', {}, trs)),
      moreButton)));
}

const LABELS = { capital_inr: 'capital ₹', raised_inr: 'raised ₹', amount_inr: 'amount ₹' };
function asFiled(r) {
  const skip = new Set(['id', 'form', 'filed', 'financial_year']);
  const text = Object.entries(r.raw).filter(([k, v]) => !skip.has(k) && v != null).map(([k, v]) => {
    const shown = Array.isArray(v) ? v.join(', ') : typeof v === 'object' ? JSON.stringify(v)
      : k in LABELS && typeof v === 'number' ? v.toLocaleString('en-IN') : String(v);
    return `${LABELS[k] ?? `${k} `}${shown}`;
  }).join('; ');
  return text || 'No details';
}

export function showEmpty(main, record, openInput) {
  message(main, openInput, 'No filings yet, so no story yet',
    'A new company’s first filing is its incorporation. Its first accounts usually follow after its first financial year ends.', record.name);
}

export function showError(main, text, openInput) {
  message(main, openInput, 'We could not read these filings', text);
}

function message(main, openInput, title, text, name) {
  main.replaceChildren(h('section', { class: 'hero state' }, h('div', { class: 'wrap' },
    name ? h('p', { class: 'company' }, name) : '',
    h('h1', {}, title),
    h('p', { class: 'summary' }, text),
    h('div', { class: 'actions' }, h('button', { type: 'button', class: 'pill', onclick: openInput }, 'Try another file')))));
}
