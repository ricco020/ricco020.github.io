// Advent calendar generator for December 2026: 24 doors, Dec 1-24, with optional ideas.
// Runs fully in the browser: no network call, no account, nothing is sent anywhere.
var WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function shuffle(a) {
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function parseIdeas(text) {
  var out = [];
  text.split('\n').forEach(function (l) {
    var n = l.trim();
    if (n) out.push(n);
  });
  return out;
}

// Build the 24 doors of the December calendar for the given year.
// Returns [{door, day, dateStr, weekday, idea}], door 1 = Dec 1.
// ideas: array of strings, at most 24. If shuffleIdeas, ideas are spread
// randomly across doors; otherwise idea i goes to door i+1.
function buildCalendar(year, ideas, shuffleIdeas) {
  var list = (ideas || []).slice(0, 24);
  var assigned = list.slice();
  if (shuffleIdeas) assigned = shuffle(assigned.slice());
  var doors = [];
  for (var d = 1; d <= 24; d++) {
    var dt = new Date(year, 11, d);
    doors.push({
      door: d,
      day: d,
      dateStr: MONTHS[11] + ' ' + d + ', ' + year,
      weekday: WEEKDAYS[dt.getDay()],
      idea: assigned[d - 1] || ''
    });
  }
  return doors;
}

function csvEscape(v) {
  v = String(v == null ? '' : v);
  if (/[",\n\r]/.test(v)) return '"' + v.replace(/"/g, '""') + '"';
  return v;
}

function toCsv(doors) {
  var lines = ['door,date,weekday,idea'];
  doors.forEach(function (d) {
    lines.push([csvEscape(d.door), csvEscape(d.dateStr), csvEscape(d.weekday), csvEscape(d.idea)].join(','));
  });
  return lines.join('\n') + '\n';
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { buildCalendar: buildCalendar, parseIdeas: parseIdeas, toCsv: toCsv, csvEscape: csvEscape, shuffle: shuffle };
}
