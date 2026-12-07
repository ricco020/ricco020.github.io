/* Christmas coloring pages generator - pure functions, no network, no storage.
   Renders printable SVG line-art coloring pages (stroke only, no fill colors).
   Testable in node. */
(function (root) {
  'use strict';

  var SCENES = [
    { id: 'tree', label: 'Christmas tree' },
    { id: 'snowman', label: 'Snowman' },
    { id: 'star', label: 'Star' },
    { id: 'candy-cane', label: 'Candy cane' },
    { id: 'gingerbread', label: 'Gingerbread man' },
    { id: 'bell', label: 'Bell' },
    { id: 'wreath', label: 'Wreath' },
    { id: 'stocking', label: 'Stocking' },
    { id: 'mitten', label: 'Mitten' },
    { id: 'present', label: 'Present' }
  ];

  var INK = '#000000';

  function starPoints(cx, cy, rOuter, rInner, points) {
    var pts = [];
    for (var i = 0; i < points * 2; i++) {
      var r = (i % 2 === 0) ? rOuter : rInner;
      var a = (Math.PI / points) * i - Math.PI / 2;
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
    }
    return pts.join(' ');
  }

  function svgWrap(inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="400" height="500">' +
      '<rect x="6" y="6" width="388" height="488" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>' +
      inner + '</svg>';
  }

  function stroke(attrs) {
    var a = ' fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
    return attrs + a;
  }

  var BUILDERS = {
    'tree': function () {
      return svgWrap(
        '<polygon points="' + starPoints(200, 70, 26, 11, 5) + '"' + stroke() + '/>' +
        '<polygon points="200,110 120,230 280,230"' + stroke() + '/>' +
        '<polygon points="200,190 100,330 300,330"' + stroke() + '/>' +
        '<polygon points="200,280 80,440 320,440"' + stroke() + '/>' +
        '<rect x="180" y="440" width="40" height="40"' + stroke() + '/>' +
        '<circle cx="170" cy="260" r="10"' + stroke() + '/>' +
        '<circle cx="230" cy="300" r="10"' + stroke() + '/>' +
        '<circle cx="200" cy="390" r="10"' + stroke() + '/>' +
        '<circle cx="150" cy="180" r="8"' + stroke() + '/>' +
        '<circle cx="250" cy="200" r="8"' + stroke() + '/>'
      );
    },
    'snowman': function () {
      return svgWrap(
        '<circle cx="200" cy="360" r="80"' + stroke() + '/>' +
        '<circle cx="200" cy="240" r="58"' + stroke() + '/>' +
        '<circle cx="200" cy="150" r="42"' + stroke() + '/>' +
        '<rect x="170" y="60" width="60" height="50"' + stroke() + '/>' +
        '<rect x="150" y="105" width="100" height="12"' + stroke() + '/>' +
        '<circle cx="186" cy="142" r="5" fill="' + INK + '"/>' +
        '<circle cx="214" cy="142" r="5" fill="' + INK + '"/>' +
        '<polygon points="200,152 232,162 200,168"' + stroke() + '/>' +
        '<line x1="120" y1="250" x2="60" y2="200"' + stroke() + '/>' +
        '<line x1="280" y1="250" x2="340" y2="200"' + stroke() + '/>' +
        '<circle cx="200" cy="232" r="6" fill="' + INK + '"/>' +
        '<circle cx="200" cy="258" r="6" fill="' + INK + '"/>' +
        '<circle cx="200" cy="284" r="6" fill="' + INK + '"/>' +
        '<path d="M 160 120 Q 200 100 240 120"' + stroke() + '/>'
      );
    },
    'star': function () {
      return svgWrap(
        '<polygon points="' + starPoints(200, 250, 150, 62, 5) + '"' + stroke() + '/>' +
        '<circle cx="200" cy="250" r="34"' + stroke() + '/>'
      );
    },
    'candy-cane': function () {
      return svgWrap(
        '<path d="M 150 440 L 150 180 A 60 60 0 0 1 270 180 L 270 220"' + stroke() + '/>' +
        '<path d="M 150 400 L 196 400"' + stroke(' stroke-width="10"') + '/>' +
        '<path d="M 150 340 L 214 340"' + stroke(' stroke-width="10"') + '/>' +
        '<path d="M 150 280 L 196 280"' + stroke(' stroke-width="10"') + '/>' +
        '<path d="M 150 220 L 214 220"' + stroke(' stroke-width="10"') + '/>' +
        '<path d="M 214 132 A 44 44 0 0 1 252 156"' + stroke(' stroke-width="10"') + '/>'
      );
    },
    'gingerbread': function () {
      return svgWrap(
        '<circle cx="200" cy="120" r="46"' + stroke() + '/>' +
        '<circle cx="184" cy="112" r="5" fill="' + INK + '"/>' +
        '<circle cx="216" cy="112" r="5" fill="' + INK + '"/>' +
        '<path d="M 184 134 Q 200 148 216 134"' + stroke() + '/>' +
        '<rect x="168" y="170" width="64" height="130" rx="20"' + stroke() + '/>' +
        '<line x1="168" y1="210" x2="80" y2="180"' + stroke() + '/>' +
        '<line x1="232" y1="210" x2="320" y2="180"' + stroke() + '/>' +
        '<circle cx="80" cy="180" r="14"' + stroke() + '/>' +
        '<circle cx="320" cy="180" r="14"' + stroke() + '/>' +
        '<line x1="182" y1="300" x2="150" y2="400"' + stroke() + '/>' +
        '<line x1="218" y1="300" x2="250" y2="400"' + stroke() + '/>' +
        '<circle cx="150" cy="400" r="13"' + stroke() + '/>' +
        '<circle cx="250" cy="400" r="13"' + stroke() + '/>' +
        '<circle cx="200" cy="215" r="7" fill="' + INK + '"/>' +
        '<circle cx="200" cy="250" r="7" fill="' + INK + '"/>'
      );
    },
    'bell': function () {
      return svgWrap(
        '<path d="M 200 90 C 130 90 110 160 110 240 L 110 300 L 290 300 L 290 240 C 290 160 270 90 200 90 Z"' + stroke() + '/>' +
        '<rect x="170" y="60" width="60" height="30" rx="10"' + stroke() + '/>' +
        '<line x1="90" y1="300" x2="310" y2="300"' + stroke(' stroke-width="9"') + '/>' +
        '<circle cx="200" cy="340" r="26"' + stroke() + '/>' +
        '<path d="M 150 160 Q 200 180 250 160"' + stroke() + '/>' +
        '<path d="M 140 220 Q 200 245 260 220"' + stroke() + '/>'
      );
    },
    'wreath': function () {
      return svgWrap(
        '<circle cx="200" cy="250" r="130"' + stroke(' stroke-width="26"') + '/>' +
        '<circle cx="200" cy="250" r="100"' + stroke(' stroke-width="4"') + '/>' +
        '<polygon points="170,372 200,330 230,372 200,360"' + stroke() + '/>' +
        '<polygon points="160,390 200,345 240,390 200,378"' + stroke() + '/>' +
        '<circle cx="120" cy="160" r="10" fill="' + INK + '"/>' +
        '<circle cx="280" cy="160" r="10" fill="' + INK + '"/>' +
        '<circle cx="200" cy="392" r="10" fill="' + INK + '"/>' +
        '<circle cx="200" cy="108" r="10" fill="' + INK + '"/>'
      );
    },
    'stocking': function () {
      return svgWrap(
        '<path d="M 130 80 L 130 260 C 130 320 170 330 200 370 C 230 410 300 400 300 340 C 300 300 260 290 260 220 L 260 80 Z"' + stroke() + '/>' +
        '<rect x="115" y="50" width="160" height="46" rx="10"' + stroke() + '/>' +
        '<line x1="195" y1="50" x2="195" y2="96"' + stroke() + '/>' +
        '<circle cx="285" cy="60" r="18"' + stroke() + '/>' +
        '<circle cx="240" cy="200" r="8"' + stroke() + '/>' +
        '<circle cx="180" cy="160" r="8"' + stroke() + '/>'
      );
    },
    'mitten': function () {
      return svgWrap(
        '<path d="M 140 440 L 140 240 C 140 170 180 130 230 130 C 280 130 310 170 310 240 L 310 440 Z"' + stroke() + '/>' +
        '<path d="M 140 250 C 90 250 80 200 110 180 C 130 168 150 190 140 250 Z"' + stroke() + '/>' +
        '<rect x="125" y="440" width="200" height="46" rx="10"' + stroke() + '/>' +
        '<path d="M 200 130 L 200 200 M 165 150 L 185 210 M 235 150 L 215 210"' + stroke() + '/>' +
        '<polygon points="' + starPoints(225, 320, 40, 17, 5) + '"' + stroke() + '/>'
      );
    },
    'present': function () {
      return svgWrap(
        '<rect x="90" y="200" width="220" height="200"' + stroke() + '/>' +
        '<rect x="70" y="150" width="260" height="60"' + stroke() + '/>' +
        '<line x1="200" y1="150" x2="200" y2="400"' + stroke() + '/>' +
        '<path d="M 200 150 C 160 90 110 110 140 145 C 155 160 180 155 200 150 Z"' + stroke() + '/>' +
        '<path d="M 200 150 C 240 90 290 110 260 145 C 245 160 220 155 200 150 Z"' + stroke() + '/>' +
        '<circle cx="140" cy="260" r="8"' + stroke() + '/>' +
        '<circle cx="260" cy="330" r="8"' + stroke() + '/>'
      );
    }
  };

  function sceneIds() {
    return SCENES.map(function (s) { return s.id; });
  }

  function sceneLabel(id) {
    for (var i = 0; i < SCENES.length; i++) if (SCENES[i].id === id) return SCENES[i].label;
    return null;
  }

  function isValidScene(id) {
    return Object.prototype.hasOwnProperty.call(BUILDERS, id);
  }

  function svgFor(id) {
    if (!isValidScene(id)) return null;
    return BUILDERS[id]();
  }

  /* Returns one coloring page per requested scene, in SCENES order.
     Unknown ids are skipped; duplicates collapsed. */
  function buildPages(ids) {
    var seen = {}, out = [];
    var list = Array.isArray(ids) ? ids : [];
    for (var i = 0; i < list.length; i++) {
      var id = String(list[i]);
      if (seen[id] || !isValidScene(id)) continue;
      seen[id] = true;
      out.push({ id: id, label: sceneLabel(id), svg: svgFor(id) });
    }
    return out;
  }

  var api = {
    SCENES: SCENES,
    sceneIds: sceneIds,
    sceneLabel: sceneLabel,
    isValidScene: isValidScene,
    svgFor: svgFor,
    buildPages: buildPages
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ColoringPages = api;
})(typeof window !== 'undefined' ? window : globalThis);
