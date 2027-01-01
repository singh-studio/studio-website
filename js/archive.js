/* ============================================================
   SINGH STUDIO — archive page
   Set tabs (scrollspy) + sequential lightbox.
   Runs alongside main.js, which handles nav/cursor/clock/etc.
   ============================================================ */

/* ---------- Scrollspy tabs ---------- */
(() => {
  const tabs = [...document.querySelectorAll(".set-tab")];
  const sets = [...document.querySelectorAll(".set")];
  if (!tabs.length || !sets.length) return;

  const byHash = Object.fromEntries(tabs.map((t) => [t.getAttribute("href"), t]));
  const setActive = (id) => {
    tabs.forEach((t) => {
      const on = t === byHash["#" + id];
      t.classList.toggle("active", on);
      if (on) t.setAttribute("aria-current", "true");
      else t.removeAttribute("aria-current");
    });
  };

  const io = new IntersectionObserver((entries) => {
    // pick the entry nearest the top band of the viewport
    const visible = entries.filter((e) => e.isIntersecting);
    if (visible.length) setActive(visible[0].target.id);
  }, { rootMargin: "-18% 0px -66% 0px" });
  sets.forEach((s) => io.observe(s));
  setActive(sets[0].id);

  // keep the active tab scrolled into view within the tab strip
  const strip = document.getElementById("setTabs");
  const mo = new MutationObserver(() => {
    const active = strip.querySelector(".set-tab.active");
    if (active) active.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  });
  tabs.forEach((t) => mo.observe(t, { attributes: true, attributeFilter: ["class"] }));

  // live counts (sup per tab + total) so edits to the grids stay honest
  let total = 0;
  sets.forEach((s) => {
    const n = s.querySelectorAll(".ph").length;
    total += n;
    const tab = byHash["#" + s.id];
    const sup = tab && tab.querySelector("sup");
    if (sup) sup.textContent = String(n);
  });
  const count = document.getElementById("archiveCount");
  if (count) count.textContent = `${total} photos in ${sets.length} sets`;
})();

/* ---------- Sequential lightbox ---------- */
(() => {
  const dialog = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  const counter = document.getElementById("lbCounter");
  const prevBtn = document.getElementById("lbPrev");
  const nextBtn = document.getElementById("lbNext");
  const frames = [...document.querySelectorAll(".ph")];
  if (!dialog || !frames.length) return;

  let current = 0;

  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let turn = 0, fade = null;
  const paint = (source) => {
    img.src = source.src;
    img.width = source.getAttribute("width"); img.height = source.getAttribute("height");
    img.alt = source.alt;
    counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(frames.length).padStart(2, "0")}`;
  };
  // Stepping through: the old picture dips out, then picture and count change together.
  const show = async (i) => {
    current = (i + frames.length) % frames.length;
    const source = frames[current].querySelector("img");
    const mine = ++turn;
    if (!dialog.open || still.matches || !img.animate) {
      img.removeAttribute("src"); // never the last picture under the new count
      paint(source);
    } else {
      fade?.cancel();
      fade = img.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 75, fill: "forwards" });
      const next = new Image();
      next.src = source.src;
      await Promise.all([fade.finished, next.decode()]).catch(() => {});
      if (mine !== turn) return;
      paint(source);
      await img.decode().catch(() => {});
      if (mine !== turn) return;
      fade.cancel();
      fade = img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 75 });
    }
    // nudge the neighbours into cache
    [current + 1, current - 1].forEach((n) => {
      const neighbour = frames[(n + frames.length) % frames.length].querySelector("img");
      new Image().src = neighbour.src;
    });
  };

  // One listener per figure: a click on the inner button (mouse, Enter or Space) bubbles up to it, so it opens once.
  let opener = null;
  frames.forEach((f, i) => {
    f.addEventListener("click", () => { opener = f.querySelector(".ph-open"); show(i); dialog.showModal(); });
  });
  dialog.addEventListener("close", () => { if (opener) opener.focus(); opener = null; });
  prevBtn.addEventListener("click", () => show(current - 1));
  nextBtn.addEventListener("click", () => show(current + 1));
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(current + 1);
    if (e.key === "ArrowLeft") show(current - 1);
  });
})();
