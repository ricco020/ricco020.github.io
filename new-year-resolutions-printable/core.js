/* New Year resolutions printable worksheet 2027 - pure functions, no network, no storage.
   Rows: goal, why it matters, first small step. 12 monthly check-in grid. CSV export.
   Testable in node. */
(function (root) {
  'use strict';

  var BANK = [
    'Drink more water every day',
    'Walk 8,000 steps a day',
    'Read 12 books this year',
    'Save a fixed amount each month',
    'Learn one new skill',
    'Cook at home more often',
    'Call family every week',
    'Sleep 7 to 8 hours a night',
    'Stretch for 10 minutes each morning',
    'Limit screen time before bed',
    'Write down 3 gratitudes each day',
    'Do one thing that scares me each month',
    'Meal prep on Sundays',
    'Keep a tidy desk',
    'Spend less on impulse buys',
    'Practice an instrument 20 minutes a day',
    'Declutter one drawer a week',
    'Volunteer once a month',
    'Go to bed at the same time',
    'Do a digital detox day each week',
    'Strength train twice a week',
    'Learn basic first aid',
    'Plan each week on Sunday evening',
    'Say no to one commitment a month'
  ];

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MAX_ROWS = 12;
  var MAX_GOAL = 60;
  var MAX_WHY = 120;
  var MAX_STEP = 120;

  function csvEscape(s) {
    s = String(s == null ? '' : s);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function clean(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  function defaultRows() {
    return BANK.slice(0, 6).map(function (g) {
      return { goal: g, why: '', step: '', checks: [false, false, false, false, false, false, false, false, false, false, false, false] };
    });
  }

  /* Adds a row. Returns {rows, added, rejected}. Rejects empty goal, overlong
     fields, duplicates (case-insensitive on goal) and a full sheet. */
  function addRow(rows, goal, why, step) {
    var g = clean(goal), w = clean(why), st = clean(step);
    var out = rows.slice();
    if (!g || g.length > MAX_GOAL || w.length > MAX_WHY || st.length > MAX_STEP) {
      return { rows: out, added: 0, rejected: 1 };
    }
    for (var i = 0; i < out.length; i++) {
      if (out[i].goal.toLowerCase() === g.toLowerCase()) return { rows: out, added: 0, rejected: 1 };
    }
    if (out.length >= MAX_ROWS) return { rows: out, added: 0, rejected: 1 };
    out.push({ goal: g, why: w, step: st, checks: [false, false, false, false, false, false, false, false, false, false, false, false] });
    return { rows: out, added: 1, rejected: 0 };
  }

  function removeRow(rows, index) {
    var out = rows.slice();
    if (index < 0 || index >= out.length) return out;
    out.splice(index, 1);
    return out;
  }

  function setCheck(rows, rowIndex, monthIndex, value) {
    var out = rows.map(function (r, i) {
      if (i !== rowIndex) return r;
      var c = r.checks.slice();
      if (monthIndex < 0 || monthIndex >= 12) return r;
      c[monthIndex] = !!value;
      return { goal: r.goal, why: r.why, step: r.step, checks: c };
    });
    return out;
  }

  function progress(rows) {
    var done = 0, total = 0;
    rows.forEach(function (r) {
      r.checks.forEach(function (c) { total++; if (c) done++; });
    });
    return { done: done, total: total };
  }

  function toCsv(rows, year) {
    var lines = ['year,goal,why,first_step,' + MONTHS.join(',')];
    rows.forEach(function (r) {
      var fields = [String(year), r.goal, r.why, r.step].concat(r.checks.map(function (c) { return c ? 'yes' : 'no'; }));
      lines.push(fields.map(csvEscape).join(','));
    });
    return lines.join('\r\n') + '\r\n';
  }

  var api = {
    BANK: BANK,
    MONTHS: MONTHS,
    MAX_ROWS: MAX_ROWS,
    csvEscape: csvEscape,
    defaultRows: defaultRows,
    addRow: addRow,
    removeRow: removeRow,
    setCheck: setCheck,
    progress: progress,
    toCsv: toCsv
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Resolutions = api;
})(typeof window !== 'undefined' ? window : globalThis);
