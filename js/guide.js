/* Guides: marks the section being read, and opens the list from a bar on phones. */
(function () {
  "use strict";
  const toc = document.getElementById("g-toc");
  if (!toc) return;
  const btn = toc.querySelector(".g-toc-btn"), now = toc.querySelector(".g-toc-now"), list = toc.querySelector("ul");
  const pop = toc.querySelector(".g-toc-pop"), layout = toc.parentElement;
  const links = [...list.querySelectorAll("a")], heads = links.map((a) => document.getElementById(a.hash.slice(1)));
  const wide = window.matchMedia("(min-width:1100px)");
  let cur = -1, queued = false;

  btn.hidden = false;
  toc.classList.add("is-bar");

  function mark() {
    toc.style.setProperty("--my", links[cur].offsetTop + "px");
    toc.style.setProperty("--mh", links[cur].offsetHeight + "px");
  }
  function update() {
    queued = false;
    const line = Math.min(window.innerHeight * 0.35, 260);
    let i = 0;
    heads.forEach((h, n) => { if (h.getBoundingClientRect().top <= line) i = n; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) i = heads.length - 1;
    const box = layout.getBoundingClientRect();
    toc.style.setProperty("--read", Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight))).toFixed(3));
    if (i === cur) return;
    if (cur >= 0) links[cur].removeAttribute("aria-current");
    const first = cur < 0;
    cur = i;
    links[i].setAttribute("aria-current", "true");
    now.textContent = links[i].textContent;
    mark();
    if (first) requestAnimationFrame(() => toc.classList.add("is-on"));
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  function open(yes, focus) {
    toc.classList.toggle("open", yes);
    btn.setAttribute("aria-expanded", String(yes));
    if (yes) mark();
    else if (focus) btn.focus();
  }

  btn.addEventListener("click", () => open(!toc.classList.contains("open")));
  pop.addEventListener("click", (e) => { if (e.target.closest("a")) open(false); });
  document.addEventListener("click", (e) => { if (!toc.contains(e.target)) open(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && toc.classList.contains("open")) open(false, true); });
  toc.addEventListener("focusout", (e) => { if (e.relatedTarget && !toc.contains(e.relatedTarget)) open(false); });
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", () => { queue(); if (cur >= 0) mark(); });
  wide.addEventListener("change", () => open(false));
  if (document.fonts) document.fonts.ready.then(() => { if (cur >= 0) mark(); });
  update();
})();
