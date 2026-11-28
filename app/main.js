// Nusantara Stats — the router. Hash routes keep every page a real link:
// #/ overview, #/population, #/economy, #/labour, #/provinces, #/trade,
// #/sources. Unknown hashes fall back to the overview.
import {
  renderOverview, mountOverview,
  renderPopulation, mountPopulation,
  renderEconomy, mountEconomy,
  renderLabour, mountLabour,
  renderProvinces, mountProvinces,
  renderTrade, mountTrade,
  renderSources, mountSources,
} from "./views.js";

const ROUTES = {
  "/": { render: renderOverview, mount: mountOverview, label: "Overview" },
  "/population": { render: renderPopulation, mount: mountPopulation, label: "Population" },
  "/economy": { render: renderEconomy, mount: mountEconomy, label: "Economy" },
  "/labour": { render: renderLabour, mount: mountLabour, label: "Jobs" },
  "/provinces": { render: renderProvinces, mount: mountProvinces, label: "Provinces" },
  "/trade": { render: renderTrade, mount: mountTrade, label: "Trade" },
  "/sources": { render: renderSources, mount: mountSources, label: "Sources" },
};

const app = document.getElementById("app");

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "/";
  return ROUTES[hash] ? hash : "/";
}

function markActive(path) {
  document.querySelectorAll("nav.main-nav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + path);
    if (a.classList.contains("active")) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

export function route() {
  const path = currentRoute();
  const { render, mount, label } = ROUTES[path];
  app.innerHTML = render();
  document.title = path === "/" ? "Nusantara Stats — Indonesia in numbers" : `Nusantara Stats — ${label} · Indonesia`;
  markActive(path);
  // Draw charts after layout, when the canvases have their real width.
  requestAnimationFrame(() => {
    mount();
    window.scrollTo(0, 0);
  });
}

window.addEventListener("hashchange", route);
window.addEventListener("resize", () => {
  // Redraw charts on resize so they stay crisp and correctly sized.
  const path = currentRoute();
  ROUTES[path].mount();
});

route();
