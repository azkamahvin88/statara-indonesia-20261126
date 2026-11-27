// Statara — Indonesia in Numbers.
// Hash router, page state and every control on the site. The pages live in
// views.js, the numbers in data.js and regions.js, the charts in charts.js.
//
//   #/                          Overview
//   #/indicators                Indicator browser (search + category filter)
//   #/explorer                  Data explorer (series table + provinces)
//   #/explorer?indicator=...    Explorer opened on one indicator
//   #/charts                    Charts (line/column toggle)
//   #/methods                   About, sources and methods
//
// A query string after the hash sets the opening state of the controls, so a
// link can open the Explorer on inflation, or the charts as columns, and the
// page renders exactly as the link says.
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { YEARS, INDICATORS } from './data.js';
import { renderOverview, renderIndicators, renderExplorer, renderCharts, renderMethods, indicatorById } from './views.js';

const app = document.getElementById('app');
const navLinks = document.querySelectorAll('[data-route]');

// Page state: what the controls currently say. Renderers read it; control
// handlers write it and re-render the current page only.
const state = {
  category: 'All',
  indicatorSearch: '',
  provinceSearch: '',
  indicator: 'gdpGrowth',
  fromYear: 2015,
  toYear: 2024,
  island: 'All islands',
  chartMode: 'line',
};

function parseHash() {
  const raw = location.hash || '#/';
  const [pathPart, queryPart] = raw.slice(1).split('?');
  const params = new URLSearchParams(queryPart || '');
  return { path: pathPart || '/', params };
}

function applyParams(params) {
  if (params.has('indicator') && INDICATORS.some((ind) => ind.id === params.get('indicator'))) {
    state.indicator = params.get('indicator');
  }
  if (params.has('from')) {
    const year = Number(params.get('from'));
    if (YEARS.includes(year)) state.fromYear = year;
  }
  if (params.has('to')) {
    const year = Number(params.get('to'));
    if (YEARS.includes(year)) state.toYear = year;
  }
  if (params.has('category')) state.category = params.get('category');
  if (params.has('search')) state.indicatorSearch = params.get('search');
  if (params.has('island')) state.island = params.get('island');
  if (params.has('chart')) state.chartMode = params.get('chart') === 'columns' ? 'columns' : 'line';
  if (state.fromYear > state.toYear) {
    const swap = state.fromYear;
    state.fromYear = state.toYear;
    state.toYear = swap;
  }
}

function setActiveNav(path) {
  for (const link of navLinks) {
    const route = link.getAttribute('data-route');
    const active = route === path || (route === '/' && path === '/');
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

function downloadSeriesCsv(indicator, fromYear, toYear) {
  const years = YEARS.filter((y) => y >= fromYear && y <= toYear);
  const lines = ['year,value'];
  for (const y of years) lines.push(`${y},${indicator.values[YEARS.indexOf(y)]}`);
  const blob = new Blob([`${lines.join('\n')}\n`], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `statara-${indicator.id}-${fromYear}-${toYear}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  return `${years.length} rows, ${fromYear}–${toYear}`;
}

function wireIndicatorsPage() {
  const search = document.getElementById('indicator-search');
  if (search) {
    search.addEventListener('input', () => {
      state.indicatorSearch = search.value;
      render();
      const again = document.getElementById('indicator-search');
      if (again) {
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
      }
    });
  }
  for (const chip of document.querySelectorAll('#app .chip[data-category]')) {
    chip.addEventListener('click', () => {
      state.category = chip.dataset.category;
      render();
    });
  }
}

function wireExplorerPage() {
  const indicatorSelect = document.getElementById('explorer-indicator');
  if (indicatorSelect) {
    indicatorSelect.addEventListener('change', () => {
      state.indicator = indicatorSelect.value;
      render();
    });
  }
  const fromSelect = document.getElementById('explorer-from');
  if (fromSelect) {
    fromSelect.addEventListener('change', () => {
      state.fromYear = Number(fromSelect.value);
      if (state.fromYear > state.toYear) state.toYear = state.fromYear;
      render();
    });
  }
  const toSelect = document.getElementById('explorer-to');
  if (toSelect) {
    toSelect.addEventListener('change', () => {
      state.toYear = Number(toSelect.value);
      if (state.toYear < state.fromYear) state.fromYear = state.toYear;
      render();
    });
  }
  const download = document.getElementById('explorer-download');
  if (download) {
    download.addEventListener('click', () => {
      const note = document.getElementById('explorer-download-note');
      const summary = downloadSeriesCsv(indicatorById(state.indicator), state.fromYear, state.toYear);
      if (note) note.textContent = `Downloaded ${summary} as CSV.`;
    });
  }
  const provinceSearch = document.getElementById('province-search');
  if (provinceSearch) {
    provinceSearch.addEventListener('input', () => {
      state.provinceSearch = provinceSearch.value;
      render();
      const again = document.getElementById('province-search');
      if (again) {
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
      }
    });
  }
  const islandSelect = document.getElementById('province-island');
  if (islandSelect) {
    islandSelect.addEventListener('change', () => {
      state.island = islandSelect.value;
      render();
    });
  }
}

function wireChartsPage() {
  for (const chip of document.querySelectorAll('#app .chip[data-chart-mode]')) {
    chip.addEventListener('click', () => {
      state.chartMode = chip.dataset.chartMode;
      render();
    });
  }
}

function render() {
  window.__shotReady = false;
  const { path, params } = parseHash();
  applyParams(params);
  app.innerHTML = '';
  setActiveNav(path);
  if (path === '/indicators') {
    document.title = 'Indicators | Statara — Indonesia in Numbers';
    renderIndicators(app, state);
    wireIndicatorsPage();
  } else if (path === '/explorer') {
    document.title = 'Data explorer | Statara — Indonesia in Numbers';
    renderExplorer(app, state);
    wireExplorerPage();
  } else if (path === '/charts') {
    document.title = 'Charts | Statara — Indonesia in Numbers';
    renderCharts(app, state);
    wireChartsPage();
  } else if (path === '/methods') {
    document.title = 'About & methods | Statara — Indonesia in Numbers';
    renderMethods(app);
  } else {
    document.title = 'Statara — Indonesia in Numbers';
    renderOverview(app);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
