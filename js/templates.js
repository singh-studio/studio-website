/* Templates page: the finder, the group buttons and the second picture on a card.
   Template pages: the chosen setup, extras, enquiry and phone action bar.
   The page is complete without any of this. */
function initTemplateShots() {
  // Second shot (phone view), fetched only when someone points at or tabs to a card
  const addShot = (card) => {
    if (card.dataset.shot || !card.dataset.alt) return;
    const img = new Image();
    img.className = "tx-alt";
    img.alt = "";
    img.onload = () => { card.dataset.shot = "1"; };
    img.onerror = () => img.remove();
    img.src = card.dataset.alt + ".webp";
    card.querySelector(".tx-shot").appendChild(img);
  };
  document.querySelectorAll(".tx-card").forEach((card) => {
    card.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") addShot(card); });
    card.addEventListener("focus", () => { if (card.matches(":focus-visible")) addShot(card); });
  });
}

// Keep free text in this tab until the matching enquiry opens.
function rememberTemplateNote(link, note) {
  try {
    const key = "ss_note:" + link.search;
    if (note) sessionStorage.setItem(key, note);
    else sessionStorage.removeItem(key);
  } catch { /* The enquiry page also lets them add a note. */ }
}

function initTemplateFinder() {
  const dataEl = document.getElementById("txData");
  if (!dataEl) return;
  const data = JSON.parse(dataEl.textContent);
  const $ = (id) => document.getElementById(id);
  const input = $("txInput"), list = $("txList"), clear = $("txClear"), status = $("txStatus");
  const none = $("txNone"), ask = $("txAsk"), grid = $("txGrid"), groups = $("txGroups"), lead = $("txLead");
  const cards = [...grid.querySelectorAll(".tx-card")];
  const hrefs = new Map(cards.map((c) => [c, c.getAttribute("href")]));
  const chips = [...groups.querySelectorAll("button")];
  $("txFinder").hidden = false;
  groups.hidden = false;

  const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  const plural = (k) => k.plural || (/(ch|sh|s|x)$/.test(k.type) ? k.type + "es" : /[^aeiou]y$/.test(k.type) ? k.type.slice(0, -1) + "ies" : k.type + "s");
  const types = data.types.map((k) => ({ ...k, f: fold(k.type), p: fold(plural(k)) }));

  // Best first: the whole word, then its start, then the start of any word in it
  const search = (text) => {
    const q = fold(text);
    if (!q) return [];
    const score = (k) => k.f === q || k.p === q ? 0 : k.f.startsWith(q) ? 1 : (" " + k.f).includes(" " + q) ? 2 : -1;
    return types.map((k) => [score(k), k]).filter(([s]) => s >= 0)
      .sort((a, b) => a[0] - b[0] || a[1].f.length - b[1].f.length).map(([, k]) => k).slice(0, 8);
  };
  // "a plumber", "an electrician", "an OSCAR programme", "an HR consultant"
  const article = (word) => {
    lead.textContent = "I need a website for " + (/^([aeio]|HR)/i.test(word) ? "an" : "a");
  };

  const reset = () => {
    cards.forEach((c) => { c.hidden = false; c.setAttribute("href", hrefs.get(c)); grid.appendChild(c); });
    chips.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.group === "all")));
    status.textContent = "";
    none.hidden = true;
  };
  const noMatch = (type) => {
    none.hidden = false;
    // Only known catalogue terms belong in the URL.
    const about = type ? "A template for " + type : "A template";
    ask.href = "index.html?about=" + encodeURIComponent(about) + "#contact";
    ask.onclick = () => rememberTemplateNote(ask, type ? "" : "A template for " + input.value.trim());
  };
  const setUrl = (url) => { try { history.replaceState(null, "", url); } catch { /* file:// */ } };

  const open = (items) => {
    list.textContent = "";
    items.forEach((k, i) => {
      const li = document.createElement("li");
      li.id = "txOpt" + i;
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", "false");
      li.textContent = k.type;
      li.addEventListener("click", () => choose(k));
      list.appendChild(li);
    });
    list.hidden = !items.length;
    input.setAttribute("aria-expanded", String(!list.hidden));
    input.removeAttribute("aria-activedescendant");
    list.scrollTop = 0;
  };
  const close = () => open([]);

  const choose = (k) => {
    close();
    reset();
    input.value = k.type;
    article(k.type);
    clear.hidden = false;
    fit();
    setUrl("?for=" + encodeURIComponent(k.type));
    if (!k.hits.length) {
      cards.forEach((c) => { c.hidden = true; });
      noMatch(k.type);
      return;
    }
    const matched = k.hits.map((h) => {
      const c = cards.find((x) => x.dataset.id === h.id);
      if (h.setup) c.setAttribute("href", hrefs.get(c) + "?setup=" + h.setup);
      return c;
    });
    cards.forEach((c) => { c.hidden = !matched.includes(c); });
    matched.slice().reverse().forEach((c) => grid.prepend(c));
    status.textContent = data.templates[k.hits[0].id].name + " suits " + plural(k);
  };

  // Enter or leaving a typed word: take the best suggestion, or say there is none
  const commit = () => {
    const text = input.value.trim();
    if (!text) return;
    const best = search(text)[0];
    if (best) return choose(best);
    close();
    reset();
    cards.forEach((c) => { c.hidden = true; });
    noMatch();
    setUrl(location.pathname);
  };

  const mirror = document.createElement("span");
  mirror.className = "se-mirror";
  mirror.setAttribute("aria-hidden", "true");
  document.body.appendChild(mirror);
  const fit = () => {
    mirror.style.font = getComputedStyle(input).font;
    mirror.style.letterSpacing = getComputedStyle(input).letterSpacing;
    mirror.textContent = input.value || input.placeholder;
    input.style.width = Math.ceil(mirror.getBoundingClientRect().width + 6) + "px";
  };
  if (document.fonts) document.fonts.ready.then(fit);
  addEventListener("resize", fit);
  fit();

  const move = (step) => {
    const opts = [...list.children];
    let i = opts.findIndex((o) => o.getAttribute("aria-selected") === "true");
    i = i < 0 ? (step > 0 ? 0 : opts.length - 1) : (i + step + opts.length) % opts.length;
    opts.forEach((o, n) => o.setAttribute("aria-selected", String(n === i)));
    input.setAttribute("aria-activedescendant", opts[i].id);
    opts[i].scrollIntoView({ block: "nearest" });
  };
  input.addEventListener("input", () => {
    fit();
    clear.hidden = !input.value;
    reset();
    open(search(input.value));
    if (!input.value) setUrl(location.pathname);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (list.hidden) open(search(input.value));
      if (!list.hidden) move(e.key === "ArrowDown" ? 1 : -1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const id = input.getAttribute("aria-activedescendant");
      if (id && !list.hidden) $(id).click();
      else commit();
    } else if (e.key === "Escape") {
      e.preventDefault();
      if (!list.hidden) close();
      else wipe();
    }
  });
  // keep focus in the box while a suggestion is pressed or the list is scrolled
  list.addEventListener("mousedown", (e) => e.preventDefault());
  input.addEventListener("blur", () => setTimeout(() => { if (document.activeElement !== input) close(); }, 150));
  const wipe = () => {
    input.value = "";
    article("");
    clear.hidden = true;
    close();
    reset();
    fit();
    setUrl(location.pathname);
  };
  clear.addEventListener("click", () => { wipe(); input.focus(); });

  const showGroup = (id) => {
    const chip = chips.find((b) => b.dataset.group === id);
    if (!chip) return;
    wipe();
    if (id === "all") return;
    chips.forEach((b) => b.setAttribute("aria-pressed", String(b === chip)));
    cards.forEach((c) => { c.hidden = c.dataset.group !== id; });
    if (cards.every((c) => c.hidden)) noMatch(chip.textContent.toLowerCase() + " business");
    setUrl("#" + id);
  };
  chips.forEach((b) => b.addEventListener("click", () => showGroup(b.dataset.group)));

  const wanted = new URLSearchParams(location.search).get("for");
  if (wanted) {
    input.value = wanted.slice(0, 60);
    clear.hidden = false;
    article(input.value);
    fit();
    commit();
  } else if (location.hash.length > 1) showGroup(location.hash.slice(1));
}

// Only published options can contribute to the price or the enquiry URL.
function templateTotal(prices, { size, page, checked = [], other = false } = {}) {
  const large = size === 12 && !!prices.commons12;
  const pages = large || !prices.page ? 0 : Math.max(0, Math.min(6, Math.trunc(page) || 0));
  const items = [];
  if (pages) items.push({ key: "page", cost: pages * prices.page });
  for (const key of checked) {
    if (!prices[key] || (large && key === "rush")) continue;
    items.push({ key, cost: prices[key] });
  }
  const base = large ? prices.commons12 : prices.edition || prices.standard;
  const amount = items.reduce((sum, item) => sum + item.cost, base);
  const from = prices.edition || items.some(item => item.key === "photos") ? "from " : "";
  const total = from + "NZ$" + amount.toLocaleString("en-NZ") + (other ? " plus something to quote" : "");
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
      if (pace) pace.textContent = rush.checked ? "Rush, about half the usual time" : pace.dataset.usual;
    }
    totals.forEach(el => {
      if (el.textContent !== result.total) el.textContent = result.total;
    });
    const choices = [];
    if (size) choices.push(result.large ? "Up to 12 pages" : "6 pages");
    for (const { key, cost } of result.items) {
      const label = key === "page" ? result.pages + (result.pages === 1 ? " extra page" : " extra pages")
        : section.querySelector('[data-extra="' + key + '"] span').textContent.split(",")[0];
      choices.push(label + (key === "photos" ? " from " : " ") + "NZ$" + cost.toLocaleString("en-NZ"));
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
  const actions = document.getElementById("txActions");
  const bar = document.getElementById("txBar");
  if (!actions || !bar) return;

  // ?setup= (from the finder): "Try it on" opens the demo that way, and the enquiry says so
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

  // Phone bar: once the buttons have scrolled away, until the footer arrives
  const footer = document.querySelector(".footer");
  let past = false, foot = false;
  const draw = () => { bar.hidden = !past || foot; };
  const check = () => {
    past = actions.getBoundingClientRect().bottom < 0;
    foot = footer.getBoundingClientRect().top < innerHeight;
    draw();
  };
  addEventListener("scroll", check, { passive: true });
  addEventListener("resize", check);
  check();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = templateTotal;
} else {
  initTemplateShots();
  initTemplateFinder();
  initTemplateProduct();
}
