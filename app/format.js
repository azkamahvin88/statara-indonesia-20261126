// Number formatting for display. Every figure on the site passes through
// here, so a value is written the same way on every page.

export function formatValue(indicator, rawValue) {
  if (indicator.format === 'millions') {
    return `${(rawValue / 1e6).toFixed(indicator.decimals)} million`;
  }
  if (indicator.format === 'billions') {
    return `$${(rawValue / 1e9).toFixed(indicator.decimals)} billion`;
  }
  if (indicator.format === 'percent') {
    return `${rawValue.toFixed(indicator.decimals)}%`;
  }
  if (indicator.unit === 'US$') {
    return `$${Math.round(rawValue).toLocaleString('en-US')}`;
  }
  if (indicator.unit === 'years') {
    return `${rawValue.toFixed(indicator.decimals)} years`;
  }
  return rawValue.toLocaleString('en-US');
}

// Short form for KPI cards and chart labels.
export function formatShort(indicator, rawValue) {
  if (indicator.format === 'millions') {
    return `${(rawValue / 1e6).toFixed(indicator.decimals)}m`;
  }
  if (indicator.format === 'billions') {
    return `$${(rawValue / 1e9).toFixed(indicator.decimals)}bn`;
  }
  if (indicator.format === 'percent') {
    return `${rawValue.toFixed(indicator.decimals)}%`;
  }
  if (indicator.unit === 'US$') {
    return `$${Math.round(rawValue).toLocaleString('en-US')}`;
  }
  return `${rawValue.toFixed(indicator.decimals)}`;
}

export function formatPeople(count) {
  return `${(count / 1e6).toFixed(2)} million`;
}

export function formatShare(part, whole) {
  return `${((part / whole) * 100).toFixed(1)}%`;
}
