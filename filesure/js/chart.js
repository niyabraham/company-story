// Two column charts that share the same years: revenue, then profit.
// Each has its own scale, because profit would be invisible on revenue's.

import { h } from './dom.js';
import { chartScale, chartLabel, money } from './format.js';

export function charts(years) {
  const scale = chartScale(years.flatMap((y) => (y.missing ? [] : [y.revenue, y.profit])));
  return h('div', { class: 'charts' },
    chart('Revenue', 'revenue', years, scale),
    chart('Profit or loss', 'profit', years, scale));
}

function chart(title, field, years, scale) {
  const values = years.filter((y) => !y.missing).map((y) => y[field]);
  const top = Math.max(0, ...values);
  const bottom = Math.min(0, ...values);
  const range = top - bottom || 1;

  const columns = years.map((y) => {
    const label = h('span', { class: 'year' }, h('span', {}, y.fy.slice(0, 4)), h('span', {}, `–${y.fy.slice(5)}`));
    if (y.missing) {
      return h('li', {}, h('a', { href: `#y-${y.fy}`, 'aria-label': `${y.fy}: no accounts on file` },
        h('span', { class: 'plot' }, h('span', { class: 'gap' }, h('span', {}, 'No accounts'))),
        label));
    }
    const v = y[field];
    const changed = y.changes.length > 0;
    const zero = -bottom / range;
    const size = Math.abs(v) / range;
    return h('li', {}, h('a', {
      href: `#y-${y.fy}`,
      'aria-label': `${y.fy}: ${field} ${money(v)}${changed ? ', corrected' : ''}`,
    },
    h('span', { class: 'plot' },
      h('span', {
        class: `bar ${v < 0 ? 'down' : 'up'}`,
        style: { '--from': v < 0 ? zero - size : zero, '--size': size },
      }, h('span', { class: `value${changed ? ' marked' : ''}` }, chartLabel(v, scale)))),
    label));
  });

  return h('figure', { class: `chart ${field}${bottom < 0 ? ' has-loss' : ''}` },
    h('figcaption', {}, h('strong', {}, title), ` in ${scale.name}`),
    h('div', { class: 'scroll', tabindex: years.length > 14 ? '0' : null, role: years.length > 14 ? 'group' : null, 'aria-label': years.length > 14 ? `${title} chart, scrolls sideways` : null },
      h('ol', { style: { '--n': years.length, '--z': -bottom / range } }, columns)));
}
