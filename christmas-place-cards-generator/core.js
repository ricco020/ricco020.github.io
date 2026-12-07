/* Christmas place cards generator - pure functions, no network, no storage.
   Testable in node: the functions are exported when module exists. */
(function (root) {
  'use strict';

  function csvEscape(s) {
    s = String(s == null ? '' : s);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function parseNames(text) {
    // One guest per line. Empty lines and lines starting with # are skipped. Max 200.
    var names = [];
    var lines = String(text || '').split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var n = lines[i].trim();
      if (n === '' || n.charAt(0) === '#') continue;
      if (names.length >= 200) break;
      names.push(n.slice(0, 60));
    }
    return names;
  }

  function buildCards(names, tableLabel, copies, perSheet) {
    // One card per (name, copy), chunked into printable sheets of perSheet cards.
    var cards = [];
    for (var c = 0; c < copies; c++) {
      for (var i = 0; i < names.length; i++) {
        cards.push({ name: names[i], table: tableLabel });
      }
    }
    var sheets = [];
    for (var s = 0; s < cards.length; s += perSheet) {
      sheets.push(cards.slice(s, s + perSheet));
    }
    return { cards: cards, sheets: sheets };
  }

  function toCsv(cards) {
    var rows = ['name,table'];
    for (var i = 0; i < cards.length; i++) {
      rows.push([csvEscape(cards[i].name), csvEscape(cards[i].table)].join(','));
    }
    return rows.join('\r\n') + '\r\n';
  }

  var api = { csvEscape: csvEscape, parseNames: parseNames, buildCards: buildCards, toCsv: toCsv };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.PlaceCardsCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
