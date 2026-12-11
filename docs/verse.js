// verse.js: pure logic for the random verse card. No DOM here, so it can be tested with node.
// Verse source: the approved bible-verses dependency (pinned commit, see index.html).
// Line format: NNNNNN BK||chapter|||verse||text   (BK = book number + O/N for Old/New Testament)
(function (root) {
  var BOOKS = ["Genesis","Exodus","Leviticus","Numbers","Deuteronomy","Joshua","Judges","Ruth",
    "1 Samuel","2 Samuel","1 Kings","2 Kings","1 Chronicles","2 Chronicles","Ezra","Nehemiah",
    "Esther","Job","Psalms","Proverbs","Ecclesiastes","Song of Songs","Isaiah","Jeremiah",
    "Lamentations","Ezekiel","Daniel","Hosea","Joel","Amos","Obadiah","Jonah","Micah","Nahum",
    "Habakkuk","Zephaniah","Haggai","Zechariah","Malachi","Matthew","Mark","Luke","John","Acts",
    "Romans","1 Corinthians","2 Corinthians","Galatians","Ephesians","Philippians","Colossians",
    "1 Thessalonians","2 Thessalonians","1 Timothy","2 Timothy","Titus","Philemon","Hebrews",
    "James","1 Peter","2 Peter","1 John","2 John","3 John","Jude","Revelation"];

  // Returns {book, chapter, verse, text} or null for a line that does not match.
  function parseLine(line) {
    var m = /^(\d{6}) (\d{2})[ON]\|\|(\d+)\|\|\|(\d+)\s*\|\|(.*)$/.exec(line);
    if (!m) return null;
    var n = parseInt(m[2], 10);
    return { book: BOOKS[n - 1] || ("Book " + n), chapter: parseInt(m[3], 10),
             verse: parseInt(m[4], 10), text: m[5].trim() };
  }

  // Parse the whole file into an array of verse objects (skips lines that do not match).
  function parseAll(text) {
    var out = [];
    var lines = text.split("\n");
    for (var i = 0; i < lines.length; i++) {
      var v = parseLine(lines[i]);
      if (v) out.push(v);
    }
    return out;
  }

  // Day number since 1970-01-01 (UTC). Same verse for the whole day.
  function dayIndex(date) {
    return Math.floor(date.getTime() / 86400000);
  }

  // Pick an index: daily = stable per day; random = any index (pass rnd in [0,1)).
  function pickIndex(count, mode, date, rnd) {
    if (count <= 0) return -1;
    if (mode === "random") return Math.floor((rnd === undefined ? Math.random() : rnd) * count) % count;
    return dayIndex(date || new Date()) % count;
  }

  var api = { BOOKS: BOOKS, parseLine: parseLine, parseAll: parseAll, dayIndex: dayIndex, pickIndex: pickIndex };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.TsotsVerse = api;
})(typeof window !== "undefined" ? window : globalThis);
