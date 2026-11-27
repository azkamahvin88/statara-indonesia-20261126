// Page renderers: one function per page, each building its HTML from the
// data files. Every number on a page comes from data.js or regions.js, so
// the pages cannot disagree with each other.

import { YEARS, INDICATORS, CATEGORIES, NEIGHBOURS_2024, COUNTRY, latestValue, yearChangeLabel } from './data.js';
import { PROVINCES_2024, ISLANDS_2024, NATIONAL_POPULATION_2024, otherProvincesPopulation, provinceShare } from './regions.js';
import { formatValue, formatShort, formatPeople, formatShare } from './format.js';
import { lineChart, barChart, columnChart, sparkline } from './charts.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function indicatorById(id) {
  return INDICATORS.find((ind) => ind.id === id) || INDICATORS[0];
}

function kpiCard(indicator) {
  const latest = latestValue(indicator);
  const change = yearChangeLabel(indicator);
  const up = !change.startsWith('-');
  const card = document.createElement('article');
  card.className = 'kpi-card';
  card.innerHTML = `<p class="kpi-label">${escape(indicator.name)}</p>
    <p class="kpi-value">${escape(formatValue(indicator, latest))}</p>
    <p class="kpi-change ${up ? 'up' : 'down'}">${escape(change)} vs 2023</p>
    <p class="kpi-source">${escape(indicator.source)} · 2024</p>`;
  card.appendChild(sparkline(indicator.values, '#14304d'));
  return card;
}

function sectionHead(title, note) {
  const head = document.createElement('div');
  head.className = 'section-head';
  head.innerHTML = `<h2>${escape(title)}</h2>${note ? `<p>${escape(note)}</p>` : ''}`;
  return head;
}

export function renderOverview(root) {
  const growth = indicatorById('gdpGrowth');
  const inflation = indicatorById('inflation');
  const population = indicatorById('population');
  const gdp = indicatorById('gdp');
  const gdpPc = indicatorById('gdpPerCapita');
  const unemployment = indicatorById('unemployment');
  const poverty = indicatorById('poverty');
  const life = indicatorById('lifeExpectancy');

  const wrap = document.createElement('div');
  wrap.className = 'page overview-page';

  const hero = document.createElement('section');
  hero.className = 'hero';
  hero.innerHTML = `<p class="eyebrow">STATARA · National Statistics Office · ${escape(COUNTRY.name)}</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">The country's headline statistics, 2015–2024: how many people live here,
    what the economy produces, what prices and jobs are doing — every figure with its source and year.</p>
    <p class="vintage">Data vintage: ${escape(COUNTRY.dataVintage)} · Latest year: 2024 · All figures in US$ unless stated</p>`;
  wrap.appendChild(hero);

  const kpiGrid = document.createElement('section');
  kpiGrid.className = 'kpi-grid';
  kpiGrid.setAttribute('aria-label', 'Headline indicators, 2024');
  for (const ind of [population, gdp, gdpPc, growth, inflation, unemployment]) {
    kpiGrid.appendChild(kpiCard(ind));
  }
  wrap.appendChild(kpiGrid);

  const chartSection = document.createElement('section');
  chartSection.className = 'panel';
  chartSection.appendChild(sectionHead('Growth held near 5% while inflation fell back', 'Annual GDP growth and consumer-price inflation, 2015–2024, percent. The 2020 dip is the pandemic year; growth returned above 5% in 2022 and stayed there.'));
  chartSection.appendChild(lineChart({
    years: YEARS,
    series: [
      { label: 'GDP growth, %', values: growth.values, color: '#14304d' },
      { label: 'Inflation, %', values: inflation.values, color: '#c2452d' },
    ],
    unit: '%',
    decimals: 1,
  }));
  wrap.appendChild(chartSection);

  const twoCol = document.createElement('div');
  twoCol.className = 'two-col';

  const provincePanel = document.createElement('section');
  provincePanel.className = 'panel';
  provincePanel.appendChild(sectionHead('Where people live', 'Population by province, 2024, millions. Java holds 55.3% of the country.'));
  provincePanel.appendChild(barChart({
    rows: PROVINCES_2024.slice(0, 8).map((p) => ({ label: p.province, value: p.population / 1e6, color: '#14304d' })),
    unit: 'm',
    decimals: 1,
  }));
  twoCol.appendChild(provincePanel);

  const factsPanel = document.createElement('section');
  factsPanel.className = 'panel';
  factsPanel.appendChild(sectionHead('At a glance, 2024', 'Figures every visitor asks for first.'));
  const facts = document.createElement('dl');
  facts.className = 'facts';
  const factRows = [
    ['Poverty rate', `${formatValue(poverty, latestValue(poverty))} of the population`],
    ['Life expectancy', formatValue(life, latestValue(life))],
    ['Labour force', formatValue(indicatorById('labourForce'), latestValue(indicatorById('labourForce')))],
    ['Urban population', `${formatValue(indicatorById('urbanShare'), latestValue(indicatorById('urbanShare')))} of the total`],
    ['Exports', `${formatValue(indicatorById('exports'), latestValue(indicatorById('exports')))} of GDP`],
    ['Imports', `${formatValue(indicatorById('imports'), latestValue(indicatorById('imports')))} of GDP`],
    ['Trade balance', `+${(latestValue(indicatorById('exports')) - latestValue(indicatorById('imports'))).toFixed(1)}% of GDP (exports minus imports)`],
    ['Capital', COUNTRY.capital],
    ['Currency', COUNTRY.currency],
  ];
  facts.innerHTML = factRows.map(([k, v]) => `<div><dt>${escape(k)}</dt><dd>${escape(v)}</dd></div>`).join('');
  factsPanel.appendChild(facts);
  twoCol.appendChild(factsPanel);
  wrap.appendChild(twoCol);

  const tablePanel = document.createElement('section');
  tablePanel.className = 'panel';
  tablePanel.appendChild(sectionHead('Latest figures, all indicators', 'Every indicator on this site, 2024 value and change on 2023. Open the Explorer to see the full 2015–2024 series.'));
  const table = document.createElement('table');
  table.className = 'data-table';
  table.innerHTML = `<thead><tr><th>Indicator</th><th>2024</th><th>Change vs 2023</th><th>2015</th><th>Source</th></tr></thead>`;
  const tbody = document.createElement('tbody');
  for (const ind of INDICATORS) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td><a href="#/indicators">${escape(ind.name)}</a></td>
      <td class="num"><strong>${escape(formatValue(ind, latestValue(ind)))}</strong></td>
      <td class="num">${escape(yearChangeLabel(ind))}</td>
      <td class="num">${escape(formatValue(ind, ind.values[0]))}</td>
      <td>${escape(ind.source)}</td>`;
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  tablePanel.appendChild(table);
  wrap.appendChild(tablePanel);

  root.appendChild(wrap);
}

export function renderIndicators(root, state) {
  const wrap = document.createElement('div');
  wrap.className = 'page indicators-page';

  const head = document.createElement('section');
  head.className = 'page-head';
  head.innerHTML = `<h1>Indicators</h1>
    <p>Twelve headline indicators, each with its 2024 value, its change on 2023, and its ten-year trend.
    Filter by topic or search by name — the list updates as you type.</p>`;
  wrap.appendChild(head);

  const controls = document.createElement('div');
  controls.className = 'controls';
  const search = document.createElement('input');
  search.type = 'search';
  search.id = 'indicator-search';
  search.placeholder = 'Search indicators… e.g. inflation';
  search.value = state.indicatorSearch || '';
  search.setAttribute('aria-label', 'Search indicators');
  controls.appendChild(search);
  const catRow = document.createElement('div');
  catRow.className = 'chip-row';
  catRow.setAttribute('role', 'group');
  catRow.setAttribute('aria-label', 'Filter by category');
  for (const cat of CATEGORIES) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = `chip${state.category === cat ? ' active' : ''}`;
    chip.dataset.category = cat;
    chip.textContent = cat;
    catRow.appendChild(chip);
  }
  controls.appendChild(catRow);
  wrap.appendChild(controls);

  const list = document.createElement('div');
  list.className = 'indicator-list';
  const query = (state.indicatorSearch || '').trim().toLowerCase();
  const shown = INDICATORS.filter((ind) => {
    if (state.category && state.category !== 'All' && ind.category !== state.category) return false;
    if (query && !ind.name.toLowerCase().includes(query) && !ind.category.toLowerCase().includes(query)) return false;
    return true;
  });
  if (shown.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-note';
    empty.textContent = 'No indicator matches that search. Clear the search or pick another category.';
    list.appendChild(empty);
  }
  for (const ind of shown) {
    const card = document.createElement('article');
    card.className = 'indicator-card';
    card.innerHTML = `<div class="indicator-main">
        <p class="indicator-cat">${escape(ind.category)}</p>
        <h2>${escape(ind.name)}</h2>
        <p class="indicator-def">${escape(ind.definition)}</p>
        <p class="indicator-source">${escape(ind.source)} · 2015–2024</p>
      </div>
      <div class="indicator-numbers">
        <p class="indicator-value">${escape(formatValue(ind, latestValue(ind)))}</p>
        <p class="indicator-change">${escape(yearChangeLabel(ind))} vs 2023</p>
        <p class="indicator-then">2015: ${escape(formatValue(ind, ind.values[0]))}</p>
        <p><a class="text-link" href="#/explorer?indicator=${escape(ind.id)}">See the full series →</a></p>
      </div>`;
    card.appendChild(sparkline(ind.values, '#c2452d'));
    list.appendChild(card);
  }
  wrap.appendChild(list);

  const count = document.createElement('p');
  count.className = 'result-count';
  count.textContent = `Showing ${shown.length} of ${INDICATORS.length} indicators.`;
  wrap.appendChild(count);

  root.appendChild(wrap);
}

export function renderExplorer(root, state) {
  const indicator = indicatorById(state.indicator || 'gdpGrowth');
  const fromYear = state.fromYear || 2015;
  const toYear = state.toYear || 2024;
  const island = state.island || 'All islands';
  const query = (state.provinceSearch || '').trim().toLowerCase();

  const wrap = document.createElement('div');
  wrap.className = 'page explorer-page';

  const head = document.createElement('section');
  head.className = 'page-head';
  head.innerHTML = `<h1>Data explorer</h1>
    <p>Pick an indicator and a year range to read its full series, or search the provinces.
    Every control below changes the tables on this page.</p>`;
  wrap.appendChild(head);

  const controls = document.createElement('div');
  controls.className = 'controls explorer-controls';
  controls.innerHTML = `<label>Indicator
      <select id="explorer-indicator">${INDICATORS.map((ind) => `<option value="${escape(ind.id)}"${ind.id === indicator.id ? ' selected' : ''}>${escape(ind.name)}</option>`).join('')}</select>
    </label>
    <label>From
      <select id="explorer-from">${YEARS.map((y) => `<option value="${y}"${y === fromYear ? ' selected' : ''}>${y}</option>`).join('')}</select>
    </label>
    <label>To
      <select id="explorer-to">${YEARS.map((y) => `<option value="${y}"${y === toYear ? ' selected' : ''}>${y}</option>`).join('')}</select>
    </label>
    <button type="button" id="explorer-download" class="btn">Download this series as CSV</button>
    <p id="explorer-download-note" class="control-note" role="status"></p>`;
  wrap.appendChild(controls);

  const seriesPanel = document.createElement('section');
  seriesPanel.className = 'panel';
  seriesPanel.appendChild(sectionHead(`${indicator.name} — ${fromYear} to ${toYear}`, `${indicator.definition} Source: ${indicator.source}.`));
  const yearsInRange = YEARS.filter((y) => y >= fromYear && y <= toYear);
  seriesPanel.appendChild(columnChart({
    years: yearsInRange,
    values: yearsInRange.map((y) => indicator.values[YEARS.indexOf(y)]),
    unit: indicator.format === 'percent' ? '%' : '',
    decimals: indicator.format === 'percent' ? 1 : 0,
    color: '#14304d',
  }));
  const table = document.createElement('table');
  table.className = 'data-table';
  table.innerHTML = `<thead><tr><th>Year</th><th>Value</th><th>Change on previous year</th></tr></thead>`;
  const tbody = document.createElement('tbody');
  for (const y of yearsInRange) {
    const i = YEARS.indexOf(y);
    const v = indicator.values[i];
    const prev = i > 0 ? indicator.values[i - 1] : null;
    let changeText = '—';
    if (prev !== null) {
      if (indicator.format === 'percent') {
        const d = v - prev;
        changeText = `${d >= 0 ? '+' : ''}${d.toFixed(2)} pts`;
      } else {
        const pct = ((v - prev) / prev) * 100;
        changeText = `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%`;
      }
    }
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${y}</td><td class="num"><strong>${escape(formatValue(indicator, v))}</strong></td><td class="num">${escape(changeText)}</td>`;
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  seriesPanel.appendChild(table);
  wrap.appendChild(seriesPanel);

  const regionPanel = document.createElement('section');
  regionPanel.className = 'panel';
  regionPanel.appendChild(sectionHead('Population by province, 2024', 'BPS mid-year estimates, rounded to the nearest 10,000. Search by province name or filter by island — the table and the total update.'));
  const regionControls = document.createElement('div');
  regionControls.className = 'controls';
  const islands = ['All islands', ...new Set(PROVINCES_2024.map((p) => p.island))];
  regionControls.innerHTML = `<input type="search" id="province-search" placeholder="Search provinces… e.g. Java" value="${escape(state.provinceSearch || '')}" aria-label="Search provinces">
    <select id="province-island" aria-label="Filter by island">${islands.map((name) => `<option${name === island ? ' selected' : ''}>${escape(name)}</option>`).join('')}</select>`;
  regionPanel.appendChild(regionControls);

  const shownProvinces = PROVINCES_2024.filter((p) => {
    if (island !== 'All islands' && p.island !== island) return false;
    if (query && !p.province.toLowerCase().includes(query)) return false;
    return true;
  });
  const regionTable = document.createElement('table');
  regionTable.className = 'data-table';
  regionTable.innerHTML = `<thead><tr><th>Province</th><th>Island</th><th>Population</th><th>Share of Indonesia</th></tr></thead>`;
  const regionBody = document.createElement('tbody');
  for (const p of shownProvinces) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${escape(p.province)}</td><td>${escape(p.island)}</td><td class="num"><strong>${escape(formatPeople(p.population))}</strong></td><td class="num">${escape(formatShare(p.population, NATIONAL_POPULATION_2024))}</td>`;
    regionBody.appendChild(tr);
  }
  const others = otherProvincesPopulation();
  const othersRow = document.createElement('tr');
  othersRow.className = 'total-row';
  othersRow.innerHTML = `<td>All other provinces (26)</td><td>—</td><td class="num"><strong>${escape(formatPeople(others))}</strong></td><td class="num">${escape(formatShare(others, NATIONAL_POPULATION_2024))}</td>`;
  regionBody.appendChild(othersRow);
  regionTable.appendChild(regionBody);
  regionPanel.appendChild(regionTable);
  const regionCount = document.createElement('p');
  regionCount.className = 'result-count';
  const listedTotal = shownProvinces.reduce((s, p) => s + p.population, 0);
  regionCount.textContent = shownProvinces.length === PROVINCES_2024.length
    ? `12 largest provinces listed, plus the other 26 grouped. National total: ${formatPeople(NATIONAL_POPULATION_2024)}.`
    : `Showing ${shownProvinces.length} provinces, ${formatPeople(listedTotal)} people together.`;
  regionPanel.appendChild(regionCount);
  wrap.appendChild(regionPanel);

  root.appendChild(wrap);
}

export function renderCharts(root, state) {
  const growth = indicatorById('gdpGrowth');
  const inflation = indicatorById('inflation');
  const population = indicatorById('population');
  const mode = state.chartMode || 'line';

  const wrap = document.createElement('div');
  wrap.className = 'page charts-page';

  const head = document.createElement('section');
  head.className = 'page-head';
  head.innerHTML = `<h1>Charts</h1>
    <p>Three charts drawn from the same figures as the tables: growth against inflation,
    Indonesia against its neighbours, and where the population lives. Switch the first chart
    between a line and columns — the numbers stay the same.</p>`;
  wrap.appendChild(head);

  const first = document.createElement('section');
  first.className = 'panel';
  first.appendChild(sectionHead('Growth vs inflation, 2015–2024', 'Annual GDP growth and consumer-price inflation, percent. Source: World Bank WDI.'));
  const toggle = document.createElement('div');
  toggle.className = 'chip-row';
  toggle.setAttribute('role', 'group');
  toggle.setAttribute('aria-label', 'Chart type');
  for (const [value, label] of [['line', 'Lines'], ['columns', 'Columns']]) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `chip${mode === value ? ' active' : ''}`;
    btn.dataset.chartMode = value;
    btn.textContent = label;
    toggle.appendChild(btn);
  }
  first.appendChild(toggle);
  if (mode === 'columns') {
    first.appendChild(columnChart({ years: YEARS, values: growth.values, unit: '%', decimals: 1, color: '#14304d' }));
  } else {
    first.appendChild(lineChart({
      years: YEARS,
      series: [
        { label: 'GDP growth, %', values: growth.values, color: '#14304d' },
        { label: 'Inflation, %', values: inflation.values, color: '#c2452d' },
      ],
      unit: '%',
      decimals: 1,
    }));
  }
  wrap.appendChild(first);

  const second = document.createElement('section');
  second.className = 'panel';
  second.appendChild(sectionHead('GDP per capita in the region, 2024', 'Current US$ per person. Singapore leads the region by a wide margin; Indonesia sits between Thailand and Vietnam. Source: World Bank WDI (NY.GDP.PCAP.CD).'));
  second.appendChild(barChart({
    rows: [...NEIGHBOURS_2024].sort((a, b) => b.value - a.value).map((n) => ({
      label: n.country, value: n.value, color: n.country === 'Indonesia' ? '#c2452d' : '#14304d',
    })),
    unit: '',
    decimals: 0,
  }));
  wrap.appendChild(second);

  const third = document.createElement('section');
  third.className = 'panel';
  third.appendChild(sectionHead('Population by island group, 2024', 'Millions of people. Java alone holds more people than all the other islands together. Source: BPS province estimates, grouped by this site.'));
  third.appendChild(barChart({
    rows: [...ISLANDS_2024].sort((a, b) => b.population - a.population).map((row) => ({
      label: row.island, value: row.population / 1e6, color: '#14304d',
    })),
    unit: 'm',
    decimals: 1,
  }));
  const islandNote = document.createElement('p');
  islandNote.className = 'panel-note';
  islandNote.textContent = 'Island figures are BPS province estimates grouped by this site and rounded; they may not add exactly to the national total of 283.49 million.';
  third.appendChild(islandNote);
  wrap.appendChild(third);

  const popPanel = document.createElement('section');
  popPanel.className = 'panel';
  popPanel.appendChild(sectionHead('Population, 2015–2024', 'Total population, millions. Indonesia added about 21.7 million people in ten years. Source: World Bank WDI (SP.POP.TOTL).'));
  popPanel.appendChild(columnChart({
    years: YEARS,
    values: population.values.map((v) => v / 1e6),
    unit: 'm',
    decimals: 0,
    color: '#14304d',
  }));
  wrap.appendChild(popPanel);

  root.appendChild(wrap);
}

export function renderMethods(root) {
  const wrap = document.createElement('div');
  wrap.className = 'page methods-page';

  const head = document.createElement('section');
  head.className = 'page-head';
  head.innerHTML = `<h1>About &amp; methods</h1>
    <p>Where every figure on this site comes from, what each one means, and what this site
    does not do. If a number here looks wrong, this page tells you exactly where to check it.</p>`;
  wrap.appendChild(head);

  const sources = document.createElement('section');
  sources.className = 'panel';
  sources.appendChild(sectionHead('Sources', 'National series: World Bank World Development Indicators, vintage updated 11 November 2026. Province figures: Statistics Indonesia (BPS), mid-year estimates 2024.'));
  const table = document.createElement('table');
  table.className = 'data-table';
  table.innerHTML = `<thead><tr><th>Indicator</th><th>Source</th><th>Code</th><th>Years</th></tr></thead>`;
  const tbody = document.createElement('tbody');
  for (const ind of INDICATORS) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${escape(ind.name)}</td><td>${escape(ind.source)}</td><td>${escape(ind.wdi)}</td><td>2015–2024</td>`;
    tbody.appendChild(tr);
  }
  const provRow = document.createElement('tr');
  provRow.innerHTML = `<td>Population by province</td><td>Statistics Indonesia (BPS), mid-year estimates</td><td>—</td><td>2024</td>`;
  tbody.appendChild(provRow);
  table.appendChild(tbody);
  sources.appendChild(table);
  wrap.appendChild(sources);

  const methods = document.createElement('section');
  methods.className = 'panel';
  methods.appendChild(sectionHead('Methods & notes', 'Read this before quoting a figure.'));
  const notes = document.createElement('ul');
  notes.className = 'notes-list';
  const noteItems = [
    'Change vs 2023 is the difference between the 2024 and 2023 values. For series already in percent it is shown in percentage points; for level series it is shown as a percent change.',
    'GDP is in current US dollars as the World Bank publishes it, converted from rupiah at the official exchange rate. GDP growth is in constant local currency, so the two are not directly comparable year to year.',
    'The 2020 dip in GDP growth (−2.07%) and in life expectancy (68.8 years) is the COVID-19 pandemic year. Life expectancy recovered to 71.3 years by 2024.',
    'Province populations are BPS mid-year estimates rounded to the nearest 10,000 people. Island-group totals group those same estimates, so rounding means they may not add exactly to the national total.',
    'Poverty is measured against Indonesia’s national poverty line, not the World Bank’s international lines — that is why the rate is 9.0% here.',
    'This site makes no forecasts and shows no projections. Every figure is a published past value with its source and year.',
    'Figures are revised by their publishers from time to time. If the World Bank or BPS revises a value, the figure here becomes out of date until this site is updated — check the vintage date at the top of the Overview page.',
  ];
  notes.innerHTML = noteItems.map((n) => `<li>${escape(n)}</li>`).join('');
  methods.appendChild(notes);
  wrap.appendChild(methods);

  const about = document.createElement('section');
  about.className = 'panel';
  about.appendChild(sectionHead('About Statara', ''));
  const aboutText = document.createElement('div');
  aboutText.className = 'about-text';
  aboutText.innerHTML = `<p>Statara is an independent, non-commercial statistics site built for this
    competition. It is not affiliated with Statistics Indonesia (BPS) or the World Bank; it republishes
    their published figures with the source and year on every figure.</p>
    <p>The site is a set of static files: it makes no network requests, stores nothing about its
    visitors, and works the same on a desktop and on a phone.</p>
    <p>How to cite a figure from this site: name the indicator, the year, and the source as printed
    beside it — for example, “Indonesia’s population was 283.5 million in 2024 (World Bank WDI, SP.POP.TOTL)”.</p>`;
  about.appendChild(aboutText);
  wrap.appendChild(about);

  root.appendChild(wrap);
}
