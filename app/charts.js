// SVG charts drawn from the site's own data. No chart library, no images:
// every bar and line below is computed from the numbers in data.js and
// regions.js, so a chart can never disagree with the tables beside it.

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs, children) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  for (const child of children || []) el.appendChild(child);
  return el;
}

function textEl(x, y, content, attrs) {
  const el = svgEl('text', { x, y, ...(attrs || {}) });
  el.textContent = content;
  return el;
}

function niceTicks(min, max, count) {
  if (min === max) return [min];
  const step = (max - min) / (count - 1);
  const ticks = [];
  for (let i = 0; i < count; i++) ticks.push(min + step * i);
  return ticks;
}

// A line chart with labelled axes, gridlines and value labels on the points.
// `series` is [{ label, values, color }]; `years` lines up with the values.
export function lineChart({ years, series, width = 760, height = 300, unit = '', decimals = 1 }) {
  const padLeft = 56;
  const padRight = 14;
  const padTop = 26;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  let min = Infinity;
  let max = -Infinity;
  for (const s of series) {
    for (const v of s.values) {
      if (v < min) min = v;
      if (v > max) max = v;
    }
  }
  const span = max - min || 1;
  min -= span * 0.12;
  max += span * 0.12;

  const x = (i) => padLeft + (i / (years.length - 1)) * plotW;
  const y = (v) => padTop + ((max - v) / (max - min)) * plotH;

  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': 'Line chart',
    class: 'chart-svg',
  });

  for (const t of niceTicks(min, max, 5)) {
    svg.appendChild(svgEl('line', { x1: padLeft, y1: y(t), x2: width - padRight, y2: y(t), class: 'grid-line' }));
    svg.appendChild(textEl(padLeft - 8, y(t) + 4, `${t.toFixed(decimals)}${unit}`, { class: 'axis-label', 'text-anchor': 'end' }));
  }
  for (let i = 0; i < years.length; i++) {
    svg.appendChild(textEl(x(i), height - 8, String(years[i]), { class: 'axis-label', 'text-anchor': 'middle' }));
  }

  for (const s of series) {
    const points = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    svg.appendChild(svgEl('polyline', { points, fill: 'none', stroke: s.color, 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
    s.values.forEach((v, i) => {
      svg.appendChild(svgEl('circle', { cx: x(i), cy: y(v), r: 3.5, fill: s.color, stroke: '#fff', 'stroke-width': 1.5 }));
    });
    const last = s.values.length - 1;
    svg.appendChild(textEl(x(last) + 2, y(s.values[last]) - 10, `${s.values[last].toFixed(decimals)}${unit}`, { class: 'point-label', 'text-anchor': 'end' }));
  }

  const legend = document.createElement('div');
  legend.className = 'chart-legend';
  for (const s of series) {
    const item = document.createElement('span');
    item.className = 'legend-item';
    const swatch = document.createElement('span');
    swatch.className = 'legend-swatch';
    swatch.style.background = s.color;
    item.appendChild(swatch);
    item.appendChild(document.createTextNode(s.label));
    legend.appendChild(item);
  }
  const wrap = document.createElement('div');
  wrap.className = 'chart-wrap';
  wrap.appendChild(svg);
  wrap.appendChild(legend);
  return wrap;
}

// A horizontal bar chart. `rows` is [{ label, value, color? }], already sorted.
export function barChart({ rows, width = 760, barHeight = 30, unit = '', decimals = 1, maxLabel = null }) {
  const padLeft = 170;
  const padRight = 90;
  const labelGap = 8;
  const height = rows.length * barHeight + 16;
  const max = Math.max(...rows.map((r) => r.value), 1);
  const plotW = width - padLeft - padRight;

  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': 'Bar chart',
    class: 'chart-svg',
  });

  rows.forEach((row, i) => {
    const yTop = 8 + i * barHeight;
    const barW = (row.value / max) * plotW;
    svg.appendChild(textEl(padLeft - labelGap, yTop + barHeight / 2 + 4, row.label, { class: 'bar-label', 'text-anchor': 'end' }));
    svg.appendChild(svgEl('rect', {
      x: padLeft, y: yTop + 4, width: Math.max(barW, 2), height: barHeight - 10, rx: 3,
      fill: row.color || '#14304d',
    }));
    svg.appendChild(textEl(padLeft + barW + 8, yTop + barHeight / 2 + 4, `${row.value.toFixed(decimals)}${unit}`, { class: 'bar-value' }));
  });

  const wrap = document.createElement('div');
  wrap.className = 'chart-wrap';
  wrap.appendChild(svg);
  return wrap;
}

// A small sparkline for one indicator row: the whole 2015-2024 series in
// a 120 x 36 strip, with the last value as a dot.
export function sparkline(values, color) {
  const width = 120;
  const height = 36;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const x = (i) => 2 + (i / (values.length - 1)) * (width - 4);
  const y = (v) => 3 + ((max - v) / span) * (height - 6);
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': 'Trend sparkline',
    class: 'spark-svg',
  });
  svg.appendChild(svgEl('polyline', { points, fill: 'none', stroke: color, 'stroke-width': 2, 'stroke-linejoin': 'round' }));
  svg.appendChild(svgEl('circle', { cx: x(values.length - 1), cy: y(values[values.length - 1]), r: 3, fill: color }));
  return svg;
}

// A vertical column chart for a single series, with a value on every column.
export function columnChart({ years, values, width = 760, height = 300, unit = '', decimals = 1, color = '#14304d', highlightLast = true }) {
  const padLeft = 56;
  const padRight = 14;
  const padTop = 26;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const y = (v) => padTop + ((max - v) / span) * plotH;
  const slot = plotW / years.length;
  const barW = Math.min(46, slot * 0.62);

  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': 'Column chart',
    class: 'chart-svg',
  });
  for (const t of niceTicks(min, max, 5)) {
    svg.appendChild(svgEl('line', { x1: padLeft, y1: y(t), x2: width - padRight, y2: y(t), class: 'grid-line' }));
    svg.appendChild(textEl(padLeft - 8, y(t) + 4, `${t.toFixed(decimals)}${unit}`, { class: 'axis-label', 'text-anchor': 'end' }));
  }
  values.forEach((v, i) => {
    const cx = padLeft + slot * i + slot / 2;
    const isLast = i === values.length - 1;
    svg.appendChild(svgEl('rect', {
      x: cx - barW / 2, y: y(Math.max(v, 0)), width: barW, height: Math.abs(y(0) - y(v)), rx: 3,
      fill: highlightLast && isLast ? '#c2452d' : color,
    }));
    svg.appendChild(textEl(cx, y(Math.max(v, 0)) - 6, `${v.toFixed(decimals)}${unit}`, { class: 'point-label', 'text-anchor': 'middle' }));
    svg.appendChild(textEl(cx, height - 8, String(years[i]), { class: 'axis-label', 'text-anchor': 'middle' }));
  });
  const wrap = document.createElement('div');
  wrap.className = 'chart-wrap';
  wrap.appendChild(svg);
  return wrap;
}
