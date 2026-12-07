/* Christmas countdown printable - pure functions, no network, no storage.
   Builds the December 2026 calendar grid (Dec 1 to Dec 24) with the number of
   days left until Christmas Day on each cell. Testable in node. */
(function (root) {
  'use strict';

  var YEAR = 2026;
  var MONTH = 11; // December (0-based)
  var LAST_DAY = 24; // countdown stops on Christmas Eve
  var CHRISTMAS = new Date(Date.UTC(YEAR, MONTH, 25));

  function csvEscape(s) {
    s = String(s == null ? '' : s);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  var WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function daysUntil(day) {
    // Days from Dec `day` to Dec 25 (Christmas Day itself = 0).
    return Math.round((CHRISTMAS - new Date(Date.UTC(YEAR, MONTH, day))) / 86400000);
  }

  function buildGrid(year, month, lastDay) {
    // Returns weeks (arrays of 7 cells); each cell is null or
    // { day, weekday, daysLeft, isEve }.
    if (year !== YEAR || month !== MONTH || lastDay !== LAST_DAY) {
      throw new Error('This printable is fixed to December 2026, days 1-24.');
    }
    var first = new Date(Date.UTC(year, month, 1));
    var startOffset = first.getUTCDay(); // 0 = Sunday
    var cells = [];
    for (var i = 0; i < startOffset; i++) cells.push(null);
    for (var d = 1; d <= lastDay; d++) {
      cells.push({
        day: d,
        weekday: WEEKDAYS[new Date(Date.UTC(year, month, d)).getUTCDay()],
        daysLeft: daysUntil(d),
        isEve: d === lastDay
      });
    }
    while (cells.length % 7 !== 0) cells.push(null);
    var weeks = [];
    for (var w = 0; w < cells.length; w += 7) weeks.push(cells.slice(w, w + 7));
    return weeks;
  }

  function toCsv(weeks) {
    var rows = ['date,weekday,days_until_christmas,note'];
    for (var w = 0; w < weeks.length; w++) {
      for (var c = 0; c < weeks[w].length; c++) {
        var cell = weeks[w][c];
        if (!cell) continue;
        var date = YEAR + '-' + String(MONTH + 1).padStart(2, '0') + '-' + String(cell.day).padStart(2, '0');
        rows.push([date, cell.weekday, cell.daysLeft, cell.isEve ? 'Christmas Eve' : ''].map(csvEscape).join(','));
      }
    }
    return rows.join('\r\n') + '\r\n';
  }

  var api = { YEAR: YEAR, LAST_DAY: LAST_DAY, WEEKDAYS: WEEKDAYS, daysUntil: daysUntil, buildGrid: buildGrid, toCsv: toCsv, csvEscape: csvEscape };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.CountdownCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
