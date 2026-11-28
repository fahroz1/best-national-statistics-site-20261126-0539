[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/fahroz1/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/fahroz1/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Nusantara Stats — Indonesia in numbers

A national statistics site for Indonesia: population, economy, jobs,
provinces and trade, with real published figures and the source and year on
every number. Original design, text and charts; nothing copied from another
site's brand, text or images.

## The site

- **Overview** — key indicators for 2024 (population 283.5 million, GDP
  US$1,396 billion, poverty 8.57%, unemployment 4.91%), GDP growth and
  poverty charts, age structure, and a society table.
- **Population** — 2020–2024 population series, age structure, and where
  people live.
- **Economy** — GDP at current prices, real growth, and GDP by sector.
- **Jobs** — labour force, unemployment series, employment by sector and
  by schooling.
- **Provinces** — the ten largest provinces in a table you can search and
  sort, plus a population chart.
- **Trade** — exports, imports, surplus, top export goods and trading
  partners.
- **Sources & methods** — every publisher named, and how to read the figures.

Figures come from Statistics Indonesia (BPS), the World Bank, the IMF,
Bank Indonesia and APJII, 2020–2024. The site is not affiliated with BPS
or any government body.

## Running it

The site is plain static files under `app/` with no build step and no
network request — it works offline in a desktop browser and on a phone.

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open `http://localhost:8080`, or open `app/index.html` through any static
server. Every page is a hash route (`#/population`, `#/economy`, …) reached
by a link. Charts are drawn on canvas by the site's own code; each chart
ships with the numbers as a table beside it.

## Handing it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and
`screenshots/` into the output directory and writes `dossier.json` with
the vendored `vendor/makefun-frontend.ts` library.

## Layout

```
main.ts                  hand-in program
serve.ts                 local static server (dev only)
app/
  index.html             shell: header nav, <main id="app">, footer
  style.css              the whole design (system fonts only)
  main.js                hash router
  views.js               one render + mount pair per page
  charts.js              canvas bar / line chart helpers
  data.js                every published figure, with sources
vendor/
  makefun-frontend.ts    kit library, unchanged
screenshots/             renders of the site (see shots.json)
```

## License

MIT — see [LICENSE](LICENSE).
