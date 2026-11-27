// Population by province, 2024.
// Source: Statistics Indonesia (BPS), mid-year population estimates 2024,
// rounded to the nearest 10,000 people. The twelve largest provinces are
// listed individually; the other 26 provinces are grouped. Shares are
// computed against the national total of 283.49 million (World Bank WDI
// SP.POP.TOTL, 2024), so the shares on this page always add to 100%.

export const NATIONAL_POPULATION_2024 = 283487931;

export const PROVINCES_2024 = [
  { province: 'West Java', population: 50350000, island: 'Java' },
  { province: 'East Java', population: 41810000, island: 'Java' },
  { province: 'Central Java', population: 37890000, island: 'Java' },
  { province: 'North Sumatra', population: 15590000, island: 'Sumatra' },
  { province: 'Banten', population: 12430000, island: 'Java' },
  { province: 'Jakarta', population: 10560000, island: 'Java' },
  { province: 'South Sulawesi', population: 9360000, island: 'Sulawesi' },
  { province: 'Lampung', population: 9250000, island: 'Sumatra' },
  { province: 'South Sumatra', population: 8840000, island: 'Sumatra' },
  { province: 'Riau', population: 6990000, island: 'Sumatra' },
  { province: 'West Kalimantan', population: 5800000, island: 'Kalimantan' },
  { province: 'West Sumatra', population: 5760000, island: 'Sumatra' },
];

export function otherProvincesPopulation() {
  const listed = PROVINCES_2024.reduce((sum, p) => sum + p.population, 0);
  return NATIONAL_POPULATION_2024 - listed;
}

export function provinceShare(province) {
  return (province.population / NATIONAL_POPULATION_2024) * 100;
}

// Population by island group, 2024, derived from the same province figures
// plus the grouped remainder. Java's share is the figure most visitors ask
// for first, so the Explorer shows it beside the province table.
export const ISLANDS_2024 = [
  { island: 'Java', population: 156750000, note: 'West, Central, East Java, Banten, Jakarta, Yogyakarta' },
  { island: 'Sumatra', population: 61430000, note: '10 provinces, incl. North Sumatra, Lampung, Riau' },
  { island: 'Kalimantan', population: 17510000, note: '5 provinces' },
  { island: 'Sulawesi', population: 20740000, note: '6 provinces' },
  { island: 'Bali & Nusa Tenggara', population: 15610000, note: 'Bali, West & East Nusa Tenggara' },
  { island: 'Maluku & Papua', population: 9040000, note: 'Maluku, North Maluku, Papua, Highland Papua, South Papua, Central Papua, Southwest Papua, West Papua' },
];
