/* Christmas movie bingo generator - pure functions, no network, no storage.
   Testable in node: the functions are exported when module exists. */
(function (root) {
  'use strict';

  var TROPES = [
    'Someone says "Merry Christmas"',
    'Ugly Christmas sweater',
    'Kiss under the mistletoe',
    'Snowed in at a remote cabin',
    'It snows at the end',
    'A big city person moves to a small town',
    'A department store Santa',
    'A fake relationship for the family dinner',
    'A Christmas tree lot scene',
    'Someone decorates way too early',
    'A dog is given as a gift',
    'A karaoke Christmas song',
    'A midnight shopping scene',
    'A fruitcake joke',
    'A "miracle on 34th street" reference',
    'An angel appears',
    'A Scrooge-like boss',
    'Ice skating scene',
    'A snowball fight',
    'A letter to Santa',
    'A Secret Santa mix-up',
    'A rooftop declaration of love',
    'A gingerbread house scene',
    'A hot chocolate montage',
    'A cancelled flight at Christmas',
    'A reunion at the family home',
    'A Christmas Eve candlelight scene',
    'A toy comes to life',
    'A department store parade',
    'A rival Christmas light contest',
    'Someone forgets the turkey',
    'A last-minute gift panic',
    'A "Bah, Humbug" moment',
    'A snow globe moment',
    'A Christmas pageant',
    'A mall Santa wish list',
    'A train ride home for Christmas',
    'A mistaken identity at the airport',
    'A Christmas cookie baking scene',
    'A fireplace proposal',
    'A "home for the holidays" line',
    'An ugly ornament tradition',
    'A reindeer appears',
    'A NORAD Santa tracker reference',
    'A Christmas Eve church service',
    'A snowman comes to life',
    'A "let it snow" moment',
    'A gift wrapped badly on purpose',
    'A childhood Christmas memory flashback',
    'A Christmas morning breakfast scene',
    'A "you were right all along" speech',
    'A last-minute flight home',
    'A snow angel scene',
    'A Christmas Eve carol scene',
    'A rival bakery or shop',
    'A pen pal romance revealed',
    'A " Deck the halls" moment',
    'A missing ornament found',
    'A Christmas morning with kids',
    'A "happiest time of the year" speech',
    'A snow globe shaken',
    'A train or bus station at Christmas',
    'A last-minute invitation',
    'A Christmas wish comes true'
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

  function shuffled(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function makeCard(rng) {
    // 5x5 grid, center cell is FREE, 24 distinct tropes from the bank.
    var picks = shuffled(TROPES, rng).slice(0, 24);
    var grid = [];
    var k = 0;
    for (var r = 0; r < 5; r++) {
      var row = [];
      for (var c = 0; c < 5; c++) {
        if (r === 2 && c === 2) row.push('FREE');
        else { row.push(picks[k]); k++; }
      }
      grid.push(row);
    }
    return grid;
  }

  function makeCards(n, seed) {
    n = Math.floor(Number(n));
    if (!isFinite(n) || n < 1 || n > 100) throw new Error('Number of cards must be between 1 and 100.');
    seed = (Math.floor(Number(seed)) >>> 0) || 1;
    var cards = [];
    for (var i = 0; i < n; i++) {
      cards.push(makeCard(mulberry32((seed + i * 7919) >>> 0)));
    }
    return cards;
  }

  function csvEscape(s) {
    s = String(s == null ? '' : s);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function cardsToCsv(cards) {
    var rows = [];
    for (var i = 0; i < cards.length; i++) {
      rows.push('card ' + (i + 1));
      for (var r = 0; r < 5; r++) {
        rows.push(cards[i][r].map(csvEscape).join(','));
      }
    }
    return rows.join('\r\n') + '\r\n';
  }

  var api = { TROPES: TROPES, mulberry32: mulberry32, makeCard: makeCard, makeCards: makeCards, csvEscape: csvEscape, cardsToCsv: cardsToCsv };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.BingoCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
