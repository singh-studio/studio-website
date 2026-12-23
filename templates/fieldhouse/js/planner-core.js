/*
 * Pricing planner: the maths, with no page code in it.
 * All money is worked out in whole cents so totals never drift (no 0.1 + 0.2 problems).
 * You should not need to edit this file. Prices and options live in js/config.js.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.PlannerCore = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function toCents(price) {
    var n = Number(price);
    if (!isFinite(n) || n < 0) return 0;
    return Math.round(n * 100);
  }

  function clampQty(item, value) {
    var min = Number.isInteger(item.min) ? item.min : 0;
    var max = Number.isInteger(item.max) ? item.max : 10;
    var n = Math.floor(Number(value));
    if (!isFinite(n)) n = min;
    return Math.min(max, Math.max(min, n));
  }

  // Which items are covered for free because another selected item includes them.
  function includedIds(items, state) {
    var out = {};
    items.forEach(function (item) {
      if (item.type === "toggle" && state.selected && state.selected[item.id] && Array.isArray(item.includes)) {
        item.includes.forEach(function (id) { out[id] = item.id; });
      }
    });
    return out;
  }

  /**
   * state = { selected: {id: true}, qty: {id: number}, termIndex: number }
   * Returns line items plus totals, all in cents.
   */
  function computeTotals(config, state) {
    var items = config.items || [];
    var terms = config.terms && config.terms.length ? config.terms : [{ weeks: 4, discountPercent: 0 }];
    var term = terms[Math.min(terms.length - 1, Math.max(0, Math.floor(state.termIndex) || 0))];
    var weeks = Math.max(1, Math.floor(Number(term.weeks)) || 1);
    var discount = Math.min(100, Math.max(0, Number(term.discountPercent) || 0));
    var covered = includedIds(items, state);

    var lines = [];
    var weeklyCents = 0;
    var onceCents = 0;

    items.forEach(function (item) {
      var unit = toCents(item.price);
      var count = 0;
      if (item.type === "quantity") count = clampQty(item, state.qty && state.qty[item.id]);
      else if (state.selected && state.selected[item.id]) count = 1;
      if (count === 0) return;

      var isIncluded = Object.prototype.hasOwnProperty.call(covered, item.id);
      var cost = isIncluded ? 0 : unit * count;
      lines.push({
        id: item.id, name: item.name, count: count, unitCents: unit,
        billing: item.billing === "once" ? "once" : "week",
        costCents: cost, included: isIncluded, includedBy: isIncluded ? covered[item.id] : null
      });
      if (item.billing === "once") onceCents += cost; else weeklyCents += cost;
    });

    var weeklyAfterCents = Math.round(weeklyCents * (100 - discount) / 100);
    return {
      lines: lines,
      weeks: weeks,
      discountPercent: discount,
      onceCents: onceCents,
      weeklyBeforeDiscountCents: weeklyCents,
      weeklyCents: weeklyAfterCents,
      termTotalCents: weeklyAfterCents * weeks + onceCents,
      savedCents: (weeklyCents - weeklyAfterCents) * weeks
    };
  }

  function formatMoney(cents, locale, currency) {
    var whole = cents % 100 === 0;
    try {
      return new Intl.NumberFormat(locale || "en-US", {
        style: "currency", currency: currency || "USD",
        minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2
      }).format(cents / 100);
    } catch (e) {
      return (cents / 100).toFixed(whole ? 0 : 2);
    }
  }

  return { computeTotals: computeTotals, formatMoney: formatMoney, toCents: toCents, clampQty: clampQty };
});
