/* Christmas card tracker - pure functions, no network, no storage.
   Testable in node: the functions are exported when module exists. */
(function (root) {
  'use strict';

  function csvEscape(s) {
    s = String(s == null ? '' : s);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function parseRows(text) {
    // One recipient per line: name | address | note  (pipes; extra pipes join the note).
    // Empty lines and lines starting with # are skipped. Max 200 rows.
    var rows = [];
    var lines = String(text || '').split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line === '' || line.charAt(0) === '#') continue;
      var parts = line.split('|').map(function (p) { return p.trim(); });
      var name = (parts.shift() || '').slice(0, 60);
      if (name === '') continue;
      var address = (parts.shift() || '').slice(0, 80);
      var note = parts.join(' | ').slice(0, 60);
      if (rows.length >= 200) break;
      rows.push({ name: name, address: address, note: note, sent: false, received: false });
    }
    return rows;
  }

  function toggle(rows, index, field) {
    if (field !== 'sent' && field !== 'received') return { error: 'unknown field: ' + field };
    if (!rows[index]) return { error: 'no row ' + index };
    rows[index][field] = !rows[index][field];
    return rows;
  }

  function counts(rows) {
    var sent = 0, received = 0;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].sent) sent++;
      if (rows[i].received) received++;
    }
    return { total: rows.length, sent: sent, received: received, remaining: rows.length - sent };
  }

  function toCsv(rows) {
    var out = ['name,address,note,card_sent,card_received'];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      out.push([csvEscape(r.name), csvEscape(r.address), csvEscape(r.note), r.sent ? 'yes' : 'no', r.received ? 'yes' : 'no'].join(','));
    }
    return out.join('\r\n') + '\r\n';
  }

  var api = { csvEscape: csvEscape, parseRows: parseRows, toggle: toggle, counts: counts, toCsv: toCsv };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.CardTrackerCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
