/* Christmas mad libs generator - pure functions, no network, no storage.
   Seeded: same seed + same template = same filled story. Testable in node. */
(function (root) {
  'use strict';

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

  var BANKS = {
    NOUN: ['snowman', 'fruitcake', 'reindeer', 'elf', 'ornament', 'gingerbread house', 'candle', 'stocking', 'mistletoe', 'sled'],
    PLURAL_NOUN: ['cookies', 'carolers', 'presents', 'mince pies', 'lights', 'reindeer', 'elves', 'snowballs', 'bells', 'ornaments'],
    VERB: ['dance', 'sing', 'wrap', 'unwrap', 'decorate', 'bake', 'snowball-fight', 'jingle', 'sip', 'unwrap'],
    VERB_PAST: ['danced', 'sang', 'wrapped', 'baked', 'slipped', 'jingled', 'munched', 'sang off-key', 'howled', 'giggled'],
    ADJECTIVE: ['jolly', 'sparkly', 'frosty', 'sticky', 'fluffy', 'grumpy', 'merry', 'shiny', 'cozy', 'slippery'],
    ADVERB: ['loudly', 'carefully', 'suddenly', 'joyfully', 'secretly', 'proudly', 'clumsily', 'happily', 'nervously', 'brightly'],
    EXCLAMATION: ['Ho ho ho!', 'Merry Christmas!', 'Happy holidays!', 'What a night!', 'Surprise!'],
    PLACE: ['the North Pole', 'the chimney', 'the rooftop', 'Grandma\'s house', 'the tree lot', 'the fireplace', 'the mall', 'the workshop', 'the sled', 'the kitchen'],
    FOOD: ['hot cocoa', 'candy canes', 'roast chestnuts', 'gingerbread', 'eggnog', 'mince pie', 'turkey', 'fruitcake', 'marshmallows', 'peppermint bark'],
    PERSON: ['Santa', 'an elf', 'the mailman', 'a reindeer', 'Grandma', 'the neighbor', 'a snowman', 'Rudolph', 'the baker', 'a caroler']
  };

  // Templates: {TYPE, ...} tokens inside <<...>>. 3 stories.
  var TEMPLATES = [
    {
      title: 'A Christmas Eve adventure',
      text: 'On Christmas Eve, <<PERSON>> put on a <<ADJECTIVE>> coat and walked to <<PLACE>>. Suddenly, <<EXCLAMATION>> A <<ADJECTIVE>> <<NOUN>> was <<VERB_PAST>> near the <<NOUN>>. Everyone started to <<VERB>> <<ADVERB>> while eating <<FOOD>>. It was the <<ADJECTIVE>> Christmas ever.'
    },
    {
      title: 'Santa\'s busy night',
      text: '<<EXCLAMATION>> Santa loaded his sleigh with <<PLURAL_NOUN>> and <<FOOD>>. The <<ADJECTIVE>> <<PLURAL_NOUN>> pulled him over <<PLACE>>. He had to <<VERB>> <<ADVERB>> to finish before dawn. The <<NOUN>> at the end made it all worth it.'
    },
    {
      title: 'The family Christmas party',
      text: 'At the party, <<PERSON>> wore a <<ADJECTIVE>> hat and served <<FOOD>> to everyone. Then the <<PLURAL_NOUN>> started to <<VERB>> <<ADVERB>> around the <<NOUN>>. Someone shouted <<EXCLAMATION>> and the <<ADJECTIVE>> <<NOUN>> fell over. Best party ever.'
    }
  ];

  function parseTemplate(t) {
    var parts = [], blanks = [];
    var re = /<<([A-Z_]+)>>/g, m, last = 0;
    while ((m = re.exec(t.text)) !== null) {
      if (m.index > last) parts.push({ type: 'text', value: t.text.slice(last, m.index) });
      if (!BANKS[m[1]]) throw new Error('Unknown blank type: ' + m[1]);
      blanks.push({ type: m[1] });
      parts.push({ type: 'blank', index: blanks.length - 1, label: m[1] });
      last = m.index + m[0].length;
    }
    if (last < t.text.length) parts.push({ type: 'text', value: t.text.slice(last) });
    return { title: t.title, parts: parts, blanks: blanks };
  }

  function fillStory(templateIndex, seed, overrides) {
    var tpl = TEMPLATES[templateIndex];
    if (!tpl) throw new Error('Unknown template. Pick 1, 2 or 3.');
    var parsed = parseTemplate(tpl);
    var rnd = mulberry32(seed >>> 0);
    var answers = parsed.blanks.map(function (b, i) {
      if (overrides && overrides[i] != null && String(overrides[i]).trim() !== '') return String(overrides[i]).trim();
      var bank = BANKS[b.type];
      return bank[(rnd() * bank.length) | 0];
    });
    var html = '', text = '';
    parsed.parts.forEach(function (p) {
      if (p.type === 'text') { html += p.value; text += p.value; }
      else {
        var v = answers[p.index];
        html += '<strong>' + v.replace(/</g, '&lt;') + '</strong>';
        text += v;
      }
    });
    return { title: parsed.title, answers: answers, blanks: parsed.blanks.map(function (b) { return b.type; }), html: html, text: text, seed: seed >>> 0 };
  }

  function storyToCsv(story) {
    var rows = ['blank_type,answer'];
    story.blanks.forEach(function (b, i) {
      rows.push([csvEscape(b), csvEscape(story.answers[i])].join(','));
    });
    return rows.join('\n') + '\n';
  }

  var api = { mulberry32: mulberry32, csvEscape: csvEscape, BANKS: BANKS, TEMPLATES: TEMPLATES, parseTemplate: parseTemplate, fillStory: fillStory, storyToCsv: storyToCsv };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.MadLibsCore = api;
})(typeof self !== 'undefined' ? self : this);
