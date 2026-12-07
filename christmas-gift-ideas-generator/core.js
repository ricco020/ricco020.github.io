/* Christmas gift ideas generator - pure functions, no network, no storage.
   Testable in node: the functions are exported when module exists. */
(function (root) {
  'use strict';

  function csvEscape(s) {
    s = String(s == null ? '' : s);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var BANK = {
    partner: [
      ['Custom star map of the night you met', 25],
      ['Engraved watch', 80],
      ['Couples cooking class', 60],
      ['Weekend getaway', 200],
      ['Photo book of your year together', 30],
      ['Concert tickets', 120],
      ['Birthstone jewelry', 150],
      ['Wine tasting for two', 70],
      ['Smartwatch', 250],
      ['Handwritten letter book', 15],
      ['Date night jar with 12 ideas', 10],
      ['Massage package', 90]
    ],
    mom: [
      ['Birth flower necklace', 40],
      ['Spa day gift card', 100],
      ['Digital photo frame loaded with family pictures', 60],
      ['Custom recipe book of family dishes', 35],
      ['Silk robe', 50],
      ['Tea of the month subscription', 30],
      ['Gardening tool set', 45],
      ['Framed handprint art', 25],
      ['Breakfast in bed kit', 20],
      ['Audiobook credits', 15],
      ['Orchid plant', 30],
      ['Leather handbag', 80]
    ],
    dad: [
      ['Quality leather wallet', 50],
      ['Personalized BBQ branding iron', 30],
      ['Craft beer making kit', 60],
      ['Toolbox organizer', 40],
      ['Grilling spice set', 25],
      ['Personalized whiskey glasses', 35],
      ['Logo golf balls, dozen', 30],
      ['Wireless earbuds', 70],
      ['Camping hammock', 45],
      ['Steak knife set', 90],
      ['Retro arcade game', 150],
      ['Signed book by his favorite author', 40]
    ],
    kids: [
      ['LEGO set', 30],
      ['Art supplies kit', 25],
      ['Science experiment kit', 35],
      ['Board game', 20],
      ['Remote control car', 40],
      ['Plush of favorite character', 25],
      ['Kids cookbook', 15],
      ['500 piece puzzle', 12],
      ['Bike helmet', 35],
      ['Kids microscope', 50],
      ['Craft kit', 20],
      ['Storybook collection', 30]
    ],
    teens: [
      ['LED strip lights', 20],
      ['Instant camera', 70],
      ['Hoodie of favorite band', 40],
      ['Gift card to favorite store', 50],
      ['Portable charger', 25],
      ['Skateboard', 80],
      ['Journal with lock', 15],
      ['Bluetooth speaker', 40],
      ['Movie night kit', 20],
      ['Makeup kit', 35],
      ['Sneakers', 90],
      ['Room decor set', 30]
    ],
    coworker: [
      ['Gourmet coffee set', 25],
      ['Desk plant', 15],
      ['Quality pen', 30],
      ['Gift card', 20],
      ['Scented candle', 18],
      ['Chocolate box', 20],
      ['Desk calendar', 12],
      ['Insulated water bottle', 25],
      ['Leather notebook', 15],
      ['Hot sauce set', 22],
      ['Mini succulent', 10],
      ['Desk puzzle', 15]
    ],
    friend: [
      ['Friendship bracelet kit', 12],
      ['Custom photo mug', 15],
      ['Soy candle', 18],
      ['Photo frame with your picture', 20],
      ['Book by a favorite author', 18],
      ['Cozy socks', 12],
      ['Movie gift card', 25],
      ['Plant cutting in a pot', 15],
      ['Homemade baked goods hamper', 20],
      ['Card game', 25],
      ['Bottle of wine', 20],
      ['Canvas tote bag', 18]
    ],
    teacher: [
      ['Gift card', 25],
      ['Personalized rubber stamp', 20],
      ['Fancy pen set', 25],
      ['Scented candle', 18],
      ['Chocolate box', 15],
      ['Tote bag with apple design', 20],
      ['Book for the classroom', 20],
      ['Potted plant', 15],
      ['Hand cream set', 18],
      ['Tea set', 22],
      ['Nice notebook', 12],
      ['Desk decor', 15]
    ]
  };

  function listCategories() {
    return Object.keys(BANK);
  }

  function clampCount(n) {
    n = parseInt(n, 10);
    if (isNaN(n)) n = 6;
    return Math.max(3, Math.min(12, n));
  }

  function pickIdeas(category, count, seed) {
    var bank = BANK[category];
    if (!bank) return { error: 'unknown category: ' + category };
    if (seed === undefined || seed === null || seed === '') {
      seed = Math.floor(Math.random() * 4294967296);
    }
    seed = Number(seed) >>> 0;
    var rng = mulberry32(seed);
    var pool = bank.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    var n = clampCount(count);
    var ideas = pool.slice(0, Math.min(n, pool.length)).map(function (it, idx) {
      return { rank: idx + 1, title: it[0], price: it[1] };
    });
    return { seed: seed, category: category, ideas: ideas };
  }

  function toCsv(result) {
    var rows = ['rank,idea,est_price_usd'];
    for (var i = 0; i < result.ideas.length; i++) {
      var it = result.ideas[i];
      rows.push([csvEscape(it.rank), csvEscape(it.title), csvEscape(it.price)].join(','));
    }
    return rows.join('\r\n') + '\r\n';
  }

  var api = { csvEscape: csvEscape, mulberry32: mulberry32, listCategories: listCategories, clampCount: clampCount, pickIdeas: pickIdeas, toCsv: toCsv, BANK: BANK };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.GiftIdeasCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
