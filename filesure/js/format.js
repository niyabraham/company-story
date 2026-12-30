// Turning values into words. Money is always held in rupees and only
// becomes lakh or crore here, at the last moment.

export const LAKH = 1e5;
export const CRORE = 1e7;

const trim = (n, digits) =>
  n.toLocaleString('en-IN', { maximumFractionDigits: digits });

export function money(rupees) {
  const sign = rupees < 0 ? '−' : '';
  const n = Math.abs(rupees);
  if (n >= CRORE) return `${sign}₹${trim(n / CRORE, 2)} crore`;
  if (n >= LAKH) return `${sign}₹${trim(n / LAKH, 1)} lakh`;
  return `${sign}₹${trim(n, 0)}`;
}

// One scale for a whole chart, so its labels can be compared directly.
export function chartScale(values) {
  const max = Math.max(0, ...values.map(Math.abs));
  if (max >= CRORE) return { name: '₹ crore', divide: CRORE, digits: 2 };
  if (max >= LAKH) return { name: '₹ lakh', divide: LAKH, digits: 1 };
  return { name: '₹', divide: 1, digits: 0 };
}

export function chartLabel(rupees, scale) {
  const n = Math.abs(rupees) / scale.divide;
  if (rupees && n < 0.5 / 10 ** scale.digits) return '≈0';
  const text = n.toLocaleString('en-IN', {
    minimumFractionDigits: scale.digits,
    maximumFractionDigits: n >= 100 ? 0 : scale.digits,
    ...(n >= 100 ? { minimumFractionDigits: 0 } : {}),
  });
  return (rupees < 0 ? '−' : '') + text;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];

export function longDate(iso) {
  if (!iso) return 'no usable date';
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function monthYear(iso) {
  const [y, m] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven',
  'eight', 'nine', 'ten'];
export const count = (n) => WORDS[n] ?? String(n);
export const plural = (n, one, many = one + 's') => `${count(n)} ${n === 1 ? one : many}`;
export const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function list(items) {
  if (items.length < 2) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;
}
