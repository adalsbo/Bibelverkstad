(() => {
  const STORAGE_KEY = "bibelverkstad.v1";

  const BOOKS = [
    "1. Mosebok", "2. Mosebok", "3. Mosebok", "4. Mosebok", "5. Mosebok",
    "Josva", "Domarane", "Rut", "1. Samuelsbok", "2. Samuelsbok",
    "1. Kongebok", "2. Kongebok", "1. Krønikebok", "2. Krønikebok",
    "Esra", "Nehemja", "Ester", "Job", "Salmane", "Ordtøka", "Forkynnaren",
    "Høgsongen", "Jesaja", "Jeremia", "Klagesongane", "Esekiel", "Daniel",
    "Hosea", "Joel", "Amos", "Obadja", "Jona", "Mika", "Nahum", "Habakkuk",
    "Sefanja", "Haggai", "Sakarja", "Malaki", "Matteus", "Markus", "Lukas",
    "Johannes", "Apostelgjerningane", "Romarane", "1. Korintarane",
    "2. Korintarane", "Galatarane", "Efesarane", "Filipparane", "Kolossarane",
    "1. Tessalonikarane", "2. Tessalonikarane", "1. Timoteus", "2. Timoteus",
    "Titus", "Filemon", "Hebrearane", "Jakob", "1. Peter", "2. Peter",
    "1. Johannes", "2. Johannes", "3. Johannes", "Judas", "Openberringa",
  ];

  const DEFAULT_BIBLE_ID = "nn-2011";
  const DEFAULT_TRANSLATION = "Bibel 2011 Nynorsk";
  const NT_BOOKS = new Set([
    "Matteus", "Markus", "Lukas", "Johannes", "Apostelgjerningane", "Romarane",
    "1. Korintarane", "2. Korintarane", "Galatarane", "Efesarane", "Filipparane",
    "Kolossarane", "1. Tessalonikarane", "2. Tessalonikarane", "1. Timoteus",
    "2. Timoteus", "Titus", "Filemon", "Hebrearane", "Jakob", "1. Peter", "2. Peter",
    "1. Johannes", "2. Johannes", "3. Johannes", "Judas", "Openberringa",
  ]);
  const EN_BOOKS = {
    "1. Mosebok": "Genesis", "2. Mosebok": "Exodus", "3. Mosebok": "Leviticus",
    "4. Mosebok": "Numbers", "5. Mosebok": "Deuteronomy", "Josva": "Joshua",
    "Domarane": "Judges", "Rut": "Ruth", "1. Samuelsbok": "1 Samuel", "2. Samuelsbok": "2 Samuel",
    "1. Kongebok": "1 Kings", "2. Kongebok": "2 Kings", "1. Krønikebok": "1 Chronicles",
    "2. Krønikebok": "2 Chronicles", "Esra": "Ezra", "Nehemja": "Nehemiah", "Ester": "Esther",
    "Job": "Job", "Salmane": "Psalm", "Ordtøka": "Proverbs", "Forkynnaren": "Ecclesiastes",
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
  const bibelNo = (id, name, credit) => ({ id, name, group: "Norsk", source: "bibelno", slug: id, credit });
  const gateway = (id, name, group, ntOnly = false) => ({
    id, name, group, source: "biblegateway", version: id, ntOnly,
    credit: `Tekst frå ${name} på Bible Gateway.`,
  });
  const BIBLES = [
    bibelNo("nn-2011", "Bibel 2011 Nynorsk", "Bibeltekst er frå Bibel 2011 © Det Norske Bibelselskap."),
    bibelNo("nb-2011", "Bibel 2011 Bokmål", "Bibeltekst er frå Bibel 2011 © Det Norske Bibelselskap."),
    bibelNo("nn-2024", "Bibel 2024 Nynorsk", "Bibeltekst er frå Bibel 2024 © Det Norske Bibelselskap."),
    bibelNo("nb-2024", "Bibel 2024 Bokmål", "Bibeltekst er frå Bibel 2024 © Det Norske Bibelselskap."),
    bibelNo("nn-1978", "NO78/85 Nynorsk", "Bibeltekst er frå NO78/85 © Det Norske Bibelselskap."),
    bibelNo("nb-1978", "NO78/85 Bokmål", "Bibeltekst er frå NO78/85 © Det Norske Bibelselskap."),
    bibelNo("nn-1938", "Bibelen 1938 Nynorsk", "Bibelen 1938 nynorsk, Det Norske Bibelselskap."),
    bibelNo("nb-1930", "Bibelen 1930 Bokmål", "Bibelen 1930 bokmål, Det Norske Bibelselskap."),
    gateway("LB", "En Levende Bok (berre NT)", "Norsk", true),
    gateway("KJ21", "21st Century King James Version (KJ21)", "Engelsk"),
    gateway("ASV", "American Standard Version (ASV)", "Engelsk"),
    gateway("AMP", "Amplified Bible (AMP)", "Engelsk"),
    gateway("AMPC", "Amplified Bible, Classic Edition (AMPC)", "Engelsk"),
    gateway("BRG", "BRG Bible (BRG)", "Engelsk"),
    gateway("CSB", "Christian Standard Bible (CSB)", "Engelsk"),
    gateway("CSBA", "Christian Standard Bible Anglicised (CSBA)", "Engelsk"),
    gateway("CEB", "Common English Bible (CEB)", "Engelsk"),
    gateway("CJB", "Complete Jewish Bible (CJB)", "Engelsk"),
    gateway("CEV", "Contemporary English Version (CEV)", "Engelsk"),
    gateway("DARBY", "Darby Translation (DARBY)", "Engelsk"),
    gateway("DLNT", "Disciples' Literal New Testament (DLNT, berre NT)", "Engelsk", true),
    gateway("DRA", "Douay-Rheims 1899 American Edition (DRA)", "Engelsk"),
    gateway("ERV", "Easy-to-Read Version (ERV)", "Engelsk"),
    gateway("EASY", "EasyEnglish Bible (EASY)", "Engelsk"),
    gateway("EHV", "Evangelical Heritage Version (EHV)", "Engelsk"),
    gateway("ESV", "English Standard Version (ESV)", "Engelsk"),
    gateway("ESVUK", "English Standard Version Anglicised (ESVUK)", "Engelsk"),
    gateway("EXB", "Expanded Bible (EXB)", "Engelsk"),
    gateway("GNV", "1599 Geneva Bible (GNV)", "Engelsk"),
    gateway("GW", "GOD'S WORD Translation (GW)", "Engelsk"),
    gateway("GNT", "Good News Translation (GNT)", "Engelsk"),
    gateway("HCSB", "Holman Christian Standard Bible (HCSB)", "Engelsk"),
    gateway("ICB", "International Children's Bible (ICB)", "Engelsk"),
    gateway("ISV", "International Standard Version (ISV)", "Engelsk"),
    gateway("PHILLIPS", "J.B. Phillips New Testament (PHILLIPS, berre NT)", "Engelsk", true),
    gateway("JUB", "Jubilee Bible 2000 (JUB)", "Engelsk"),
    gateway("KJV", "King James Version (KJV)", "Engelsk"),
    gateway("AKJV", "Authorized King James Version (AKJV)", "Engelsk"),
    gateway("LSB", "Legacy Standard Bible (LSB)", "Engelsk"),
    gateway("LEB", "Lexham English Bible (LEB)", "Engelsk"),
    gateway("TLB", "Living Bible (TLB)", "Engelsk"),
    gateway("MSG", "The Message (MSG)", "Engelsk"),
    gateway("MEV", "Modern English Version (MEV)", "Engelsk"),
    gateway("MOUNCE", "Mounce Reverse Interlinear New Testament (MOUNCE, berre NT)", "Engelsk", true),
    gateway("NOG", "Names of God Bible (NOG)", "Engelsk"),
    gateway("NABRE", "New American Bible Revised Edition (NABRE)", "Engelsk"),
    gateway("NASB", "New American Standard Bible (NASB)", "Engelsk"),
    gateway("NASB1995", "New American Standard Bible 1995 (NASB1995)", "Engelsk"),
    gateway("NCB", "New Catholic Bible (NCB)", "Engelsk"),
    gateway("NCV", "New Century Version (NCV)", "Engelsk"),
    gateway("NET", "New English Translation (NET)", "Engelsk"),
    gateway("NIRV", "New International Reader's Version (NIRV)", "Engelsk"),
    gateway("NIV", "New International Version (NIV)", "Engelsk"),
    gateway("NIVUK", "New International Version UK (NIVUK)", "Engelsk"),
    gateway("NKJV", "New King James Version (NKJV)", "Engelsk"),
    gateway("NLV", "New Life Version (NLV)", "Engelsk"),
    gateway("NLT", "New Living Translation (NLT)", "Engelsk"),
    gateway("NMB", "New Matthew Bible (NMB, berre NT)", "Engelsk", true),
    gateway("NRSVA", "New Revised Standard Version Anglicised (NRSVA)", "Engelsk"),
    gateway("NRSVACE", "New Revised Standard Version Anglicised Catholic Edition (NRSVACE)", "Engelsk"),
    gateway("NRSVCE", "New Revised Standard Version Catholic Edition (NRSVCE)", "Engelsk"),
    gateway("NRSVUE", "New Revised Standard Version Updated Edition (NRSVUE)", "Engelsk"),
    gateway("NTFE", "New Testament for Everyone (NTFE, berre NT)", "Engelsk", true),
    gateway("OJB", "Orthodox Jewish Bible (OJB)", "Engelsk"),
    gateway("RGT", "Revised Geneva Translation (RGT)", "Engelsk"),
    gateway("RSV", "Revised Standard Version (RSV)", "Engelsk"),
    gateway("RSVCE", "Revised Standard Version Catholic Edition (RSVCE)", "Engelsk"),
    gateway("TLV", "Tree of Life Version (TLV)", "Engelsk"),
    gateway("VOICE", "The Voice (VOICE)", "Engelsk"),
    gateway("WEB", "World English Bible (WEB)", "Engelsk"),
    gateway("WE", "Worldwide English New Testament (WE, berre NT)", "Engelsk", true),
    gateway("WYC", "Wycliffe Bible (WYC)", "Engelsk"),
    gateway("YLT", "Young's Literal Translation (YLT)", "Engelsk"),
    { id: "parafrase", name: "Arbeidsparafrase", group: "Anna", source: "none", credit: "Eigen arbeidsparafrase." },
  ];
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

  const NOTE_KINDS = [
    ["historisk", "Historisk"],
    ["kulturell", "Kulturell"],
    ["litteraer", "Litterær"],
    ["sprak", "Språk"],
    ["teologisk", "Teologisk"],
    ["anna", "Anna"],
  ];

  const SOURCE_KINDS = [
    ["primaer", "Primærkjelde"],
    ["kommentar", "Kommentar"],
    ["historie", "Historieverk"],
    ["artikkel", "Artikkel"],
    ["anna", "Anna"],
  ];
  const LIBRARY = window.BIBELVERKSTAD_LIBRARY || [];
  const LIBRARY_GROUPS = ["Bibeltekst", "Kommentarar", "Grunnspråk og handskrift", "Jødisk bakgrunn", "Samtidshistorie", "Tidleg kyrkje", "Oppslagsverk"];
  const READINGS = window.BibelverkstadReadings;

  const uid = () => crypto.randomUUID();
  const now = () => new Date().toISOString();

  const seed = () => {
    const textId = uid();
    const sourceId = uid();
    const noteId = uid();
    const sessionId = uid();
    return {
      texts: [
        {
          id: textId,
          book: "Lukas",
          chapter: "10",
          verses: "25-37",
          translation: "Arbeidsparafrase",
          body:
            "Ein lovkunnig spør kva han skal gjere for å arve evig liv, og Jesus viser han til bodet om å elske Gud og nesten. Då han spør kven nesten er, fortel Jesus om ein mann som blir overfallen på vegen og ligg hjelpelaus. Ein prest og ein levitt går forbi. Ein samaritan steller såra, tek han med til eit herberge og betaler for vidare omsorg. Jesus spør kven som viste seg som nesten, og seier: Gå du og gjer like eins.",
          observations:
            "Samtalen startar med eit spørsmål om evig liv og endar med eit spørsmål om kven som handla som nesten.\nPresten og levitten går forbi; samaritanen, som høyraren neppe venta hjelp frå, stoggar.\nOmsuta er konkret: sår, dyr, herberge, pengar og oppfølging.",
          questions:
            "Kvifor vel Jesus ein samaritan som førebilete?\nKva seier vegen mellom Jerusalem og Jeriko om risiko og ansvar?\nKorleis kan teksten utfordre både religiøs plikt og fiendebilete?",
          keywords: "neste, miskunn, samaritan, lov, handling",
          createdAt: now(),
          updatedAt: now(),
        },
      ],
      sources: [
        {
          id: sourceId,
          title: "Historisk bakgrunn for samaritanane i Det nye testamentet",
          author: "Legg inn forfattar",
          kind: "historie",
          year: "",
          citation: "Noter kapittel og sider når du har kjelda framfor deg.",
          url: "",
          notes:
            "Bruk kjelda til å skilje mellom seinare kyrkjeleg tolking og det ein første tilhøyrar kunne vite om forholdet mellom jødar og samaritanar.",
          reliability: "maa-sjekkast",
        },
      ],
      notes: [
        {
          id: noteId,
          title: "Samaritanar, tempel og naboskap",
          kind: "historisk",
          body:
            "I det første hundreåret var forholdet mellom jødar og samaritanar prega av lang historie, ulike heilagdomar og gjensidig mistillit. Når Jesus gjer ein samaritan til den som faktisk viser miskunn, bryt forteljinga med venta roller. Vegen ned frå Jerusalem mot Jeriko var kjend som utsett for overfall, noko som gjer valet om å stogge både konkret og farleg.",
          textIds: [textId],
          sourceIds: [sourceId],
          tags: "samaritan, Jeriko, nestekjærleik",
          createdAt: now(),
          updatedAt: now(),
        },
      ],
      sessions: [
        {
          id: sessionId,
          title: "Kven er nesten min?",
          audience: "Ungdom eller vaksengruppe",
          durationMin: 45,
          theme: "Nestekjærleik som handling, ikkje berre definisjon",
          textIds: [textId],
          noteIds: [noteId],
          goals:
            "Deltakarane kan gjenfortelje hovudrørsla i teksten.\nDei kan peike på korleis Jesus snur spørsmålet frå «kven er nesten?» til «kven handla som nesten?».\nDei kan nemne eitt konkret uttrykk for miskunn i eiga kvardag.",
          opening:
            "Start med spørsmålet: Når er det lettast å gå forbi eit menneske som treng hjelp? Lat 2–3 svar kome utan å rette dei.",
          textWork:
            "Les teksten høgt to gonger. Første gong: lytt etter roller. Andre gong: merk kva samaritanen faktisk gjer, steg for steg. Teikn vegen og personane på tavla.",
          discussion:
            "Kvifor trur de presten og levitten gjekk forbi?\nKva kostar det samaritanen å stogge?\nKven blir «nesten» i dykkar miljø utan at de først tenkjer på dei slik?",
          application:
            "Kvar og ein skriv éi handling som er liten nok til å gjerast denne veka, og konkret nok til at nokon andre merkar henne.",
          closing:
            "Les siste setninga saman. Be ei kort bøn om mot til å stogge, ikkje berre til å meine rett.",
          questions:
            "Kva spørsmål stilte den lovkunnige først?\nKven viste seg som nesten, og korleis veit vi det?\nKva ville det koste oss å følgje opp, slik samaritanen gjorde ved herberget?",
          materials: "Utskriven tekst eller arbeidsparafrase, tavle, lappar til ei handling.",
          leaderNotes:
            "Hald det historiske kort: nok til at fiendebiletet blir forståeleg, ikkje så langt at forteljinga druknar. Unngå å gjere presten og levitten til karikaturar; spør heller kva plikt eller risiko som kan ha styrt valet deira.",
          status: "utkast",
          createdAt: now(),
          updatedAt: now(),
        },
      ],
    };
  };

  const load = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return seed();
      const parsed = JSON.parse(raw);
      return {
        texts: parsed.texts || [],
        sources: parsed.sources || [],
        notes: parsed.notes || [],
        sessions: parsed.sessions || [],
      };
    } catch {
      return seed();
    }
  };

  let state = load();
  let view = "oversikt";
  let selected = { texts: state.texts[0]?.id || null, notes: state.notes[0]?.id || null, sources: state.sources[0]?.id || null, sessions: state.sessions[0]?.id || null };
  let query = "";
  let sourcePane = "bibliotek";
  let libraryFilter = "alle";
  let selectedLibrary = LIBRARY[0]?.id || null;
  let readingsToken = 0;
  let readingsRemote = { key: "", cards: [], links: [], loading: false, error: "" };
  const expandedReadings = new Set();
  const readingCardsById = new Map();
  let readingsTimer = 0;

  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  const $ = (sel, root = document) => root.querySelector(sel);
  const refOf = (text) => `${text.book} ${text.chapter},${text.verses}`.replace(/,+$/, "").trim();
  const bibleById = (id) => BIBLES.find((bible) => bible.id === id) || BIBLES.find((bible) => bible.id === DEFAULT_BIBLE_ID);
  const bibleForText = (text) => {
    if (text?.bibleId) return bibleById(text.bibleId);
    return BIBLES.find((bible) => bible.name === text?.translation) || bibleById(DEFAULT_BIBLE_ID);
  };
  const bibleUrl = (text) => {
    const bible = bibleForText(text);
    const chapter = String(text.chapter || "").trim() || "1";
    if (bible.source === "biblegateway") {
      const book = EN_BOOKS[text.book] || "Luke";
      return `https://www.biblegateway.com/passage/?search=${encodeURIComponent(`${book} ${chapter}`)}&version=${encodeURIComponent(bible.version)}`;
    }
    const slug = bible.source === "bibelno" ? bible.slug : DEFAULT_BIBLE_ID;
    const code = BOOK_CODES[text?.book];
    if (!code) return `https://bibel.no/nettbibelen/les/${slug}`;
    return `https://bibel.no/nettbibelen/les/${slug}/${code}/${code}.${encodeURIComponent(chapter)}`;
  };
  const bibleSelect = (text) => {
    const current = bibleForText(text).id;
    return ["Norsk", "Engelsk", "Anna"].map((group) => `
      <optgroup label="${group}">
        ${BIBLES.filter((bible) => bible.group === group).map((bible) => `
          <option value="${escapeAttr(bible.id)}" ${bible.id === current ? "selected" : ""}>${escapeHtml(bible.name)}</option>
        `).join("")}
      </optgroup>
    `).join("");
  };
  const safeUrl = (url) => {
    try {
      const parsed = new URL(url);
      return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "";
    } catch {
      return "";
    }
  };
  const openUrl = (url) => {
    const href = safeUrl(url);
    if (!href) {
      window.alert("Denne kjelda har inga gyldig lenkje.");
      return;
    }
    window.open(href, "_blank", "noopener");
  };
  const addLibrarySource = (id, stay = false) => {
    const item = LIBRARY.find((entry) => entry.id === id);
    if (!item) return;
    const existing = state.sources.find((source) => source.catalogId === item.id);
    if (existing) {
      selected.sources = existing.id;
      sourcePane = "mine";
      if (stay) {
        render();
        return;
      }
      setView("kjelder");
      return;
    }
    state.sources.unshift({
      id: uid(),
      catalogId: item.id,
      commentaryId: item.commentaryId || "",
      title: item.title,
      author: item.author,
      kind: item.kind,
      year: item.year,
      citation: item.citation,
      url: item.url,
      notes: item.notes,
      use: item.use || "",
      reliability: item.reliability,
      excerpts: [],
    });
    selected.sources = state.sources[0].id;
    sourcePane = "mine";
    save();
    if (stay) {
      render();
      return;
    }
    setView("kjelder");
  };
  const byId = (list, id) => list.find((item) => item.id === id);
  const kindLabel = (pairs, value) => pairs.find((pair) => pair[0] === value)?.[1] || value;

  const matches = (hay) => !query || hay.toLowerCase().includes(query.toLowerCase());

  const setView = (next) => {
    view = next;
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === view);
    });
    render();
  };

  const titles = {
    oversikt: ["Arbeidsrom", "Oversikt"],
    tekstar: ["Tekstarbeid", "Tekstar"],
    forsking: ["Historie og tolking", "Forsking"],
    kjelder: ["Dokumentasjon", "Kjelder"],
    okter: ["Formidling", "Undervisingsøkter"],
  };

  const actionsForView = () => {
    if (view === "tekstar") return `<button class="btn" data-action="new-text">Ny tekst</button>`;
    if (view === "forsking") return `<button class="btn" data-action="new-note">Nytt notat</button>`;
    if (view === "kjelder") return `<button class="btn" data-action="new-source">Ny kjelde</button>`;
    if (view === "okter") return `<button class="btn" data-action="new-session">Ny økt</button>`;
    return `
      <button class="btn-secondary" data-action="new-text">Ny tekst</button>
      <button class="btn" data-action="new-session">Ny økt</button>
    `;
  };

  const empty = (text) => `<div class="empty">${text}</div>`;

  const renderOverview = () => {
    const hits = searchHits();
    if (query) {
      return `
        <div class="panel">
          <h2>Søkjetreff</h2>
          <div class="list">
            ${hits.length ? hits.map((hit) => `
              <button class="list-card search-hit" data-open="${hit.view}" data-id="${hit.id}">
                <small>${hit.label}</small>
                <h3>${hit.title}</h3>
                <div class="muted">${hit.excerpt}</div>
              </button>
            `).join("") : empty("Ingen treff. Prøv ein annan referanse, eit tema eller eit kjeldenamn.")}
          </div>
        </div>
      `;
    }

    return `
      <div class="grid-3">
        <article class="card stat"><strong>${state.texts.length}</strong><span>tekstar i arbeid</span></article>
        <article class="card stat"><strong>${state.notes.length}</strong><span>forskingsnotat</span></article>
        <article class="card stat"><strong>${state.sessions.length}</strong><span>undervisingsøkter</span></article>
      </div>
      <div class="grid-2">
        <article class="panel stack">
          <h2>Føreslegen gong</h2>
          <p class="muted">Gå frå tekstobservasjon til historisk prøving, og deretter til ei økt som kan gjennomførast.</p>
          <ol>
            <li>Vel bibel, opne teksten, lim inn sitatet og skriv kva du faktisk ser.</li>
            <li>Når teksten er vald, hentar appen avsnitt frå Mine kjelder som gjeld staden.</li>
            <li>Knyt historiske og kulturelle notat til kjelder.</li>
            <li>Lag ei økt med mål, tidsbruk, spørsmål og leiarnotat.</li>
          </ol>
          <p class="muted">Standardbibel for sitat er Bibel 2011 Nynorsk. Du kan velje andre norske og engelske biblar som er fritt lesbare på nett.</p>
          <p class="muted">Under Kjelder ligg eit bibliotek med anerkjende bibelske og historiske kjelder du kan opne på nett.</p>
        </article>
        <article class="panel stack">
          <h2>Siste økter</h2>
          <div class="list">
            ${state.sessions.slice(0, 4).map((session) => `
              <button class="list-card" data-open="okter" data-id="${session.id}">
                <h3>${escapeHtml(session.title)}</h3>
                <small>${escapeHtml(session.audience || "Utan målgruppe")} · ${session.durationMin || "?"} min</small>
              </button>
            `).join("") || empty("Ingen økter enno.")}
          </div>
        </article>
      </div>
    `;
  };

  const searchHits = () => {
    const hits = [];
    state.texts.forEach((text) => {
      const blob = `${refOf(text)} ${text.body} ${text.keywords} ${text.observations}`;
      if (matches(blob)) hits.push({ view: "tekstar", id: text.id, label: "Tekst", title: refOf(text), excerpt: text.keywords || text.translation });
    });
    state.notes.forEach((note) => {
      const blob = `${note.title} ${note.body} ${note.tags}`;
      if (matches(blob)) hits.push({ view: "forsking", id: note.id, label: "Notat", title: note.title, excerpt: kindLabel(NOTE_KINDS, note.kind) });
    });
    state.sources.forEach((source) => {
      const blob = `${source.title} ${source.author} ${source.notes} ${source.citation}`;
      if (matches(blob)) hits.push({ view: "kjelder", id: source.id, label: "Kjelde", title: source.title, excerpt: source.author || kindLabel(SOURCE_KINDS, source.kind) });
    });
    LIBRARY.forEach((item) => {
      const blob = `${item.title} ${item.author} ${item.notes} ${item.use} ${item.citation} ${item.group}`;
      if (matches(blob)) hits.push({ view: "bibliotek", id: item.id, label: "Kjeldebibliotek", title: item.title, excerpt: item.use });
    });
    state.sessions.forEach((session) => {
      const blob = `${session.title} ${session.theme} ${session.goals} ${session.discussion}`;
      if (matches(blob)) hits.push({ view: "okter", id: session.id, label: "Økt", title: session.title, excerpt: session.theme || session.audience });
    });
    return hits;
  };

  const renderTexts = () => {
    const current = byId(state.texts, selected.texts) || state.texts[0];
    if (current) selected.texts = current.id;
    return `
      <div class="split">
        <div class="list">
          ${state.texts.map((text) => `
            <button class="list-card ${text.id === selected.texts ? "is-active" : ""}" data-select="texts" data-id="${text.id}">
              <h3>${escapeHtml(refOf(text) || "Utan referanse")}</h3>
              <small>${escapeHtml(text.translation || "Utan omsetjing")} · ${escapeHtml(text.keywords || "ingen nøkkelord")}</small>
            </button>
          `).join("") || empty("Legg inn den første teksten.")}
        </div>
        ${current ? `<div class="stack text-column">${textEditor(current)}${readingsPanel(current)}</div>` : empty("Vel eller opprett ein tekst.")}
      </div>
    `;
  };

  const textEditor = (text) => `
    <article class="panel stack">
      <div class="grid-2">
        <div class="field"><label for="book">Bok</label>
          <select id="book" data-bind="texts.${text.id}.book">${BOOKS.map((book) => `<option ${book === text.book ? "selected" : ""}>${book}</option>`).join("")}</select>
        </div>
        <div class="grid-2">
          <div class="field"><label for="chapter">Kapittel</label><input id="chapter" data-bind="texts.${text.id}.chapter" value="${escapeAttr(text.chapter)}" /></div>
          <div class="field"><label for="verses">Vers</label><input id="verses" data-bind="texts.${text.id}.verses" value="${escapeAttr(text.verses)}" /></div>
        </div>
      </div>
      <div class="grid-2">
        <div class="field"><label for="bible">Bibel</label><select id="bible" data-bind="texts.${text.id}.bibleId">${bibleSelect(text)}</select></div>
        <div class="field"><label for="keywords">Nøkkelord</label><input id="keywords" data-bind="texts.${text.id}.keywords" value="${escapeAttr(text.keywords)}" /></div>
      </div>
      <div class="row">
        <button type="button" class="btn-secondary" data-action="open-bible" data-id="${text.id}">Opne i ${escapeHtml(bibleForText(text).source === "none" ? DEFAULT_TRANSLATION : bibleForText(text).name)}</button>
        <span class="muted">${escapeHtml(bibleForText(text).credit)}</span>
      </div>
      <div class="field"><label for="body">Tekst</label><textarea id="body" class="scripture" data-bind="texts.${text.id}.body" placeholder="Lim inn sitat frå vald bibel">${escapeHtml(text.body)}</textarea></div>
      <div class="field"><label for="observations">Observasjonar</label><textarea id="observations" data-bind="texts.${text.id}.observations">${escapeHtml(text.observations)}</textarea></div>
      <div class="field"><label for="questions">Spørsmål til teksten</label><textarea id="questions" data-bind="texts.${text.id}.questions">${escapeHtml(text.questions)}</textarea></div>
      <div class="row">
        <button class="btn" data-action="session-from-text" data-id="${text.id}">Lag økt frå denne teksten</button>
        <button class="btn-danger" data-action="delete-text" data-id="${text.id}">Slett tekst</button>
      </div>
    </article>
  `;

  const readingsKey = (text) => [
    text.id,
    text.book,
    text.chapter,
    text.verses,
    state.sources.map((source) => `${source.id}:${(source.excerpts || []).length}:${source.notes || ""}`).join("|"),
    state.notes.map((note) => `${note.id}:${(note.textIds || []).join(",")}`).join("|"),
  ].join("::");

  const readingKindLabel = (kind) => (
    kind === "note" ? "Notat" : kind === "excerpt" ? "Utdrag" : kind === "source-note" ? "Merknad" : "Frå kjelda"
  );

  const readingSectionHtml = (card) => {
    readingCardsById.set(card.id, card);
    const expanded = expandedReadings.has(card.id);
    const body = expanded && card.full ? card.full : card.body;
    return `
      <section class="reading-section">
        ${card.meta ? `<p class="muted">${escapeHtml(card.meta)}</p>` : ""}
        <p class="reading-body">${escapeHtml(body || "").replaceAll("\n", "<br>")}</p>
        ${card.credit ? `<p class="muted">${escapeHtml(card.credit)}</p>` : ""}
        <div class="row">
          ${card.clipped ? `<button type="button" class="btn-secondary" data-action="toggle-reading" data-id="${escapeAttr(card.id)}">${expanded ? "Vis kortare" : "Vis meir"}</button>` : ""}
          ${card.saveBody && card.sourceId ? `<button type="button" class="btn-secondary" data-action="save-reading" data-id="${escapeAttr(card.id)}">Lagre kort utdrag</button>` : ""}
        </div>
      </section>
    `;
  };

  const readingCardHtml = (card) => `
    <article class="reading-card">
      <div>
        <p class="eyebrow">${escapeHtml(readingKindLabel(card.kind))}</p>
        <h3>${escapeHtml(card.title || "Kjelde")}</h3>
      </div>
      ${readingSectionHtml(card)}
      <div class="row">
        ${card.url ? `<button type="button" class="btn-secondary" data-action="open-passage" data-url="${escapeAttr(card.url)}">Opne staden</button>` : ""}
        ${card.noteId ? `<button type="button" class="btn-secondary" data-action="open-note" data-id="${escapeAttr(card.noteId)}">Opne notatet</button>` : ""}
        ${card.sourceId && card.kind !== "note" ? `<button type="button" class="btn-secondary" data-action="open-source-card" data-id="${escapeAttr(card.sourceId)}">Vis kjelda</button>` : ""}
      </div>
    </article>
  `;

  const readingCardsHtml = (cards) => {
    const groups = [];
    cards.forEach((card) => {
      const last = groups[groups.length - 1];
      if (card.kind === "commentary" && last?.kind === "commentary" && last.sourceId === card.sourceId) last.cards.push(card);
      else groups.push({ kind: card.kind, sourceId: card.sourceId, cards: [card] });
    });
    return groups.map((group) => {
      if (group.cards.length === 1) return readingCardHtml(group.cards[0]);
      const first = group.cards[0];
      const source = byId(state.sources, first.sourceId);
      return `
        <article class="reading-card">
          <div>
            <p class="eyebrow">Frå kjelda</p>
            <h3>${escapeHtml(source?.title || first.title || "Kjelde")}</h3>
            <p class="muted">${escapeHtml(source?.author || "")}</p>
          </div>
          ${group.cards.map(readingSectionHtml).join("")}
          <div class="row">
            ${first.url ? `<button type="button" class="btn-secondary" data-action="open-passage" data-url="${escapeAttr(first.url)}">Opne staden</button>` : ""}
            ${first.sourceId ? `<button type="button" class="btn-secondary" data-action="open-source-card" data-id="${escapeAttr(first.sourceId)}">Vis kjelda</button>` : ""}
          </div>
        </article>
      `;
    }).join("");
  };

  const readingsPanel = (text) => {
    const passage = READINGS?.passageOf(text);
    const local = READINGS ? READINGS.localCards(text, state.sources, state.notes) : [];
    const key = readingsKey(text);
    const remoteReady = readingsRemote.key === key && !readingsRemote.loading;
    const cards = [...local, ...(remoteReady ? readingsRemote.cards : [])];
    const offers = LIBRARY.filter((item) => (item.commentaryId || item.id === "lib-sefaria-tanakh") && !state.sources.some((source) => source.catalogId === item.id));
    return `
      <article class="panel stack readings" id="source-readings">
        <div>
          <p class="eyebrow">Mine kjelder</p>
          <h2>Avsnitt til ${escapeHtml(passage?.label || refOf(text) || "den valde teksten")}</h2>
          <p class="muted">Når du vel ein tekst, leitar appen i Mine kjelder etter notat, utdrag og kommentarar som gjeld akkurat denne staden.</p>
        </div>
        ${!passage ? `<p class="muted">Skriv bok og kapittel, så kan appen hente avsnitt som gjeld staden.</p>` : ""}
        ${readingsRemote.key === key && readingsRemote.loading ? `<p class="muted">Hentar avsnitt frå kjeldene…</p>` : ""}
        ${readingsRemote.key === key && readingsRemote.error ? `<p class="muted">${escapeHtml(readingsRemote.error)}</p>` : ""}
        <div class="reading-list">
          ${readingCardsHtml(cards) || (passage && remoteReady ? `<div class="empty">Ingen avsnitt i Mine kjelder gjeld ${escapeHtml(passage.label)} enno.</div>` : "")}
        </div>
        ${remoteReady && readingsRemote.links.length ? `
          <div class="stack">
            <h3>Andre kjelder du kan opne på staden</h3>
            <p class="muted">Desse nettstadene let ikkje appen lese teksten automatisk. Opne staden, og lim inn eit kort utdrag på kjelda om du vil sjå det her neste gong.</p>
            <div class="chips">
              ${readingsRemote.links.map((link) => `
                <button type="button" class="chip" data-action="open-passage" data-url="${escapeAttr(link.url)}" ${link.url ? "" : "disabled"}>${escapeHtml(link.title)}</button>
              `).join("")}
            </div>
          </div>
        ` : ""}
        ${offers.length ? `
          <div class="stack">
            <h3>Kommentarar appen kan lese</h3>
            <p class="muted">Legg ein av desse i Mine kjelder. Då hentar appen avsnittet som gjeld den valde teksten. Kommentarane er på engelsk.</p>
            <div class="row">
              ${offers.map((item) => `
                <button type="button" class="btn-secondary" data-action="add-library-stay" data-id="${escapeAttr(item.id)}">Legg til ${escapeHtml(item.author || item.title)}</button>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </article>
    `;
  };

  const paintReadings = () => {
    const panel = $("#source-readings");
    const text = byId(state.texts, selected.texts);
    if (!panel || !text || view !== "tekstar") return;
    const wrap = document.createElement("div");
    wrap.innerHTML = readingsPanel(text);
    panel.replaceWith(wrap.firstElementChild);
  };

  const refreshSourceReadings = async () => {
    if (view !== "tekstar" || !READINGS) return;
    const text = byId(state.texts, selected.texts);
    if (!text) return;
    const key = readingsKey(text);
    const passage = READINGS.passageOf(text);
    if (!passage) {
      readingsRemote = { key, cards: [], links: [], loading: false, error: "" };
      paintReadings();
      return;
    }
    if (readingsRemote.key === key && !readingsRemote.loading && (readingsRemote.cards.length || readingsRemote.links.length || readingsRemote.error)) {
      paintReadings();
      return;
    }
    const token = ++readingsToken;
    readingsRemote = { key, cards: [], links: [], loading: true, error: "" };
    paintReadings();
    try {
      const result = await READINGS.fetchCards(text, state.sources);
      if (token !== readingsToken) return;
      readingsRemote = { key, cards: result.cards, links: result.links, loading: false, error: "" };
    } catch {
      if (token !== readingsToken) return;
      readingsRemote = { key, cards: [], links: [], loading: false, error: "Avsnitta kunne ikkje hentast no." };
    }
    paintReadings();
  };

  const scheduleReadingsRefresh = () => {
    window.clearTimeout(readingsTimer);
    readingsTimer = window.setTimeout(() => {
      readingsRemote = { key: "", cards: [], links: [], loading: false, error: "" };
      refreshSourceReadings();
    }, 350);
  };

  const syncSelectedTextCard = () => {
    const text = byId(state.texts, selected.texts);
    const card = document.querySelector(`.list-card[data-select="texts"][data-id="${selected.texts}"] h3`);
    if (text && card) card.textContent = refOf(text) || "Utan referanse";
  };

  const renderNotes = () => {
    const current = byId(state.notes, selected.notes) || state.notes[0];
    if (current) selected.notes = current.id;
    return `
      <div class="split">
        <div class="list">
          ${state.notes.map((note) => `
            <button class="list-card ${note.id === selected.notes ? "is-active" : ""}" data-select="notes" data-id="${note.id}">
              <h3>${escapeHtml(note.title || "Utan tittel")}</h3>
              <small>${kindLabel(NOTE_KINDS, note.kind)}</small>
            </button>
          `).join("") || empty("Ingen notat enno.")}
        </div>
        ${current ? noteEditor(current) : empty("Vel eller opprett eit notat.")}
      </div>
    `;
  };

  const noteEditor = (note) => `
    <article class="panel stack">
      <div class="grid-2">
        <div class="field"><label for="note-title">Tittel</label><input id="note-title" data-bind="notes.${note.id}.title" value="${escapeAttr(note.title)}" /></div>
        <div class="field"><label for="note-kind">Type</label>
          <select id="note-kind" data-bind="notes.${note.id}.kind">${NOTE_KINDS.map(([value, label]) => `<option value="${value}" ${note.kind === value ? "selected" : ""}>${label}</option>`).join("")}</select>
        </div>
      </div>
      <div class="field"><label for="note-body">Notat</label><textarea id="note-body" data-bind="notes.${note.id}.body">${escapeHtml(note.body)}</textarea></div>
      <div class="field"><label for="note-tags">Emneord</label><input id="note-tags" data-bind="notes.${note.id}.tags" value="${escapeAttr(note.tags)}" /></div>
      <div class="field">
        <label>Knyt til tekstar</label>
        <div class="chips">${state.texts.map((text) => `
          <label class="chip"><input type="checkbox" data-link="notes.${note.id}.textIds" value="${text.id}" ${note.textIds.includes(text.id) ? "checked" : ""} /> ${escapeHtml(refOf(text))}</label>
        `).join("") || "<span class='muted'>Ingen tekstar å knyte til.</span>"}</div>
      </div>
      <div class="field">
        <label>Knyt til kjelder</label>
        <div class="chips">${state.sources.map((source) => `
          <label class="chip"><input type="checkbox" data-link="notes.${note.id}.sourceIds" value="${source.id}" ${note.sourceIds.includes(source.id) ? "checked" : ""} /> ${escapeHtml(source.title)}</label>
        `).join("") || "<span class='muted'>Ingen kjelder å knyte til.</span>"}</div>
      </div>
      <button class="btn-danger" data-action="delete-note" data-id="${note.id}">Slett notat</button>
    </article>
  `;

  const libraryItems = () => LIBRARY.filter((item) => libraryFilter === "alle" || item.group === libraryFilter);

  const renderLibrary = () => {
    const items = libraryItems();
    const current = items.find((item) => item.id === selectedLibrary) || items[0] || null;
    if (current) selectedLibrary = current.id;
    const added = current ? state.sources.find((source) => source.catalogId === current.id) : null;
    return `
      <div class="panel stack">
        <p class="muted">Dette er anerkjende kjelder som er fritt lesbare på nett. Opne kjelda, og legg henne til i lista di når du vil knyte henne til eit notat. Verktøyet kopierer ikkje inn heile tekstar.</p>
        <div class="chips">
          <button type="button" class="chip ${libraryFilter === "alle" ? "is-active" : ""}" data-action="library-filter" data-id="alle">Alle</button>
          ${LIBRARY_GROUPS.map((group) => `
            <button type="button" class="chip ${libraryFilter === group ? "is-active" : ""}" data-action="library-filter" data-id="${escapeAttr(group)}">${escapeHtml(group)}</button>
          `).join("")}
        </div>
      </div>
      <div class="split">
        <div class="list">
          ${items.map((item) => `
            <button class="list-card ${item.id === selectedLibrary ? "is-active" : ""}" data-select="library" data-id="${item.id}">
              <h3>${escapeHtml(item.title)}</h3>
              <small>${escapeHtml(item.author)} · ${escapeHtml(item.group)}</small>
            </button>
          `).join("") || empty("Ingen kjelder i denne gruppa.")}
        </div>
        ${current ? `
          <article class="panel stack">
            <div>
              <p class="eyebrow">${escapeHtml(current.group)}</p>
              <h2>${escapeHtml(current.title)}</h2>
              <p class="muted">${escapeHtml(current.author)}${current.year ? ` · ${escapeHtml(current.year)}` : ""} · ${kindLabel(SOURCE_KINDS, current.kind)}</p>
            </div>
            <p>${escapeHtml(current.use)}</p>
            <p class="muted">${escapeHtml(current.notes)}</p>
            <p><strong>Tilvising.</strong> ${escapeHtml(current.citation)}</p>
            <div class="row">
              <button type="button" class="btn" data-action="open-library" data-id="${current.id}">Opne kjelda</button>
              <button type="button" class="btn-secondary" data-action="add-library" data-id="${current.id}">${added ? "Vis i mine kjelder" : "Legg til i mine kjelder"}</button>
            </div>
          </article>
        ` : empty("Vel ei kjelde i biblioteket.")}
      </div>
    `;
  };

  const renderSources = () => {
    const current = byId(state.sources, selected.sources) || state.sources[0];
    if (current) selected.sources = current.id;
    return `
      <div class="row source-tabs">
        <button type="button" class="btn-secondary ${sourcePane === "bibliotek" ? "is-active" : ""}" data-action="source-pane" data-id="bibliotek">Kjeldebibliotek</button>
        <button type="button" class="btn-secondary ${sourcePane === "mine" ? "is-active" : ""}" data-action="source-pane" data-id="mine">Mine kjelder (${state.sources.length})</button>
      </div>
      ${sourcePane === "bibliotek" ? renderLibrary() : `
        <div class="split">
          <div class="list">
            ${state.sources.map((source) => `
              <button class="list-card ${source.id === selected.sources ? "is-active" : ""}" data-select="sources" data-id="${source.id}">
                <h3>${escapeHtml(source.title || "Utan tittel")}</h3>
                <small>${escapeHtml(source.author || "Ukjend forfattar")} · ${kindLabel(SOURCE_KINDS, source.kind)}</small>
              </button>
            `).join("") || empty("Ingen kjelder enno.")}
          </div>
          ${current ? sourceEditor(current) : empty("Vel eller opprett ei kjelde.")}
        </div>
      `}
    `;
  };

  const sourceEditor = (source) => `
    <article class="panel stack">
      ${safeUrl(source.url) ? `<div class="row"><button type="button" class="btn" data-action="open-source" data-id="${source.id}">Opne kjelda</button></div>` : ""}
      <div class="field"><label for="source-title">Tittel</label><input id="source-title" data-bind="sources.${source.id}.title" value="${escapeAttr(source.title)}" /></div>
      <div class="grid-2">
        <div class="field"><label for="source-author">Forfattar</label><input id="source-author" data-bind="sources.${source.id}.author" value="${escapeAttr(source.author)}" /></div>
        <div class="field"><label for="source-year">År</label><input id="source-year" data-bind="sources.${source.id}.year" value="${escapeAttr(source.year)}" /></div>
      </div>
      <div class="grid-2">
        <div class="field"><label for="source-kind">Type</label>
          <select id="source-kind" data-bind="sources.${source.id}.kind">${SOURCE_KINDS.map(([value, label]) => `<option value="${value}" ${source.kind === value ? "selected" : ""}>${label}</option>`).join("")}</select>
        </div>
        <div class="field"><label for="source-rel">Vurdering</label>
          <select id="source-rel" data-bind="sources.${source.id}.reliability">
            <option value="maa-sjekkast" ${source.reliability === "maa-sjekkast" ? "selected" : ""}>Må sjekkast</option>
            <option value="brukande" ${source.reliability === "brukande" ? "selected" : ""}>Brukande</option>
            <option value="sterk" ${source.reliability === "sterk" ? "selected" : ""}>Sterk</option>
          </select>
        </div>
      </div>
      <div class="field"><label for="source-citation">Tilvising</label><input id="source-citation" data-bind="sources.${source.id}.citation" value="${escapeAttr(source.citation)}" /></div>
      <div class="field"><label for="source-url">Lenkje</label><input id="source-url" data-bind="sources.${source.id}.url" value="${escapeAttr(source.url)}" /></div>
      <div class="field"><label for="source-notes">Merknader</label><textarea id="source-notes" data-bind="sources.${source.id}.notes">${escapeHtml(source.notes)}</textarea></div>
      <div class="stack excerpt-box">
        <div>
          <h3>Utdrag knytt til ein bibeltekst</h3>
          <p class="muted">Lim inn eit kort avsnitt og skriv staden, til dømes Lukas 10,25-37. Då kjem utdraget fram når du vel den teksten.</p>
        </div>
        ${(source.excerpts || []).map((excerpt) => `
          <article class="reading-card">
            <p class="eyebrow">${escapeHtml(excerpt.ref || "Utan stad")}</p>
            <p class="reading-body">${escapeHtml(excerpt.body || "")}</p>
            <button type="button" class="btn-danger" data-action="delete-excerpt" data-id="${source.id}" data-excerpt="${excerpt.id}">Slett utdrag</button>
          </article>
        `).join("")}
        <div class="field"><label for="excerpt-ref">Bibelstad</label><input id="excerpt-ref" placeholder="Lukas 10,25-37" /></div>
        <div class="field"><label for="excerpt-body">Kort utdrag</label><textarea id="excerpt-body" placeholder="Lim inn eit kort avsnitt, ikkje heile kapittel"></textarea></div>
        <button type="button" class="btn" data-action="save-excerpt" data-id="${source.id}">Lagre utdrag</button>
      </div>
      <button class="btn-danger" data-action="delete-source" data-id="${source.id}">Slett kjelde</button>
    </article>
  `;

  const renderSessions = () => {
    const current = byId(state.sessions, selected.sessions) || state.sessions[0];
    if (current) selected.sessions = current.id;
    return `
      <div class="split">
        <div class="list">
          ${state.sessions.map((session) => `
            <button class="list-card ${session.id === selected.sessions ? "is-active" : ""}" data-select="sessions" data-id="${session.id}">
              <h3>${escapeHtml(session.title || "Utan tittel")}</h3>
              <small>${escapeHtml(session.audience || "Utan målgruppe")} · ${session.durationMin || "?"} min</small>
            </button>
          `).join("") || empty("Ingen økter enno.")}
        </div>
        ${current ? sessionEditor(current) : empty("Vel eller opprett ei økt.")}
      </div>
    `;
  };

  const sessionEditor = (session) => `
    <article class="panel stack">
      <div class="grid-2">
        <div class="field"><label for="session-title">Tittel</label><input id="session-title" data-bind="sessions.${session.id}.title" value="${escapeAttr(session.title)}" /></div>
        <div class="field"><label for="session-audience">Målgruppe</label><input id="session-audience" data-bind="sessions.${session.id}.audience" value="${escapeAttr(session.audience)}" /></div>
      </div>
      <div class="grid-2">
        <div class="field"><label for="session-duration">Lengd i minutt</label><input id="session-duration" data-bind="sessions.${session.id}.durationMin" value="${escapeAttr(session.durationMin)}" /></div>
        <div class="field"><label for="session-status">Status</label>
          <select id="session-status" data-bind="sessions.${session.id}.status">
            <option value="utkast" ${session.status === "utkast" ? "selected" : ""}>Utkast</option>
            <option value="klar" ${session.status === "klar" ? "selected" : ""}>Klar</option>
            <option value="halden" ${session.status === "halden" ? "selected" : ""}>Halden</option>
          </select>
        </div>
      </div>
      <div class="field"><label for="session-theme">Tema</label><input id="session-theme" data-bind="sessions.${session.id}.theme" value="${escapeAttr(session.theme)}" /></div>
      <div class="field">
        <label>Tekstar i økta</label>
        <div class="chips">${state.texts.map((text) => `
          <label class="chip"><input type="checkbox" data-link="sessions.${session.id}.textIds" value="${text.id}" ${session.textIds.includes(text.id) ? "checked" : ""} /> ${escapeHtml(refOf(text))}</label>
        `).join("") || "<span class='muted'>Ingen tekstar enno.</span>"}</div>
      </div>
      <div class="field">
        <label>Forskingsnotat</label>
        <div class="chips">${state.notes.map((note) => `
          <label class="chip"><input type="checkbox" data-link="sessions.${session.id}.noteIds" value="${note.id}" ${session.noteIds.includes(note.id) ? "checked" : ""} /> ${escapeHtml(note.title)}</label>
        `).join("") || "<span class='muted'>Ingen notat enno.</span>"}</div>
      </div>
      <div class="field"><label for="session-goals">Læringsmål</label><textarea id="session-goals" data-bind="sessions.${session.id}.goals">${escapeHtml(session.goals)}</textarea></div>
      <div class="timeline">
        ${blockField(session, "opening", "Opning")}
        ${blockField(session, "textWork", "Tekstarbeid")}
        ${blockField(session, "discussion", "Samtale")}
        ${blockField(session, "application", "Bruk")}
        ${blockField(session, "closing", "Avslutning")}
      </div>
      <div class="field"><label for="session-questions">Spørsmål til gruppa</label><textarea id="session-questions" data-bind="sessions.${session.id}.questions">${escapeHtml(session.questions)}</textarea></div>
      <div class="field"><label for="session-materials">Materiell</label><textarea id="session-materials" data-bind="sessions.${session.id}.materials">${escapeHtml(session.materials)}</textarea></div>
      <div class="field"><label for="session-leader">Leiarnotat</label><textarea id="session-leader" data-bind="sessions.${session.id}.leaderNotes">${escapeHtml(session.leaderNotes)}</textarea></div>
      <div class="row">
        <button class="btn" data-action="print-session" data-id="${session.id}">Skriv ut økta</button>
        <button class="btn-danger" data-action="delete-session" data-id="${session.id}">Slett økt</button>
      </div>
    </article>
  `;

  const blockField = (session, key, label) => `
    <div class="block">
      <label for="session-${session.id}-${key}"><strong>${label}</strong></label>
      <textarea id="session-${session.id}-${key}" data-bind="sessions.${session.id}.${key}">${escapeHtml(session[key] || "")}</textarea>
    </div>
  `;

  const render = () => {
    const [kicker, title] = titles[view];
    $("#view-kicker").textContent = kicker;
    $("#view-title").textContent = title;
    $("#topbar-actions").innerHTML = actionsForView();
    const root = $("#view-root");
    if (view === "oversikt") root.innerHTML = renderOverview();
    if (view === "tekstar") root.innerHTML = renderTexts();
    if (view === "forsking") root.innerHTML = renderNotes();
    if (view === "kjelder") root.innerHTML = renderSources();
    if (view === "okter") root.innerHTML = renderSessions();
    if (view === "tekstar") refreshSourceReadings();
  };

  const escapeHtml = (value) => String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
  const escapeAttr = (value) => escapeHtml(value).replaceAll('"', "&quot;");

  const setPath = (path, value) => {
    const [collection, id, field] = path.split(".");
    const item = byId(state[collection], id);
    if (!item) return;
    item[field] = field === "durationMin" ? Number(value) || value : value;
    item.updatedAt = now();
    save();
  };

  const toggleLink = (path, value, checked) => {
    const [collection, id, field] = path.split(".");
    const item = byId(state[collection], id);
    if (!item) return;
    const set = new Set(item[field] || []);
    if (checked) set.add(value); else set.delete(value);
    item[field] = [...set];
    save();
  };

  const createText = () => {
    const text = {
      id: uid(), book: "Lukas", chapter: "", verses: "", bibleId: DEFAULT_BIBLE_ID, translation: DEFAULT_TRANSLATION, body: "",
      observations: "", questions: "", keywords: "", createdAt: now(), updatedAt: now(),
    };
    state.texts.unshift(text);
    selected.texts = text.id;
    save();
    setView("tekstar");
  };

  const createNote = () => {
    const note = {
      id: uid(), title: "Nytt notat", kind: "historisk", body: "", textIds: selected.texts ? [selected.texts] : [],
      sourceIds: [], tags: "", createdAt: now(), updatedAt: now(),
    };
    state.notes.unshift(note);
    selected.notes = note.id;
    save();
    setView("forsking");
  };

  const createSource = () => {
    const source = {
      id: uid(), title: "Ny kjelde", author: "", kind: "kommentar", year: "", citation: "",
      url: "", notes: "", reliability: "maa-sjekkast", excerpts: [],
    };
    state.sources.unshift(source);
    selected.sources = source.id;
    save();
    setView("kjelder");
  };

  const sessionFromText = (text) => ({
    id: uid(),
    title: text ? `Økt om ${refOf(text)}` : "Ny undervisingsøkt",
    audience: "",
    durationMin: 45,
    theme: text?.keywords || "",
    textIds: text ? [text.id] : [],
    noteIds: text ? state.notes.filter((note) => note.textIds.includes(text.id)).map((note) => note.id) : [],
    goals: "Deltakarane kan gjenfortelje teksten.\nDei kan skilje mellom observasjon og eiga tolking.\nDei kan knyte teksten til eit konkret spørsmål i eige liv.",
    opening: "",
    textWork: text ? `Les ${refOf(text)} høgt. Merk roller, gjentakingar og overraskingar.` : "",
    discussion: text?.questions || "",
    application: "",
    closing: "",
    questions: text?.questions || "",
    materials: "Tekstutskrift, tavle eller ark.",
    leaderNotes: text?.observations || "",
    status: "utkast",
    createdAt: now(),
    updatedAt: now(),
  });

  const createSession = (textId) => {
    const session = sessionFromText(byId(state.texts, textId));
    state.sessions.unshift(session);
    selected.sessions = session.id;
    save();
    setView("okter");
  };

  const removeFrom = (collection, id, selectedKey) => {
    state[collection] = state[collection].filter((item) => item.id !== id);
    selected[selectedKey] = state[collection][0]?.id || null;
    save();
    render();
  };

  const printSession = (id) => {
    const session = byId(state.sessions, id);
    if (!session) return;
    const texts = session.textIds.map((textId) => byId(state.texts, textId)).filter(Boolean);
    const notes = session.noteIds.map((noteId) => byId(state.notes, noteId)).filter(Boolean);
    const printRoot = $("#print-root");
    printRoot.hidden = false;
    printRoot.innerHTML = `
      <h1>${escapeHtml(session.title)}</h1>
      <p>${escapeHtml(session.audience)} · ${escapeHtml(session.durationMin)} min · ${escapeHtml(session.theme)}</p>
      <h2>Tekstar</h2>
      ${texts.map((text) => `<p><strong>${escapeHtml(refOf(text))}</strong> (${escapeHtml(bibleForText(text).name)})<br>${escapeHtml(text.body).replaceAll("\n", "<br>")}<br><small>${escapeHtml(bibleForText(text).credit)}</small></p>`).join("")}
      <h2>Læringsmål</h2><p>${escapeHtml(session.goals).replaceAll("\n", "<br>")}</p>
      <h2>Gangen i økta</h2>
      <p><strong>Opning.</strong> ${escapeHtml(session.opening)}</p>
      <p><strong>Tekstarbeid.</strong> ${escapeHtml(session.textWork)}</p>
      <p><strong>Samtale.</strong> ${escapeHtml(session.discussion)}</p>
      <p><strong>Bruk.</strong> ${escapeHtml(session.application)}</p>
      <p><strong>Avslutning.</strong> ${escapeHtml(session.closing)}</p>
      <h2>Spørsmål</h2><p>${escapeHtml(session.questions).replaceAll("\n", "<br>")}</p>
      <h2>Materiell</h2><p>${escapeHtml(session.materials)}</p>
      <h2>Leiarnotat</h2><p>${escapeHtml(session.leaderNotes)}</p>
      <h2>Bakgrunn</h2>
      ${notes.map((note) => `<p><strong>${escapeHtml(note.title)}.</strong> ${escapeHtml(note.body)}</p>`).join("")}
    `;
    window.print();
    printRoot.hidden = true;
  };

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });

  $("#global-search").addEventListener("input", (event) => {
    query = event.target.value.trim();
    if (view !== "oversikt") setView("oversikt");
    else render();
  });

  $("#btn-export").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "bibelverkstad.json";
    link.click();
    URL.revokeObjectURL(url);
  });

  $("#btn-import").addEventListener("click", () => $("#import-file").click());
  $("#import-file").addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const parsed = JSON.parse(await file.text());
    state = {
      texts: parsed.texts || [],
      sources: parsed.sources || [],
      notes: parsed.notes || [],
      sessions: parsed.sessions || [],
    };
    selected = {
      texts: state.texts[0]?.id || null,
      notes: state.notes[0]?.id || null,
      sources: state.sources[0]?.id || null,
      sessions: state.sessions[0]?.id || null,
    };
    state.texts.forEach((text) => {
      const bible = bibleForText(text);
      text.bibleId = bible.id;
      text.translation = bible.name;
    });
    save();
    render();
    event.target.value = "";
  });

  document.body.addEventListener("input", (event) => {
    const bind = event.target.dataset.bind;
    if (bind) setPath(bind, event.target.value);
    if (bind && view === "tekstar" && /\.(chapter|verses)$/.test(bind)) {
      syncSelectedTextCard();
      scheduleReadingsRefresh();
    }
  });

  document.body.addEventListener("change", (event) => {
    const bind = event.target.dataset.bind;
    if (bind) {
      setPath(bind, event.target.value);
      if (view === "tekstar" && /\.(book|chapter|verses)$/.test(bind)) {
        syncSelectedTextCard();
        scheduleReadingsRefresh();
      }
      if (bind.endsWith(".bibleId")) {
        const text = byId(state.texts, bind.split(".")[1]);
        if (text) {
          text.translation = bibleForText(text).name;
          save();
        }
        render();
      }
    }
    const link = event.target.dataset.link;
    if (link) toggleLink(link, event.target.value, event.target.checked);
  });

  document.body.addEventListener("click", (event) => {
    const actionEl = event.target.closest("[data-action]");
    const selectEl = event.target.closest("[data-select]");
    const openEl = event.target.closest("[data-open]");
    if (selectEl) {
      if (selectEl.dataset.select === "library") selectedLibrary = selectEl.dataset.id;
      else selected[selectEl.dataset.select] = selectEl.dataset.id;
      render();
    }
    if (openEl) {
      const nextView = openEl.dataset.open;
      const id = openEl.dataset.id;
      if (nextView === "tekstar") selected.texts = id;
      if (nextView === "forsking") selected.notes = id;
      if (nextView === "kjelder") {
        selected.sources = id;
        sourcePane = "mine";
      }
      if (nextView === "bibliotek") {
        selectedLibrary = id;
        sourcePane = "bibliotek";
      }
      if (nextView === "okter") selected.sessions = id;
      query = "";
      $("#global-search").value = "";
      setView(nextView === "bibliotek" ? "kjelder" : nextView);
    }
    if (!actionEl) return;
    const action = actionEl.dataset.action;
    if (action === "new-text") createText();
    if (action === "open-bible") {
      const text = byId(state.texts, actionEl.dataset.id);
      if (!text) return;
      const bible = bibleForText(text);
      if (bible.ntOnly && !NT_BOOKS.has(text.book)) {
        window.alert(`${bible.name} har berre Det nye testamentet. Vel ei anna bibel for ${text.book}.`);
        return;
      }
      window.open(bibleUrl(text), "_blank", "noopener");
    }
    if (action === "new-note") createNote();
    if (action === "new-source") {
      sourcePane = "mine";
      createSource();
    }
    if (action === "source-pane") {
      sourcePane = actionEl.dataset.id;
      render();
    }
    if (action === "library-filter") {
      libraryFilter = actionEl.dataset.id;
      render();
    }
    if (action === "open-library") {
      const item = LIBRARY.find((entry) => entry.id === actionEl.dataset.id);
      if (item) openUrl(item.url);
    }
    if (action === "add-library") addLibrarySource(actionEl.dataset.id);
    if (action === "add-library-stay") addLibrarySource(actionEl.dataset.id, true);
    if (action === "open-source") {
      const source = byId(state.sources, actionEl.dataset.id);
      if (source) openUrl(source.url);
    }
    if (action === "open-passage") openUrl(actionEl.dataset.url);
    if (action === "open-source-card") {
      selected.sources = actionEl.dataset.id;
      sourcePane = "mine";
      setView("kjelder");
    }
    if (action === "open-note") {
      selected.notes = actionEl.dataset.id;
      setView("forsking");
    }
    if (action === "toggle-reading") {
      const id = actionEl.dataset.id;
      if (expandedReadings.has(id)) expandedReadings.delete(id);
      else expandedReadings.add(id);
      paintReadings();
    }
    if (action === "save-reading") {
      const card = readingCardsById.get(actionEl.dataset.id);
      const source = card ? byId(state.sources, card.sourceId) : null;
      if (!card || !source) return;
      source.excerpts = source.excerpts || [];
      source.excerpts.unshift({
        id: uid(),
        ref: card.saveRef || "",
        body: card.saveBody || card.body || "",
        createdAt: now(),
      });
      save();
      readingsRemote = { key: "", cards: [], links: [], loading: false, error: "" };
      render();
    }
    if (action === "save-excerpt") {
      const source = byId(state.sources, actionEl.dataset.id);
      const ref = $("#excerpt-ref")?.value.trim() || "";
      const body = $("#excerpt-body")?.value.trim() || "";
      if (!source) return;
      if (!ref || !body) {
        window.alert("Skriv både bibelstad og eit kort utdrag.");
        return;
      }
      if (body.length > 1800) {
        window.alert("Utdraget er for langt. Lim inn eit kort avsnitt, ikkje heile kapittel.");
        return;
      }
      source.excerpts = source.excerpts || [];
      source.excerpts.unshift({ id: uid(), ref, body, createdAt: now() });
      source.updatedAt = now();
      save();
      render();
    }
    if (action === "delete-excerpt") {
      const source = byId(state.sources, actionEl.dataset.id);
      if (!source) return;
      source.excerpts = (source.excerpts || []).filter((excerpt) => excerpt.id !== actionEl.dataset.excerpt);
      save();
      render();
    }
    if (action === "new-session") createSession();
    if (action === "session-from-text") createSession(actionEl.dataset.id);
    if (action === "delete-text") removeFrom("texts", actionEl.dataset.id, "texts");
    if (action === "delete-note") removeFrom("notes", actionEl.dataset.id, "notes");
    if (action === "delete-source") removeFrom("sources", actionEl.dataset.id, "sources");
    if (action === "delete-session") removeFrom("sessions", actionEl.dataset.id, "sessions");
    if (action === "print-session") printSession(actionEl.dataset.id);
  });

  state.texts.forEach((text) => {
    const bible = bibleForText(text);
    text.bibleId = bible.id;
    text.translation = bible.name;
  });
  if (!localStorage.getItem(STORAGE_KEY)) save();
  else save();
  render();
})();
