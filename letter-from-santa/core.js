/* Letter from Santa - pure functions, no network, no storage.
   Builds a personalized printable letter from Santa for a child.
   Testable in node. */
(function (root) {
  'use strict';

  var DATE_LINE = 'North Pole, December 7, 2026';
  var MAX = { name: 40, age: 17, town: 40, deed: 140, wish: 140 };

  function sanitize(s, max) {
    if (s == null) return '';
    s = String(s).replace(/[\x00-\x1f\x7f]/g, ' ').replace(/\s+/g, ' ').trim();
    if (s.length > max) s = s.slice(0, max).trim();
    return s;
  }

  function buildLetter(opts) {
    opts = opts || {};
    var name = sanitize(opts.name, MAX.name);
    if (!name) throw new Error('A name is required.');
    var age = opts.age;
    if (age !== '' && age != null) {
      age = Number(age);
      if (!Number.isInteger(age) || age < 1 || age > MAX.age) {
        throw new Error('Age must be a whole number between 1 and ' + MAX.age + '.');
      }
    } else {
      age = null;
    }
    var town = sanitize(opts.town, MAX.town);
    var deed = sanitize(opts.deed, MAX.deed);
    var wish = sanitize(opts.wish, MAX.wish);

    var greeting = 'Dear ' + name + ',';
    var paragraphs = [];
    var p1 = 'I have been watching you this year from the North Pole, and I want you to know how proud I am of you.';
    if (age !== null) p1 += ' At ' + age + (age === 1 ? ' year' : ' years') + ' old, you are growing into a wonderful person.';
    if (town) p1 += ' The elves told me all about ' + town + ' and they say it is a lovely place.';
    paragraphs.push(p1);
    if (deed) {
      paragraphs.push('I heard about how you ' + deed + '. That is exactly the kind of kindness that makes the Christmas magic work.');
    }
    if (wish) {
      paragraphs.push('You told the elves you are hoping for ' + wish + ' this year. The workshop is already working on it.');
    }
    paragraphs.push('Keep being kind and keep believing. Merry Christmas!');
    return {
      dateLine: DATE_LINE,
      greeting: greeting,
      paragraphs: paragraphs,
      closing: 'Love,',
      signature: 'Santa Claus',
      name: name,
      age: age,
      town: town,
      deed: deed,
      wish: wish
    };
  }

  function toTxt(letter) {
    var lines = [letter.dateLine, '', letter.greeting, ''];
    for (var i = 0; i < letter.paragraphs.length; i++) lines.push(letter.paragraphs[i], '');
    lines.push(letter.closing, letter.signature);
    return lines.join('\n') + '\n';
  }

  var api = { DATE_LINE: DATE_LINE, MAX: MAX, sanitize: sanitize, buildLetter: buildLetter, toTxt: toTxt };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.LetterCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
