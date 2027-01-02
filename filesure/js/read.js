// Step 1. Read: turn whatever text we were given into a list of filings with
// real dates and rupee amounts. Nothing is judged or corrected here.

export class InputError extends Error {}

const MAX_FILINGS = 5000;

export const UNITS = { rupees: 1, thousands: 1e3, lakhs: 1e5, millions: 1e6, crores: 1e7 };

export function parseText(text) {
  if (!text || !text.trim()) {
    throw new InputError('There is nothing here yet. Paste the filings, or choose a JSON file.');
  }
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new InputError('This is not valid JSON. Check that the whole file was copied, from the first { to the last }.');
  }
  return readCompany(data);
}

export function readCompany(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new InputError('This file should hold one company, with a "company" name and a list of "filings".');
  }
  if (!Array.isArray(data.filings)) {
    throw new InputError('This file has no list called "filings", so there is nothing to tell a story from.');
  }
  if (data.filings.length > MAX_FILINGS) {
    throw new InputError(`This file has ${data.filings.length.toLocaleString('en-IN')} filings. This page can read up to ${MAX_FILINGS.toLocaleString('en-IN')}.`);
  }
  const name = typeof data.company === 'string' && data.company.trim();
  return {
    name: name || 'Unnamed company',
    note: typeof data.note === 'string' ? data.note : '',
    filings: data.filings.map(readFiling),
  };
}

function readFiling(raw, index) {
  const row = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const date = parseDate(row.filed);
  const unitKey = String(row.unit ?? '').trim().toLowerCase();
  const unit = Object.keys(UNITS).find((u) => u === unitKey || u === unitKey + 's') ?? null;
  return {
    index,
    raw: row,
    info: clean(row),
    id: numbered(row) ? String(row.id) : `Row ${index + 1}`,
    hasId: numbered(row),
    form: typeof row.form === 'string' && row.form.trim() ? row.form.trim() : 'Unknown form',
    filed: date.iso,
    dateStyle: date.style,
    fy: normaliseYear(row.financial_year),
    unit,
    revenue: amount(row.revenue, unit),
    profit: amount(row.profit, unit),
    revised: /revis/i.test(String(row.note ?? '')),
  };
}

// A filing number can be text or a number. Anything else is treated as missing.
const numbered = (row) => (typeof row.id === 'string' && row.id.trim() !== '') || Number.isFinite(row.id);

// The details later steps may use, with anything of the wrong kind left out.
// `raw` stays untouched, so the page can still show exactly what was filed.
function clean(row) {
  const text = (v) => (typeof v === 'string' && v.trim() ? v.trim() : null);
  const size = (v) => (Number.isFinite(v) && v >= 0 ? v : null);
  return {
    name: text(row.name),
    lender: text(row.lender),
    directors: Array.isArray(row.directors) ? row.directors.map(text).filter(Boolean) : [],
    shares: size(row.shares),
    shareholders: size(row.shareholders),
    capital_inr: size(row.capital_inr),
    raised_inr: size(row.raised_inr),
    amount_inr: size(row.amount_inr),
  };
}

function amount(value, unit) {
  return typeof value === 'number' && Number.isFinite(value) && unit
    ? Math.round(value * UNITS[unit]) : null;
}

// Accepts 2019-10-29, and the Indian day-first 29/10/2019 or 29-10-2019.
export function parseDate(value) {
  const text = String(value ?? '').trim();
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(text);
  if (m) return check(+m[1], +m[2], +m[3], 'iso');
  m = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(text);
  if (m) return check(+m[3], +m[2], +m[1], 'day-first');
  return { iso: null, style: 'unreadable' };
}

function check(y, m, d, style) {
  const t = new Date(Date.UTC(y, m - 1, d));
  const real = t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
  return real ? { iso: t.toISOString().slice(0, 10), style } : { iso: null, style: 'unreadable' };
}

// "2019-20" is the key. The two halves must be consecutive years.
export function normaliseYear(value) {
  const m = /^(\d{4})\s*[-–/]\s*(\d{2}|\d{4})$/.exec(String(value ?? '').trim());
  if (!m) return null;
  const start = +m[1];
  return (start + 1) % 100 === +m[2] % 100 ? fyFrom(start) : null;
}

export const fyFrom = (start) => `${start}-${String((start + 1) % 100).padStart(2, '0')}`;
export const fyStart = (fy) => +fy.slice(0, 4);

// Indian financial years run April to March.
export function fyOfDate(iso) {
  const [y, m] = iso.split('-').map(Number);
  return fyFrom(m >= 4 ? y : y - 1);
}
