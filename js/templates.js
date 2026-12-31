/* Templates page: the filter row, and old ?for= and #group links.
   Template pages: the chosen setup, extras and enquiry.
   The page is complete without any of this. The name preview is in js/shop.js. */
// Keep free text in this tab until the matching enquiry opens.
function rememberTemplateNote(link, note) {
  try {
    const key = "ss_note:" + link.search;
    if (note) sessionStorage.setItem(key, note);
    else sessionStorage.removeItem(key);
  } catch { /* The enquiry page also lets them add a note. */ }
}

// The filter row. Old ?for= links and #group hashes narrow the grid the same way.
function initTemplateFilters() {
  const dataEl = document.getElementById("txData");
  const groups = document.getElementById("txGroups");
  if (!dataEl || !groups) return;
  const data = JSON.parse(dataEl.textContent);
  const cards = [...document.querySelectorAll("#txGrid .sh-card")];
  const chips = [...groups.querySelectorAll("button")];
  groups.hidden = false;

  const show = (id) => {
    const chip = chips.find((b) => b.dataset.group === id);
    if (!chip) return false;
    chips.forEach((b) => b.setAttribute("aria-pressed", String(b === chip)));
    cards.forEach((c) => { c.hidden = id !== "all" && c.dataset.group !== id; });
    return true;
  };
  chips.forEach((b) => b.addEventListener("click", () => {
    show(b.dataset.group);
    try { history.replaceState(null, "", b.dataset.group === "all" ? location.pathname : "#" + b.dataset.group); } catch { /* file:// */ }
  }));

  // ?for=plumber: the best matching type picks the group, and any setup travels on the card links
  const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  const wanted = fold((new URLSearchParams(location.search).get("for") || "").slice(0, 60));
  if (wanted) {
    const score = (k) => {
      const f = fold(k.type), p = fold(k.plural || "");
      return f === wanted || p === wanted || f + "s" === wanted ? 0 : f.startsWith(wanted) ? 1 : (" " + f).includes(" " + wanted) ? 2 : 3;
    };
    const best = data.types.map((k) => [score(k), k]).filter(([n, k]) => n < 3 && k.hits.length)
      .sort((a, b) => a[0] - b[0] || a[1].type.length - b[1].type.length)[0]?.[1];
    if (!best) return;
    best.hits.forEach((h) => {
      const c = cards.find((x) => x.dataset.id === h.id);
      if (c && h.setup) c.setAttribute("href", c.getAttribute("href") + "?setup=" + h.setup);
    });
    show(cards.find((c) => c.dataset.id === best.hits[0].id)?.dataset.group);
  } else if (location.hash.length > 1) show(location.hash.slice(1));
  addEventListener("hashchange", () => show(location.hash.slice(1) || "all"));
}

// Only published options can contribute to the price or the enquiry URL.
function templateTotal(prices, { size, page, checked = [], other = false } = {}) {
  const large = size === 12 && !!prices.commons12;
  const pages = large || !prices.page ? 0 : Math.max(0, Math.min(6, Math.trunc(page) || 0));
  const items = [];
  if (pages) items.push({ key: "page", cost: pages * prices.page });
  for (const key of checked) {
    if (!(key in prices) || (large && key === "rush")) continue; // a price of 0 is quoted for each job
    items.push({ key, cost: prices[key] });
  }
  const base = large ? prices.commons12 : prices.standard;
  if (!base) return { total: "by quote", items, pages, large, quote: true }; // nothing published to add up
  const amount = items.reduce((sum, item) => sum + item.cost, base);
  const quoted = other || items.some(item => item.key === "photos");
  const total = "from NZ$" + amount.toLocaleString("en-NZ") + (quoted ? " plus something to quote" : "");
  return { total, items, pages, large };
}

function initTemplateExtras() {
  const section = document.getElementById("txExtras");
  if (!section) return;
  const prices = JSON.parse(section.dataset.prices);
  const page = document.getElementById("txPagesExtra");
  const other = document.getElementById("txOther");
  const minus = document.getElementById("txMinus");
  const plus = document.getElementById("txPlus");
  const starts = [...document.querySelectorAll("[data-start]")];
  const link = new URL(starts[0].href);
  const totals = document.querySelectorAll("[data-total]");
  const rush = document.getElementById("tx-rush");
  const pace = document.getElementById("txPace");
  const render = () => {
    const size = Number(section.querySelector('input[name="size"]:checked')?.value);
    const checked = [...section.querySelectorAll('input[type="checkbox"]:checked')].map(el => el.value);
    const result = templateTotal(prices, { size, page: page?.value, checked, other: !!other.value.trim() });
    if (page) {
      page.closest("[data-extra]").hidden = result.large;
      if (page.value || result.large) page.value = result.pages;
      minus.disabled = result.pages === 0;
      plus.disabled = result.pages === Number(page.max);
    }
    if (rush) {
      rush.closest("[data-extra]").hidden = result.large;
      if (result.large) rush.checked = false;
      if (pace) pace.textContent = rush.checked ? "rush, about half the usual time." : pace.dataset.usual;
    }
    if (!result.quote) totals.forEach(el => {
      // on its own line the price starts a sentence; after "Total" it does not
      const text = el.id === "txTotal" ? result.total : result.total.replace("from", "From");
      if (el.textContent !== text) el.textContent = text;
    });
    const choices = [];
    if (size) choices.push(result.large ? "Up to 12 pages" : "6 pages");
    for (const { key, cost } of result.items) {
      const label = key === "page" ? result.pages + (result.pages === 1 ? " extra page" : " extra pages")
        : section.querySelector('[data-extra="' + key + '"] span').textContent.split(",")[0];
      choices.push(label + (key === "photos" ? " to quote" : " from NZ$" + cost.toLocaleString("en-NZ")));
    }
    if (choices.length || other.value.trim()) {
      choices.push("Total " + result.total);
      link.searchParams.set("extras", choices.join(", ").slice(0, 300));
    } else {
      link.searchParams.delete("extras");
    }
    starts.forEach(a => { a.href = link.href; });
  };
  if (page) {
    minus.addEventListener("click", () => { page.stepDown(); render(); });
    plus.addEventListener("click", () => { page.stepUp(); render(); });
    page.addEventListener("blur", () => { if (!page.value) page.value = 0; });
  }
  section.addEventListener("input", render);
  addEventListener("pageshow", render);

  starts.forEach(a => a.addEventListener("click", () => rememberTemplateNote(a, other.value.trim())));
  render();
  section.querySelectorAll("[data-control]").forEach(el => { el.hidden = false; });
}

function initTemplateProduct() {
  if (!document.getElementById("txExtras")) return;

  // ?setup= (from an old finder link): the demo opens that way, and the enquiry says so
  const wanted = new URLSearchParams(location.search).get("setup");
  const chip = wanted && [...document.querySelectorAll("[data-setup]")].find((a) => a.dataset.setup === wanted);
  if (chip) {
    chip.setAttribute("aria-current", "true");
    document.querySelectorAll("[data-try]").forEach((a) => a.setAttribute("href", chip.getAttribute("href")));
    document.querySelectorAll("[data-start]").forEach((a) => {
      const [path, hash] = a.getAttribute("href").split("#");
      a.setAttribute("href", path + "&look=" + encodeURIComponent("Set up for " + chip.dataset.label) + "#" + hash);
    });
  }

  initTemplateExtras();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = templateTotal;
} else {
  initTemplateFilters();
  initTemplateProduct();
}
