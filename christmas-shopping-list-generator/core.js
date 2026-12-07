/* Christmas shopping list generator - pure functions, no network, no storage.
   Testable in node: the functions are exported when module exists. */
(function (root) {
  'use strict';

  function csvEscape(s) {
    s = String(s == null ? '' : s);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function parsePrice(str) {
    // Accepts "12", "12.5", "12.50", "$12", "12,50" (comma decimal), returns cents or null.
    if (str == null) return null;
    var s = String(str).trim().replace(/^[$€£]/, '').replace(/\s/g, '');
    if (s === '') return null;
    var m = s.match(/^(\d+)(?:[.,](\d{1,2}))?$/);
    if (!m) return null;
    var whole = parseInt(m[1], 10);
    var frac = m[2] ? parseInt(m[2], 10) : 0;
    if (m[2] && m[2].length === 1) frac = frac * 10;
    return whole * 100 + frac;
  }

  function parseLines(text) {
    // One item per line: "person, gift, price". Empty lines and lines starting with # are skipped.
    var items = [];
    var rejected = [];
    var lines = String(text || '').split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var raw = lines[i].trim();
      if (raw === '' || raw.charAt(0) === '#') continue;
      var parts = raw.split(',');
      if (parts.length < 3) { rejected.push(raw); continue; }
      var price = parsePrice(parts[parts.length - 1]);
      var gift = parts.slice(1, parts.length - 1).join(',').trim();
      var person = parts[0].trim();
      if (person === '' || gift === '' || price === null || price < 0) { rejected.push(raw); continue; }
      if (items.length >= 500) { rejected.push(raw); continue; }
      items.push({ person: person, gift: gift, priceCents: price });
    }
    return { items: items, rejected: rejected };
  }

  function summarize(items, budgetCents) {
    var perPerson = {};
    var total = 0;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      perPerson[it.person] = (perPerson[it.person] || 0) + it.priceCents;
      total += it.priceCents;
    }
    var budget = typeof budgetCents === 'number' && budgetCents >= 0 ? budgetCents : null;
    var remaining = budget === null ? null : budget - total;
    return { perPerson: perPerson, total: total, budget: budget, remaining: remaining, over: budget !== null && remaining < 0 };
  }

  function fmt(cents) {
    var neg = cents < 0;
    var c = Math.abs(cents);
    var s = Math.floor(c / 100) + '.' + ('0' + (c % 100)).slice(-2);
    return (neg ? '-' : '') + s;
  }

  function toCsv(items) {
    var rows = ['person,gift,price'];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      rows.push([csvEscape(it.person), csvEscape(it.gift), csvEscape(fmt(it.priceCents))].join(','));
    }
    return rows.join('\r\n') + '\r\n';
  }

  var api = { csvEscape: csvEscape, parsePrice: parsePrice, parseLines: parseLines, summarize: summarize, fmt: fmt, toCsv: toCsv };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ShoppingCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
