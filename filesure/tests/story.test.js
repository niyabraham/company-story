import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseText, parseDate, normaliseYear, readCompany, InputError } from '../js/read.js';
import { audit } from '../js/audit.js';
import { tellStory } from '../js/story.js';
import { money } from '../js/format.js';
import { boxSize } from '../js/pile.js';
import { examples } from '../js/examples.js';

const original = audit(parseText(readFileSync(new URL('../data/filings.json', import.meta.url), 'utf8')));
const year = (fy) => original.years.find((y) => y.fy === fy);
const accounts = (fy, unit, revenue, profit = 1, more = {}) =>
  ({ id: `T${fy.slice(0, 4)}`, form: 'Accounts', filed: `${+fy.slice(0, 4) + 1}-10-01`, financial_year: fy, unit, revenue, profit, ...more });
const run = (filings) => audit(readCompany({ company: 'Test', filings }));

test('every year has the right figures, in rupees', () => {
  assert.deepEqual(original.years.map((y) => [y.fy, y.revenue, y.profit]), [
    ['2016-17', 1840000, -310000],
    ['2017-18', 9640000, 410000],
    ['2018-19', 21470000, 1820000],
    ['2019-20', 19830000, -2260000],
    ['2020-21', null, null],
    ['2021-22', 41290000, 2980000],
    ['2022-23', 63800000, 5400000],
    ['2023-24', 89100000, 7700000],
    ['2024-25', 112460000, 10230000],
  ]);
});

test('every problem in the file is found, once', () => {
  assert.deepEqual(original.problems.map((p) => `${p.outcome}:${p.kind}`).sort(), [
    'fixed:date-style', 'fixed:repeat', 'fixed:revised', 'fixed:unit', 'fixed:units',
    'note:late', 'note:order', 'note:returns', 'note:short-year',
    'open:loan-order', 'open:missing',
  ]);
});

test('the impossible repayment is not placed in a year', () => {
  const story = tellStory(original);
  assert.equal(story.unplaced.length, 1);
  assert.ok(!story.chapters.some((c) => c.events.some((e) => e.text.startsWith('Repaid'))));
});

test('corrected years are marked and others are not', () => {
  assert.deepEqual(original.years.filter((y) => y.changes.length).map((y) => y.fy), ['2021-22', '2023-24']);
  assert.equal(year('2020-21').missing, true);
});

test('a real boom or crash is not mistaken for a wrong unit', () => {
  const r = run([accounts('2018-19', 'lakhs', 100), accounts('2019-20', 'lakhs', 12), accounts('2020-21', 'lakhs', 90)]);
  assert.equal(r.years[1].revenue, 1200000);
});

test('a wrong unit in the last year is only a warning', () => {
  const r = run([accounts('2018-19', 'lakhs', 100), accounts('2019-20', 'lakhs', 120), accounts('2020-21', 'lakhs', 1.3)]);
  assert.equal(r.years[2].revenue, 130000);
  assert.equal(r.problems.find((p) => p.kind === 'unit-doubt').outcome, 'open');
});

test('dates and years', () => {
  assert.equal(parseDate('29/10/2019').iso, '2019-10-29');
  assert.equal(parseDate('2022-02-31').iso, null);
  assert.equal(parseDate(undefined).iso, null);
  assert.equal(normaliseYear('1999-00'), '1999-00');
  assert.equal(normaliseYear('2019-22'), null);
});

test('money reads the Indian way', () => {
  assert.equal(money(112460000), '₹11.25 crore');
  assert.equal(money(-310000), '−₹3.1 lakh');
  assert.equal(money(45000), '₹45,000');
});

test('bad input gives a clear message', () => {
  for (const text of ['', '{', '[]', 'null', '{"company":"A"}']) assert.throws(() => parseText(text), InputError);
});

test('odd data never crashes the story', () => {
  for (const make of Object.values(examples)) tellStory(audit(readCompany(make())));
  tellStory(run([null, 5, [], {}, { form: 'Incorporation', filed: '2020-05-01', directors: 'Someone' }, { form: 'Loan repaid', filed: '2020-01-01' }]));
});

test('a box is a round amount, and the pile stays countable', () => {
  assert.equal(boxSize(112460000), 1000000);
  for (const v of [1, 119, 121, 5e6, 9e11]) assert.ok(v / boxSize(v) <= 120);
});

const chapter = (record, fy) => tellStory(record).chapters.find((c) => c.fy === fy);

test('a milestone is named once, in the year it is first passed', () => {
  assert.equal(chapter(original, '2022-23').title, 'Sales pass ₹5 crore');
  assert.equal(chapter(original, '2023-24').title, 'More sales, more profit');
  assert.equal(chapter(original, '2024-25').title, 'Profit passes ₹1 crore');
});

test('each year says what was kept from ₹100 of sales', () => {
  assert.match(chapter(original, '2024-25').text, /kept about ₹9 of every ₹100/);
  assert.match(chapter(original, '2019-20').text, /lost about ₹11 for every ₹100/);
  const r = run([accounts('2018-19', 'lakhs', 0, 0), accounts('2019-20', 'lakhs', 0, -2)]);
  assert.ok(!/NaN|Infinity|₹100/.test(JSON.stringify(tellStory(r).chapters)));
});

test('random filings never crash the story or print broken numbers', () => {
  let seed = 7; // the same "random" filings every run
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = (items) => items[Math.floor(next() * items.length)];
  const any = [null, undefined, '', 'x', -5, 0, 0.5, 91, 1e18, {}, [], true];
  const forms = ['Accounts', 'Annual return', 'Incorporation', 'Loan registered', 'Loan repaid',
    'Director left', 'Director joined', 'Share allotment', 'Surprise'];
  for (let round = 0; round < 1500; round += 1) {
    const filings = Array.from({ length: Math.floor(next() * 14) }, (_, i) => (next() < 0.04 ? pick(any) : {
      id: pick([`S${i}`, 'S1', null, {}]), form: next() < 0.9 ? pick(forms) : pick(any),
      filed: pick(['2019-10-30', '30/10/2020', '2021-01-12', '2018-04-01', ...any]),
      financial_year: pick(['2017-18', '2018-19', '2019-20', '2020-21', ...any]),
      unit: pick(['lakhs', 'crores', 'rupees', 'Lakh', ...any]),
      revenue: pick([12, 80.5, 6.3, ...any]), profit: pick([1, -3, 0.2, ...any]),
      directors: pick([['A', 'B'], 'A', ...any]), name: pick(['A', 'B', ...any]),
      lender: pick(['Bank', ...any]), amount_inr: pick([500000, ...any]),
      shareholders: pick([2, ...any]), shares: pick([10, ...any]), raised_inr: pick([1000, ...any]), capital_inr: pick([1000, ...any]),
    }));
    const record = run(filings);
    const text = JSON.stringify([tellStory(record), record.problems]);
    assert.ok(!/NaN|Infinity|undefined|\[object|\bnull [a-z]|[a-z] null\b/.test(text), `round ${round}: ${text.match(/.{60}(NaN|Infinity|undefined|\[object).{30}/)?.[0]}`);
  }
});

test('a return to profit is not called the first one', () => {
  const r = run([accounts('2018-19', 'lakhs', 90, 5), accounts('2019-20', 'lakhs', 80, -4), accounts('2020-21', 'lakhs', 85, 3)]);
  assert.equal(chapter(r, '2020-21').title, 'Back to profit');
  assert.equal(chapter(original, '2017-18').title, 'The first turn to profit');
  assert.equal(chapter(original, '2021-22').title, 'In profit again');
});
