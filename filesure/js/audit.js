// Step 2. Audit: find the problems, decide what to do about each one, and
// write down every decision. The page never changes a figure silently.
//
// Each problem has an outcome:
//   fixed  we changed or chose what the page shows
//   open   we could not settle it, so the page says so
//   note   nothing is wrong for certain, but a careful reader should know

import { UNITS, fyFrom, fyStart, fyOfDate } from './read.js';
import { money, longDate, monthYear, list, plural, capital } from './format.js';

export function audit(company) {
  const problems = [];
  const add = (p) => problems.push({ ids: [], fy: null, ...p });

  const rows = removeRepeats(company.filings, add);
  checkDates(rows, add);
  const accounts = chooseAccounts(rows, add);
  fixUnits(accounts, add);
  const years = fillYears(accounts, add);
  checkLoans(rows, add);
  checkDirectors(rows, add);
  checkLateAccounts(rows, add);
  checkAnnualReturns(rows, accounts, add);
  checkShortFirstYear(rows, accounts, add);
  checkNumberOrder(rows, add);

  const rank = { fixed: 0, open: 1, note: 2 };
  problems.sort((a, b) => rank[a.outcome] - rank[b.outcome]);
  return { ...company, rows, years, problems };
}

// ---------- repeats and dates ----------

function fingerprint(row) {
  const { filed, ...rest } = row.raw;
  const sorted = Object.keys(rest).sort().map((k) => [k, rest[k]]);
  return JSON.stringify([row.filed ?? filed, sorted]);
}

function removeRepeats(filings, add) {
  const seen = new Map();
  const kept = [];
  for (const row of filings) {
    const key = fingerprint(row);
    const first = seen.get(key);
    if (first && row.hasId) {
      row.dropped = 'Repeat of another filing';
      const styles = first.raw.filed !== row.raw.filed;
      add({
        kind: 'repeat', outcome: 'fixed', ids: [row.id], fy: row.fy,
        title: `The same filing appears twice${row.fy ? ` for ${row.fy}` : ''}`,
        found: `${row.id} is listed two times with the same details${styles
          ? `. Only the way the date is written differs: “${first.raw.filed}” and “${row.raw.filed}”` : ''}.`,
        did: 'We counted it once.',
        picture: { type: 'swap', from: `${row.id}, ${row.id}`, to: row.id },
        sure: 'Certain',
      });
    } else {
      seen.set(key, row);
      kept.push(row);
    }
  }
  const byId = new Map();
  for (const row of kept) {
    if (!row.hasId) continue;
    if (byId.has(row.id)) {
      add({
        kind: 'same-id', outcome: 'open', ids: [row.id],
        title: 'Two different filings share one number',
        found: `${row.id} is used for more than one filing, and their details do not match.`,
        did: 'We kept both. The original documents would show which number is wrong.',
        sure: 'Cannot tell',
      });
    }
    byId.set(row.id, row);
  }
  return kept;
}

function checkDates(rows, add) {
  const dayFirst = rows.filter((r) => r.dateStyle === 'day-first');
  if (dayFirst.length) {
    const example = dayFirst[0];
    const unclear = dayFirst.some((r) => +String(r.raw.filed).split(/[/.-]/)[0] <= 12);
    add({
      kind: 'date-style', outcome: 'fixed', ids: dayFirst.map((r) => r.id),
      title: 'Dates are written in two different ways',
      found: `Most dates put the year first. ${example.id} has “${example.raw.filed}” instead.`,
      did: `We read it day first, the usual way in India: ${longDate(example.filed)}.`,
      sure: unclear ? 'Likely' : 'Certain',
      picture: { type: 'swap', from: String(example.raw.filed), to: longDate(example.filed) },
    });
  }
  const bad = rows.filter((r) => !r.filed);
  if (bad.length) {
    add({
      kind: 'no-date', outcome: 'open', ids: bad.map((r) => r.id),
      title: `${capital(plural(bad.length, 'filing has', 'filings have'))} no usable date`,
      found: 'The date is missing or is not a real calendar date.',
      did: 'We kept these out of the year-by-year story unless they name their financial year.',
      sure: 'Cannot tell',
    });
  }
}

// ---------- accounts: one set of figures per year ----------

function chooseAccounts(rows, add) {
  const byYear = new Map();
  const unusable = [];
  for (const row of rows.filter((r) => r.form === 'Accounts')) {
    if (!row.fy || row.revenue == null || row.profit == null || row.revenue < 0) {
      unusable.push(row);
      continue;
    }
    byYear.set(row.fy, [...(byYear.get(row.fy) ?? []), row]);
  }
  if (unusable.length) {
    unusable.forEach((r) => { r.dropped = 'Figures could not be read'; });
    add({
      kind: 'unusable', outcome: 'open', ids: unusable.map((r) => r.id),
      title: `${capital(plural(unusable.length, 'set'))} of accounts could not be read`,
      found: 'The year, unit, revenue or profit is missing or is not a sensible value.',
      did: 'We left these figures out and did not guess them.',
      sure: 'Cannot tell',
    });
  }

  const chosen = [];
  for (const [fy, options] of byYear) {
    options.sort((a, b) => (a.revised - b.revised) || (a.filed ?? '').localeCompare(b.filed ?? ''));
    const last = options.at(-1);
    const { revenue, profit } = options[0];
    // asFiled keeps the first figures filed, so a reader can compare them with ours.
    chosen.push({ fy, row: last, revenue: last.revenue, profit: last.profit, asFiled: { revenue, profit }, changes: [] });
    if (options.length === 1) continue;

    const first = options[0];
    options.slice(0, -1).forEach((r) => { r.dropped = `Replaced by ${last.id}`; });
    chosen.at(-1).changes.push('revised');
    add({
      kind: 'revised', outcome: last.revised ? 'fixed' : 'open', ids: options.map((r) => r.id), fy,
      title: `${fy} has ${plural(options.length, 'set')} of accounts`,
      found: `Filed first: revenue ${money(first.revenue)}, profit ${money(first.profit)}. Filed later${last.revised ? ' and marked “Revised”' : ''}: revenue ${money(last.revenue)}, profit ${money(last.profit)}.`,
      did: last.revised
        ? 'We used the revised figures, because they replace the first set.'
        : 'We used the latest set. Nothing in the filing says which one is final.',
      sure: last.revised ? 'Certain' : 'Cannot tell',
      picture: { type: 'swap', from: money(first.revenue), to: money(last.revenue) },
    });
  }
  return chosen.sort((a, b) => fyStart(a.fy) - fyStart(b.fy));
}

// ---------- units ----------
// Accounts filed in the wrong unit are out by 100 times or more. We change a
// unit only if a year is more than 10 times away from BOTH its neighbours, and
// another unit brings it within 3 times of both. Real booms and crashes do not
// pass that test. First and last years have one neighbour, so we only warn.

const gap = (a, b) => Math.max(a, b) / Math.max(1, Math.min(a, b));

function fixUnits(accounts, add) {
  accounts.forEach((year, i) => {
    const near = [accounts[i - 1], accounts[i + 1]].filter(Boolean).map((y) => y.revenue);
    if (near.length < 2 || !near.every((n) => gap(year.revenue, n) > 10)) return;
    const typed = year.row.raw.revenue;
    const best = Object.entries(UNITS)
      .map(([unit, size]) => ({ unit, size, worst: Math.max(...near.map((n) => gap(typed * size, n))) }))
      .sort((a, b) => a.worst - b.worst)[0];
    if (best.worst > 3 || best.unit === year.row.unit) return;

    const wasRevenue = year.revenue;
    year.revenue = Math.round(typed * best.size);
    year.profit = Math.round(year.row.raw.profit * best.size);
    year.changes.push('unit');
    add({
      kind: 'unit', outcome: 'fixed', ids: [year.row.id], fy: year.fy,
      title: `${year.fy} looks filed in the wrong unit`,
      found: `The accounts say revenue was ${typed} ${year.row.unit}, which is ${money(wasRevenue)}. The years on either side were ${money(near[0])} and ${money(near[1])}.`,
      did: `We read the figures as ${best.unit}: revenue ${money(year.revenue)}, profit ${money(year.profit)}. That fits both neighbouring years.`,
      sure: 'Very likely',
      picture: { type: 'swap', from: `${typed} ${year.row.unit}`, to: `${typed} ${best.unit}` },
    });
  });

  // Runs after the corrections, so a bad neighbour cannot cause a false alarm.
  for (const [i, j] of [[0, 1], [accounts.length - 1, accounts.length - 2]]) {
    const year = accounts[i];
    const next = accounts[j];
    if (!year || !next || gap(year.revenue, next.revenue) <= 50) continue;
    add({
      kind: 'unit-doubt', outcome: 'open', ids: [year.row.id], fy: year.fy,
      title: `${year.fy} may be in the wrong unit`,
      found: `Revenue is ${money(year.revenue)}, against ${money(next.revenue)} in ${next.fy}.`,
      did: 'We show it as filed. With only one neighbouring year to compare, we cannot be sure.',
      sure: 'Cannot tell',
    });
  }

  const units = [...new Set(accounts.map((y) => y.row.unit))];
  if (units.length > 1) {
    add({
      kind: 'units', outcome: 'fixed', ids: accounts.map((y) => y.row.id),
      title: `The accounts use ${plural(units.length, 'different unit')}`,
      found: `Figures are in ${list(units)}, depending on the year. Read side by side, the raw numbers are misleading.`,
      did: 'We converted everything to rupees first, then show it in lakh and crore.',
      sure: 'Certain',
      picture: { type: 'join', from: units, to: '₹' },
    });
  }
}

// ---------- gaps ----------

function fillYears(accounts, add) {
  if (!accounts.length) return [];
  const have = new Map(accounts.map((y) => [y.fy, y]));
  const years = [];
  const end = fyStart(accounts.at(-1).fy);
  for (let s = fyStart(accounts[0].fy); s <= end; s += 1) {
    const fy = fyFrom(s);
    years.push(have.get(fy) ?? { fy, missing: true, revenue: null, profit: null, changes: [] });
  }
  const missing = years.filter((y) => y.missing).map((y) => y.fy);
  if (missing.length) {
    const one = missing.length === 1;
    add({
      kind: 'missing', outcome: 'open', fy: missing[0],
      title: one ? `There are no accounts for ${missing[0]}` : `${capital(plural(missing.length, 'year'))} have no accounts`,
      found: one ? 'The years before and after are here, but this one is not.'
        : `Nothing on file for ${missing.length > 8 ? `${missing.slice(0, 8).join(', ')} and ${missing.length - 8} more` : list(missing)}.`,
      picture: { type: 'row', items: around(years, missing[0]) },
      did: 'We left a gap. We did not estimate the figures, and we compare the next year with the last one on file.',
      sure: 'Cannot tell',
    });
  }
  return years;
}

// The missing year with one year either side, for the picture.
function around(years, fy) {
  const i = years.findIndex((y) => y.fy === fy);
  return years.slice(i - 1, i + 2).map((y) => ({ text: y.fy, state: y.missing ? 'gone' : 'ok' }));
}

// ---------- events that cannot be right ----------

function checkLoans(rows, add) {
  const loans = rows.filter((r) => r.form === 'Loan registered' && r.filed);
  const used = new Set();
  for (const paid of rows.filter((r) => r.form === 'Loan repaid' && r.filed)) {
    const loan = loans.find((l) => !used.has(l) && l.info.lender && l.info.lender === paid.info.lender
      && l.info.amount_inr && l.info.amount_inr === paid.info.amount_inr);
    if (!loan) {
      add({
        kind: 'loan-unknown', outcome: 'open', ids: [paid.id],
        title: 'A loan was repaid that was never registered',
        found: `${paid.id} records a repayment, but no matching loan is on file.`,
        did: 'We show the repayment as filed.', sure: 'Cannot tell',
      });
      continue;
    }
    used.add(loan);
    if (paid.filed >= loan.filed) continue;
    paid.dateDoubt = true;
    const hint = dateFromNumber(paid, rows);
    add({
      kind: 'loan-order', outcome: 'open', ids: [loan.id, paid.id],
      title: 'A loan was repaid before it was taken',
      picture: { type: 'line', items: [{ name: 'Repaid', at: monthYear(paid.filed), bad: true }, { name: 'Taken', at: monthYear(loan.filed) }] },
      found: `The ${money(loan.info.amount_inr)} loan from ${loan.info.lender} was registered on ${longDate(loan.filed)}, but its repayment is dated ${longDate(paid.filed)}.`,
      did: `We do not place the repayment in any year.${hint
        ? ` Its filing number falls between filings from ${monthYear(hint[0])} and ${monthYear(hint[1])}, so that may be the real time.` : ''} Check the loan’s closing document before relying on it.`,
      sure: 'Cannot tell',
    });
  }
}

const number = (row) => { const m = /(\d+)$/.exec(row.id); return row.hasId && m ? +m[1] : null; };

function dateFromNumber(row, rows) {
  const n = number(row);
  if (n == null) return null;
  const others = rows.filter((r) => r !== row && r.filed && number(r) != null)
    .sort((a, b) => number(a) - number(b));
  const before = others.filter((r) => number(r) < n).at(-1);
  const after = others.find((r) => number(r) > n);
  return before && after && before.filed <= after.filed ? [before.filed, after.filed] : null;
}

function checkDirectors(rows, add) {
  const start = rows.find((r) => r.form === 'Incorporation' && r.info.directors.length);
  if (!start) return;
  const board = new Set(start.info.directors);
  for (const r of byDate(rows)) {
    if (r.form === 'Director joined' && r.info.name) board.add(r.info.name);
    if (r.form === 'Director left' && !board.delete(r.info.name)) {
      add({
        kind: 'director', outcome: 'open', ids: [r.id],
        title: 'Someone left the board without ever joining it',
        found: `${r.info.name ?? 'An unnamed director'} is recorded as leaving, but no filing shows them joining.`,
        did: 'We show the departure as filed.', sure: 'Cannot tell',
      });
    }
  }
}

// ---------- things a careful reader should know ----------

function checkLateAccounts(rows, add) {
  const first = new Map();
  for (const r of byDate(rows)) {
    if (r.form === 'Accounts' && r.fy && !first.has(r.fy)) first.set(r.fy, r);
  }
  const opened = Math.min(...[...first.keys()].map(fyStart));
  for (const [fy, r] of first) {
    if (fyStart(fy) === opened) continue; // the first AGM has a longer deadline
    const due = `${fyStart(fy) + 1}-10-30`;
    if (r.filed <= due) continue;
    const days = Math.round((Date.parse(r.filed) - Date.parse(due)) / 864e5);
    const covid = fy === '2019-20' && r.filed <= '2021-01-30';
    add({
      kind: 'late', outcome: 'note', ids: [r.id], fy,
      picture: { type: 'line', items: [{ name: 'Usual last date', at: longDate(due) }, { name: 'Filed', at: longDate(r.filed) }] },
      title: covid ? `The ${fy} accounts look late, but may not be` : `The ${fy} accounts were filed late`,
      found: `They came in on ${longDate(r.filed)}, ${days} days after the usual last date of 30 October.`,
      did: covid
        ? 'We do not call this late. Because of Covid, companies got three more months to hold that year’s annual meeting, which moved the last date to 30 January 2021.'
        : 'We assume the annual meeting was held by 30 September. An extension would change this.',
      sure: 'Likely',
    });
  }
}

function checkAnnualReturns(rows, accounts, add) {
  const have = new Set(rows.filter((r) => r.form === 'Annual return').map((r) => r.fy));
  const missing = accounts.map((y) => y.fy).filter((fy) => !have.has(fy));
  if (!have.size || !missing.length) return;
  const shown = missing.length > 8 ? `${missing.slice(0, 8).join(', ')} and ${missing.length - 8} more` : list(missing);
  add({
    kind: 'returns', outcome: 'note',
    picture: { type: 'dots', on: accounts.length - missing.length, total: accounts.length, name: 'annual returns on file' },
    title: `${capital(plural(missing.length, 'annual return'))} ${missing.length === 1 ? 'is' : 'are'} not in this file`,
    found: `Accounts are on file for ${shown}, but the annual return, which lists shareholders, is not.`,
    did: 'We show shareholder numbers only for the years that have them. The returns may exist and be missing only from this file.',
    sure: 'Cannot tell',
  });
}

function checkShortFirstYear(rows, accounts, add) {
  const start = rows.find((r) => r.form === 'Incorporation' && r.filed);
  if (!start || !accounts.length || fyOfDate(start.filed) !== accounts[0].fy) return;
  const [y, m, d] = start.filed.split('-').map(Number);
  if (m === 4 && d === 1) return;
  const months = Math.floor((Date.UTC(m >= 4 ? y + 1 : y, 3, 1) - Date.UTC(y, m - 1, d)) / 864e5 / 30.44);
  accounts[0].short = true;
  add({
    kind: 'short-year', outcome: 'note', ids: [accounts[0].row.id], fy: accounts[0].fy,
    title: `${accounts[0].fy} was not a full year`,
    picture: { type: 'dots', on: months, total: 12, name: 'months' },
    found: `The company began on ${longDate(start.filed)}, so its first accounts cover about ${plural(months, 'month')}.`,
    did: 'We show the figures as filed. The jump into the second year looks bigger than it really was.',
    sure: 'Certain',
  });
}

function checkNumberOrder(rows, add) {
  const list_ = rows.filter((r) => r.filed && !r.dateDoubt && number(r) != null)
    .sort((a, b) => number(a) - number(b));
  const odd = [];
  for (let i = 1; i < list_.length; i += 1) {
    if (list_[i].filed < list_[i - 1].filed) odd.push([list_[i - 1], list_[i]]);
  }
  if (!odd.length) return;
  const [a, b] = odd[0];
  add({
    kind: 'order', outcome: 'note', ids: [a.id, b.id],
    title: 'Some filing numbers do not follow the dates',
    picture: { type: 'line', items: [{ name: b.id, at: longDate(b.filed) }, { name: a.id, at: longDate(a.filed) }] },
    found: `${a.id} is dated ${longDate(a.filed)}, but the next number, ${b.id}, is dated earlier, on ${longDate(b.filed)}.${odd.length > 1 ? ` The same happens ${plural(odd.length - 1, 'more time')}.` : ''}`,
    did: 'We ordered the story by date, not by number.',
    sure: 'Cannot tell',
  });
}

export const byDate = (rows) => rows.filter((r) => r.filed)
  .sort((a, b) => a.filed.localeCompare(b.filed) || a.index - b.index);
