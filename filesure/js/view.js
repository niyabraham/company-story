// Step 4. Show: put the story on the page. Decides layout, never facts.

import { h } from './dom.js';
import { charts } from './chart.js';
import { money, longDate, plural, capital } from './format.js';

const FIRST_YEARS = 12;
const FIRST_ROWS = 30;

export function showStory(main, record, story) {
  const hasMoney = record.years.length > 0;
  main.replaceChildren(
    opening(record, story),
    hasMoney ? h('section', { id: 'money', class: 'wrap' },
      h('h2', {}, 'How the money changed'),
      record.years.some((y) => y.changes.length)
        ? h('p', { class: 'key' }, h('span', { class: 'marked' }, 'Highlighted figures'),
          ' are ones we corrected or chose between. Select a year to see what happened. The two charts have different scales.')
        : h('p', { class: 'key' }, 'Select a year to see what happened. The two charts have different scales.'),
      charts(record.years)) : '',
    yearByYear(story, record),
    problems(record),
    filings(record));
}

// Stops a line from breaking inside a year such as 2019-20.
const unbroken = (text) => text.replace(/(\d{4}-)(\d{2})\b/g, '$1\u2060$2');

function opening(record, story) {
  const fixed = record.problems.filter((p) => p.outcome === 'fixed').length;
  const open = record.problems.filter((p) => p.outcome === 'open').length;
  const parts = [fixed && `${plural(fixed, 'problem')} we fixed`, open && `${plural(open, open === fixed ? 'more' : 'problem', open === fixed ? 'more' : 'problems')} we could not settle`].filter(Boolean);
  return h('section', { class: 'wrap opening' },
    h('p', { class: 'company' }, record.name),
    h('h1', {}, story.headline),
    h('div', { class: 'opening-body' },
      h('div', { class: 'summary' },
        h('p', {}, unbroken(story.summary.join(' '))),
        parts.length ? h('p', {}, `The filings have ${parts.join(', and ')}. `, h('a', { href: '#problems' }, 'See what we did')) : ''),
      story.facts.length ? h('dl', { class: 'facts' }, story.facts.map((f) => h('div', {},
        h('dt', {}, f.label),
        h('dd', {}, f.value, f.doubt ? [' ', h('a', { href: `#p-${f.doubt}` }, 'Date in doubt')] : '')))) : ''));
}

function yearByYear(story, record) {
  const where = (fy) => record.problems.filter((p) => p.fy === fy && p.kind !== 'repeat');
  const items = story.chapters.map((c, i) => h('li', { id: `y-${c.fy}`, tabindex: '-1', hidden: i >= FIRST_YEARS, class: c.year?.missing ? 'is-missing' : null },
    h('p', { class: 'when' }, c.fy),
    h('div', { class: 'what' },
      h('h3', {}, c.title),
      c.text ? h('p', {}, c.text) : '',
      c.events.length ? h('ul', { class: 'events' }, c.events.map((e) => h('li', { class: e.minor ? 'minor' : null }, e.text))) : '',
      where(c.fy).map((p) => h('p', { class: 'flag' }, h('a', { href: `#p-${p.kind}${p.fy ? `-${p.fy}` : ''}` }, p.title)))),
    c.year && !c.year.missing ? h('dl', { class: 'pair' },
      h('div', {}, h('dt', {}, 'Revenue'), h('dd', {}, figure(c.year.revenue, c.year))),
      h('div', {}, h('dt', {}, c.year.profit < 0 ? 'Loss' : 'Profit'), h('dd', { class: c.year.profit < 0 ? 'loss' : null }, figure(Math.abs(c.year.profit), c.year)))) : ''));

  const listEl = h('ol', { class: 'years' }, items);
  return h('section', { id: 'years', class: 'wrap' },
    h('h2', {}, 'Year by year'),
    h('p', { class: 'key' }, 'A financial year runs from April to March. Events are placed by the date they were filed.'),
    listEl,
    more(items, FIRST_YEARS, 'years'),
    story.unplaced.length ? h('div', { class: 'unplaced' },
      h('h3', {}, 'Not placed in any year'),
      h('ul', {}, story.unplaced.map((u) => h('li', {}, `${u.text}. `, h('a', { href: `#p-${u.doubt}` }, 'Why the date is in doubt'))))) : '');
}

const figure = (value, year) => h('span', { class: year.changes.length ? 'marked' : null }, money(value));

function more(items, limit, word) {
  if (items.length <= limit) return '';
  const button = h('button', { type: 'button', class: 'button' }, `Show all ${items.length} ${word}`);
  button.addEventListener('click', () => {
    items.forEach((el) => { el.hidden = false; });
    items[limit].setAttribute('tabindex', '-1');
    items[limit].focus({ preventScroll: true });
    button.remove();
  });
  return button;
}

const GROUPS = [
  ['fixed', 'Fixed on this page'],
  ['open', 'Could not be settled'],
  ['note', 'Worth knowing'],
];

function problems(record) {
  const used = new Set();
  const body = GROUPS.map(([key, title]) => {
    const group = record.problems.filter((p) => p.outcome === key);
    if (!group.length) return '';
    return h('div', { class: `group ${key}` },
      h('h3', {}, title),
      h('div', { class: 'cases' }, group.map((p) => {
        let id = `p-${p.kind}${p.fy && p.kind !== 'loan-order' ? `-${p.fy}` : ''}`;
        while (used.has(id)) id += 'x';
        used.add(id);
        return problem(p, id);
      })));
  });
  return h('section', { id: 'problems', class: 'wrap' },
    h('h2', {}, 'Problems in the filings'),
    record.problems.length
      ? h('p', { class: 'key' }, 'Everything we found, what we did about it, and how sure we are.')
      : h('p', { class: 'key' }, 'We checked for repeats, mixed units, missing years and dates that cannot be right, and found none.'),
    body);
}

function problem(p, id) {
  const ids = p.ids.length > 8 ? `${p.ids.slice(0, 8).join(', ')} and ${p.ids.length - 8} more` : [...new Set(p.ids)].join(', ');
  return h('article', { class: 'case', id, tabindex: '-1' },
    h('h4', {}, p.title),
    p.before ? h('p', { class: 'swap' }, h('s', {}, h('span', { class: 'sr' }, 'Was '), p.before), ' ', h('span', { class: 'marked' }, h('span', { class: 'sr' }, 'now '), p.after), ' revenue') : '',
    h('p', {}, p.found),
    h('p', {}, h('strong', {}, 'What we did: '), p.did),
    h('p', { class: 'meta' }, `How sure: ${p.sure.toLowerCase()}.`, ids ? ` ${[...new Set(p.ids)].length > 1 ? 'Filings' : 'Filing'} ${ids}.` : ''));
}

function filings(record) {
  const rows = record.filings.slice().sort((a, b) => (a.filed ?? '9').localeCompare(b.filed ?? '9') || a.index - b.index);
  const trs = rows.map((r, i) => h('tr', { hidden: i >= FIRST_ROWS, class: r.dropped ? 'dropped' : null },
    h('th', { scope: 'row' }, r.id),
    h('td', { 'data-label': 'Filed' }, r.filed ? longDate(r.filed) : 'No usable date'),
    h('td', { 'data-label': 'Form' }, r.form, r.fy ? ` for ${r.fy}` : ''),
    h('td', { 'data-label': 'As filed' }, asFiled(r)),
    h('td', { 'data-label': 'Status' }, r.dropped ?? (r.dateDoubt ? 'Date in doubt' : 'Used'))));
  return h('section', { id: 'filings', class: 'wrap' },
    h('details', {},
      h('summary', {}, h('h2', {}, 'All filings'), h('span', {}, `${capital(plural(rows.length, 'filing'))}, exactly as filed`)),
      h('table', {},
        h('thead', {}, h('tr', {}, ['Number', 'Filed', 'Form', 'As filed', 'Status'].map((t) => h('th', { scope: 'col' }, t)))),
        h('tbody', {}, trs)),
      more(trs, FIRST_ROWS, 'filings')));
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
  main.replaceChildren(h('section', { class: 'wrap opening state' },
    h('p', { class: 'company' }, record.name),
    h('h1', {}, 'No filings yet, so no story yet'),
    h('p', {}, 'A new company’s first filing is its incorporation. Its first accounts usually follow after its first financial year ends.'),
    h('button', { type: 'button', class: 'button solid', onclick: openInput }, 'Try another file')));
}

export function showError(main, message, openInput) {
  main.replaceChildren(h('section', { class: 'wrap opening state' },
    h('h1', {}, 'We could not read these filings'),
    h('p', {}, message),
    h('button', { type: 'button', class: 'button solid', onclick: openInput }, 'Try another file')));
}
