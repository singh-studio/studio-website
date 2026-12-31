/* One way to open and close: every <details>, including ones built later.
   Rows grow and shrink by height; the two small drop-down menus fade and drop.
   With reduced motion, or without this script, the browser's own behaviour stands. */
(() => {
  if (window.ssDetails) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.2,0,0,1)';
  const running = new WeakMap(); // details -> its animations
  const isDrop = (d) => d.matches('.sh-orders, .mobile-menu');
  const stop = (d) => {
    (running.get(d) || []).forEach((a) => a.cancel());
    running.delete(d);
  };
  const finish = (d, open) => {
    if (!open) d.open = false; // before cancelling, so the full height never flashes back
    stop(d);
    d.classList.remove('is-closing');
    d.style.overflow = '';
    if (!d.getAttribute('style')) d.removeAttribute('style');
    if (!d.getAttribute('class')) d.removeAttribute('class');
  };

  const set = (d, open) => {
    if (reduce.matches || !d.animate) { d.open = open; return; }
    const content = [...d.children].filter((el) => el.tagName !== 'SUMMARY');
    const moving = running.has(d);

    if (isDrop(d)) {
      const panel = content[0];
      if (!panel) { d.open = open; return; }
      const now = moving ? getComputedStyle(panel) : null;
      const from = {
        opacity: now ? now.opacity : open ? 0 : 1,
        translate: now ? (now.translate === 'none' ? '0px 0px' : now.translate) : open ? '0px -8px' : '0px 0px',
      };
      stop(d);
      d.classList.toggle('is-closing', !open);
      d.open = true;
      const a = panel.animate(
        [from, { opacity: open ? 1 : 0, translate: open ? '0px 0px' : '0px -8px' }],
        { duration: open ? 250 : 150, easing: EASE, fill: 'forwards' });
      running.set(d, [a]);
      a.onfinish = () => finish(d, open);
      return;
    }

    // where things are right now, part way through or not
    const from = d.getBoundingClientRect().height;
    const faded = content.map((el) => (moving ? +getComputedStyle(el).opacity : open ? 0 : 1));
    stop(d);
    d.classList.toggle('is-closing', !open); // the plus sign turns at once
    d.open = true;
    let to;
    if (open) {
      to = d.getBoundingClientRect().height;
    } else {
      // measure the closed height for real: padding can differ between the two states
      const y = scrollY;
      d.open = false;
      to = d.getBoundingClientRect().height;
      d.open = true;
      if (scrollY !== y) scrollTo({ top: y, behavior: 'instant' });
    }
    d.style.overflow = 'clip';
    let ms = Math.min(480, 280 + 0.35 * Math.abs(to - from));
    // about 70% to close, but never so short that one frame carries a quarter of the travel
    if (!open) ms = Math.max(260, ms * 0.7);
    const timing = { duration: ms, easing: EASE, fill: 'forwards' };
    const height = d.animate([{ height: from + 'px' }, { height: to + 'px' }], timing);
    const fades = content.map((el, i) => el.animate([{ opacity: faded[i] }, { opacity: open ? 1 : 0 }], timing));
    running.set(d, [height, ...fades]);
    height.onfinish = () => finish(d, open);
  };

  window.ssDetails = { close: (d) => { if (d.open && !d.classList.contains('is-closing')) set(d, false); } };

  // Enter and Space on a summary arrive here as clicks too
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || reduce.matches) return;
    const summary = e.target.closest?.('summary');
    const d = summary && summary.parentElement;
    if (!d || d.tagName !== 'DETAILS') return;
    const control = e.target.closest('a, button, input, select, textarea');
    if (control && summary.contains(control)) return;
    e.preventDefault();
    set(d, !d.open || d.classList.contains('is-closing'));
  });
})();
