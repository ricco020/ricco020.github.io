/* Christmas bucket list - pure functions, no network, no storage.
   A printable checklist of Christmas activities with custom items.
   Testable in node. */
(function (root) {
  'use strict';

  var BANK = [
    'Decorate the Christmas tree',
    'Watch a Christmas movie',
    'Bake Christmas cookies',
    'Build a gingerbread house',
    'Drink hot chocolate',
    'Sing Christmas carols',
    'Hang stockings by the fireplace',
    'Make paper snowflakes',
    'Write a letter to Santa',
    'Leave carrots out for the reindeer',
    'Look at Christmas lights in the neighborhood',
    'Visit a Christmas market',
    'Wrap presents',
    'Make a Christmas playlist',
    'Do a Christmas puzzle',
    'Play board games with family',
    'Take a family photo in front of the tree',
    'Read a Christmas story before bed',
    'Make a snowman',
    'Have a snowball fight',
    'Go ice skating',
    'Donate toys or food to a charity',
    'Call a grandparent',
    'Make a paper chain countdown',
    'Hang ornaments on the tree',
    'Eat a candy cane',
    'Watch the snow fall',
    'Make a Christmas card for a friend',
    'Set the table for Christmas dinner',
    'Help cook Christmas dinner',
    'Open one present on Christmas Eve',
    'Leave milk and cookies out for Santa',
    'Track Santa on Christmas Eve',
    'Eat Christmas dinner with family',
    'Play charades',
    'Do a Christmas scavenger hunt',
    'Make reindeer food',
    'Count the lights on the tree',
    'Say thank you for every gift'
  ];

  var MAX_ITEMS = 80;
  var MAX_CUSTOM_LEN = 60;

  function csvEscape(s) {
    s = String(s == null ? '' : s);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function defaultItems() {
    return BANK.map(function (label) { return { label: label, done: false }; });
  }

  function addCustom(items, text) {
    var added = 0, rejected = 0;
    var out = items.slice();
    var seen = {};
    for (var i = 0; i < out.length; i++) seen[out[i].label.toLowerCase()] = true;
    var lines = String(text == null ? '' : text).split(/\r?\n/);
    for (var j = 0; j < lines.length; j++) {
      var label = lines[j].replace(/\s+/g, ' ').trim();
      if (!label) continue;
      if (label.length > MAX_CUSTOM_LEN) { rejected++; continue; }
      if (seen[label.toLowerCase()]) { rejected++; continue; }
      if (out.length >= MAX_ITEMS) { rejected++; continue; }
      seen[label.toLowerCase()] = true;
      out.push({ label: label, done: false });
      added++;
    }
    return { items: out, added: added, rejected: rejected };
  }

  function toggle(items, index) {
    if (index < 0 || index >= items.length) throw new Error('Index out of range.');
    var out = items.slice();
    out[index] = { label: out[index].label, done: !out[index].done };
    return out;
  }

  function progress(items) {
    var done = 0;
    for (var i = 0; i < items.length; i++) if (items[i].done) done++;
    return { done: done, total: items.length };
  }

  function toCsv(items) {
    var rows = ['item,done'];
    for (var i = 0; i < items.length; i++) {
      rows.push([items[i].label, items[i].done ? 'yes' : 'no'].map(csvEscape).join(','));
    }
    return rows.join('\r\n') + '\r\n';
  }

  var api = { BANK: BANK, MAX_ITEMS: MAX_ITEMS, csvEscape: csvEscape, defaultItems: defaultItems, addCustom: addCustom, toggle: toggle, progress: progress, toCsv: toCsv };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.BucketCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
