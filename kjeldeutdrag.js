(() => {
  const BOOK_CODES = {
    "1. Mosebok": "GEN", "2. Mosebok": "EXO", "3. Mosebok": "LEV", "4. Mosebok": "NUM", "5. Mosebok": "DEU",
    "Josva": "JOS", "Domarane": "JDG", "Rut": "RUT", "1. Samuelsbok": "1SA", "2. Samuelsbok": "2SA",
    "1. Kongebok": "1KI", "2. Kongebok": "2KI", "1. Krønikebok": "1CH", "2. Krønikebok": "2CH",
    "Esra": "EZR", "Nehemja": "NEH", "Ester": "EST", "Job": "JOB", "Salmane": "PSA", "Ordtøka": "PRO",
    "Forkynnaren": "ECC", "Høgsongen": "SNG", "Jesaja": "ISA", "Jeremia": "JER", "Klagesongane": "LAM",
    "Esekiel": "EZK", "Daniel": "DAN", "Hosea": "HOS", "Joel": "JOL", "Amos": "AMO", "Obadja": "OBA",
    "Jona": "JON", "Mika": "MIC", "Nahum": "NAM", "Habakkuk": "HAB", "Sefanja": "ZEP", "Haggai": "HAG",
    "Sakarja": "ZEC", "Malaki": "MAL", "Matteus": "MAT", "Markus": "MRK", "Lukas": "LUK",
    "Johannes": "JHN", "Apostelgjerningane": "ACT", "Romarane": "ROM", "1. Korintarane": "1CO",
    "2. Korintarane": "2CO", "Galatarane": "GAL", "Efesarane": "EPH", "Filipparane": "PHP",
    "Kolossarane": "COL", "1. Tessalonikarane": "1TH", "2. Tessalonikarane": "2TH",
    "1. Timoteus": "1TI", "2. Timoteus": "2TI", "Titus": "TIT", "Filemon": "PHM", "Hebrearane": "HEB",
    "Jakob": "JAS", "1. Peter": "1PE", "2. Peter": "2PE", "1. Johannes": "1JN", "2. Johannes": "2JN",
    "3. Johannes": "3JN", "Judas": "JUD", "Openberringa": "REV",
  };

  const EN_BOOKS = {
    "1. Mosebok": "Genesis", "2. Mosebok": "Exodus", "3. Mosebok": "Leviticus",
    "4. Mosebok": "Numbers", "5. Mosebok": "Deuteronomy", "Josva": "Joshua",
    "Domarane": "Judges", "Rut": "Ruth", "1. Samuelsbok": "1 Samuel", "2. Samuelsbok": "2 Samuel",
    "1. Kongebok": "1 Kings", "2. Kongebok": "2 Kings", "1. Krønikebok": "1 Chronicles",
    "2. Krønikebok": "2 Chronicles", "Esra": "Ezra", "Nehemja": "Nehemiah", "Ester": "Esther",
    "Job": "Job", "Salmane": "Psalms", "Ordtøka": "Proverbs", "Forkynnaren": "Ecclesiastes",
    "Høgsongen": "Song of Songs", "Jesaja": "Isaiah", "Jeremia": "Jeremiah",
    "Klagesongane": "Lamentations", "Esekiel": "Ezekiel", "Daniel": "Daniel", "Hosea": "Hosea",
    "Joel": "Joel", "Amos": "Amos", "Obadja": "Obadiah", "Jona": "Jonah", "Mika": "Micah",
    "Nahum": "Nahum", "Habakkuk": "Habakkuk", "Sefanja": "Zephaniah", "Haggai": "Haggai",
    "Sakarja": "Zechariah", "Malaki": "Malachi", "Matteus": "Matthew", "Markus": "Mark",
    "Lukas": "Luke", "Johannes": "John", "Apostelgjerningane": "Acts", "Romarane": "Romans",
    "1. Korintarane": "1 Corinthians", "2. Korintarane": "2 Corinthians", "Galatarane": "Galatians",
    "Efesarane": "Ephesians", "Filipparane": "Philippians", "Kolossarane": "Colossians",
    "1. Tessalonikarane": "1 Thessalonians", "2. Tessalonikarane": "2 Thessalonians",
    "1. Timoteus": "1 Timothy", "2. Timoteus": "2 Timothy", "Titus": "Titus", "Filemon": "Philemon",
    "Hebrearane": "Hebrews", "Jakob": "James", "1. Peter": "1 Peter", "2. Peter": "2 Peter",
    "1. Johannes": "1 John", "2. Johannes": "2 John", "3. Johannes": "3 John", "Judas": "Jude",
    "Openberringa": "Revelation",
  };

  const SEFARIA_BOOKS = {
    ...EN_BOOKS,
    "1. Samuelsbok": "I Samuel",
    "2. Samuelsbok": "II Samuel",
    "1. Kongebok": "I Kings",
    "2. Kongebok": "II Kings",
    "1. Krønikebok": "I Chronicles",
    "2. Krønikebok": "II Chronicles",
    "Salmane": "Psalms",
  };

  const BIBLEHUB_COMMENTARY = {
    "matthew-henry": "mhc",
    "jamieson-fausset-brown": "jfb",
    "john-gill": "gill",
    "john-calvin": "calvin",
    "keil-delitzsch": "kad",
  };

  const biblehubBook = (book) => {
    if (book === "Høgsongen") return "songs";
    if (book === "Salmane") return "psalms";
    return String(EN_BOOKS[book] || "").toLowerCase().replace(/ /g, "_");
  };

  const BLB_BOOKS = {
    "1. Mosebok": "gen", "2. Mosebok": "exo", "3. Mosebok": "lev", "4. Mosebok": "num", "5. Mosebok": "deu",
    "Josva": "jos", "Domarane": "jdg", "Rut": "rut", "1. Samuelsbok": "1sa", "2. Samuelsbok": "2sa",
    "1. Kongebok": "1ki", "2. Kongebok": "2ki", "1. Krønikebok": "1ch", "2. Krønikebok": "2ch",
    "Esra": "ezr", "Nehemja": "neh", "Ester": "est", "Job": "job", "Salmane": "psa", "Ordtøka": "pro",
    "Forkynnaren": "ecc", "Høgsongen": "sng", "Jesaja": "isa", "Jeremia": "jer", "Klagesongane": "lam",
    "Esekiel": "eze", "Daniel": "dan", "Hosea": "hos", "Joel": "joe", "Amos": "amo", "Obadja": "oba",
    "Jona": "jon", "Mika": "mic", "Nahum": "nah", "Habakkuk": "hab", "Sefanja": "zep", "Haggai": "hag",
    "Sakarja": "zec", "Malaki": "mal", "Matteus": "mat", "Markus": "mar", "Lukas": "luk",
    "Johannes": "joh", "Apostelgjerningane": "act", "Romarane": "rom", "1. Korintarane": "1co",
    "2. Korintarane": "2co", "Galatarane": "gal", "Efesarane": "eph", "Filipparane": "phi",
    "Kolossarane": "col", "1. Tessalonikarane": "1th", "2. Tessalonikarane": "2th",
    "1. Timoteus": "1ti", "2. Timoteus": "2ti", "Titus": "tit", "Filemon": "phm", "Hebrearane": "heb",
    "Jakob": "jam", "1. Peter": "1pe", "2. Peter": "2pe", "1. Johannes": "1jo", "2. Johannes": "2jo",
    "3. Johannes": "3jo", "Judas": "jud", "Openberringa": "rev",
  };

  const OT_BOOKS = new Set([
    "1. Mosebok", "2. Mosebok", "3. Mosebok", "4. Mosebok", "5. Mosebok",
    "Josva", "Domarane", "Rut", "1. Samuelsbok", "2. Samuelsbok",
    "1. Kongebok", "2. Kongebok", "1. Krønikebok", "2. Krønikebok",
    "Esra", "Nehemja", "Ester", "Job", "Salmane", "Ordtøka", "Forkynnaren",
    "Høgsongen", "Jesaja", "Jeremia", "Klagesongane", "Esekiel", "Daniel",
    "Hosea", "Joel", "Amos", "Obadja", "Jona", "Mika", "Nahum", "Habakkuk",
    "Sefanja", "Haggai", "Sakarja", "Malaki",
  ]);

  const BOOK_ALIASES = {
    "1. Mosebok": ["1. mosebok", "1 mosebok", "1 mos", "1. mos", "genesis", "gen"],
    "2. Mosebok": ["2. mosebok", "2 mosebok", "2 mos", "2. mos", "exodus", "exo"],
    "3. Mosebok": ["3. mosebok", "3 mosebok", "3 mos", "3. mos", "leviticus", "lev"],
    "4. Mosebok": ["4. mosebok", "4 mosebok", "4 mos", "4. mos", "numbers", "num"],
    "5. Mosebok": ["5. mosebok", "5 mosebok", "5 mos", "5. mos", "deuteronomy", "deut"],
    "Josva": ["josva", "joshua", "jos"],
    "Domarane": ["domarane", "dommerne", "judges", "dom"],
    "Rut": ["rut", "ruth"],
    "1. Samuelsbok": ["1. samuelsbok", "1 samuelsbok", "1 sam", "1. sam", "1 samuel"],
    "2. Samuelsbok": ["2. samuelsbok", "2 samuelsbok", "2 sam", "2. sam", "2 samuel"],
    "1. Kongebok": ["1. kongebok", "1 kongebok", "1 kong", "1. kong", "1 kings"],
    "2. Kongebok": ["2. kongebok", "2 kongebok", "2 kong", "2. kong", "2 kings"],
    "1. Krønikebok": ["1. krønikebok", "1 krønikebok", "1 krøn", "1 chronicles"],
    "2. Krønikebok": ["2. krønikebok", "2 krønikebok", "2 krøn", "2 chronicles"],
    "Esra": ["esra", "ezra"],
    "Nehemja": ["nehemja", "nehemiah", "neh"],
    "Ester": ["ester", "esther"],
    "Job": ["job"],
    "Salmane": ["salmane", "salm", "salme", "psalm", "psalms", "sal"],
    "Ordtøka": ["ordtøka", "ordtakene", "proverbs", "ordt"],
    "Forkynnaren": ["forkynnaren", "ecclesiastes", "fork"],
    "Høgsongen": ["høgsongen", "høysangen", "song of songs"],
    "Jesaja": ["jesaja", "isaiah", "jes"],
    "Jeremia": ["jeremia", "jeremiah", "jer"],
    "Klagesongane": ["klagesongane", "lamentations"],
    "Esekiel": ["esekiel", "ezekiel", "esek"],
    "Daniel": ["daniel", "dan"],
    "Hosea": ["hosea", "hos"],
    "Joel": ["joel"],
    "Amos": ["amos"],
    "Obadja": ["obadja", "obadiah"],
    "Jona": ["jona", "jonah"],
    "Mika": ["mika", "micah"],
    "Nahum": ["nahum"],
    "Habakkuk": ["habakkuk", "hab"],
    "Sefanja": ["sefanja", "zephaniah"],
    "Haggai": ["haggai"],
    "Sakarja": ["sakarja", "zechariah", "sak"],
    "Malaki": ["malaki", "malachi"],
    "Matteus": ["matteus", "matthew", "matt", "mat"],
    "Markus": ["markus", "mark", "mrk"],
    "Lukas": ["lukas", "luke", "luk", "lk"],
    "Johannes": ["johannes", "john", "joh"],
    "Apostelgjerningane": ["apostelgjerningane", "apostlenes gjerninger", "acts", "apg"],
    "Romarane": ["romarane", "romerne", "romans", "rom"],
    "1. Korintarane": ["1. korintarane", "1 korintarane", "1 kor", "1. kor", "1 corinthians"],
    "2. Korintarane": ["2. korintarane", "2 korintarane", "2 kor", "2. kor", "2 corinthians"],
    "Galatarane": ["galatarane", "galaterne", "galatians", "gal"],
    "Efesarane": ["efesarane", "efeserne", "ephesians", "ef"],
    "Filipparane": ["filipparane", "filipperne", "philippians", "fil"],
    "Kolossarane": ["kolossarane", "kolosserne", "colossians", "kol"],
    "1. Tessalonikarane": ["1. tessalonikarane", "1 tessalonikarane", "1 tess", "1 thessalonians"],
    "2. Tessalonikarane": ["2. tessalonikarane", "2 tessalonikarane", "2 tess", "2 thessalonians"],
    "1. Timoteus": ["1. timoteus", "1 timoteus", "1 tim", "1 timothy"],
    "2. Timoteus": ["2. timoteus", "2 timoteus", "2 tim", "2 timothy"],
    "Titus": ["titus"],
    "Filemon": ["filemon", "philemon"],
    "Hebrearane": ["hebrearane", "hebreerne", "hebrews", "heb"],
    "Jakob": ["jakob", "james", "jak"],
    "1. Peter": ["1. peter", "1 peter", "1 pet"],
    "2. Peter": ["2. peter", "2 peter", "2 pet"],
    "1. Johannes": ["1. johannes", "1 johannes", "1 joh", "1 john"],
    "2. Johannes": ["2. johannes", "2 johannes", "2 joh", "2 john"],
    "3. Johannes": ["3. johannes", "3 johannes", "3 joh", "3 john"],
    "Judas": ["judas", "jude"],
    "Openberringa": ["openberringa", "åpenbaringen", "revelation", "openb"],
  };

  const COMMENTARY_BY_CATALOG = {
    "lib-matthew-henry": "matthew-henry",
    "lib-jamieson-fausset-brown": "jamieson-fausset-brown",
    "lib-john-gill": "john-gill",
    "lib-john-calvin": "john-calvin",
    "lib-keil-delitzsch": "keil-delitzsch",
  };

  const SEFARIA_CATALOG = {
    "lib-sefaria-tanakh": "commentary",
    "lib-mishnah": "Mishnah",
    "lib-talmud": "Talmud",
  };

  const PREFERRED_COMMENTATORS = ["Rashi", "Rashbam", "Ramban", "Sforno", "Radak", "Ibn Ezra", "Onkelos"];
  const OPEN_LICENSES = new Set(["public domain", "cc0", "cc-by", "cc-by-sa", "pd"]);
  const chapterCache = new Map();

  const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const parseVerses = (raw) => {
    const text = String(raw || "").trim();
    if (!text) return null;
    const verses = new Set();
    text.split(/[,;]/).forEach((part) => {
      const piece = part.trim();
      const range = piece.match(/^(\d+)\s*[-–]\s*(\d+)$/);
      if (range) {
        let start = Number(range[1]);
        let end = Number(range[2]);
        if (start > end) [start, end] = [end, start];
        for (let verse = start; verse <= end && verse <= 200; verse += 1) verses.add(verse);
        return;
      }
      const single = Number(piece);
      if (single) verses.add(single);
    });
    return verses.size ? verses : null;
  };

  const passageOf = (text) => {
    const chapter = Number(String(text?.chapter || "").trim());
    if (!text?.book || !chapter) return null;
    const verses = parseVerses(text.verses);
    const list = verses ? [...verses].sort((a, b) => a - b) : [];
    return {
      book: text.book,
      chapter,
      verses,
      firstVerse: list[0] || 1,
      lastVerse: list[list.length - 1] || null,
      label: `${text.book} ${chapter}${text.verses ? `,${text.verses}` : ""}`,
    };
  };

  const mentionsPassage = (blob, passage) => {
    if (!passage) return false;
    const hay = String(blob || "").toLowerCase();
    const aliases = BOOK_ALIASES[passage.book] || [passage.book.toLowerCase()];
    return aliases.some((alias) => {
      const pattern = new RegExp(`(?:^|[^a-zæøå0-9])${escapeRegExp(alias)}\\.?\\s*${passage.chapter}(?!\\d)`, "i");
      return pattern.test(hay);
    });
  };

  const excerptMatches = (excerpt, passage) => {
    if (!passage || !excerpt?.ref) return false;
    const parsed = parseLooseRef(excerpt.ref);
    if (!parsed || parsed.book !== passage.book || parsed.chapter !== passage.chapter) return false;
    if (!passage.verses || !parsed.verses) return true;
    return [...parsed.verses].some((verse) => passage.verses.has(verse));
  };

  const parseLooseRef = (raw) => {
    const value = String(raw || "").trim().toLowerCase();
    if (!value) return null;
    const books = Object.keys(BOOK_ALIASES).sort((a, b) => {
      const longest = (book) => Math.max(...BOOK_ALIASES[book].map((alias) => alias.length));
      return longest(b) - longest(a);
    });
    for (const book of books) {
      const aliases = [...BOOK_ALIASES[book]].sort((a, b) => b.length - a.length);
      for (const alias of aliases) {
        const pattern = new RegExp(`^${escapeRegExp(alias)}\\.?\\s*(\\d+)(?:\\s*[,:.]\\s*([0-9,\\-–\\s]+))?`, "i");
        const match = value.match(pattern);
        if (match) {
          return { book, chapter: Number(match[1]), verses: parseVerses(match[2] || "") };
        }
      }
    }
    return null;
  };

  const plainText = (value) => String(value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

  const clipText = (value, limit = 820) => {
    const text = plainText(value);
    if (text.length <= limit) return { preview: text, full: text, clipped: false };
    let cut = text.slice(0, limit);
    const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
    if (stop > limit * 0.55) cut = cut.slice(0, stop + 1);
    return { preview: cut.trim(), full: text, clipped: true };
  };

  const licenseOk = (license) => {
    if (Array.isArray(license)) return license.length > 0 && license.every((item) => licenseOk(item));
    if (!license) return false;
    return OPEN_LICENSES.has(String(license).trim().toLowerCase());
  };

  const commentaryIdOf = (source) => source?.commentaryId || COMMENTARY_BY_CATALOG[source?.catalogId] || "";

  const sefariaRoleOf = (source) => {
    if (SEFARIA_CATALOG[source?.catalogId]) return SEFARIA_CATALOG[source.catalogId];
    const url = String(source?.url || "");
    if (/sefaria\.org/i.test(url) && /tanakh/i.test(`${source?.title || ""} ${url}`)) return "commentary";
    if (/sefaria\.org/i.test(url) && /mishnah/i.test(`${source?.title || ""} ${url}`)) return "Mishnah";
    if (/sefaria\.org/i.test(url) && /talmud/i.test(`${source?.title || ""} ${url}`)) return "Talmud";
    return "";
  };

  const passageUrl = (source, passage) => {
    if (!passage) return source?.url || "";
    const catalogId = source?.catalogId || "";
    const url = String(source?.url || "");
    const verse = passage.firstVerse || 1;
    if (catalogId === "lib-blue-letter-bible" || /blueletterbible\.org/i.test(url)) {
      const code = BLB_BOOKS[passage.book];
      return code ? `https://www.blueletterbible.org/kjv/${code}/${passage.chapter}/${verse}/` : url;
    }
    if (catalogId === "lib-stepbible" || /stepbible\.org/i.test(url)) {
      const book = EN_BOOKS[passage.book];
      return book ? `https://www.stepbible.org/?q=reference=${encodeURIComponent(`${book}.${passage.chapter}.${verse}`)}` : url;
    }
    if (sefariaRoleOf(source) || /sefaria\.org/i.test(url)) {
      const book = SEFARIA_BOOKS[passage.book];
      if (book && OT_BOOKS.has(passage.book)) {
        return `https://www.sefaria.org/${book.replace(/ /g, "_")}.${passage.chapter}.${verse}`;
      }
    }
    const commentarySlug = BIBLEHUB_COMMENTARY[commentaryIdOf(source)];
    if (commentarySlug) {
      const book = biblehubBook(passage.book);
      return book ? `https://biblehub.com/commentaries/${commentarySlug}/${book}/${passage.chapter}.htm` : url;
    }
    if (catalogId === "lib-bibel-2011-nn" || /bibel\.no/i.test(url)) {
      const code = BOOK_CODES[passage.book];
      return code ? `https://bibel.no/nettbibelen/les/nn-2011/${code}/${code}.${passage.chapter}` : url;
    }
    return url;
  };

  const fetchJson = async (url) => {
    const response = await fetch(url);
    if (!response.ok) {
      const error = new Error(`HTTP ${response.status}`);
      error.status = response.status;
      throw error;
    }
    return response.json();
  };

  const loadCommentaryChapter = async (commentaryId, bookCode, chapter) => {
    const key = `${commentaryId}:${bookCode}:${chapter}`;
    if (!chapterCache.has(key)) {
      chapterCache.set(key, fetchJson(`https://bible.helloao.org/api/c/${commentaryId}/${bookCode}/${chapter}.simple.json`));
    }
    try {
      return await chapterCache.get(key);
    } catch (error) {
      chapterCache.delete(key);
      throw error;
    }
  };

  const rangesForChapter = (content) => {
    const verses = (content || [])
      .filter((item) => item?.type === "verse" && Number(item.number))
      .map((item) => ({ number: Number(item.number), text: item.text || "" }))
      .sort((a, b) => a.number - b.number);
    return verses.map((item, index) => ({
      start: item.number,
      end: (verses[index + 1]?.number || item.number + 1) - 1,
      text: item.text,
    }));
  };

  const overlaps = (range, passage) => {
    if (!passage.verses) return true;
    for (let verse = range.start; verse <= range.end; verse += 1) {
      if (passage.verses.has(verse)) return true;
    }
    return false;
  };

  const commentaryCards = async (source, passage) => {
    const commentaryId = commentaryIdOf(source);
    const bookCode = BOOK_CODES[passage.book];
    if (!commentaryId || !bookCode) return [];
    if (commentaryId === "keil-delitzsch" && !OT_BOOKS.has(passage.book)) {
      return [{
        id: `${source.id}-scope`,
        sourceId: source.id,
        kind: "notice",
        title: source.title,
        meta: source.author || "Kommentar",
        body: "Denne kommentaren dekkjer Det gamle testamentet. For denne teksten må du bruke ein annan kommentar.",
        url: source.url || "",
      }];
    }
    try {
      const data = await loadCommentaryChapter(commentaryId, bookCode, passage.chapter);
      const ranges = rangesForChapter(data?.chapter?.content).filter((range) => overlaps(range, passage));
      if (!ranges.length) {
        return [{
          id: `${source.id}-empty`,
          sourceId: source.id,
          kind: "notice",
          title: source.title,
          meta: source.author || "Kommentar",
          body: "Kommentaren har ikkje eit eige avsnitt for akkurat desse versa.",
          url: source.url || "",
        }];
      }
      return ranges.slice(0, 20).map((range) => {
        const clipped = clipText(range.text);
        const verseLabel = range.start === range.end ? `${range.start}` : `${range.start}–${range.end}`;
        return {
          id: `${source.id}-${range.start}`,
          sourceId: source.id,
          kind: "commentary",
          title: source.title,
          meta: `${source.author || "Kommentar"} · ${passage.book} ${passage.chapter},${verseLabel}`,
          body: clipped.preview,
          full: clipped.full,
          clipped: clipped.clipped,
          credit: "Engelsk kommentar i offentleg eige. Henta for den valde teksten.",
          url: source.url || "",
          saveBody: clipped.preview,
          saveRef: passage.label,
        };
      });
    } catch (error) {
      const missing = error.status === 404;
      return [{
        id: `${source.id}-error`,
        sourceId: source.id,
        kind: "notice",
        title: source.title,
        meta: source.author || "Kommentar",
        body: missing
          ? "Kommentaren har ikkje dette kapitlet."
          : "Kommentaren kunne ikkje hentast no. Prøv igjen, eller opne kjelda.",
        url: source.url || "",
      }];
    }
  };

  const commentatorName = (link) => {
    const title = link?.collectiveTitle;
    if (title && typeof title === "object") return title.en || title.he || "";
    return link?.index_title || "";
  };

  const sefariaCards = async (source, passage, role) => {
    if (!OT_BOOKS.has(passage.book)) {
      return [{
        id: `${source.id}-nt`,
        sourceId: source.id,
        kind: "notice",
        title: source.title,
        meta: "Sefaria",
        body: "Sefaria har jødiske kommentarar og tekstar til Det gamle testamentet. For denne teksten kan du opne kjelda, men appen hentar ikkje avsnitt herifrå.",
        url: source.url || "",
      }];
    }
    const book = SEFARIA_BOOKS[passage.book];
    const verses = passage.verses ? [...passage.verses].sort((a, b) => a - b).slice(0, 3) : [passage.firstVerse];
    const links = [];
    for (const verse of verses) {
      const ref = `${book.replace(/ /g, "_")}.${passage.chapter}.${verse}`;
      try {
        const batch = await fetchJson(`https://www.sefaria.org/api/links/${encodeURIComponent(ref)}`);
        if (Array.isArray(batch)) links.push(...batch.map((item) => ({ ...item, anchorVerse: item.anchorVerse || verse })));
      } catch {
        // Keep going so one failed verse does not hide the others.
      }
    }
    if (!links.length) {
      return [{
        id: `${source.id}-sefaria-empty`,
        sourceId: source.id,
        kind: "notice",
        title: source.title,
        meta: "Sefaria",
        body: "Sefaria svara ikkje med avsnitt for denne staden. Opne kjelda og les der.",
        url: passageUrl(source, passage),
      }];
    }

    if (role === "commentary") {
      const chosen = [];
      const seen = new Set();
      const ranked = links
        .filter((link) => link.category === "Commentary" && link.sourceHasEn && licenseOk(link.license) && plainText(Array.isArray(link.text) ? link.text.join(" ") : link.text))
        .sort((a, b) => {
          const rank = (link) => {
            const index = PREFERRED_COMMENTATORS.indexOf(commentatorName(link));
            return index === -1 ? 50 : index;
          };
          return rank(a) - rank(b);
        });
      ranked.forEach((link) => {
        const name = commentatorName(link) || link.sourceRef;
        if (seen.has(name) || chosen.length >= 5) return;
        seen.add(name);
        chosen.push(link);
      });
      if (!chosen.length) {
        return [{
          id: `${source.id}-sefaria-license`,
          sourceId: source.id,
          kind: "notice",
          title: source.title,
          meta: "Sefaria",
          body: "Det finst kommentarar til staden, men dei kan ikkje visast her. Opne Sefaria og les dei der.",
          url: passageUrl(source, passage),
        }];
      }
      const cards = chosen.map((link) => {
        const clipped = clipText(Array.isArray(link.text) ? link.text.join(" ") : link.text, 640);
        const name = commentatorName(link) || "Kommentar";
        return {
          id: `${source.id}-${link.sourceRef}`,
          sourceId: source.id,
          kind: "commentary",
          title: name,
          meta: `${source.title} · ${link.sourceRef || passage.label}`,
          body: clipped.preview,
          full: clipped.full,
          clipped: clipped.clipped,
          credit: `${link.versionTitle || "Sefaria"} · ${link.license}`,
          url: `https://www.sefaria.org/${encodeURIComponent(String(link.sourceRef || "").replace(/ /g, "_"))}`,
          saveBody: clipped.preview,
          saveRef: passage.label,
        };
      });
      if (passage.verses && passage.verses.size > 3) {
        cards.push({
          id: `${source.id}-more-verses`,
          sourceId: source.id,
          kind: "notice",
          title: source.title,
          meta: "Sefaria",
          body: "Kommentarane over gjeld dei første versa i utvalet. Opne Sefaria for resten av staden.",
          url: passageUrl(source, passage),
        });
      }
      return cards;
    }

    const related = links
      .filter((link) => link.category === role && licenseOk(link.license) && plainText(Array.isArray(link.text) ? link.text.join(" ") : link.text))
      .slice(0, 3);
    if (!related.length) {
      return [{
        id: `${source.id}-related-empty`,
        sourceId: source.id,
        kind: "notice",
        title: source.title,
        meta: role === "Mishnah" ? "Misjna" : "Talmud",
        body: "Sefaria knytte ikkje eit ope avsnitt frå denne kjelda til den valde staden. Opne kjelda og søk der.",
        url: passageUrl(source, passage),
      }];
    }
    return related.map((link) => {
      const clipped = clipText(Array.isArray(link.text) ? link.text.join(" ") : link.text, 640);
      return {
        id: `${source.id}-${link.sourceRef}`,
        sourceId: source.id,
        kind: "commentary",
        title: link.sourceRef || source.title,
        meta: `${source.title} · knytt til ${passage.label}`,
        body: clipped.preview,
        full: clipped.full,
        clipped: clipped.clipped,
        credit: `${link.versionTitle || "Sefaria"} · ${link.license}`,
        url: `https://www.sefaria.org/${encodeURIComponent(String(link.sourceRef || "").replace(/ /g, "_"))}`,
        saveBody: clipped.preview,
        saveRef: passage.label,
      };
    });
  };

  const localCards = (text, sources, notes) => {
    const passage = passageOf(text);
    const cards = [];
    notes.filter((note) => (note.textIds || []).includes(text.id)).forEach((note) => {
      const linked = (note.sourceIds || [])
        .map((id) => sources.find((source) => source.id === id))
        .filter(Boolean);
      cards.push({
        id: `note-${note.id}`,
        sourceId: linked[0]?.id || "",
        noteId: note.id,
        kind: "note",
        title: note.title || "Forskingsnotat",
        meta: linked.length ? `Notat knytt til ${linked.map((source) => source.title).join(", ")}` : "Notat knytt til teksten",
        body: note.body || "",
        full: note.body || "",
        clipped: false,
        url: "",
      });
    });

    sources.forEach((source) => {
      (source.excerpts || []).filter((excerpt) => excerptMatches(excerpt, passage)).forEach((excerpt) => {
        cards.push({
          id: `excerpt-${excerpt.id}`,
          sourceId: source.id,
          kind: "excerpt",
          title: source.title,
          meta: `${source.author || "Kjelde"} · ${excerpt.ref}`,
          body: excerpt.body || "",
          full: excerpt.body || "",
          clipped: false,
          url: passageUrl(source, passage),
        });
      });
      const catalog = (window.BIBELVERKSTAD_LIBRARY || []).find((item) => item.id === source.catalogId);
      const blob = `${source.title} ${source.citation} ${source.notes} ${source.use || ""} ${catalog?.use || ""} ${catalog?.notes || ""}`;
      const already = (source.excerpts || []).some((excerpt) => excerptMatches(excerpt, passage));
      if (!already && mentionsPassage(blob, passage) && source.notes) {
        cards.push({
          id: `source-note-${source.id}`,
          sourceId: source.id,
          kind: "source-note",
          title: source.title,
          meta: `${source.author || "Kjelde"} · merknad som nemner staden`,
          body: source.notes,
          full: source.notes,
          clipped: false,
          url: passageUrl(source, passage),
        });
      }
    });
    return cards;
  };

  const fetchCards = async (text, sources) => {
    const passage = passageOf(text);
    if (!passage) return { cards: [], links: [] };
    const cards = [];
    const readableIds = new Set();
    for (const source of sources) {
      if (commentaryIdOf(source)) {
        readableIds.add(source.id);
        cards.push(...await commentaryCards(source, passage));
      } else if (sefariaRoleOf(source)) {
        readableIds.add(source.id);
        cards.push(...await sefariaCards(source, passage, sefariaRoleOf(source)));
      }
    }
    const links = sources
      .filter((source) => !readableIds.has(source.id))
      .map((source) => ({
        sourceId: source.id,
        title: source.title || "Kjelde",
        url: passageUrl(source, passage) || source.url || "",
        passageSpecific: Boolean(passageUrl(source, passage) && passageUrl(source, passage) !== source.url),
      }));
    return { cards, links };
  };

  window.BibelverkstadReadings = {
    passageOf,
    localCards,
    fetchCards,
    passageUrl,
    commentaryIdOf,
    clipText,
  };
})();
