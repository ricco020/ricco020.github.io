/* Christmas gift tags generator - pure functions, no network, no storage.
   Testable in node: the functions are exported when module exists. */
(function (root) {
  'use strict';

  function csvEscape(s) {
    s = String(s == null ? '' : s);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function parseNames(text) {
    // One recipient per line. Empty lines and lines starting with # are skipped. Max 200.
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

  function buildTags(names, from, copies, perSheet) {
    // One tag per (name, copy). Tags are chunked into printable sheets of perSheet tags.
    var tags = [];
    for (var c = 0; c < copies; c++) {
      for (var i = 0; i < names.length; i++) {
        tags.push({ to: names[i], from: from });
      }
    }
    var sheets = [];
    for (var s = 0; s < tags.length; s += perSheet) {
      sheets.push(tags.slice(s, s + perSheet));
    }
    return { tags: tags, sheets: sheets };
  }

  function toCsv(tags) {
    var rows = ['to,from'];
    for (var i = 0; i < tags.length; i++) {
      rows.push([csvEscape(tags[i].to), csvEscape(tags[i].from)].join(','));
    }
    return rows.join('\r\n') + '\r\n';
  }

  var api = { csvEscape: csvEscape, parseNames: parseNames, buildTags: buildTags, toCsv: toCsv };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.TagsCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
