# Statara — Indonesia in Numbers

[![make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/azkamahvin88/statara-indonesia-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/azkamahvin88/statara-indonesia-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An entry for the make.fun bounty
[Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## What it is

Statara is a national statistics site for **Indonesia**, built as plain static
files: no build step, no network requests, no tracking. It runs in desktop
Chrome and on a phone.

- **Overview** — six headline indicators for 2024 (population 283.5 million,
  GDP $1,396 billion, GDP per capita $4,925, growth 5.03%, inflation 2.18%,
  unemployment 3.30%), a growth-vs-inflation chart, the eight largest provinces,
  and a table of all twelve indicators.
- **Indicators** — all twelve indicators with value, change on 2023, ten-year
  trend sparkline and source; search and category filters both work.
- **Data explorer** — pick any indicator and year range (2015–2024) for a
  column chart and a full series table; search and filter the province table
  by island; download the visible series as CSV.
- **Charts** — growth vs inflation (line/column toggle), GDP per capita
  against five neighbours, population by island group and by year.
- **About & methods** — every figure's source and WDI code, definitions,
  rounding and revision notes, and how to cite a figure.

## Data

National series: World Bank World Development Indicators, vintage updated
11 November 2026 (indicator codes are printed beside every figure).
Province populations: Statistics Indonesia (BPS), mid-year estimates 2024,
rounded to the nearest 10,000. The site makes no forecasts.

## Run it

```sh
node serve.ts   # serves app/ at http://localhost:8080
```

Or open `app/index.html` in a browser. To hand it in:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
