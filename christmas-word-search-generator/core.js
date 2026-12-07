/* Christmas word search generator - pure functions, no network, no storage.
   Seeded: same seed + same words = same grid. Testable in node. */
(function (root) {
  'use strict';

  var DIRS = [
    [0, 1], [0, -1], [1, 0], [-1, 0],
    [1, 1], [1, -1], [-1, 1], [-1, -1]
  ];

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function csvEscape(s) {
    s = String(s == null ? '' : s);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function cleanWords(input) {
    var seen = {}, out = [];
    String(input == null ? '' : input).split(/[\n,;]+/).forEach(function (w) {
      var c = w.toUpperCase().replace(/[^A-Z]/g, '');
      if (c.length >= 3 && c.length <= 20 && !seen[c]) { seen[c] = 1; out.push(c); }
    });
    return out;
  }

  var BANK = ['SANTA', 'REINDEER', 'SLEIGH', 'PRESENT', 'TREE', 'STAR', 'CANDY', 'SNOW', 'ELF', 'Mistletoe'.toUpperCase(), 'CAROL', 'WREATH', 'COOKIE', 'BELL', 'MERRY', 'JOLLY', 'ORNAMENT', 'CHIMNEY', 'STOCKING', 'NUTCRACKER', 'GINGERBREAD', 'CANDLE', 'HOLLY', 'FIREPLACE'];

  function buildGrid(words, size, seed) {
    size = Math.max(8, Math.min(30, size | 0));
    if (!words.length) throw new Error('Enter at least one word (3 to 20 letters, A-Z).');
    var rnd = mulberry32(seed >>> 0);
    var grid = [], r, c;
    for (r = 0; r < size; r++) { grid.push([]); for (c = 0; c < size; c++) grid[r].push(''); }
    var placed = [];
    var sorted = words.slice().sort(function (a, b) { return b.length - a.length; });
    for (var wi = 0; wi < sorted.length; wi++) {
      var w = sorted[wi], done = false, tries = 0;
      while (!done && tries < 400) {
        tries++;
        var d = DIRS[(rnd() * DIRS.length) | 0];
        var row = (rnd() * size) | 0, col = (rnd() * size) | 0;
        var er = row + d[0] * (w.length - 1), ec = col + d[1] * (w.length - 1);
        if (er < 0 || er >= size || ec < 0 || ec >= size) continue;
        var ok = true;
        for (var k = 0; k < w.length; k++) {
          var cell = grid[row + d[0] * k][col + d[1] * k];
          if (cell !== '' && cell !== w.charAt(k)) { ok = false; break; }
        }
        if (!ok) continue;
        for (k = 0; k < w.length; k++) grid[row + d[0] * k][col + d[1] * k] = w.charAt(k);
        placed.push({ word: w, row: row, col: col, dx: d[0], dy: d[1] });
        done = true;
      }
      if (!done) throw new Error('Could not place "' + w + '" in a ' + size + 'x' + size + ' grid. Add a bigger grid or fewer words.');
    }
    var LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (r = 0; r < size; r++) for (c = 0; c < size; c++) {
      if (grid[r][c] === '') grid[r][c] = LETTERS[(rnd() * 26) | 0];
    }
    return { size: size, grid: grid, placed: placed, seed: seed >>> 0 };
  }

  function gridToCsv(res) {
    var rows = ['word,row,col,dx,dy'];
    res.placed.forEach(function (p) {
      rows.push([csvEscape(p.word), p.row, p.col, p.dx, p.dy].join(','));
    });
    return rows.join('\n') + '\n';
  }

  var api = { DIRS: DIRS, mulberry32: mulberry32, csvEscape: csvEscape, cleanWords: cleanWords, buildGrid: buildGrid, gridToCsv: gridToCsv, BANK: BANK };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.WordSearchCore = api;
})(typeof self !== 'undefined' ? self : this);
