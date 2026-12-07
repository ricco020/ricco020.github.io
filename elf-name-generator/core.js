/* Elf name generator - pure functions, no network, no storage.
   Deterministic: the same human name always gives the same elf name and
   certificate id. Testable in node: exported when module exists. */
(function (root) {
  'use strict';

  // One syllable per letter, Tolkien-flavoured but invented here.
  var SYLLABLES = {
    a: 'Ael', b: 'Bram', c: 'Cedar', d: 'Dor', e: 'El', f: 'Fal', g: 'Gal',
    h: 'Hol', i: 'Ith', j: 'Jor', k: 'Kel', l: 'Lor', m: 'Mir', n: 'Nor',
    o: 'Oroph', p: 'Per', q: 'Quen', r: 'Rho', s: 'Sil', t: 'Tal', u: 'Ul',
    v: 'Val', w: 'Wil', x: 'Xan', y: 'Yav', z: 'Zel'
  };

  // Title of nobility by first letter.
  var TITLES = {
    a: 'Cookie Keeper', b: 'Bell Ringer', c: 'Candy Cane Carver', d: 'Decorations Chief',
    e: 'Elf of the East', f: 'Feast Taster', g: 'Gift Wrapper', h: 'Hot Cocoa Mixer',
    i: 'Icicle Polisher', j: 'Jingle Master', k: 'Kringle Assistant', l: 'Lights Untangler',
    m: 'Mistletoe Minder', n: 'Nut Cracker', o: 'Ornament Hanger', p: 'Present Stacker',
    q: 'Quest Leader', r: 'Reindeer Feeder', s: 'Snow Shoveler', t: 'Tinsel Twister',
    u: 'UGG Boot Fluffer', v: 'Vixen Helper', w: 'Workshop Carpenter', x: 'Xylophone Player',
    y: 'Yule Log Keeper', z: 'Zest Slicer'
  };

  function csvEscape(s) {
    s = String(s == null ? '' : s);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function cleanName(name) {
    return String(name == null ? '' : name).toLowerCase().replace(/[^a-z]/g, '');
  }

  function fnv1a(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return ('0000000' + h.toString(16)).slice(-8);
  }

  function elfName(name) {
    var clean = cleanName(name);
    if (clean.length < 1) throw new Error('Enter at least one letter (A-Z).');
    if (clean.length > 30) throw new Error('Name too long (30 letters max).');
    var parts = [];
    for (var i = 0; i < clean.length && parts.length < 6; i++) {
      parts.push(SYLLABLES[clean.charAt(i)]);
    }
    var elf = parts.join('');
    return elf.charAt(0).toUpperCase() + elf.slice(1);
  }

  function titleFor(name) {
    var clean = cleanName(name);
    if (!clean) throw new Error('Enter at least one letter (A-Z).');
    return TITLES[clean.charAt(0)] || 'Sparkle Specialist';
  }

  function buildCertificate(name) {
    var clean = cleanName(name);
    var elf = elfName(name);
    var title = titleFor(name);
    return {
      name: String(name == null ? '' : name).trim().slice(0, 60),
      elfName: elf,
      title: title,
      certId: 'NP-2026-' + fnv1a(clean).toUpperCase(),
      issued: 'December 2026'
    };
  }

  function certificateToCsv(cert) {
    var rows = ['human_name,elf_name,title,certificate_id,issued'];
    rows.push([csvEscape(cert.name), csvEscape(cert.elfName), csvEscape(cert.title), csvEscape(cert.certId), csvEscape(cert.issued)].join(','));
    return rows.join('\r\n') + '\r\n';
  }

  var api = { csvEscape: csvEscape, cleanName: cleanName, elfName: elfName, titleFor: titleFor, buildCertificate: buildCertificate, certificateToCsv: certificateToCsv, SYLLABLES: SYLLABLES, TITLES: TITLES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ElfCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
