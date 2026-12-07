/* Christmas menu planner - pure functions, no network, no storage.
   Testable in node: the functions are exported when module exists. */
(function (root) {
  'use strict';

  function csvEscape(s) {
    s = String(s == null ? '' : s);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function parseMenu(text) {
    // One dish per line: "course, dish". Empty lines and lines starting with # are skipped.
    var items = [];
    var rejected = [];
    var lines = String(text || '').split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var raw = lines[i].trim();
      if (raw === '' || raw.charAt(0) === '#') continue;
      var idx = raw.indexOf(',');
      if (idx < 0) { rejected.push(raw); continue; }
      var course = raw.slice(0, idx).trim();
      var dish = raw.slice(idx + 1).trim();
      if (course === '' || dish === '') { rejected.push(raw); continue; }
      if (course.length > 40 || dish.length > 80) { rejected.push(raw); continue; }
      if (items.length >= 200) { rejected.push(raw); continue; }
      items.push({ course: course, dish: dish });
    }
    return { items: items, rejected: rejected };
  }

  function buildMenu(title, dateStr, guests, items) {
    title = String(title == null ? '' : title).trim();
    if (title === '') title = 'Christmas Dinner';
    if (title.length > 80) throw new Error('Title too long (80 chars max).');
    dateStr = String(dateStr == null ? '' : dateStr).trim();
    if (dateStr.length > 30) throw new Error('Date too long (30 chars max).');
    var g = Math.floor(Number(guests));
    if (!isFinite(g) || g < 1 || g > 500) throw new Error('Guests must be a whole number between 1 and 500.');
    if (!items || items.length < 1) throw new Error('Add at least 1 dish line (course, dish).');
    if (items.length > 200) throw new Error('More than 200 dishes: split the menu.');
    var order = [];
    var byCourse = {};
    for (var i = 0; i < items.length; i++) {
      var c = items[i].course;
      if (!byCourse[c]) { byCourse[c] = []; order.push(c); }
      byCourse[c].push(items[i].dish);
    }
    var courses = order.map(function (name) { return { name: name, dishes: byCourse[name] }; });
    return { title: title, date: dateStr, guests: g, courses: courses, dishCount: items.length };
  }

  function menuToCsv(menu) {
    var rows = ['title,date,guests', [csvEscape(menu.title), csvEscape(menu.date), String(menu.guests)].join(',')];
    for (var i = 0; i < menu.courses.length; i++) {
      var c = menu.courses[i];
      for (var j = 0; j < c.dishes.length; j++) {
        rows.push([csvEscape(c.name), csvEscape(c.dishes[j])].join(','));
      }
    }
    return rows.join('\r\n') + '\r\n';
  }

  var api = { csvEscape: csvEscape, parseMenu: parseMenu, buildMenu: buildMenu, menuToCsv: menuToCsv };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.MenuCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
