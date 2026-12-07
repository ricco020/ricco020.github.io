/* Christmas party games generator - pure functions, no network, no storage.
   Testable in node: the functions are exported when module exists. */
(function (root) {
  'use strict';

  var BANK = [
    { name: 'Christmas charades', how: 'Write Christmas words on slips. One player acts a word out without speaking; their team guesses in 60 seconds.', materials: 'Paper slips, a timer' },
    { name: 'Who am I? (holiday edition)', how: 'Each guest gets a sticky note with a Christmas character on their back. They ask yes/no questions to guess who they are.', materials: 'Sticky notes, pens' },
    { name: 'Pin the star on the tree', how: 'Blindfold one player, spin them around, and they try to pin the star near the top of a drawn tree.', materials: 'Paper tree, star cutout, blindfold' },
    { name: 'Gift wrap race', how: 'Teams wrap an oddly shaped box with one roll of paper and tape in 2 minutes. Best-looking wrapped box wins.', materials: 'Boxes, wrapping paper, tape, scissors' },
    { name: 'Christmas bingo', how: 'Everyone gets a bingo card with Christmas words. The caller draws words; first full line wins.', materials: 'Bingo cards (use the bingo generator on this hub), counters' },
    { name: 'Two truths and a lie: Christmas edition', how: 'Each guest tells two true and one false Christmas memory. The group votes on the lie.', materials: 'None' },
    { name: 'Ornament on a spoon', how: 'Teams race carrying a Christmas ornament on a spoon from start to finish without dropping it. Drop means restart.', materials: 'Spoons, ornaments or baubles' },
    { name: 'Name that tune: Christmas', how: 'Hum or play 5 seconds of a Christmas song; the first team to name it scores a point.', materials: 'Phone with music, speaker' },
    { name: 'Christmas pictionary', how: 'Draw a Christmas word or movie without letters or numbers while your team guesses in 60 seconds.', materials: 'Paper, pens, word cards' },
    { name: 'Pass the parcel', how: 'Sit in a circle passing a wrapped parcel while music plays. Whoever holds it when the music stops unwraps one layer and does a dare written inside.', materials: 'Wrapped parcel with layered dares, music player' },
    { name: 'Snowball fight', how: 'Crumple white paper into snowballs. Two teams throw from behind a line for 2 minutes; most hits on the other side wins.', materials: 'Crumpled paper balls' },
    { name: 'Christmas trivia', how: 'One person reads trivia questions (use the trivia generator on this hub); players write answers. Most correct wins.', materials: 'Trivia sheet, pens, paper' },
    { name: 'Guess the gift', how: 'Wrap a funny or strange gift. Guests hold it, shake it and guess what is inside. Closest guess wins.', materials: 'One wrapped mystery gift' },
    { name: 'Candy cane hook', how: 'Hang a candy cane from a string held in the mouth and hook as many candy canes as possible off a line in 60 seconds.', materials: 'Candy canes, string' },
    { name: 'Musical statues (freeze)', how: 'Dance while the music plays; when it stops everyone freezes. Anyone moving is out. Last one standing wins.', materials: 'Music player' },
    { name: 'Christmas scavenger hunt', how: 'Hide Christmas items around the room and give teams a checklist (use the scavenger hunt generator on this hub). First team to find all items wins.', materials: 'Hidden items, printed checklists' },
    { name: 'Build the tallest marshmallow tower', how: 'Teams get 20 marshmallows and 30 dry spaghetti sticks; tallest free-standing tower in 5 minutes wins.', materials: 'Marshmallows, dry spaghetti' },
    { name: 'Christmas story chain', how: 'Sit in a circle; each guest adds one sentence to a Christmas story. Record it or write it down at the end.', materials: 'None' },
    { name: 'Reindeer antler ring toss', how: 'Wear inflatable antlers or a drawn antler headband and toss a ring onto the antlers from a distance.', materials: 'Antler headband, rings (bracelets work)' },
    { name: 'Hot potato: present edition', how: 'Pass a wrapped present while music plays; whoever holds it when the music stops unwraps it and wins it.', materials: 'Wrapped present, music player' },
    { name: 'Christmas emoji charades', how: 'The caller shows a Christmas emoji on a phone; the actor mimes what it stands for without showing the screen.', materials: 'Phone with emoji list' },
    { name: 'Cookie decorating contest', how: 'Everyone gets 3 plain cookies and a small icing kit; 5 minutes to decorate. Best-looking cookie wins by vote.', materials: 'Plain cookies, icing, sprinkles' },
    { name: 'Wrap relay', how: 'Teams race to wrap one box each, hands behind their backs using only elbows and teammates instructions.', materials: 'Boxes, paper, tape' },
    { name: 'Find the pickle', how: 'Hide one green ornament (the pickle) on the Christmas tree before guests arrive. Whoever finds it during the party wins a prize.', materials: 'One green ornament, small prize' },
    { name: 'Christmas karaoke', how: 'Everyone picks a Christmas song and sings a verse; the group scores each performance 1 to 10.', materials: 'Karaoke machine or phone, speaker' },
    { name: 'Left-right Christmas story', how: 'Read a Christmas story where every time you say LEFT the gift passes left and RIGHT it passes right. Holders of the gift at the end win it.', materials: 'Wrapped gift, printed story with LEFT/RIGHT in capitals' },
    { name: 'Snowman building race', how: 'Teams roll three paper snowballs and stack them in 3 minutes. Best snowman wins.', materials: 'White paper' },
    { name: 'Christmas mad libs', how: 'One person reads a Christmas story with blank word types; the group shouts words to fill the blanks (use the mad libs generator on this hub).', materials: 'Printed mad libs sheet' },
    { name: 'Jingle bell shake', how: 'Tie a small bell to each player ankle with ribbon; the loudest jingler after 60 seconds of dancing wins.', materials: 'Bells, ribbon' },
    { name: 'Guess how many candies in the jar', how: 'Fill a jar with candy canes or ornaments; everyone writes a guess. Closest without going over wins the jar.', materials: 'Jar, candies' },
    { name: 'Christmas photo booth', how: 'Set up props (hat, scarf, sign) and a phone on a tripod; guests take photos all evening. Print the best ones later.', materials: 'Props, phone tripod' },
    { name: 'Name the reindeer', how: 'Write the nine reindeer names on cards; players draw one and mime it. Team guesses in 30 seconds.', materials: 'Cards with reindeer names' },
    { name: 'Christmas word search race', how: 'Give everyone the same Christmas word search (use the word search generator on this hub); first to find all words wins.', materials: 'Printed word search grids, pens' },
    { name: 'Stocking stuffer roulette', how: 'Number small wrapped stocking stuffers 1 to 10; guests pick a number and unwrap what is inside. Best item wins.', materials: '10 small wrapped items, number cards' },
    { name: 'Elf hat pass', how: 'Pass an elf hat while Christmas music plays; whoever wears it when the music stops answers a Christmas question or does a dare.', materials: 'Elf hat, music player, dare cards' },
    { name: 'Christmas movie quote quiz', how: 'Read a quote from a Christmas movie; first to name the movie scores a point. Most points after 10 quotes wins.', materials: 'Printed quote list' },
    { name: 'Pin the nose on Rudolph', how: 'Blindfold a player and they try to stick a red paper nose on a drawn Rudolph face.', materials: 'Paper Rudolph, red nose cutout, tape, blindfold' },
    { name: 'Gingerbread house speed build', how: 'Teams get graham crackers and icing and build a small house in 10 minutes. Judges pick the best.', materials: 'Graham crackers, icing, plates' },
    { name: 'Christmas Carol charades', how: 'Act out the title of a Christmas carol without singing; team guesses in 60 seconds.', materials: 'Song title cards' },
    { name: 'Snowman nose toss', how: 'Draw a snowman face on a board and toss orange paper balls (or carrot cutouts) to land on the nose. Closest to the nose after 5 throws each wins.', materials: 'Cardboard snowman face, orange paper balls' }
  ];

  function csvEscape(s) {
    s = String(s == null ? '' : s);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  // Deterministic PRNG (mulberry32) so the same seed gives the same games.
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pickGames(count, seed) {
    // Pick count distinct games from the bank, shuffled deterministically by seed.
    var n = Math.max(1, Math.min(BANK.length, parseInt(count, 10) || 1));
    var idx = [];
    for (var i = 0; i < BANK.length; i++) idx.push(i);
    var r = rng((parseInt(seed, 10) || 1) >>> 0);
    for (var j = idx.length - 1; j > 0; j--) {
      var k = Math.floor(r() * (j + 1));
      var tmp = idx[j]; idx[j] = idx[k]; idx[k] = tmp;
    }
    var out = [];
    for (var m = 0; m < n; m++) out.push(BANK[idx[m]]);
    return out;
  }

  function toCsv(games) {
    var rows = ['game,how_to_play,materials'];
    for (var i = 0; i < games.length; i++) {
      rows.push([csvEscape(games[i].name), csvEscape(games[i].how), csvEscape(games[i].materials)].join(','));
    }
    return rows.join('\r\n') + '\r\n';
  }

  var api = { BANK: BANK, csvEscape: csvEscape, pickGames: pickGames, toCsv: toCsv };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.PartyGamesCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
