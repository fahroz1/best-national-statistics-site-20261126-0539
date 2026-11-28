// Nusantara Stats — the pages. Each route renders into <main id="app"> and
// draws its charts after layout, so the canvases know their real width.
import { META, HEADLINES, SERIES, AGE_STRUCTURE, PROVINCES, SECTORS, LABOUR, TRADE, SOCIETY, SOURCES } from "./data.js";
import { drawBarChart, drawLineChart, shareOf } from "./charts.js";

const fmt1 = (v) => v.toFixed(1);
const fmt2 = (v) => v.toFixed(2);
const fmtInt = (v) => Math.round(v).toLocaleString("en-US");

function sourceLine(source, year) {
  return `<p class="src">Source: ${source} · ${year}</p>`;
}

function headlineCards() {
  return HEADLINES.map((h) => `
    <article class="card stat">
      <h3>${h.label}</h3>
      <p class="big">${h.value}</p>
      <p class="trend">${h.trend}</p>
      <p class="src">${h.source} · ${h.year}</p>
      <p class="note">${h.note}</p>
    </article>`).join("");
}

function hbarRows(rows, valueOf, labelOf, format) {
  const max = Math.max(...rows.map(valueOf));
  return rows.map((r) => `
    <div class="hbar-row">
      <span class="hbar-label">${labelOf(r)}</span>
      <span class="hbar-track"><span class="hbar-fill" style="width:${shareOf(valueOf(r), max)}%"></span></span>
      <span class="hbar-value">${format(valueOf(r))}</span>
    </div>`).join("");
}

function seriesTable(series, format) {
  return `<table class="data-table"><thead><tr><th>Year</th><th>${series.unit}</th></tr></thead><tbody>${
    series.years.map(([y, v]) => `<tr><td>${y}</td><td>${format(v)}</td></tr>`).join("")
  }</tbody></table>`;
}

function chartBlock(id, title, caption) {
  return `<figure class="chart"><figcaption><strong>${title}</strong><span>${caption}</span></figcaption><canvas id="${id}" role="img" aria-label="${title}"></canvas></figure>`;
}

export function renderOverview() {
  return `
  <section class="hero">
    <p class="eyebrow">Indonesia · 38 provinces · 514 regencies &amp; cities</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">The country's population, economy, jobs and trade — real published
    figures with their source and year on every number, free to explore.</p>
    <p class="hero-meta">Land area ${META.landAreaKm2.toLocaleString("en-US")} km² ·
    ${META.islands.toLocaleString("en-US")} islands · Capital: ${META.capital} ·
    Currency: ${META.currency}</p>
    <nav class="quick-links" aria-label="Sections">
      <a href="#/population">Population</a>
      <a href="#/economy">Economy</a>
      <a href="#/labour">Jobs</a>
      <a href="#/provinces">Provinces</a>
      <a href="#/trade">Trade</a>
    </nav>
  </section>

  <section aria-label="Key indicators">
    <h2>Key indicators, 2024</h2>
    <div class="grid">${headlineCards()}</div>
  </section>

  <section class="two-col">
    <div>
      <h2>Growth stayed above 5%</h2>
      ${chartBlock("chart-growth", "Real GDP growth, 2020–2024", "Annual change in constant prices. The 2020 dip is the COVID-19 contraction.")}
      ${sourceLine("BPS", "2024")}
      <details><summary>See the numbers</summary>${seriesTable(SERIES.gdpGrowth, (v) => fmt2(v) + "%")}</details>
    </div>
    <div>
      <h2>Poverty kept falling</h2>
      ${chartBlock("chart-poverty", "Poverty rate, 2020–2024", "Share of people below the national poverty line, September of each year.")}
      ${sourceLine("BPS", "Sep 2024")}
      <details><summary>See the numbers</summary>${seriesTable(SERIES.poverty, (v) => fmt2(v) + "%")}</details>
    </div>
  </section>

  <section>
    <h2>Who lives here</h2>
    <p>Indonesia's population is young: more than two in three people are of
    working age, and the median age is about 31.</p>
    ${chartBlock("chart-age", "Age structure, 2024", "Share of the population by age group.")}
    ${sourceLine("World Bank WDI", "2024")}
    <div class="age-list">${AGE_STRUCTURE.map((a) => `
      <div class="age-item"><strong>${a.group}</strong><span>${a.share}% — ${a.people}</span></div>`).join("")}
    </div>
  </section>

  <section>
    <h2>At a glance: society &amp; living</h2>
    <table class="data-table"><thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead><tbody>
    ${SOCIETY.map((s) => `<tr><td>${s.label}</td><td>${s.value}</td><td>${s.year}</td><td>${s.source}</td></tr>`).join("")}
    </tbody></table>
    <p><a href="#/sources">How the figures are sourced →</a></p>
  </section>`;
}

export function mountOverview() {
  drawLineChart(document.getElementById("chart-growth"), SERIES.gdpGrowth.years, (v) => fmt2(v) + "%");
  drawLineChart(document.getElementById("chart-poverty"), SERIES.poverty.years, (v) => fmt2(v) + "%");
  drawBarChart(document.getElementById("chart-age"), AGE_STRUCTURE.map((a) => [a.group.replace(" years", ""), a.share]), (v) => fmt1(v) + "%");
}

export function renderPopulation() {
  return `
  <section>
    <h1>Population</h1>
    <p class="lede">Indonesia is the world's fourth most populous country. The 2020 census
    counted 270.20 million people; the population has grown about 0.8% a year since.</p>
    ${chartBlock("chart-pop", "Population, 2020–2024", "Mid-year projection, millions of people.")}
    ${sourceLine("BPS", "2024")}
    <details open><summary>See the numbers</summary>${seriesTable(SERIES.population, (v) => fmt2(v) + " million")}</details>
  </section>
  <section>
    <h2>Age structure, 2024</h2>
    ${chartBlock("chart-age2", "Share of population by age group", "Working-age people (15–64) are 68.1% of the population.")}
    ${sourceLine("World Bank WDI", "2024")}
    <div class="age-list">${AGE_STRUCTURE.map((a) => `
      <div class="age-item"><strong>${a.group}</strong><span>${a.share}% — ${a.people}</span></div>`).join("")}
    </div>
    <p>Other 2024 facts: population density 149 people per km² · fertility rate
    2.13 births per woman (2023) · life expectancy 73.83 years · median age about 31.</p>
  </section>
  <section>
    <h2>Where people live</h2>
    <p>Java holds about 56% of the population on 7% of the land. The ten largest
    provinces are on the <a href="#/provinces">provinces page</a>, with a table you
    can search and sort.</p>
  </section>`;
}

export function mountPopulation() {
  drawLineChart(document.getElementById("chart-pop"), SERIES.population.years, (v) => fmt2(v) + "m");
  drawBarChart(document.getElementById("chart-age2"), AGE_STRUCTURE.map((a) => [a.group.replace(" years", ""), a.share]), (v) => fmt1(v) + "%");
}

export function renderEconomy() {
  return `
  <section>
    <h1>Economy</h1>
    <p class="lede">Indonesia is Southeast Asia's largest economy and the world's
    16th largest by nominal GDP — US$1,396 billion in 2024, or US$4,102 billion
    at purchasing-power parity.</p>
    ${chartBlock("chart-gdp", "GDP at current prices, 2020–2024", "Rp trillion. Nominal GDP grew from Rp 15,443 trillion in 2020 to Rp 22,139 trillion in 2024.")}
    ${sourceLine("BPS", "2024")}
    <details><summary>See the numbers</summary>${seriesTable(SERIES.gdpNominal, (v) => "Rp " + fmtInt(v) + " trillion")}</details>
  </section>
  <section>
    <h2>Growth, year by year</h2>
    ${chartBlock("chart-growth2", "Real GDP growth, 2020–2024", "Annual change in constant prices.")}
    ${sourceLine("BPS", "2024")}
    <p>Growth by quarter in 2024 stayed between 4.95% and 5.11%. Household
    consumption — 55.4% of GDP — grew 4.94% in 2024; investment grew 4.61%.</p>
  </section>
  <section>
    <h2>What the economy is made of</h2>
    <p>Share of GDP by sector, 2024:</p>
    <div class="hbar">${hbarRows(SECTORS, (s) => s.share, (s) => s.name, (v) => fmt2(v) + "%")}</div>
    ${sourceLine("BPS", "2024")}
    <p>GDP per capita reached Rp 78.62 million (US$4,960) in 2024, up from
    Rp 75 million in 2023. The World Bank classifies Indonesia as an
    upper-middle-income country.</p>
  </section>`;
}

export function mountEconomy() {
  drawBarChart(document.getElementById("chart-gdp"), SERIES.gdpNominal.years, (v) => "Rp " + fmtInt(v));
  drawLineChart(document.getElementById("chart-growth2"), SERIES.gdpGrowth.years, (v) => fmt2(v) + "%");
}

export function renderLabour() {
  return `
  <section>
    <h1>Jobs &amp; labour</h1>
    <p class="lede">Of 152.11 million people in the labour force in August 2024,
    144.64 million were working and 7.47 million were looking for work.</p>
    <div class="grid">
      <article class="card stat"><h3>Labour force</h3><p class="big">${LABOUR.labourForce}</p><p class="src">BPS · Aug 2024</p></article>
      <article class="card stat"><h3>Employed</h3><p class="big">${LABOUR.employed}</p><p class="src">BPS · Aug 2024</p></article>
      <article class="card stat"><h3>Participation rate</h3><p class="big">${LABOUR.participation}</p><p class="src">BPS · Aug 2024</p></article>
      <article class="card stat"><h3>Informal workers</h3><p class="big">${LABOUR.informalShare}</p><p class="src">BPS · Aug 2024</p><p class="note">Share of all workers outside formal employment</p></article>
      <article class="card stat"><h3>Youth unemployment (15–24)</h3><p class="big">${LABOUR.youthUnemployment}</p><p class="src">BPS · Aug 2024</p></article>
      <article class="card stat"><h3>Open unemployment</h3><p class="big">4.91%</p><p class="src">BPS · Aug 2024</p><p class="note">Down from 7.07% in Aug 2020</p></article>
    </div>
    ${chartBlock("chart-unemp", "Open unemployment rate, 2020–2024", "Share of the labour force, August of each year.")}
    ${sourceLine("BPS", "Aug 2024")}
  </section>
  <section class="two-col">
    <div>
      <h2>Where people work</h2>
      <div class="hbar">${hbarRows(LABOUR.bySector, (s) => s.share, (s) => s.name, (v) => fmt2(v) + "%")}</div>
      ${sourceLine("BPS", "Aug 2024")}
    </div>
    <div>
      <h2>Workers by schooling</h2>
      <div class="hbar">${hbarRows(LABOUR.byEducation, (s) => s.share, (s) => s.name, (v) => fmt2(v) + "%")}</div>
      ${sourceLine("BPS", "Aug 2024")}
    </div>
  </section>`;
}

export function mountLabour() {
  drawLineChart(document.getElementById("chart-unemp"), SERIES.unemployment.years, (v) => fmt2(v) + "%");
}

export function renderProvinces() {
  const rows = PROVINCES.map((p) => `
    <tr><td>${p.name}</td><td>${p.capital}</td><td>${fmt2(p.pop)}</td>
    <td>${fmtInt(p.area)}</td><td>${fmtInt(p.density)}</td><td>${fmt1(p.gdpShare)}%</td></tr>`).join("");
  return `
  <section>
    <h1>Provinces</h1>
    <p class="lede">The ten largest of Indonesia's 38 provinces, by mid-2024
    population. Type to filter the table, or tap a column heading to sort it.</p>
    ${chartBlock("chart-prov", "Population of the ten largest provinces, 2024", "Millions of people. West Java alone has more people than most countries.")}
    ${sourceLine("BPS projection", "mid-2024")}
    <p class="controls">
      <label>Search provinces <input id="prov-search" type="search" placeholder="e.g. Java" aria-label="Search provinces"></label>
      <label>Sort by
        <select id="prov-sort" aria-label="Sort provinces">
          <option value="pop-desc">Population, largest first</option>
          <option value="pop-asc">Population, smallest first</option>
          <option value="name">Name A–Z</option>
          <option value="density-desc">Density, highest first</option>
          <option value="gdp-desc">GDP share, highest first</option>
        </select>
      </label>
    </p>
    <table class="data-table" id="prov-table"><thead><tr>
      <th>Province</th><th>Capital</th><th>Population (m)</th><th>Area (km²)</th><th>Density (/km²)</th><th>GDP share</th>
    </tr></thead><tbody>${rows}</tbody></table>
    <p id="prov-count" class="src">Showing 10 of 10 provinces.</p>
    <p>Jakarta is the densest province by far — 16,085 people per km² — while
    contributing the largest single share of GDP, 16.7%. The least dense large
    province here is Riau, at 81 people per km².</p>
  </section>`;
}

export function mountProvinces() {
  drawBarChart(document.getElementById("chart-prov"), PROVINCES.map((p) => [p.name.replace(" ", "\n"), p.pop]), (v) => fmt1(v) + "m");
  const search = document.getElementById("prov-search");
  const sort = document.getElementById("prov-sort");
  const tbody = document.querySelector("#prov-table tbody");
  const count = document.getElementById("prov-count");
  const all = [...PROVINCES];
  function apply() {
    const q = search.value.trim().toLowerCase();
    let list = all.filter((p) => p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
    const mode = sort.value;
    if (mode === "pop-desc") list.sort((a, b) => b.pop - a.pop);
    if (mode === "pop-asc") list.sort((a, b) => a.pop - b.pop);
    if (mode === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    if (mode === "density-desc") list.sort((a, b) => b.density - a.density);
    if (mode === "gdp-desc") list.sort((a, b) => b.gdpShare - a.gdpShare);
    tbody.innerHTML = list.map((p) => `
      <tr><td>${p.name}</td><td>${p.capital}</td><td>${fmt2(p.pop)}</td>
      <td>${fmtInt(p.area)}</td><td>${fmtInt(p.density)}</td><td>${fmt1(p.gdpShare)}%</td></tr>`).join("")
      || `<tr><td colspan="6">No province matches “${search.value}”.</td></tr>`;
    count.textContent = `Showing ${list.length} of ${all.length} provinces.`;
  }
  search.addEventListener("input", apply);
  sort.addEventListener("change", apply);
}

export function renderTrade() {
  return `
  <section>
    <h1>Trade</h1>
    <p class="lede">Indonesia ran a goods trade surplus of US$31.04 billion in
    2024 — its fifth straight annual surplus — on exports of US$264.70 billion.</p>
    <div class="grid">
      <article class="card stat"><h3>Exports</h3><p class="big">US$${fmt2(TRADE.exports)} bn</p><p class="src">BPS · 2024</p><p class="note">Up 2.3% from US$258.82 bn in 2023</p></article>
      <article class="card stat"><h3>Imports</h3><p class="big">US$${fmt2(TRADE.imports)} bn</p><p class="src">BPS · 2024</p></article>
      <article class="card stat"><h3>Trade surplus</h3><p class="big">US$${fmt2(TRADE.surplus)} bn</p><p class="src">BPS · 2024</p></article>
      <article class="card stat"><h3>Foreign reserves</h3><p class="big">$155.7 bn</p><p class="src">Bank Indonesia · Dec 2024</p></article>
    </div>
    ${chartBlock("chart-exports", "Exports of goods, 2020–2024", "US$ billion. The 2022 peak followed the global commodity boom.")}
    ${sourceLine("BPS", "2024")}
    <details><summary>See the numbers</summary>${seriesTable(SERIES.exports, (v) => "US$" + fmt2(v) + " bn")}</details>
  </section>
  <section class="two-col">
    <div>
      <h2>Top export goods, 2024</h2>
      <div class="hbar">${hbarRows(TRADE.topExports, (e) => e.value, (e) => e.name, (v) => "US$" + fmt2(v) + " bn")}</div>
      ${sourceLine("BPS", "2024")}
    </div>
    <div>
      <h2>Top trading partners, 2024</h2>
      <table class="data-table"><thead><tr><th>Partner</th><th>Exports (US$ bn)</th><th>Imports (US$ bn)</th></tr></thead><tbody>
      ${TRADE.topPartners.map((p) => `<tr><td>${p.name}</td><td>${fmt2(p.exports)}</td><td>${fmt2(p.imports)}</td></tr>`).join("")}
      </tbody></table>
      ${sourceLine("BPS", "2024")}
      <p>China is Indonesia's largest partner both ways: US$62.44 bn of exports
      went there and US$71.34 bn of imports came from there in 2024.</p>
      <p>Exchange rate, 2024 average: ${TRADE.exchangeRate}.</p>
    </div>
  </section>`;
}

export function mountTrade() {
  drawBarChart(document.getElementById("chart-exports"), SERIES.exports.years, (v) => "$" + fmtInt(v) + "bn");
}

export function renderSources() {
  return `
  <section>
    <h1>Sources &amp; methods</h1>
    <p class="lede">Every figure on this site names its source and year where it
    appears. This page lists the publishers, what each one supplied, and how the
    numbers were chosen.</p>
    <table class="data-table"><thead><tr><th>Publisher</th><th>What it supplied</th></tr></thead><tbody>
    ${SOURCES.map((s) => `<tr><td><strong>${s.short}</strong><br>${s.full}</td><td>${s.note}</td></tr>`).join("")}
    </tbody></table>
    <h2>How to read the figures</h2>
    <ul class="notes">
      <li><strong>Population:</strong> the 2020 census counted 270.20 million people. Later years are BPS mid-year projections; the World Bank's 2024 estimate is 283.5 million. Both are shown where they differ.</li>
      <li><strong>GDP:</strong> nominal GDP is at current prices; growth is in constant 2010 prices. GDP per capita divides nominal GDP by the mid-year population.</li>
      <li><strong>Poverty:</strong> the national poverty line is set by BPS from a basket of food and non-food needs; the rate shown is for September of each year.</li>
      <li><strong>Unemployment:</strong> the open unemployment rate (TPT) is the share of the labour force without work and looking for it, measured each August and February by the Sakernas survey.</li>
      <li><strong>Trade:</strong> goods trade as recorded by customs through BPS; services are not included in the export and import totals on the trade page.</li>
      <li><strong>Rounding:</strong> figures are shown as published; shares may not sum to 100% because of rounding.</li>
    </ul>
    <h2>About this site</h2>
    <p>Nusantara Stats is an independent, original reference built from published
    statistics. It is not affiliated with Statistics Indonesia (BPS) or any
    government body, and it copies no other site's design, text or images.
    All charts are drawn in the browser from the figures on this page; the site
    works offline from its own files and makes no network request.</p>
    <p>Last updated: ${META.updated}.</p>
  </section>`;
}

export function mountSources() {}
