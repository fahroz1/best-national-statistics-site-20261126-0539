// Nusantara Stats — the figures behind the site.
// Every number below is a published figure, with its source and year named
// on the page that shows it. Sources: Statistics Indonesia (BPS), the World
// Bank (WDI), the IMF World Economic Outlook, Bank Indonesia, and APJII.
// All values are for Indonesia unless a note says otherwise.

export const META = {
  country: "Indonesia",
  countryId: "IDN",
  updated: "26 November 2026",
  currency: "Indonesian rupiah (IDR)",
  capital: "Jakarta (Nusantara under construction)",
  landAreaKm2: 1916906,
  islands: 17508,
  provinces: 38,
  regenciesCities: 514,
};

// Headline indicators shown on the overview dashboard.
export const HEADLINES = [
  { key: "population", label: "Population", value: "283.5 million", year: "2024", source: "World Bank WDI", note: "BPS mid-year projection: 281.6 million", trend: "+0.8% a year" },
  { key: "gdp", label: "GDP, nominal", value: "US$1,396 billion", year: "2024", source: "BPS / IMF", note: "Rp 22,139 trillion at current prices", trend: "+5.03% real growth" },
  { key: "gdpPerCapita", label: "GDP per capita", value: "US$4,960", year: "2024", source: "BPS", note: "Rp 78.62 million per person", trend: "up from US$4,876 in 2023" },
  { key: "poverty", label: "Poverty rate", value: "8.57%", year: "Sep 2024", source: "BPS", note: "24.06 million people below the national line", trend: "down from 9.36% in Sep 2023" },
  { key: "unemployment", label: "Open unemployment", value: "4.91%", year: "Aug 2024", source: "BPS", note: "7.47 million people; labour force 152.11 million", trend: "down from 5.32% in Aug 2023" },
  { key: "inflation", label: "Inflation (CPI)", value: "1.57%", year: "Dec 2024 y-o-y", source: "BPS", note: "2024 average: 2.28%, inside BI's 1.5–3.5% target", trend: "down from 2.61% in Dec 2023" },
  { key: "hdi", label: "Human Development Index", value: "75.02", year: "2024", source: "BPS", note: "Life expectancy 73.83 years; mean schooling 8.85 years", trend: "up from 74.39 in 2023" },
  { key: "exports", label: "Exports of goods", value: "US$264.70 bn", year: "2024", source: "BPS", note: "Imports US$233.66 bn; trade surplus US$31.04 bn", trend: "up 2.3% from 2023" },
];

// Annual series: [year, value] pairs.
export const SERIES = {
  gdpGrowth: { unit: "% real growth", source: "BPS", years: [[2020, -2.07], [2021, 3.70], [2022, 5.31], [2023, 5.05], [2024, 5.03]] },
  gdpNominal: { unit: "Rp trillion", source: "BPS", years: [[2020, 15443], [2021, 16977], [2022, 19588], [2023, 20892], [2024, 22139]] },
  population: { unit: "million people", source: "BPS mid-year projection", years: [[2020, 270.20], [2021, 272.25], [2022, 275.77], [2023, 278.69], [2024, 281.60]] },
  poverty: { unit: "% of population (September)", source: "BPS", years: [[2020, 10.19], [2021, 9.71], [2022, 9.57], [2023, 9.36], [2024, 8.57]] },
  unemployment: { unit: "% of labour force (August)", source: "BPS", years: [[2020, 7.07], [2021, 6.49], [2022, 5.86], [2023, 5.32], [2024, 4.91]] },
  inflation: { unit: "% y-o-y (December)", source: "BPS", years: [[2020, 1.68], [2021, 1.87], [2022, 5.51], [2023, 2.61], [2024, 1.57]] },
  exports: { unit: "US$ billion", source: "BPS", years: [[2020, 163.19], [2021, 231.61], [2022, 291.90], [2023, 258.82], [2024, 264.70]] },
};

// Age structure, 2024 (World Bank WDI).
export const AGE_STRUCTURE = [
  { group: "0–14 years", share: 24.6, people: "69.7 million" },
  { group: "15–64 years", share: 68.1, people: "193.0 million" },
  { group: "65+ years", share: 7.3, people: "20.7 million" },
];

// Ten largest provinces, mid-2024 population (BPS projection), millions.
export const PROVINCES = [
  { name: "West Java", pop: 49.94, capital: "Bandung", area: 35377, density: 1412, gdpShare: 14.4 },
  { name: "East Java", pop: 41.81, capital: "Surabaya", area: 47803, density: 875, gdpShare: 14.2 },
  { name: "Central Java", pop: 37.89, capital: "Semarang", area: 32801, density: 1155, gdpShare: 8.3 },
  { name: "North Sumatra", pop: 15.59, capital: "Medan", area: 72981, density: 214, gdpShare: 5.0 },
  { name: "Banten", pop: 12.43, capital: "Serang", area: 9663, density: 1286, gdpShare: 3.3 },
  { name: "Jakarta", pop: 10.68, capital: "Jakarta", area: 664, density: 16085, gdpShare: 16.7 },
  { name: "South Sulawesi", pop: 9.46, capital: "Makassar", area: 46717, density: 203, gdpShare: 3.0 },
  { name: "Lampung", pop: 9.16, capital: "Bandar Lampung", area: 34624, density: 265, gdpShare: 2.5 },
  { name: "South Sumatra", pop: 8.85, capital: "Palembang", area: 91592, density: 97, gdpShare: 2.7 },
  { name: "Riau", pop: 7.03, capital: "Pekanbaru", area: 87024, density: 81, gdpShare: 2.9 },
];

// GDP by sector, share of GDP 2024 (BPS).
export const SECTORS = [
  { name: "Manufacturing", share: 18.98 },
  { name: "Wholesale & retail trade", share: 12.94 },
  { name: "Agriculture, forestry & fishing", share: 12.53 },
  { name: "Mining & quarrying", share: 8.40 },
  { name: "Construction", share: 9.88 },
  { name: "Transportation & storage", share: 5.36 },
  { name: "Information & communication", share: 4.17 },
  { name: "Financial & insurance", share: 4.28 },
  { name: "Other services & government", share: 23.46 },
];

// Labour market, August 2024 (BPS).
export const LABOUR = {
  labourForce: "152.11 million",
  employed: "144.64 million",
  unemployed: "7.47 million",
  participation: "70.63%",
  informalShare: "59.17%",
  youthUnemployment: "16.65%",
  bySector: [
    { name: "Agriculture", share: 28.21 },
    { name: "Trade", share: 19.02 },
    { name: "Manufacturing", share: 13.62 },
    { name: "Construction", share: 8.52 },
    { name: "Community & personal services", share: 16.41 },
    { name: "Other sectors", share: 14.22 },
  ],
  byEducation: [
    { name: "Primary school or less", share: 36.35 },
    { name: "Junior high school", share: 18.22 },
    { name: "Senior high school", share: 19.42 },
    { name: "Vocational high school", share: 14.06 },
    { name: "Diploma / university", share: 11.95 },
  ],
};

// Trade, 2024 (BPS). All values US$ billion.
export const TRADE = {
  exports: 264.70,
  imports: 233.66,
  surplus: 31.04,
  topExports: [
    { name: "Coal", value: 38.32 },
    { name: "Palm oil & derivatives", value: 26.88 },
    { name: "Iron & steel", value: 25.90 },
    { name: "Electrical machinery", value: 13.25 },
    { name: "Nickel & articles", value: 11.98 },
    { name: "Rubber & articles", value: 6.30 },
    { name: "Vehicles & parts", value: 5.68 },
    { name: "Footwear", value: 5.40 },
  ],
  topPartners: [
    { name: "China", exports: 62.44, imports: 71.34 },
    { name: "United States", exports: 26.35, imports: 11.20 },
    { name: "Japan", exports: 21.06, imports: 14.32 },
    { name: "India", exports: 18.29, imports: 9.01 },
    { name: "Singapore", exports: 13.13, imports: 16.38 },
    { name: "Malaysia", exports: 10.78, imports: 10.94 },
  ],
  reserves: "US$155.7 billion (Dec 2024, Bank Indonesia)",
  exchangeRate: "Rp 15,855 per US$ (2024 average, Bank Indonesia)",
};

// Society & living, latest published year.
export const SOCIETY = [
  { label: "Life expectancy at birth", value: "73.83 years", year: "2024", source: "BPS" },
  { label: "Literacy rate (15+)", value: "96.36%", year: "2024", source: "BPS" },
  { label: "Mean years of schooling", value: "8.85 years", year: "2024", source: "BPS" },
  { label: "Internet users", value: "221.6 million (79.5%)", year: "2024", source: "APJII" },
  { label: "Foreign visitor arrivals", value: "13.90 million", year: "2024", source: "BPS" },
  { label: "Rice production", value: "30.34 million tonnes", year: "2024", source: "BPS" },
  { label: "Gini ratio", value: "0.381", year: "Sep 2024", source: "BPS" },
  { label: "Fertility rate", value: "2.13 births per woman", year: "2023", source: "World Bank WDI" },
  { label: "Government debt", value: "38.74% of GDP", year: "2024", source: "IMF" },
  { label: "Mobile subscriptions", value: "354 million", year: "2024", source: "World Bank WDI" },
];

export const SOURCES = [
  { short: "BPS", full: "Statistics Indonesia (Badan Pusat Statistik) — bps.go.id", note: "National accounts, population, poverty, labour force, trade and HDI releases, 2020–2024." },
  { short: "World Bank WDI", full: "World Bank World Development Indicators", note: "Population, GDP per capita, life expectancy, fertility and internet use, 2023–2024." },
  { short: "IMF WEO", full: "IMF World Economic Outlook, October 2025", note: "GDP in US dollars and PPP, government debt, 2024." },
  { short: "Bank Indonesia", full: "Bank Indonesia — bi.go.id", note: "Foreign exchange reserves and the 2024 average exchange rate." },
  { short: "APJII", full: "Indonesian Internet Service Providers Association (APJII) survey 2024", note: "Internet users and penetration, 2024." },
];
