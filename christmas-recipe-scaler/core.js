/* Christmas recipe scaler - pure functions, no network, no storage.
   Testable in node: the functions are exported when module exists. */
(function (root) {
  'use strict';

  function csvEscape(s) {
    s = String(s == null ? '' : s);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function formatQty(q) {
    // Round to 2 decimals, strip trailing zeros. 0.005 rounds up to 0.01.
    var r = Math.round(q * 100) / 100;
    if (r === 0 && q > 0) r = 0.01;
    var s = String(r);
    if (s.indexOf('.') !== -1) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s;
  }

  function parseIngredients(text) {
    // One ingredient per line: "name, qty, unit" (unit optional). Lines starting with # skipped. Max 100.
    var out = [];
    var lines = String(text || '').split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line === '' || line.charAt(0) === '#') continue;
      if (out.length >= 100) break;
      var parts = line.split(',');
      if (parts.length < 2) continue;
      var name = parts[0].trim();
      var qty = parseFloat(String(parts[1]).trim().replace(',', '.'));
      if (name === '' || !isFinite(qty) || qty <= 0 || qty > 100000) continue;
      var unit = parts.length >= 3 ? parts.slice(2).join(',').trim() : '';
      out.push({ name: name.slice(0, 80), qty: qty, unit: unit.slice(0, 20) });
    }
    return out;
  }

  function scaleIngredients(ings, fromServings, toServings) {
    // factor = to/from. from must be >= 1, to must be >= 1. Returns {factor, rows:[{name, qty, unit, scaled}]}.
    var f = toServings / fromServings;
    var rows = [];
    for (var i = 0; i < ings.length; i++) {
      var r = ings[i];
      rows.push({ name: r.name, qty: r.qty, unit: r.unit, scaled: r.qty * f });
    }
    return { factor: f, rows: rows };
  }

  function toCsv(result, fromServings, toServings) {
    var rows = ['ingredient,original_qty,unit,scaled_qty,servings_from,servings_to'];
    for (var i = 0; i < result.rows.length; i++) {
      var r = result.rows[i];
      rows.push([csvEscape(r.name), csvEscape(formatQty(r.qty)), csvEscape(r.unit),
                 csvEscape(formatQty(r.scaled)), csvEscape(String(fromServings)), csvEscape(String(toServings))].join(','));
    }
    return rows.join('\r\n') + '\r\n';
  }

  var api = { csvEscape: csvEscape, formatQty: formatQty, parseIngredients: parseIngredients,
              scaleIngredients: scaleIngredients, toCsv: toCsv };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.RecipeScalerCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
