// Indonesia in numbers, 2015-2024.
// Every series below is the World Bank World Development Indicators vintage
// updated 11 November 2026, as published by the World Bank (data.worldbank.org).
// Values are copied as published; nothing here is estimated by this site.
// Units and indicator codes are recorded on each series so the Methods page
// can name the exact source of every figure.

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export const COUNTRY = {
  name: 'Indonesia',
  shortName: 'Indonesia',
  iso3: 'IDN',
  capital: 'Jakarta',
  currency: 'Indonesian rupiah (IDR)',
  dataVintage: 'World Bank WDI, updated 11 Nov 2026',
};

// One series per indicator. `values` line up with YEARS, oldest first.
// `change` is filled in by the app from the last two years; `unit` is the
// display unit and `decimals` how many decimals the site shows.
export const INDICATORS = [
  {
    id: 'population',
    name: 'Population',
    category: 'People',
    unit: 'people',
    format: 'millions',
    decimals: 1,
    wdi: 'SP.POP.TOTL',
    source: 'World Bank WDI (SP.POP.TOTL)',
    definition: 'All residents regardless of legal status or citizenship.',
    values: [261799249, 264627418, 267346658, 269951846, 272489381, 274814866, 276758053, 278830529, 281190067, 283487931],
  },
  {
    id: 'gdp',
    name: 'GDP, current US$',
    category: 'Economy',
    unit: 'US$',
    format: 'billions',
    decimals: 0,
    wdi: 'NY.GDP.MKTP.CD',
    source: 'World Bank WDI (NY.GDP.MKTP.CD)',
    definition: 'Gross domestic product at purchaser prices, in current US dollars.',
    values: [860854232686, 931877364038, 1015618744160, 1042271532989, 1119099871350, 1059054842698, 1186509691087, 1319101183380, 1371166925750, 1396301788462],
  },
  {
    id: 'gdpPerCapita',
    name: 'GDP per capita, current US$',
    category: 'Economy',
    unit: 'US$',
    format: 'plain',
    decimals: 0,
    wdi: 'NY.GDP.PCAP.CD',
    source: 'World Bank WDI (NY.GDP.PCAP.CD)',
    definition: 'GDP divided by midyear population, in current US dollars.',
    values: [3288.223, 3521.469, 3798.883, 3860.954, 4106.949, 3853.703, 4287.173, 4730.835, 4876.299, 4925.436],
  },
  {
    id: 'gdpGrowth',
    name: 'GDP growth, annual %',
    category: 'Economy',
    unit: '%',
    format: 'percent',
    decimals: 2,
    wdi: 'NY.GDP.MKTP.KD.ZG',
    source: 'World Bank WDI (NY.GDP.MKTP.KD.ZG)',
    definition: 'Annual percentage growth of GDP at market prices, in constant local currency.',
    values: [4.876, 5.033, 5.07, 5.174, 5.019, -2.066, 3.703, 5.307, 5.049, 5.033],
  },
  {
    id: 'inflation',
    name: 'Inflation, consumer prices, annual %',
    category: 'Prices',
    unit: '%',
    format: 'percent',
    decimals: 2,
    wdi: 'FP.CPI.TOTL.ZG',
    source: 'World Bank WDI (FP.CPI.TOTL.ZG)',
    definition: 'Annual change in the consumer price index, year average.',
    values: [6.363, 3.526, 3.809, 3.198, 3.031, 1.92, 1.56, 4.209, 3.669, 2.182],
  },
  {
    id: 'unemployment',
    name: 'Unemployment, total, % of labour force',
    category: 'Labour',
    unit: '%',
    format: 'percent',
    decimals: 2,
    wdi: 'SL.UEM.TOTL.ZS',
    source: 'World Bank WDI (SL.UEM.TOTL.ZS)',
    definition: 'Share of the labour force without work but available for and seeking employment.',
    values: [4.514, 4.301, 3.783, 4.387, 3.59, 4.255, 3.827, 3.462, 3.308, 3.301],
  },
  {
    id: 'labourForce',
    name: 'Labour force, total',
    category: 'Labour',
    unit: 'people',
    format: 'millions',
    decimals: 1,
    wdi: 'SL.TLF.TOTL.IN',
    source: 'World Bank WDI (SL.TLF.TOTL.IN)',
    definition: 'People aged 15 and older who supply labour for the production of goods and services.',
    values: [127299364, 128501300, 130940742, 134532894, 137425585, 137375390, 135672770, 139637843, 143318723, 145198137],
  },
  {
    id: 'poverty',
    name: 'Poverty headcount ratio at national poverty line, % of population',
    category: 'People',
    unit: '%',
    format: 'percent',
    decimals: 1,
    wdi: 'SI.POV.NAHC',
    source: 'World Bank WDI (SI.POV.NAHC)',
    definition: 'Share of the population living below the national poverty line.',
    values: [11.2, 10.9, 10.6, 9.8, 9.4, 9.8, 10.1, 9.5, 9.4, 9.0],
  },
  {
    id: 'lifeExpectancy',
    name: 'Life expectancy at birth, years',
    category: 'People',
    unit: 'years',
    format: 'plain',
    decimals: 1,
    wdi: 'SP.DYN.LE00.IN',
    source: 'World Bank WDI (SP.DYN.LE00.IN)',
    definition: 'Years a newborn would live if current mortality patterns stayed the same.',
    values: [69.52, 69.733, 69.953, 70.08, 70.349, 68.817, 67.452, 70.925, 71.146, 71.288],
  },
  {
    id: 'urbanShare',
    name: 'Urban population, % of total',
    category: 'People',
    unit: '%',
    format: 'percent',
    decimals: 1,
    wdi: 'SP.URB.TOTL.IN.ZS',
    source: 'World Bank WDI (SP.URB.TOTL.IN.ZS)',
    definition: 'Share of the population living in areas defined as urban.',
    values: [53.17, 53.81, 54.45, 55.1, 55.74, 56.28, 56.88, 57.49, 58.12, 58.75],
  },
  {
    id: 'exports',
    name: 'Exports of goods and services, % of GDP',
    category: 'Trade',
    unit: '% of GDP',
    format: 'percent',
    decimals: 1,
    wdi: 'NE.EXP.GNFS.ZS',
    source: 'World Bank WDI (NE.EXP.GNFS.ZS)',
    definition: 'Value of all goods and other market services provided to the rest of the world.',
    values: [21.16, 19.09, 20.18, 21.0, 18.59, 17.33, 21.42, 24.5, 21.81, 22.31],
  },
  {
    id: 'imports',
    name: 'Imports of goods and services, % of GDP',
    category: 'Trade',
    unit: '% of GDP',
    format: 'percent',
    decimals: 1,
    wdi: 'NE.IMP.GNFS.ZS',
    source: 'World Bank WDI (NE.IMP.GNFS.ZS)',
    definition: 'Value of all goods and other market services received from the rest of the world.',
    values: [20.78, 18.33, 19.18, 22.07, 19.04, 15.64, 18.79, 20.96, 19.65, 20.5],
  },
];

export const CATEGORIES = ['All', 'Economy', 'People', 'Prices', 'Labour', 'Trade'];

// GDP per capita, current US$, 2024, for Indonesia and its neighbours.
// Source: World Bank WDI (NY.GDP.PCAP.CD), same vintage as above.
export const NEIGHBOURS_2024 = [
  { country: 'Singapore', value: 94896.56 },
  { country: 'Malaysia', value: 11874.43 },
  { country: 'Thailand', value: 7386.64 },
  { country: 'Indonesia', value: 4925.44 },
  { country: 'Vietnam', value: 4716.66 },
  { country: 'Philippines', value: 3985.29 },
];

// Headline facts shown on the Overview page. Each one is derived from the
// series above, so the page can never disagree with the Explorer.
export function latestValue(indicator) {
  return indicator.values[indicator.values.length - 1];
}

export function previousValue(indicator) {
  return indicator.values[indicator.values.length - 2];
}

// Change from the previous year, in the indicator's own units.
export function yearChange(indicator) {
  return latestValue(indicator) - previousValue(indicator);
}

// Change from the previous year, in percentage points of the previous value
// for level series, or in points for series already in percent.
export function yearChangeLabel(indicator) {
  const change = yearChange(indicator);
  if (indicator.format === 'percent') {
    return `${change >= 0 ? '+' : ''}${change.toFixed(2)} pts`;
  }
  const pct = (change / previousValue(indicator)) * 100;
  return `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%`;
}
