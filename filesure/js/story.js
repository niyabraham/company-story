// Step 3. Story: turn the audited record into sentences. No HTML here.

import { fyFrom, fyStart, fyOfDate } from './read.js';
import { byDate } from './audit.js';
import { CRORE, money, monthYear, longDate, list, count, plural, capital } from './format.js';

export function tellStory(record) {
  const filled = record.years.filter((y) => !y.missing);
  return {
    headline: headline(record, filled),
    summary: summary(record, filled),
    facts: facts(record),
    chapters: chapters(record),
    unplaced: record.rows.filter((r) => r.dateDoubt || (!r.filed && !r.fy))
      .map((r) => ({ text: eventText(r), doubt: r.dateDoubt ? 'loan-order' : 'no-date' })),
  };
}

export function shortName(name) {
  return name.replace(/\s+(private limited|pvt\.? ltd\.?|limited|ltd\.?|llp)$/i, '');
}

function headline(record, filled) {
  const short = shortName(record.name);
  const name = short.length > 45 ? 'This company' : short; // the full name sits just above
  if (filled.length < 2) return { start: 'The story of ', key: name === short ? name : 'this company', end: '' };
  const [a, b] = [filled[0], filled.at(-1)];
  const n = fyStart(b.fy) - fyStart(a.fy);
  const change = b.revenue / Math.max(1, a.revenue);
  const verb = change > 1.1 ? 'grew' : change < 0.9 ? 'shrank' : null;
  return verb
    ? { start: `${name} ${verb} from ${money(a.revenue)} to `, key: money(b.revenue), end: ` in ${plural(n, 'year')}` }
    : { start: `${name} stayed at about `, key: money(b.revenue), end: ` over ${plural(n, 'year')}` };
}

function summary(record, filled) {
  const out = [];
  const start = record.rows.find((r) => r.form === 'Incorporation' && r.filed);
  if (start) {
    const who = names(start.info.directors);
    out.push(`The company began in ${monthYear(start.filed)}${who ? ` with ${who} as ${start.info.directors.length === 1 ? 'director' : 'directors'}` : ''}.`);
  }
  if (!filled.length) return out;

  const losses = filled.filter((y) => y.profit < 0);
  if (!losses.length) out.push('It has not made a loss in any year on file.');
  else if (losses.length <= 3) {
    out.push(`It lost money in ${plural(losses.length, 'year')}: ${list(losses.map((y) => `${y.fy} (${money(-y.profit)})`))}.`);
    const after = filled.filter((y) => fyStart(y.fy) > fyStart(losses.at(-1).fy));
    if (after.length > 1) out.push('Every year on file since then has made a profit.');
  } else out.push(`It lost money in ${losses.length} of ${filled.length} years on file.`);

  const last = filled.at(-1);
  if (last.revenue > 0) {
    const amount = perHundred(last);
    out.push(last.profit >= 0
      ? `In ${last.fy} it earned ${money(last.profit)}, ${amount} of profit for every ₹100 of sales.`
      : `In ${last.fy} it lost ${money(-last.profit)}, ${amount} for every ₹100 of sales.`);
  }
  return out;
}

// Where things stand after the last filing.
function facts(record) {
  const rows = byDate(record.rows);
  const out = [];
  const start = rows.find((r) => r.form === 'Incorporation');
  const board = new Set(start?.info.directors);
  for (const r of rows) {
    if (r.form === 'Director joined' && r.info.name) board.add(r.info.name);
    if (r.form === 'Director left') board.delete(r.info.name);
  }
  if (board.size) out.push({ label: 'Directors now', value: names([...board]) });

  const holders = rows.filter((r) => r.form === 'Annual return' && r.info.shareholders != null).at(-1);
  if (holders) out.push({ label: 'Shareholders', value: `${holders.info.shareholders}, as of ${holders.fy ?? longDate(holders.filed)}` });

  const raised = rows.filter((r) => r.form === 'Share allotment' && Number.isFinite(r.info.raised_inr));
  if (raised.length) {
    out.push({ label: 'Raised by selling shares', value: money(raised.reduce((t, r) => t + r.info.raised_inr, 0)) });
  }
  const sum = (form) => rows.filter((r) => r.form === form && Number.isFinite(r.info.amount_inr))
    .reduce((t, r) => t + r.info.amount_inr, 0);
  const taken = sum('Loan registered');
  if (taken) {
    const left = taken - sum('Loan repaid');
    const doubt = rows.some((r) => r.dateDoubt);
    out.push({
      label: 'Bank loans',
      value: left > 0 ? `${money(left)} still open` : `${money(taken)} taken, recorded as repaid`,
      doubt: doubt ? 'loan-order' : null,
    });
  }
  return out;
}

function names(value) {
  const all = Array.isArray(value) ? value.map(String) : [];
  return all.length > 4 ? `${all.slice(0, 3).join(', ')} and ${all.length - 3} others` : list(all);
}

// One chapter for each financial year from the first event to the last.
function chapters(record) {
  const placed = new Map();
  const put = (fy, item) => placed.set(fy, [...(placed.get(fy) ?? []), item]);
  for (const r of byDate(record.rows)) {
    if (r.dateDoubt || r.form === 'Accounts') continue;
    // An annual return describes its financial year, not the day it was filed.
    put(r.fy ?? fyOfDate(r.filed), { id: r.id, text: eventText(r), minor: r.form === 'Annual return' });
  }
  const starts = [...placed.keys(), ...record.years.map((y) => y.fy)].map(fyStart);
  if (!starts.length) return [];

  const money_ = new Map(record.years.map((y) => [y.fy, y]));
  const out = [];
  let prev = null;
  let hadLoss = false;
  const best = { revenue: 0, profit: 0 }; // the highest so far, to spot a milestone
  // A wrong date such as 1016 must not create a thousand empty years.
  const from = Math.max(Math.min(...starts), Math.max(...starts) - 150);
  for (let s = from; s <= Math.max(...starts); s += 1) {
    const fy = fyFrom(s);
    const year = money_.get(fy);
    const events = placed.get(fy) ?? [];
    if (!year && !events.length) continue;
    out.push({ fy, year: year ?? null, ...describe(year, prev, hadLoss, best), events });
    if (year && !year.missing) {
      prev = year;
      hadLoss ||= year.profit < 0;
      best.revenue = Math.max(best.revenue, year.revenue);
      best.profit = Math.max(best.profit, year.profit);
    }
  }
  return out;
}

// The largest of ₹1, 5, 10, 50, 100… crore that this year passed for the first time.
function milestone(now, best) {
  let passed = null;
  for (let size = CRORE; size <= now && size < 1e15; size *= 10) {
    for (const mark of [size, size * 5]) if (best < mark && now >= mark) passed = mark;
  }
  return passed;
}

// "about ₹9", out of every ₹100 of sales.
function perHundred(year) {
  const per = Math.abs(year.profit / year.revenue * 100);
  return per < 1 ? 'less than ₹1' : `about ₹${Math.round(per).toLocaleString('en-IN')}`;
}

function kept(year) {
  if (!(year.revenue > 0) || !year.profit) return '';
  return year.profit > 0 ? ` It kept ${perHundred(year)} of every ₹100 of sales.`
    : ` It lost ${perHundred(year)} for every ₹100 of sales.`;
}

function describe(year, prev, hadLoss, best) {
  if (!year) return { title: 'No accounts for this year', text: '' };
  if (year.missing) {
    return { title: 'Accounts missing', text: 'No accounts are on file, so we cannot say how the year went.' };
  }
  const result = year.profit < 0 ? `a loss of ${money(-year.profit)}` : `a profit of ${money(year.profit)}`;
  if (!prev) {
    return { title: year.profit < 0 ? 'A first year with a loss' : 'A first year in profit',
      text: `${capital(money(year.revenue))} of sales and ${result}.${kept(year)}` };
  }
  const span = fyStart(year.fy) - fyStart(prev.fy);
  const over = span === 1 ? '' : ` over ${count(span)} years`;
  const ratio = year.revenue / Math.max(1, prev.revenue);
  const pct = Math.round(Math.abs(ratio - 1) * 100);
  const move = ratio >= 3 ? `Sales grew to about ${Math.round(ratio)} times the earlier level${over}`
    : ratio >= 2.15 ? `Sales more than doubled${over}`
    : ratio >= 1.95 ? `Sales about doubled${over}`
      : pct < 1 ? `Sales hardly changed${over}`
        : `Sales ${ratio > 1 ? 'rose' : 'fell'} ${pct}%${over}`;

  let title;
  if (year.profit < 0) title = prev.profit < 0 ? 'Another loss' : hadLoss ? 'Back to a loss' : 'The first loss';
  else if (prev.profit < 0) title = best.profit > 0 ? (span === 1 ? 'Back to profit' : 'In profit again') : 'The first turn to profit';
  else if (ratio < 0.99) title = 'Smaller, but in profit';
  else if (ratio >= 1.95) title = 'Sales doubled';
  else if (milestone(year.profit, best.profit)) title = `Profit passes ${money(milestone(year.profit, best.profit))}`;
  else if (milestone(year.revenue, best.revenue)) title = `Sales pass ${money(milestone(year.revenue, best.revenue))}`;
  else title = year.profit > prev.profit ? 'More sales, more profit' : 'More sales, less profit';
  // Percentages only make sense against the year just before, and between two profits.
  const growth = span === 1 ? {
    revenue: percent(year.revenue, prev.revenue),
    profit: year.profit > 0 && prev.profit > 0 ? percent(year.profit, prev.profit) : null,
  } : null;
  return { title, text: `${move}, with ${result}.${kept(year)}`, growth };
}

const percent = (now, before) => (before > 0 ? Math.round((now / before - 1) * 100) || null : null);

function eventText(r) {
  const x = r.info;
  const cash = (v) => (Number.isFinite(v) ? money(v) : 'an unknown amount');
  switch (r.form) {
    case 'Incorporation':
      return `Company formed${x.capital_inr != null ? ` with ${cash(x.capital_inr)} of capital` : ''}`;
    case 'Share allotment':
      return `Raised ${cash(x.raised_inr)} by issuing ${Number.isFinite(x.shares) ? x.shares.toLocaleString('en-IN') : 'new'} shares`;
    case 'Loan registered': return `Took a ${cash(x.amount_inr)} loan from ${x.lender ?? 'an unnamed lender'}`;
    case 'Loan repaid': return `Repaid the ${cash(x.amount_inr)} loan from ${x.lender ?? 'an unnamed lender'}`;
    case 'Director left': return `${x.name ?? 'A director'} left the board`;
    case 'Director joined': return `${x.name ?? 'A new director'} joined the board`;
    case 'Annual return':
      return x.shareholders != null ? `${plural(x.shareholders, 'shareholder')} on record`.replace(/^./, (c) => c.toUpperCase()) : 'Annual return filed';
    case 'Accounts': return `Accounts for ${r.fy ?? 'an unknown year'}`;
    default: return r.form;
  }
}
