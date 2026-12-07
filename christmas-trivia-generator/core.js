/* Christmas trivia generator - pure functions, no network, no storage.
   Seeded pick from a fixed bank of questions: same seed, same sheet.
   Testable in node: exported when module exists. */
(function (root) {
  'use strict';

  var BANK = [
    { q: 'What color is Santa Claus\'s suit?', a: 'Red', c: 'Traditions' },
    { q: 'How many reindeer pull Santa\'s sleigh in the traditional song?', a: 'Nine (eight named plus Rudolph)', c: 'Reindeer' },
    { q: 'Which reindeer is famous for a red nose?', a: 'Rudolph', c: 'Reindeer' },
    { q: 'What is the name of Rudolph\'s father?', a: 'Donner', c: 'Reindeer' },
    { q: 'In the song, what did the other reindeer do to Rudolph?', a: 'They laughed and called him names', c: 'Reindeer' },
    { q: 'What do children traditionally leave out for Santa on Christmas Eve?', a: 'Cookies and milk', c: 'Traditions' },
    { q: 'What is traditionally left out for Santa\'s reindeer?', a: 'Carrots', c: 'Traditions' },
    { q: 'What plant with red berries and green leaves is associated with Christmas?', a: 'Holly', c: 'Traditions' },
    { q: 'What red flower is the traditional Christmas plant?', a: 'The poinsettia', c: 'Traditions' },
    { q: 'What is kissed under at Christmas?', a: 'Mistletoe', c: 'Traditions' },
    { q: 'What is traditionally put on top of a Christmas tree?', a: 'A star or an angel', c: 'Traditions' },
    { q: 'What do people hang on the fireplace at Christmas?', a: 'Stockings', c: 'Traditions' },
    { q: 'What do people hang on the Christmas tree?', a: 'Ornaments (baubles)', c: 'Traditions' },
    { q: 'Which country is credited with starting the Christmas tree tradition?', a: 'Germany', c: 'History' },
    { q: 'What is Santa Claus based on, historically?', a: 'Saint Nicholas', c: 'History' },
    { q: 'What is Santa Claus called in France?', a: 'Pere Noel', c: 'History' },
    { q: 'What is Christmas Eve called in Germany?', a: 'Heilige Abend', c: 'History' },
    { q: 'What is the traditional Christmas Eve dinner in Italy?', a: 'The Feast of the Seven Fishes', c: 'Food' },
    { q: 'What is the traditional Christmas dessert in the UK?', a: 'Christmas pudding', c: 'Food' },
    { q: 'What is the main ingredient of a traditional Christmas pudding?', a: 'Dried fruit', c: 'Food' },
    { q: 'Which bird is the traditional British Christmas dinner?', a: 'Turkey (or goose)', c: 'Food' },
    { q: 'What kind of sleigh is mentioned in "Jingle Bells"?', a: 'A one-horse open sleigh', c: 'Songs' },
    { q: 'In "We Wish You a Merry Christmas", what pudding is demanded?', a: 'Figgy pudding', c: 'Songs' },
    { q: 'How many days of Christmas are there in the song?', a: 'Twelve', c: 'Songs' },
    { q: 'What is the first gift in "The Twelve Days of Christmas"?', a: 'A partridge in a pear tree', c: 'Songs' },
    { q: 'Which song features "chestnuts roasting on an open fire"?', a: 'The Christmas Song', c: 'Songs' },
    { q: 'Which song was originally written for Thanksgiving?', a: 'Jingle Bells', c: 'Songs' },
    { q: 'What is the best-selling Christmas song of all time?', a: 'White Christmas by Bing Crosby', c: 'Songs' },
    { q: 'In "A Christmas Carol", what is Ebenezer Scrooge\'s clerk\'s name?', a: 'Bob Cratchit', c: 'Books and tales' },
    { q: 'In "A Christmas Carol", what is Tiny Tim\'s full name?', a: 'Tim Cratchit', c: 'Books and tales' },
    { q: 'How many ghosts visit Scrooge in "A Christmas Carol"?', a: 'Three (Past, Present, Yet to Come)', c: 'Books and tales' },
    { q: 'Which ghost shows Scrooge his own grave?', a: 'The Ghost of Christmas Yet to Come', c: 'Books and tales' },
    { q: 'What is the name of the snowman in Disney\'s "Frozen"?', a: 'Olaf', c: 'Movies' },
    { q: 'In "Home Alone", what are the two burglars called?', a: 'Harry and Marv', c: 'Movies' },
    { q: 'In "A Christmas Story", what gift does Ralphie really want?', a: 'A Red Ryder BB gun', c: 'Movies' },
    { q: 'Which department store features in "Miracle on 34th Street"?', a: 'Macy\'s', c: 'Movies' },
    { q: 'In "Elf", what is the elf who narrates called?', a: 'Buddy', c: 'Movies' },
    { q: 'According to Buddy the Elf, what are the four food groups?', a: 'Candy, candy canes, candy corn and syrup', c: 'Movies' },
    { q: 'In "The Nightmare Before Christmas", who is the Pumpkin King?', a: 'Jack Skellington', c: 'Movies' },
    { q: 'What is the Grinch\'s dog called?', a: 'Max', c: 'Movies' },
    { q: 'Where does the Grinch live?', a: 'On Mount Crumpit, near Whoville', c: 'Movies' },
    { q: 'Which ballet features the Sugar Plum Fairy?', a: 'The Nutcracker', c: 'Movies' },
    { q: 'In "The Polar Express", what does the bell prove?', a: 'Belief (the bell rings only for those who believe)', c: 'Movies' },
    { q: 'What does Clarence the angel say when he gets his wings in "It\'s a Wonderful Life"?', a: 'Every time a bell rings, an angel gets his wings', c: 'Movies' },
    { q: 'In "The Lion, the Witch and the Wardrobe", what is it always in Narnia?', a: 'Christmas, never winter', c: 'Books and tales' },
    { q: 'What do elves make in Santa\'s workshop?', a: 'Toys', c: 'Traditions' },
    { q: 'What ocean is the North Pole in?', a: 'The Arctic Ocean', c: 'History' },
    { q: 'In "Rudolph the Red-Nosed Reindeer", what is the name of the elf who wants to be a dentist?', a: 'Hermey', c: 'Movies' },
    { q: 'What is the name of the Christmas villain who steals presents?', a: 'The Grinch', c: 'Movies' },
    { q: 'Which reindeer guides Santa\'s sleigh on foggy Christmas Eve?', a: 'Rudolph', c: 'Reindeer' },
    { q: 'What is the traditional Christmas flower in Mexico and Central America?', a: 'The poinsettia (nochebuena)', c: 'Traditions' },
    { q: 'What sweet treat is traditionally hidden in the Christmas pudding?', a: 'A coin (for luck)', c: 'Food' },
    { q: 'What do people traditionally do under the mistletoe?', a: 'Kiss', c: 'Traditions' },
    { q: 'In "A Christmas Carol", what does Scrooge buy the Cratchits on Christmas Day?', a: 'A turkey', c: 'Books and tales' },
    { q: 'Which Christmas song tells of a boy bringing a drum to the newborn king?', a: 'The Little Drummer Boy', c: 'Songs' },
    { q: 'Which Christmas song begins "You better watch out, you better not cry"?', a: 'Santa Claus Is Coming to Town', c: 'Songs' },
    { q: 'Which Christmas song wishes you a "Holly Jolly Christmas"?', a: 'Holly Jolly Christmas', c: 'Songs' },
    { q: 'In "A Christmas Carol", what is the name of Scrooge\'s dead partner?', a: 'Jacob Marley', c: 'Books and tales' },
    { q: 'What do many German families traditionally eat on Christmas Eve?', a: 'Potato salad and sausages (or carp)', c: 'Food' },
    { q: 'What are Santa\'s helpers called?', a: 'Elves', c: 'Traditions' }
  ];

  function csvEscape(s) {
    s = String(s == null ? '' : s);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function fnv1a(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seedFromString(s) {
    return fnv1a(String(s == null ? '' : s).trim().toLowerCase());
  }

  function pickQuestions(seedStr, n) {
    var count = Math.floor(Number(n));
    if (!isFinite(count) || count < 5 || count > BANK.length) {
      throw new Error('Number of questions must be a whole number between 5 and ' + BANK.length + '.');
    }
    var rng = mulberry32(seedFromString(seedStr));
    var idx = [];
    for (var i = 0; i < BANK.length; i++) idx.push(i);
    for (var j = idx.length - 1; j > 0; j--) {
      var k = Math.floor(rng() * (j + 1));
      var tmp = idx[j]; idx[j] = idx[k]; idx[k] = tmp;
    }
    var chosen = idx.slice(0, count);
    var out = [];
    for (var m = 0; m < chosen.length; m++) {
      var b = BANK[chosen[m]];
      out.push({ num: m + 1, q: b.q, a: b.a, c: b.c });
    }
    return { seed: String(seedStr == null ? '' : seedStr), count: count, questions: out };
  }

  function sheetToCsv(sheet) {
    var rows = ['number,question,category,answer'];
    for (var i = 0; i < sheet.questions.length; i++) {
      var q = sheet.questions[i];
      rows.push([String(q.num), csvEscape(q.q), csvEscape(q.c), csvEscape(q.a)].join(','));
    }
    return rows.join('\r\n') + '\r\n';
  }

  var api = { BANK: BANK, csvEscape: csvEscape, seedFromString: seedFromString, pickQuestions: pickQuestions, sheetToCsv: sheetToCsv };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.TriviaCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
