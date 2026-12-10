"use strict";
(() => {
  // src/db.ts
  var DB_NAME = "songbook-db";
  var DB_VERSION = 2;
  function openDB() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains("songs")) {
          const songsStore = db.createObjectStore("songs", { keyPath: "id" });
          songsStore.createIndex("title", "title", { unique: false });
          songsStore.createIndex("artist", "artist", { unique: false });
        }
        if (!db.objectStoreNames.contains("artists")) {
          const artistsStore = db.createObjectStore("artists", { keyPath: "id" });
          artistsStore.createIndex("name", "name", { unique: false });
        }
        if (!db.objectStoreNames.contains("setlists")) {
          const setlistsStore = db.createObjectStore("setlists", { keyPath: "id" });
          setlistsStore.createIndex("name", "name", { unique: false });
        }
      };
    });
  }
  async function dbGetAll(storeName) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, "readonly");
      const store = transaction.objectStore(storeName);
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  async function dbPut(storeName, item) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, "readwrite");
      const store = transaction.objectStore(storeName);
      const request = store.put(item);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  async function dbDelete(storeName, id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, "readwrite");
      const store = transaction.objectStore(storeName);
      const request = store.delete(id);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }
  async function dbClear(storeName) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, "readwrite");
      const store = transaction.objectStore(storeName);
      const request = store.clear();
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  // src/icons.ts
  var SONG_ICON_LYRICS = '<svg class="song-icon song-icon-lyrics" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10.5a7 7 0 0 0 14 0"/><line x1="12" y1="17.5" x2="12" y2="22"/><line x1="8.5" y1="22" x2="15.5" y2="22"/></svg>';
  var SONG_ICON_CHORDS = '<svg class="song-icon song-icon-chords" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="1"/><line x1="9.67" y1="2.5" x2="9.67" y2="21.5"/><line x1="14.33" y1="2.5" x2="14.33" y2="21.5"/><line x1="5" y1="8.83" x2="19" y2="8.83"/><line x1="5" y1="15.17" x2="19" y2="15.17"/><circle cx="9.67" cy="5.67" r="1.6" fill="currentColor" stroke="none"/><circle cx="14.33" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>';
  var SONG_ICON_NONE = '<svg class="song-icon song-icon-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
  var SONG_CONTENT_ICONS = {
    both: SONG_ICON_LYRICS + SONG_ICON_CHORDS,
    lyrics: SONG_ICON_LYRICS,
    chords: SONG_ICON_CHORDS,
    empty: SONG_ICON_NONE
  };
  var SONG_MARK_ICON_STAR = '<svg class="song-mark song-mark-star" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
  var SONG_MARK_ICON_FLAG = '<svg class="song-mark song-mark-flag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>';
  var SONG_MARK_FILTER_ICON_STAR = '<svg class="mark-filter-icon mark-filter-star" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
  var SONG_MARK_FILTER_ICON_FLAG = '<svg class="mark-filter-icon mark-filter-flag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>';
  var GENRE_ICON_SHAPES = {
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    vinyl: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 12a5.5 5.5 0 0 1 5.5-5.5"/><path d="M17.5 12a5.5 5.5 0 0 1-5.5 5.5"/>',
    amp: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 8h18"/><path d="M7 5.5h.01M10 5.5h.01"/><circle cx="12" cy="14.5" r="4"/><circle cx="12" cy="14.5" r="1"/>',
    cassette: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><circle cx="16" cy="11" r="2"/><path d="M10 11h4"/><path d="M6 19l2-4h8l2 4"/>',
    star: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6.5l1.35 3.64 3.88.16-3.04 2.41 1.04 3.74L12 14.3l-3.23 2.15 1.04-3.74-3.04-2.41 3.88-.16z"/>',
    banjo: '<circle cx="9" cy="15" r="6.5"/><circle cx="9" cy="15" r="3.5"/><path d="M13.6 10.4 19 5"/><path d="M17.5 3.5l3 3"/>',
    harmonica: '<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M2 11h20"/><path d="M6 13.5v1M9 13.5v1M12 13.5v1M15 13.5v1M18 13.5v1"/>',
    tree: '<path d="M12 2l-5 7h3l-4 6h12l-4-6h3z"/><path d="M10 15v5h4v-5"/>',
    hat: '<path d="M8 13V7c0-1.6 1.1-2.6 2.3-2L12 6l1.7-1c1.2-.6 2.3.4 2.3 2v6"/><path d="M8 10.5h8"/><path d="M2 11c0 3 4 5 10 5s10-2 10-5"/>',
    boot: '<path d="M7 3h7v9l5 2a2 2 0 0 1 1.3 1.9V19H6l.5-7z"/><path d="M7 6.5h7"/><path d="M6 19v2h4v-2"/>',
    horseshoe: '<path d="M5 20h3v-8a4 4 0 0 1 8 0v8h3v-8a7 7 0 0 0-14 0z"/><path d="M6.5 16h.01M17.5 16h.01M6.5 12h.01M17.5 12h.01"/>',
    guitar: '<g transform="rotate(40 12 12)"><path d="M9.15 12.4A5 5 0 1 0 14.85 12.4 3.6 3.6 0 1 0 9.15 12.4z"/><circle cx="12" cy="15.6" r="1.4"/><path d="M12 6.6V1"/><path d="M10.7 1h2.6"/></g>',
    tulip: '<path d="M7 3v5a5 5 0 0 0 10 0V3l-2.5 2.5L12 3 9.5 5.5z"/><path d="M12 13v9"/><path d="M12 19c-3 0-5-2-5-4.5 3 0 5 2 5 4.5"/><path d="M12 20c2.5 0 4-1.5 4-3.5-2.5 0-4 1.5-4 3.5"/>',
    campfire: '<path d="M12 3c1 3 4 4.5 4 8a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-2-1-4 0-7z"/><path d="M4 21l16-4"/><path d="M4 17l16 4"/>',
    pick: '<path d="M12 21c-3-3-8-9-8-13 0-3 4-5 8-5s8 2 8 5c0 4-5 10-8 13z"/><path d="M9.5 8.5h5"/>',
    synth: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7.5 13v6M12 13v6M16.5 13v6"/><rect x="6.5" y="5" width="2" height="8" fill="currentColor"/><rect x="15.5" y="5" width="2" height="8" fill="currentColor"/>',
    mic: '<rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1"/><path d="M12 18v4M8 22h8"/>',
    sparkle: '<path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/><path d="M19 3v3M17.5 4.5h3"/>',
    palm: '<path d="M12 22c0-5 0-8.5 1-12"/><path d="M13 10c-2-3-6-3-8-1"/><path d="M13 10c2-3 6-3 8-1"/><path d="M13 10c-1-3 0-6 3-7"/><path d="M13 10c-3-1-5-3.5-4.5-7"/><path d="M7 22h10"/>',
    heart: '<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z"/><path d="M12 10.5v4.5"/><circle cx="10.6" cy="15" r="1.4"/>',
    question: '<circle cx="12" cy="12" r="10"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><path d="M12 17h.01"/>',
    tag: '<path d="M20 13l-7 7L3 10V3h7z"/><circle cx="7.5" cy="7.5" r="1"/>'
  };
  var GENRE_ICONS = {
    "alternative": "cassette",
    "alternative rock": "amp",
    "americana": "star",
    "bluegrass": "banjo",
    "blues": "harmonica",
    "christmas": "tree",
    "classic country": "hat",
    "classic rock": "vinyl",
    "country": "boot",
    "country rock": "horseshoe",
    "folk": "guitar",
    "folk pop": "tulip",
    "folk rock": "campfire",
    "guitar": "pick",
    "new wave": "synth",
    "pop": "mic",
    "pop rock": "sparkle",
    "reggae": "palm",
    "rock": "bolt",
    "soul": "heart",
    "unknown": "question"
  };
  function genreIconName(key) {
    return Object.hasOwn(GENRE_ICONS, key) ? GENRE_ICONS[key] : "tag";
  }
  function genreIcon(key) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + GENRE_ICON_SHAPES[genreIconName(key)] + "</svg>";
  }

  // src/youtube.ts
  var YOUTUBE_VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
  function parseYouTubeStart(value) {
    if (!value) return 0;
    const parts = String(value).match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
    if (!parts) return 0;
    return (Number(parts[1]) || 0) * 3600 + (Number(parts[2]) || 0) * 60 + (Number(parts[3]) || 0);
  }
  function parseYouTubeUrl(value) {
    const text = String(value ?? "").trim();
    if (!text) return null;
    let url;
    try {
      url = new URL(/^https?:\/\//i.test(text) ? text : "https://" + text);
    } catch {
      return null;
    }
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    const host = url.hostname.toLowerCase().replace(/^(www|m|music)\./, "");
    const path = url.pathname.split("/").filter(Boolean);
    let id = "";
    if (host === "youtu.be") {
      id = path[0] || "";
    } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      if (path[0] === "watch") id = url.searchParams.get("v") || "";
      else if (["embed", "shorts", "live", "v"].includes(path[0])) id = path[1] || "";
    }
    if (!YOUTUBE_VIDEO_ID.test(id)) return null;
    const start = parseYouTubeStart(url.searchParams.get("t") || url.searchParams.get("start"));
    const embedUrl = `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1${start ? `&start=${start}` : ""}`;
    const watchUrl = `https://www.youtube.com/watch?v=${id}${start ? `&t=${start}s` : ""}`;
    return { id, start, embedUrl, watchUrl };
  }

  // src/songs.ts
  function countLabel(count, singular, plural = singular + "s") {
    return `${count} ${count === 1 ? singular : plural}`;
  }
  function hasText(value) {
    return typeof value === "string" && value.trim() !== "";
  }
  function normalizeSong(song) {
    const result = { ...song };
    if (result.lyrics == null && typeof result.content === "string") {
      result.lyrics = parseSongSection(result.content, "Lyrics");
      if (typeof result.chords !== "string") {
        result.chords = parseSongSection(result.content, "Chords");
      }
    }
    for (const field of SONG_STRING_FIELDS) {
      if (typeof result[field] !== "string") {
        result[field] = result[field] == null ? "" : String(result[field]);
      }
    }
    for (const mark of SONG_MARKS) {
      if (typeof result[mark] !== "boolean") result[mark] = false;
    }
    delete result.content;
    return result;
  }
  function songContentState(song) {
    const lyrics = hasText(song?.lyrics);
    const chords = hasText(song?.chords);
    if (lyrics && chords) return "both";
    if (lyrics) return "lyrics";
    if (chords) return "chords";
    return "empty";
  }
  var SONG_CONTENT_LABELS = {
    both: "Lyrics and chords",
    lyrics: "Lyrics only",
    chords: "Chords only",
    empty: "No lyrics or chords"
  };
  var SONG_MARKS = ["starred", "flagged"];
  function songMarksLabel(song) {
    if (song?.starred && song?.flagged) return "Starred and flagged";
    if (song?.starred) return "Starred";
    if (song?.flagged) return "Flagged";
    return "";
  }
  function songOpenLabel(song) {
    const label = songMarksLabel(song);
    return "View song: " + song.title + (label ? " (" + label.toLowerCase() + ")" : "");
  }
  var SONG_MARK_SAVE_ERRORS = {
    starred: "Couldn't save the star. Try again.",
    flagged: "Couldn't save the flag. Try again."
  };
  function songMarkTitle(mark, on) {
    if (mark === "starred") return on ? "Starred. Select to remove the star" : "Star this song";
    return on ? "Flagged. Select to remove the flag" : "Flag this song";
  }
  var CONTENT_FILTER_OPTIONS = [
    { key: "lyrics", label: "Has lyrics", icon: SONG_ICON_LYRICS },
    { key: "chords", label: "Has chords", icon: SONG_ICON_CHORDS },
    { key: "empty", label: "Empty", title: "No lyrics or chords yet", icon: SONG_ICON_NONE, groupEnd: true },
    { key: "starred", label: "Starred", title: "Only starred songs", icon: SONG_MARK_FILTER_ICON_STAR },
    { key: "flagged", label: "Flagged", title: "Only flagged songs", icon: SONG_MARK_FILTER_ICON_FLAG }
  ];
  function noContentFilters() {
    return { lyrics: false, chords: false, empty: false, starred: false, flagged: false };
  }
  var SONG_TEXT_FIELDS = ["lyrics", "chords", "notes"];
  var SONG_STRING_FIELDS = [...SONG_TEXT_FIELDS, "youtube"];
  var SONG_VIEWS = [...SONG_TEXT_FIELDS, "youtube"];
  function songViews(song) {
    return SONG_VIEWS.filter((field) => field === "youtube" ? !!parseYouTubeUrl(song?.youtube) : hasText(song?.[field]));
  }
  function songView(song, preferred) {
    const views = songViews(song);
    if (!views.length) return "empty";
    return views.includes(preferred) ? preferred : views[0];
  }
  function songKey(song) {
    return `${(song.title || "").trim().toLowerCase()}\0${(song.artist || "").trim().toLowerCase()}`;
  }
  function buildSongSearchUrl(kind, title, artist) {
    const t = String(title ?? "").trim();
    if (!t) return "";
    const a = String(artist ?? "").trim();
    const terms = [`"${t}"`];
    if (a) terms.push(a);
    terms.push(kind === "chords" ? "chords site:ultimate-guitar.com" : "lyrics");
    return "https://www.google.com/search?q=" + encodeURIComponent(terms.join(" "));
  }
  var SONG_LIMITS = { title: 100, artist: 100, genre: 50, lyrics: 2e4, chords: 2e4, notes: 2e4, youtube: 2e3 };
  var SONG_FIELD_LABELS = { title: "Title", artist: "Artist", genre: "Genre", lyrics: "Lyrics", chords: "Chords", notes: "Notes", youtube: "YouTube" };
  function normalizeSongField(field, value) {
    const text = String(value ?? "").replace(/\r\n?/g, "\n");
    return SONG_TEXT_FIELDS.includes(field) ? text : text.trim();
  }
  function songFieldLength(field, value) {
    let count = 0;
    for (const _ of normalizeSongField(field, value)) count++;
    return count;
  }
  function songFieldError(field, value) {
    const length = songFieldLength(field, value);
    const max = SONG_LIMITS[field];
    if (length <= max) return "";
    return `${SONG_FIELD_LABELS[field]} must be ${max.toLocaleString("en-US")} characters or fewer (currently ${length.toLocaleString("en-US")}).`;
  }
  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // src/markdown.ts
  function parseSongMarkdown(content, filename) {
    const lines = content.split("\n");
    const song = {
      id: generateId(),
      title: "",
      artist: "",
      genre: "",
      lyrics: "",
      chords: "",
      notes: "",
      youtube: "",
      filename,
      importedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    const titleMatch = content.match(/^#\s+(.+)$/m);
    if (titleMatch) {
      song.title = titleMatch[1].trim();
    } else {
      song.title = filename.replace(/\.md$/, "").replace(/_/g, " ");
    }
    const artistMatch = content.match(/\*\*Artist\*\*:\s*\[?([^\]\n\(]+)/);
    if (artistMatch) {
      song.artist = artistMatch[1].trim();
    }
    const genreMatch = content.match(/\*\*Genre\*\*:\s*(.+)/);
    if (genreMatch) {
      song.genre = genreMatch[1].trim();
    }
    song.lyrics = parseSongSection(content, "Lyrics");
    song.chords = parseSongSection(content, "Chords");
    song.notes = parseSongSection(content, "Notes", { raw: true });
    const youtubeMatch = content.match(/^\*\*YouTube\*\*:[ \t]*(.*)$/im);
    if (youtubeMatch) {
      const value = youtubeMatch[1].trim();
      const link = value.match(/^\[[^\]]*\]\(([^)\s]+)\)/);
      song.youtube = link ? link[1] : value;
    }
    return song;
  }
  function parseSongSection(content, heading, { raw = false } = {}) {
    const lines = content.replace(/\r\n?/g, "\n").split("\n");
    const section = [];
    let inSection = false;
    let fence = null;
    let payloadStart = -1;
    let payloadEnd = -1;
    for (const line of lines) {
      if (!fence && /^##[ \t]+/.test(line)) {
        if (inSection) break;
        if (line.trimEnd() === `## ${heading}`) inSection = true;
        continue;
      }
      const opening = !fence && line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
      const closing = fence && line.match(/^ {0,3}(`+|~+)[ \t]*$/);
      if (closing && closing[1][0] === fence[0] && closing[1].length >= fence.length) {
        fence = null;
        if (inSection && payloadStart >= 0 && payloadEnd < 0) payloadEnd = section.length;
      } else if (opening && (opening[1][0] !== "`" || !opening[2].includes("`"))) {
        fence = opening[1];
        if (inSection && payloadStart < 0) payloadStart = section.length + 1;
      }
      if (inSection) section.push(line);
    }
    if (!raw && payloadStart >= 0 && payloadEnd >= 0) {
      return section.slice(payloadStart, payloadEnd).join("\n");
    }
    while (section.length && /^[ \t]*$/.test(section[0])) section.shift();
    while (section.length && /^[ \t]*$/.test(section[section.length - 1])) section.pop();
    return section.join("\n");
  }
  function parseArtistMarkdown(content, filename) {
    const artist = {
      id: generateId(),
      name: "",
      bio: "",
      bioHtml: "",
      content,
      filename,
      importedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    const nameMatch = content.match(/^#\s+(.+)$/m);
    if (nameMatch) {
      artist.name = nameMatch[1].trim();
    } else {
      artist.name = filename.replace(/\.md$/, "").replace(/_/g, " ");
    }
    const aboutMatch = content.match(/## About\s*\n([\s\S]*?)(?=##|$)/);
    if (aboutMatch) {
      artist.bio = aboutMatch[1].trim();
      if (typeof marked !== "undefined") {
        artist.bioHtml = marked.parse(aboutMatch[1].trim());
      }
    }
    return artist;
  }
  function detectFileType(content, filename) {
    if (content.includes("## Lyrics") || content.includes("## Chords") || content.includes("**Genre**:")) {
      return "song";
    }
    if (content.includes("## About") || content.includes("## Songs")) {
      return "artist";
    }
    if (filename.toLowerCase().includes("artist")) {
      return "artist";
    }
    return "song";
  }

  // src/notes.ts
  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }
  var notesMarked = typeof marked !== "undefined" ? new marked.Marked({ gfm: true }) : null;
  var NOTES_ALLOWED_TAGS = /* @__PURE__ */ new Set([
    "A",
    "B",
    "BLOCKQUOTE",
    "BR",
    "CODE",
    "DEL",
    "DETAILS",
    "EM",
    "H1",
    "H2",
    "H3",
    "H4",
    "H5",
    "H6",
    "HR",
    "I",
    "INPUT",
    "KBD",
    "LI",
    "OL",
    "P",
    "PRE",
    "S",
    "STRONG",
    "SUB",
    "SUMMARY",
    "SUP",
    "TABLE",
    "TBODY",
    "TD",
    "TH",
    "THEAD",
    "TR",
    "UL"
  ]);
  var NOTES_DROP_TAGS = /* @__PURE__ */ new Set([
    "SCRIPT",
    "STYLE",
    "IFRAME",
    "OBJECT",
    "EMBED",
    "TEMPLATE",
    "SVG",
    "MATH",
    "FORM",
    "TEXTAREA",
    "SELECT",
    "BUTTON",
    "NOSCRIPT",
    "LINK",
    "META",
    "BASE",
    "FRAME",
    "FRAMESET"
  ]);
  var NOTES_ALLOWED_ATTRS = {
    A: ["href", "title"],
    INPUT: ["type", "checked", "disabled"],
    OL: ["start"],
    TD: ["align"],
    TH: ["align"],
    CODE: ["class"],
    DETAILS: ["open"]
  };
  function isSafeUrl(url) {
    const value = url.trim();
    return value.startsWith("#") || /^(https?:|mailto:)/i.test(value);
  }
  function sanitizeNotesHtml(html) {
    const template = document.createElement("template");
    template.innerHTML = html;
    const clean = (parent) => {
      for (const node of [...parent.childNodes]) {
        if (node.nodeType === Node.COMMENT_NODE) {
          node.remove();
          continue;
        }
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        const tag = node.tagName.toUpperCase();
        if (NOTES_DROP_TAGS.has(tag)) {
          node.remove();
          continue;
        }
        if (tag === "IMG") {
          const link = document.createElement("a");
          link.setAttribute("href", node.getAttribute("src") || "");
          link.textContent = node.getAttribute("alt") || "Image";
          node.replaceWith(link);
          clean({ childNodes: [link] });
          continue;
        }
        clean(node);
        if (!NOTES_ALLOWED_TAGS.has(tag) || tag === "INPUT" && node.getAttribute("type") !== "checkbox") {
          node.replaceWith(...node.childNodes);
          continue;
        }
        const allowed = NOTES_ALLOWED_ATTRS[tag] || [];
        for (const attr of [...node.attributes]) {
          if (!allowed.includes(attr.name)) node.removeAttribute(attr.name);
        }
        if (tag === "INPUT") node.setAttribute("disabled", "");
        if (tag === "A") {
          const href = node.getAttribute("href");
          if (href && !isSafeUrl(href)) node.removeAttribute("href");
          if (node.getAttribute("href") && !node.getAttribute("href").trim().startsWith("#")) {
            node.setAttribute("target", "_blank");
            node.setAttribute("rel", "noopener noreferrer");
          }
        }
      }
    };
    clean(template.content);
    return template.innerHTML;
  }
  function renderNotesHtml(text) {
    if (!hasText(text)) return "";
    if (!notesMarked) return `<pre>${escapeHtml(text)}</pre>`;
    return sanitizeNotesHtml(notesMarked.parse(text));
  }

  // src/setlist-reorder.ts
  var EDGE = 56;
  var MAX_SCROLL_STEP = 16;
  var LIFT_VIBRATION_MS = 10;
  function startPointerReorder(options) {
    const { event, row, list, scroller, slot, getRows, onMove, onEnd } = options;
    const pointerId = event.pointerId;
    const handle = event.currentTarget instanceof Element ? event.currentTarget : null;
    const grabOffset = event.clientY - row.getBoundingClientRect().top;
    let pointerY = event.clientY;
    let scrollFrame = 0;
    let settleFrame = 0;
    let ended = false;
    try {
      handle?.setPointerCapture(pointerId);
    } catch {
    }
    if (typeof navigator.vibrate === "function") navigator.vibrate(LIFT_VIBRATION_MS);
    const place = () => {
      const layoutTop = list.getBoundingClientRect().top + list.clientTop + row.offsetTop;
      const offset = pointerY - grabOffset - layoutTop;
      row.style.transform = `translateY(${offset}px) scale(1.02)`;
      if (slot) {
        slot.style.top = `${row.offsetTop}px`;
        slot.style.height = `${row.offsetHeight}px`;
      }
    };
    const checkMidpoints = () => {
      const rows = getRows();
      const index = rows.indexOf(row);
      if (index < 0) return false;
      const next = rows[index + 1];
      if (next) {
        const rect = next.getBoundingClientRect();
        if (pointerY > rect.top + rect.height / 2) {
          onMove(index + 1);
          return true;
        }
      }
      const previous = rows[index - 1];
      if (previous) {
        const rect = previous.getBoundingClientRect();
        if (pointerY < rect.top + rect.height / 2) {
          onMove(index - 1);
          return true;
        }
      }
      return false;
    };
    const update = () => {
      const moved = checkMidpoints();
      place();
      if (moved && !settleFrame) {
        settleFrame = requestAnimationFrame(() => {
          settleFrame = 0;
          if (!ended) update();
        });
      }
    };
    const scrollStep = () => {
      const rect = scroller.getBoundingClientRect();
      if (pointerY > rect.bottom - EDGE) {
        return Math.ceil(Math.min(1, (pointerY - (rect.bottom - EDGE)) / EDGE) * MAX_SCROLL_STEP);
      }
      if (pointerY < rect.top + EDGE) {
        return -Math.ceil(Math.min(1, (rect.top + EDGE - pointerY) / EDGE) * MAX_SCROLL_STEP);
      }
      return 0;
    };
    const scrollLoop = () => {
      scrollFrame = 0;
      if (ended) return;
      const step = scrollStep();
      if (!step) return;
      const before = scroller.scrollTop;
      scroller.scrollTop += step;
      if (scroller.scrollTop !== before) update();
      scrollFrame = requestAnimationFrame(scrollLoop);
    };
    const onPointerMove = (e) => {
      if (e.pointerId !== pointerId) return;
      e.preventDefault();
      pointerY = e.clientY;
      update();
      if (!scrollFrame && scrollStep()) scrollFrame = requestAnimationFrame(scrollLoop);
    };
    const finish = (cancelled) => {
      if (ended) return;
      ended = true;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      window.removeEventListener("keydown", onKeyDown, true);
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      if (settleFrame) cancelAnimationFrame(settleFrame);
      row.style.transform = "";
      try {
        if (handle?.hasPointerCapture(pointerId)) handle.releasePointerCapture(pointerId);
      } catch {
      }
      onEnd(cancelled);
    };
    const onPointerUp = (e) => {
      if (e.pointerId === pointerId) finish(false);
    };
    const onPointerCancel = (e) => {
      if (e.pointerId === pointerId) finish(false);
    };
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      finish(true);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: false });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);
    window.addEventListener("keydown", onKeyDown, true);
    place();
    return { cancel: () => finish(true) };
  }

  // src/setlist-draft.ts
  var SETLIST_DRAFT_PREFIX = "songbook-setlist-draft:";
  function isStoredSetlistDraft(value) {
    if (!value || typeof value !== "object") return false;
    const draft = value;
    return Array.isArray(draft.songIds) && draft.songIds.every((id) => typeof id === "string") && typeof draft.name === "string" && typeof draft.description === "string" && typeof draft.changedAt === "string" && "baseUpdatedAt" in draft && (draft.baseUpdatedAt === null || typeof draft.baseUpdatedAt === "string");
  }
  function readSetlistDraft(id) {
    try {
      const raw = localStorage.getItem(SETLIST_DRAFT_PREFIX + id);
      if (raw === null) return null;
      let parsed = null;
      try {
        parsed = JSON.parse(raw);
      } catch {
        parsed = null;
      }
      if (isStoredSetlistDraft(parsed)) {
        const { songIds, name, description, changedAt, baseUpdatedAt } = parsed;
        return { songIds, name, description, changedAt, baseUpdatedAt };
      }
      localStorage.removeItem(SETLIST_DRAFT_PREFIX + id);
    } catch (error) {
      console.error("Error reading setlist draft:", error);
    }
    return null;
  }
  function writeSetlistDraft(id, draft) {
    try {
      localStorage.setItem(SETLIST_DRAFT_PREFIX + id, JSON.stringify(draft));
    } catch (error) {
      console.error("Error keeping setlist draft:", error);
    }
  }
  function deleteSetlistDraft(id) {
    try {
      localStorage.removeItem(SETLIST_DRAFT_PREFIX + id);
    } catch (error) {
      console.error("Error deleting setlist draft:", error);
    }
  }
  function storedDraftIds() {
    const ids = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(SETLIST_DRAFT_PREFIX)) ids.push(key.slice(SETLIST_DRAFT_PREFIX.length));
    }
    return ids;
  }
  function deleteAllSetlistDrafts() {
    try {
      for (const id of storedDraftIds()) localStorage.removeItem(SETLIST_DRAFT_PREFIX + id);
    } catch (error) {
      console.error("Error deleting setlist drafts:", error);
    }
  }
  function pruneSetlistDrafts(keepIds) {
    try {
      for (const id of storedDraftIds()) {
        if (!keepIds.has(id)) localStorage.removeItem(SETLIST_DRAFT_PREFIX + id);
      }
    } catch (error) {
      console.error("Error pruning setlist drafts:", error);
    }
  }
  function moveItem(list, from, to) {
    const result = [...list];
    if (from < 0 || from >= result.length || to < 0 || to >= result.length || from === to) return result;
    const [item] = result.splice(from, 1);
    result.splice(to, 0, item);
    return result;
  }

  // src/setlist-copy.ts
  function duplicateSetlistName(name, existingNames) {
    const base = name.trim();
    const taken = new Set(existingNames.map((existing) => existing.trim().toLocaleLowerCase()));
    let candidate = `${base} (copy)`;
    for (let n = 2; taken.has(candidate.toLocaleLowerCase()); n++) {
      candidate = `${base} (copy ${n})`;
    }
    return candidate;
  }
  function duplicateSetlistSummary(total, missing) {
    const unchanged = "The original setlist doesn't change.";
    if (total === 0) return "The setlist has no songs yet. The copy will start empty.";
    if (total === 1) {
      return missing ? `Copies its 1 song, which is no longer in your library. ${unchanged}` : `Copies its 1 song. ${unchanged}`;
    }
    if (missing) {
      return `Copies all ${total} songs in the same order, including ${countLabel(missing, "song")} no longer in your library. ${unchanged}`;
    }
    return `Copies all ${total} songs in the same order. ${unchanged}`;
  }
  function buildSetlistCopy(source, name, description, id, now) {
    return {
      id,
      name: name.trim(),
      description: description.trim(),
      songIds: [...source.songIds || []],
      createdAt: now,
      updatedAt: now
    };
  }

  // src/setlist-sort.ts
  var SETLIST_SORT_OPTIONS = [
    { mode: "title-az", label: "Title, A to Z", description: "title, A to Z" },
    { mode: "title-za", label: "Title, Z to A", description: "title, Z to A" },
    { mode: "artist-az", label: "Artist, A to Z", description: "artist, A to Z" }
  ];
  var collator = new Intl.Collator(void 0, { sensitivity: "base", numeric: true });
  function sortSetlistRows(rows, findSong, mode) {
    const known = [];
    const missing = [];
    rows.forEach((row, index) => {
      const song = findSong(row.id);
      if (song) known.push({ row, song, index });
      else missing.push(row);
    });
    const title = (song) => (song.title || "").trim();
    const artist = (song) => (song.artist || "").trim();
    known.sort((a, b) => {
      let result;
      if (mode === "artist-az") {
        const aArtist = artist(a.song);
        const bArtist = artist(b.song);
        if (!aArtist !== !bArtist) return aArtist ? -1 : 1;
        result = collator.compare(aArtist, bArtist) || collator.compare(title(a.song), title(b.song));
      } else {
        const byTitle = collator.compare(title(a.song), title(b.song));
        result = (mode === "title-za" ? -byTitle : byTitle) || collator.compare(artist(a.song), artist(b.song));
      }
      return result || a.index - b.index;
    });
    return [...known.map((entry) => entry.row), ...missing];
  }

  // src/app.ts
  var SETLIST_SAVE_ERROR = "Couldn't save the setlist. Your changes are still here, so you can try again.";
  var SETLIST_DUPLICATE_ERROR = "Couldn't duplicate the setlist. Try again.";
  function alpineComponent(component) {
    return component;
  }
  function songbookApp() {
    let rowKeyCounter = 0;
    const newDraftRows = (ids) => ids.map((id) => ({ key: `r${++rowKeyCounter}`, id }));
    const setlistDetailElement = () => document.querySelector('[x-ref="setlistDetail"]');
    let pointerReorder = null;
    let refocusPending = false;
    return alpineComponent({
      // Data
      songs: [],
      artists: [],
      setlists: [],
      // UI State
      activeTab: "songs",
      searchTerm: "",
      selectedSong: null,
      songContentView: "lyrics",
      selectedArtist: null,
      artistBioExpanded: false,
      artistBioOverflows: false,
      selectedGenre: null,
      selectedSetlist: null,
      // Setlist editing (#8). The setlist opens locked; Unlock copies it into a draft, and only
      // Save writes it back. selectedSetlist is always the saved setlist.
      setlistEditing: false,
      setlistDraft: null,
      reorderMessage: "",
      // The row being dragged with a pointer, and where the drag started (for Escape).
      dragRowKey: null,
      dragFromIndex: -1,
      // The row picked up with the keyboard, and where the pick-up started (for Escape).
      pickedRowKey: null,
      pickedFromIndex: -1,
      // The row whose ⋮ menu is open, at 600px wide or less.
      openRowMenuKey: null,
      // Sorting the draft (#121): the Sort menu, and the order from just before the last sort, kept
      // for Undo sort until the next change of order. sortMovedKeys marks the rows the sort moved.
      showSortMenu: false,
      sortOptions: SETLIST_SORT_OPTIONS,
      sortUndo: null,
      sortMovedKeys: [],
      // A draft kept in localStorage, found when the setlist opened (screen 11).
      recoveredDraft: null,
      // "Save your changes?" and the action it finishes after Save or Discard.
      showUnsavedDialog: false,
      unsavedDialogAction: null,
      showImportModal: false,
      showSettingsModal: false,
      showSetlistModal: false,
      showAddSongsModal: false,
      showSongModal: false,
      showArtistModal: false,
      setlistForm: { mode: "new", id: null, name: "", description: "" },
      // True while Duplicate is writing the copy (#124, D10): blocks a second submit and closing the dialog.
      duplicatingSetlist: false,
      songForm: { id: null, title: "", artist: "", genre: "", lyrics: "", chords: "", notes: "", youtube: "" },
      artistForm: { id: null, name: "", bio: "" },
      addSongsSearch: "",
      selectedSongIds: [],
      // Song list filters (content, stars and flags), shared by every song list. Not saved, so a reload clears them.
      contentFilters: noContentFilters(),
      contentFilterOptions: CONTENT_FILTER_OPTIONS,
      performContext: null,
      // Ids of songs with a star or flag write in progress: one write per song at a time (#123).
      savingMarks: [],
      // Whether the browser has a network connection, for the YouTube view.
      isOnline: navigator.onLine !== false,
      // YouTube's player needs to know the page's address, which a file:// page does not
      // send, so it shows "Error 153" there. Only web addresses get the player.
      canPlayVideo: /^https?:$/.test(location.protocol),
      isDragging: false,
      loading: false,
      updateAvailable: false,
      waitingWorker: null,
      loadingMessage: "",
      // Settings
      darkMode: true,
      // Toasts
      toasts: [],
      // Computed
      // Songs matching the search box, before the content filters.
      get searchedSongs() {
        if (!this.searchTerm) return this.songs;
        const term = this.searchTerm.toLowerCase();
        return this.songs.filter(
          (song) => song.title.toLowerCase().includes(term) || song.artist && song.artist.toLowerCase().includes(term)
        );
      },
      get filteredSongs() {
        return this.filterByContent(this.searchedSongs);
      },
      get hasContentFilter() {
        return Object.values(this.contentFilters).some(Boolean);
      },
      // Empty can't be combined with Has lyrics or Has chords: ticking it clears them, and the reverse.
      // Starred and Flagged combine with any filter.
      setContentFilter(key, checked) {
        const filters = { ...this.contentFilters, [key]: checked };
        if (checked && key === "empty") {
          filters.lyrics = false;
          filters.chords = false;
        } else if (checked && (key === "lyrics" || key === "chords")) {
          filters.empty = false;
        }
        this.contentFilters = filters;
      },
      clearContentFilters() {
        this.contentFilters = noContentFilters();
      },
      // Every ticked filter must match: Has lyrics and Has chords together mean both, and
      // Starred and Flagged together mean both marks. A missing song matches only when no filter is on.
      matchesContentFilters(song) {
        if (!this.hasContentFilter) return true;
        if (!song) return false;
        if (this.contentFilters.starred && !song.starred) return false;
        if (this.contentFilters.flagged && !song.flagged) return false;
        const lyrics = hasText(song.lyrics);
        const chords = hasText(song.chords);
        if (this.contentFilters.empty) return !lyrics && !chords;
        return (!this.contentFilters.lyrics || lyrics) && (!this.contentFilters.chords || chords);
      },
      filterByContent(songs) {
        return this.hasContentFilter ? songs.filter((song) => this.matchesContentFilters(song)) : songs;
      },
      setlistMatchCount(setlist) {
        return this.getSetlistSongs(setlist).filter((entry) => this.matchesContentFilters(entry.song)).length;
      },
      contentFilterSummary(shown, total) {
        return `Showing ${shown} of ${total} ${total === 1 ? "song" : "songs"}`;
      },
      get filteredArtists() {
        if (!this.searchTerm) return this.artists;
        const term = this.searchTerm.toLowerCase();
        return this.artists.filter(
          (artist) => artist.name.toLowerCase().includes(term)
        );
      },
      // Genres stay in sync with song edits, imports, and deletions.
      get genres() {
        const groups = /* @__PURE__ */ new Map();
        for (const song of this.songs) {
          const name = (song.genre || "").trim();
          if (!name) continue;
          const key = name.toLowerCase();
          if (!groups.has(key)) groups.set(key, { key, name, songCount: 0 });
          groups.get(key).songCount++;
        }
        return [...groups.values()].sort((a, b) => a.name.localeCompare(b.name));
      },
      get filteredGenres() {
        const term = this.searchTerm.toLowerCase();
        return this.genres.filter((genre) => genre.key.includes(term));
      },
      get genreSongs() {
        return this.songs.filter((song) => (song.genre || "").trim().toLowerCase() === this.selectedGenre?.key);
      },
      get filteredSetlists() {
        if (!this.searchTerm) return this.setlists;
        const term = this.searchTerm.toLowerCase();
        return this.setlists.filter(
          (setlist) => setlist.name.toLowerCase().includes(term)
        );
      },
      // Whether the draft differs from the saved setlist: song order, or the trimmed name or description.
      get setlistDirty() {
        const draft = this.setlistDraft;
        const saved = this.selectedSetlist;
        if (!this.setlistEditing || !draft || !saved) return false;
        const savedIds = saved.songIds || [];
        return draft.rows.length !== savedIds.length || draft.rows.some((row, index) => row.id !== savedIds[index]) || draft.name.trim() !== (saved.name || "").trim() || draft.description.trim() !== (saved.description || "").trim();
      },
      // The rows of the setlist detail: the draft while editing, else the saved entries.
      get setlistRows() {
        if (this.setlistEditing && this.setlistDraft) {
          return this.setlistDraft.rows.map((row) => ({
            key: row.key,
            id: row.id,
            song: this.songs.find((s) => s.id === row.id) || null
          }));
        }
        return this.getSetlistSongs(this.selectedSetlist).map((entry, index) => ({ key: `saved-${index}`, ...entry }));
      },
      get setlistTotal() {
        if (this.setlistEditing && this.setlistDraft) return this.setlistDraft.rows.length;
        return this.selectedSetlist?.songIds?.length || 0;
      },
      get setlistTitle() {
        if (this.setlistEditing && this.setlistDraft) return this.setlistDraft.name;
        return this.selectedSetlist?.name || "";
      },
      // The setlist dialog's heading, by mode (#124).
      get setlistDialogTitle() {
        if (this.setlistForm.mode === "edit") return "Name and description";
        if (this.setlistForm.mode === "duplicate") return "Duplicate setlist";
        return "New Setlist";
      },
      // The setlist dialog's main button, by mode (#124).
      get setlistSubmitLabel() {
        if (this.setlistForm.mode === "edit") return "Done";
        if (this.setlistForm.mode === "duplicate") return this.duplicatingSetlist ? "Duplicating\u2026" : "Duplicate";
        return "Save";
      },
      // The message under Name in the Duplicate dialog when the name is empty (#124, D12).
      get setlistNameError() {
        if (this.setlistForm.mode !== "duplicate" || this.setlistForm.name.trim()) return "";
        return "Enter a name for the new setlist.";
      },
      // The Duplicate dialog's line saying what will be copied (#124, D13).
      get duplicateSummary() {
        if (this.setlistForm.mode !== "duplicate") return "";
        const source = this.setlists.find((s) => s.id === this.setlistForm.id);
        const songIds = source?.songIds || [];
        const missing = songIds.filter((id) => !this.songs.some((song) => song.id === id)).length;
        return duplicateSetlistSummary(songIds.length, missing);
      },
      get setlistDescription() {
        if (this.setlistEditing && this.setlistDraft) return this.setlistDraft.description;
        return this.selectedSetlist?.description || "";
      },
      // When the kept draft last changed, for the notice.
      get setlistNoticeTime() {
        if (!this.recoveredDraft) return "";
        return new Date(this.recoveredDraft.changedAt).toLocaleString(void 0, {
          weekday: "long",
          day: "numeric",
          month: "long",
          hour: "2-digit",
          minute: "2-digit"
        });
      },
      // Whether the saved setlist changed after the kept draft started. A missing updatedAt counts as null.
      get recoveredDraftIsStale() {
        if (!this.recoveredDraft || !this.selectedSetlist) return false;
        return (this.recoveredDraft.baseUpdatedAt ?? null) !== (this.selectedSetlist.updatedAt ?? null);
      },
      // The title used in labels and announcements; missing songs have none of their own.
      setlistRowTitle(row) {
        return row.song ? row.song.title : "Song no longer in library";
      },
      // Songs matching the Add Songs search box, before the content filters.
      get addSongsSearched() {
        if (!this.addSongsSearch) return this.songs;
        const term = this.addSongsSearch.toLowerCase();
        return this.songs.filter(
          (song) => song.title.toLowerCase().includes(term) || song.artist && song.artist.toLowerCase().includes(term)
        );
      },
      get addSongsFiltered() {
        return this.filterByContent(this.addSongsSearched);
      },
      focusTicket: 0,
      // Lifecycle
      async init() {
        window.addEventListener("online", () => {
          this.isOnline = true;
        });
        window.addEventListener("offline", () => {
          this.isOnline = false;
        });
        this.watchModalFocus("showSongModal", "songDialog", "#song-title");
        this.watchModalFocus("showArtistModal", "artistDialog", "#artist-name");
        this.watchModalFocus("showSetlistModal", "setlistDialog", "#setlist-name", () => this.setlistForm.mode === "duplicate");
        this.watchModalFocus("showAddSongsModal", "addSongsDialog", "input");
        this.watchModalFocus("selectedSong", "songDetail", "button");
        this.watchModalFocus("selectedArtist", "artistDetail", "button");
        this.watchModalFocus("selectedGenre", "genreDetail", "button");
        this.watchModalFocus("selectedSetlist", "setlistDetail", "button");
        this.watchModalFocus("showUnsavedDialog", "unsavedDialog", "[data-initial-focus]");
        this.loadSettings();
        this.loading = true;
        this.loadingMessage = "Loading your collection...";
        try {
          const [songs, artists, setlists] = await Promise.all([
            dbGetAll("songs"),
            dbGetAll("artists"),
            dbGetAll("setlists")
          ]);
          this.songs = (await this.migrateSongs(songs)).sort((a, b) => a.title.localeCompare(b.title));
          this.artists = artists.sort((a, b) => a.name.localeCompare(b.name));
          this.setlists = setlists.sort((a, b) => a.name.localeCompare(b.name));
          pruneSetlistDrafts(new Set(this.setlists.map((setlist) => setlist.id)));
        } catch (error) {
          console.error("Error loading data:", error);
          this.showToast("Error loading collection", "error");
        }
        this.loading = false;
        this.$watch("selectedSong || selectedArtist || selectedGenre || selectedSetlist", (value) => {
          document.body.classList.toggle("modal-open", !!value);
        });
        this.$watch("setlistEditing", (value) => {
          document.body.classList.toggle("setlist-editing", !!value);
        });
        this.$watch("selectedSetlist?.id", (id, oldId) => {
          if (id !== oldId) this.resetSetlistEditing();
        });
        this.registerServiceWorker();
      },
      // Put stored songs into the standard shape. Only changed songs are
      // written back, so a collection is migrated once. A failed write keeps
      // the song in memory and tries again at the next start-up, so one bad
      // write never hides the collection.
      async migrateSongs(songs) {
        const result = [];
        let failed = 0;
        for (const song of songs) {
          const normalized = normalizeSong(song);
          if (JSON.stringify(normalized) !== JSON.stringify(song)) {
            try {
              await dbPut("songs", normalized);
            } catch (error) {
              failed++;
              console.error("Error updating saved song:", song.id, error);
            }
          }
          result.push(normalized);
        }
        if (failed) {
          this.showToast(failed === 1 ? "1 saved song could not be updated to the new format. It will be tried again next time." : `${failed} saved songs could not be updated to the new format. They will be tried again next time.`, "error");
        }
        return result;
      },
      get currentSongView() {
        return songView(this.selectedSong, this.songContentView);
      },
      // List tile class, label and icon for a song's lyrics/chords content.
      songContentClass(song) {
        return "song-content-" + songContentState(song);
      },
      songContentLabel(song) {
        return SONG_CONTENT_LABELS[songContentState(song)];
      },
      songContentIcon(song) {
        return SONG_CONTENT_ICONS[songContentState(song)];
      },
      // Stars and flags (#123): marker label and icons, row name and button tooltip.
      songMarksLabel(song) {
        return songMarksLabel(song);
      },
      songMarksIcon(song) {
        return (song.starred ? SONG_MARK_ICON_STAR : "") + (song.flagged ? SONG_MARK_ICON_FLAG : "");
      },
      songOpenLabel(song) {
        return songOpenLabel(song);
      },
      songMarkTitle(mark, on) {
        return songMarkTitle(mark, on);
      },
      // Star or flag the open song, or remove the mark, and save it straight away. A mark change
      // updates updatedAt, so an import on another device carries it over. The song object is
      // changed in place, so every list showing it updates; selectedSong is never reassigned.
      // If the write fails, the mark and updatedAt go back and an error toast shows.
      async toggleSongMark(mark) {
        const song = this.selectedSong;
        if (!song || this.savingMarks.includes(song.id)) return;
        const previous = song[mark];
        const previousUpdatedAt = song.updatedAt;
        song[mark] = !previous;
        song.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
        this.savingMarks.push(song.id);
        try {
          await dbPut("songs", JSON.parse(JSON.stringify(song)));
        } catch (error) {
          console.error("Error saving song mark:", error);
          song[mark] = previous;
          if (previousUpdatedAt === void 0) delete song.updatedAt;
          else song.updatedAt = previousUpdatedAt;
          this.showToast(SONG_MARK_SAVE_ERRORS[mark], "error");
        } finally {
          this.savingMarks = this.savingMarks.filter((id) => id !== song.id);
        }
      },
      genreIconName(key) {
        return genreIconName(key);
      },
      genreIcon(key) {
        return genreIcon(key);
      },
      get songViews() {
        return songViews(this.selectedSong);
      },
      get showSongToggle() {
        return this.songViews.length > 1;
      },
      songViewLabel(view) {
        return SONG_FIELD_LABELS[view];
      },
      // The selected song's YouTube video, or null.
      get songVideo() {
        return parseYouTubeUrl(this.selectedSong?.youtube);
      },
      renderNotes(text) {
        return renderNotesHtml(text);
      },
      async registerServiceWorker() {
        if (!("serviceWorker" in navigator)) return;
        try {
          let hadController = !!navigator.serviceWorker.controller;
          let refreshing = false;
          navigator.serviceWorker.addEventListener("controllerchange", () => {
            const replacingController = hadController;
            hadController = !!navigator.serviceWorker.controller;
            if (!replacingController || !hadController || refreshing) return;
            refreshing = true;
            window.location.reload();
          });
          const registration = await navigator.serviceWorker.register("./sw.js");
          const watch = (worker) => {
            worker.addEventListener("statechange", () => {
              if (worker.state === "installed" && navigator.serviceWorker.controller) {
                this.waitingWorker = worker;
                this.updateAvailable = true;
              }
            });
          };
          if (registration.waiting && navigator.serviceWorker.controller) {
            this.waitingWorker = registration.waiting;
            this.updateAvailable = true;
          }
          if (registration.installing) watch(registration.installing);
          registration.addEventListener("updatefound", () => watch(registration.installing));
          const checkForUpdate = () => {
            if (registration.active) registration.update().catch(() => {
            });
          };
          checkForUpdate();
          document.addEventListener("visibilitychange", () => {
            if (document.visibilityState === "visible") checkForUpdate();
          });
          setInterval(() => {
            if (document.visibilityState === "visible") checkForUpdate();
          }, 60 * 60 * 1e3);
        } catch (error) {
          console.log("Service worker registration skipped:", error);
        }
      },
      applyUpdate() {
        this.waitingWorker?.postMessage({ type: "SKIP_WAITING" });
      },
      get hasFormModal() {
        return this.showSongModal || this.showArtistModal || this.showSetlistModal || this.showAddSongsModal || this.showUnsavedDialog;
      },
      // Move focus only when an overlay opens or closes, not when its data changes.
      // selectText: when it returns true, the focused input's text is also selected (#124, D11).
      watchModalFocus(property, dialogRef, initialSelector, selectText = () => false) {
        let opener = null;
        this.$watch(property, (isOpen, wasOpen) => {
          if (!!isOpen === !!wasOpen) return;
          if (isOpen) {
            opener = document.activeElement;
            const ticket = ++this.focusTicket;
            let frames = 0;
            const focusWhenRenderable = () => {
              if (ticket !== this.focusTicket || !this[property]) return;
              const target = this.$refs[dialogRef]?.querySelector(initialSelector);
              if (target && target.getClientRects().length && !target.closest("[inert]")) {
                target.focus();
                if (selectText() && target instanceof HTMLInputElement) target.select();
              } else if (++frames < 120) {
                requestAnimationFrame(focusWhenRenderable);
              }
            };
            this.$nextTick(focusWhenRenderable);
          } else {
            this.$nextTick(() => {
              if (this[property]) return;
              if (opener?.isConnected && opener.getClientRects().length && !opener.closest("[inert]")) {
                opener.focus();
              } else if (!this.selectedSong && !this.selectedArtist && !this.selectedGenre && !this.selectedSetlist && !this.hasFormModal) {
                this.$refs.appContainer.querySelector("main button")?.focus();
              }
            });
          }
        });
      },
      trapModalFocus(event) {
        const controls = [...event.currentTarget.querySelectorAll(
          'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href], [tabindex="0"]'
        )].filter((element) => element.getClientRects().length > 0 && !element.closest("[inert]"));
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      },
      // Settings
      loadSettings() {
        const settings = localStorage.getItem("songbook-settings");
        if (settings) {
          const parsed = JSON.parse(settings);
          this.darkMode = parsed.darkMode ?? true;
        }
      },
      saveSettings() {
        localStorage.setItem("songbook-settings", JSON.stringify({
          darkMode: this.darkMode
        }));
      },
      // File Handling
      async handleDrop(event) {
        this.isDragging = false;
        const files = Array.from(event.dataTransfer.files);
        await this.processFiles(files);
      },
      async handleFileSelect(event) {
        const files = Array.from(event.target.files);
        await this.processFiles(files);
        event.target.value = "";
      },
      async processFiles(files) {
        const mdFiles = files.filter(
          (f) => f.name.endsWith(".md") || f.name.endsWith(".markdown")
        );
        if (mdFiles.length === 0) {
          this.showToast("No markdown files found", "warning");
          return;
        }
        this.loading = true;
        this.loadingMessage = `Processing ${mdFiles.length} files...`;
        let songsAdded = 0;
        let artistsAdded = 0;
        const rejected = [];
        const overLimit = [];
        for (const file of mdFiles) {
          try {
            const content = await file.text();
            const fileType = detectFileType(content, file.name);
            if (fileType === "song") {
              const song = parseSongMarkdown(content, file.name);
              const result = await this.importSongs([song], file.name);
              songsAdded += result.added + result.updated;
              rejected.push(...result.rejected);
              overLimit.push(...result.overLimit);
            } else {
              const artist = parseArtistMarkdown(content, file.name);
              await dbPut("artists", artist);
              artistsAdded++;
            }
          } catch (error) {
            console.error(`Error processing ${file.name}:`, error);
          }
        }
        const [songs, artists] = await Promise.all([
          dbGetAll("songs"),
          dbGetAll("artists")
        ]);
        this.songs = songs.sort((a, b) => a.title.localeCompare(b.title));
        this.artists = artists.sort((a, b) => a.name.localeCompare(b.name));
        this.loading = false;
        this.showToast(`Imported ${countLabel(songsAdded, "song")} and ${countLabel(artistsAdded, "artist")}`, "success");
        if (rejected.length) this.reportDuplicates(rejected);
        if (overLimit.length) this.reportOverLimit(overLimit);
      },
      // Export/Import Collection
      async exportCollection() {
        const collection = {
          version: "1.5",
          exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
          songs: this.songs,
          // songCount is derived live, so it is left out of the export.
          artists: this.artists.map(({ songCount, ...artist }) => artist),
          setlists: this.setlists
        };
        const blob = new Blob([JSON.stringify(collection, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `songbook-export-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        this.showToast("Collection exported successfully", "success");
      },
      async importCollection(event) {
        const file = event.target.files[0];
        if (!file) return;
        try {
          this.loading = true;
          this.loadingMessage = "Importing collection...";
          const content = await file.text();
          const collection = JSON.parse(content);
          if (!Array.isArray(collection.songs)) {
            throw new Error("Invalid collection format");
          }
          const songResult = await this.importSongs(collection.songs, file.name);
          if (Array.isArray(collection.artists)) {
            for (const artist of collection.artists) {
              await dbPut("artists", artist);
            }
          }
          if (Array.isArray(collection.setlists)) {
            for (const setlist of collection.setlists) {
              await dbPut("setlists", setlist);
            }
          }
          const [songs, artists, setlists] = await Promise.all([
            dbGetAll("songs"),
            dbGetAll("artists"),
            dbGetAll("setlists")
          ]);
          this.songs = songs.sort((a, b) => a.title.localeCompare(b.title));
          this.artists = artists.sort((a, b) => a.name.localeCompare(b.name));
          this.setlists = setlists.sort((a, b) => a.name.localeCompare(b.name));
          this.loading = false;
          const artistCount = Array.isArray(collection.artists) ? collection.artists.length : 0;
          this.showToast(`Imported ${countLabel(songResult.added + songResult.updated, "song")} and ${countLabel(artistCount, "artist")}`, "success");
          if (songResult.rejected.length) this.reportDuplicates(songResult.rejected);
          if (songResult.overLimit.length) this.reportOverLimit(songResult.overLimit);
        } catch (error) {
          console.error("Import error:", error);
          this.loading = false;
          this.showToast("Error importing collection", "error");
        }
        event.target.value = "";
      },
      // CRUD Operations
      viewSong(song) {
        this.selectedSong = song;
        this.songContentView = "lyrics";
        document.body.classList.add("modal-open");
      },
      viewArtist(artist) {
        this.artistBioExpanded = false;
        this.selectedArtist = artist;
        document.body.classList.add("modal-open");
      },
      // Whether the collapsed bio hides text, so "Read more" is needed.
      // Measured after the view renders, and again on resize or edit.
      measureArtistBio() {
        this.$nextTick(() => requestAnimationFrame(() => {
          const el = this.$refs.artistBio;
          if (!el || this.artistBioExpanded) return;
          this.artistBioOverflows = el.scrollHeight > el.clientHeight + 1;
        }));
      },
      async deleteSong(id) {
        const containing = this.setlists.filter((l) => (l.songIds || []).includes(id));
        if (containing.length > 0) {
          const names = containing.map((l) => `"${l.name}"`).join(", ");
          this.showToast(`This song is in ${containing.length === 1 ? "a setlist" : "setlists"} and can't be deleted. Remove it from: ${names}`, "error");
          return false;
        }
        if (!confirm("Delete this song?")) return false;
        try {
          await dbDelete("songs", id);
          this.songs = this.songs.filter((s) => s.id !== id);
          this.showToast("Song deleted", "success");
          return true;
        } catch (error) {
          this.showToast("Error deleting song", "error");
          return false;
        }
      },
      async deleteSelectedSong() {
        if (!this.selectedSong) return;
        if (await this.deleteSong(this.selectedSong.id)) this.closeSong();
      },
      async deleteArtist(id) {
        if (!confirm("Delete this artist?")) return;
        try {
          await dbDelete("artists", id);
          this.artists = this.artists.filter((a) => a.id !== id);
          this.showToast("Artist deleted", "success");
        } catch (error) {
          this.showToast("Error deleting artist", "error");
        }
      },
      async confirmClearAll() {
        if (!confirm("This will delete all songs and artists. Are you sure?")) return;
        if (!confirm("This cannot be undone. Really delete everything?")) return;
        try {
          await Promise.all([
            dbClear("songs"),
            dbClear("artists"),
            dbClear("setlists")
          ]);
          this.songs = [];
          this.artists = [];
          this.setlists = [];
          deleteAllSetlistDrafts();
          this.showSettingsModal = false;
          this.showToast("All data cleared", "success");
        } catch (error) {
          this.showToast("Error clearing data", "error");
        }
      },
      getArtistSongs(artistName) {
        if (!artistName) return [];
        return this.songs.filter(
          (s) => s.artist && s.artist.toLowerCase() === artistName.toLowerCase()
        );
      },
      // Live count of the songs listed on the artist's detail.
      // Any stored songCount (from older data or imports) is ignored.
      artistSongCount(artist) {
        return this.getArtistSongs(artist?.name).length;
      },
      // "1 song" for one song; "0 songs", "2 songs" and so on otherwise.
      songCountLabel(count) {
        return countLabel(count, "song");
      },
      // Song CRUD
      openNewSong() {
        this.songForm = { id: null, title: "", artist: "", genre: "", lyrics: "", chords: "", notes: "", youtube: "" };
        this.showSongModal = true;
      },
      openEditSong(song) {
        if (!song) return;
        this.songForm = {
          id: song.id,
          title: song.title || "",
          artist: song.artist || "",
          genre: song.genre || "",
          lyrics: song.lyrics || "",
          chords: song.chords || "",
          notes: song.notes || "",
          youtube: song.youtube || ""
        };
        this.showSongModal = true;
      },
      // Only fields the user changed are checked, so an existing over-limit value can stay.
      fieldError(field) {
        const editing = this.songForm.id ? this.songs.find((s) => s.id === this.songForm.id) : null;
        if (editing && normalizeSongField(field, this.songForm[field]) === normalizeSongField(field, editing[field])) return "";
        const error = songFieldError(field, this.songForm[field]);
        if (error || field !== "youtube") return error;
        const link = normalizeSongField("youtube", this.songForm.youtube);
        return link && !parseYouTubeUrl(link) ? "Enter a link to a YouTube video, such as https://www.youtube.com/watch?v=\u2026 or https://youtu.be/\u2026" : "";
      },
      songSearchUrl(kind) {
        return buildSongSearchUrl(kind, this.songForm.title, this.songForm.artist);
      },
      fieldCount(field) {
        return `${songFieldLength(field, this.songForm[field]).toLocaleString("en-US")} / ${SONG_LIMITS[field].toLocaleString("en-US")}`;
      },
      hasFieldErrors() {
        return Object.keys(SONG_LIMITS).some((f) => this.fieldError(f));
      },
      async saveSong() {
        const title = this.songForm.title.trim();
        if (!title || this.hasFieldErrors()) return;
        const candidate = { title, artist: this.songForm.artist };
        const editing = this.songForm.id ? this.songs.find((s) => s.id === this.songForm.id) : null;
        const unchanged = editing && songKey(editing) === songKey(candidate);
        if (!unchanged && this.songs.some((s) => s.id !== this.songForm.id && songKey(s) === songKey(candidate))) {
          this.showToast("A song with this title and artist already exists", "error");
          return;
        }
        try {
          if (this.songForm.id) {
            const song = editing;
            if (song) {
              song.title = title;
              song.artist = this.songForm.artist.trim();
              song.genre = this.songForm.genre.trim();
              song.lyrics = normalizeSongField("lyrics", this.songForm.lyrics);
              song.chords = normalizeSongField("chords", this.songForm.chords);
              song.notes = normalizeSongField("notes", this.songForm.notes);
              song.youtube = normalizeSongField("youtube", this.songForm.youtube);
              song.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
              await dbPut("songs", JSON.parse(JSON.stringify(song)));
              if (this.selectedSong?.id === song.id) {
                this.selectedSong = song;
              }
            }
            this.showToast("Song updated", "success");
          } else {
            const song = {
              id: generateId(),
              title,
              artist: this.songForm.artist.trim(),
              genre: this.songForm.genre.trim(),
              lyrics: normalizeSongField("lyrics", this.songForm.lyrics),
              chords: normalizeSongField("chords", this.songForm.chords),
              notes: normalizeSongField("notes", this.songForm.notes),
              youtube: normalizeSongField("youtube", this.songForm.youtube),
              starred: false,
              flagged: false,
              createdAt: (/* @__PURE__ */ new Date()).toISOString(),
              updatedAt: (/* @__PURE__ */ new Date()).toISOString()
            };
            await dbPut("songs", song);
            this.songs.push(song);
            this.showToast("Song created", "success");
          }
          this.songs.sort((a, b) => a.title.localeCompare(b.title));
          this.showSongModal = false;
        } catch (error) {
          console.error("Error saving song:", error);
          this.showToast("Error saving song", "error");
        }
      },
      // Artist CRUD
      openNewArtist() {
        this.artistForm = { id: null, name: "", bio: "" };
        this.showArtistModal = true;
      },
      openEditArtist(artist) {
        if (!artist) return;
        this.artistForm = {
          id: artist.id,
          name: artist.name || "",
          bio: artist.bio || ""
        };
        this.showArtistModal = true;
      },
      async saveArtist() {
        const name = this.artistForm.name.trim();
        if (!name) return;
        try {
          const bio = this.artistForm.bio.trim();
          const bioHtml = typeof marked !== "undefined" ? marked.parse(bio) : bio;
          if (this.artistForm.id) {
            const artist = this.artists.find((a) => a.id === this.artistForm.id);
            if (artist) {
              artist.name = name;
              artist.bio = bio;
              artist.bioHtml = bioHtml;
              artist.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
              await dbPut("artists", JSON.parse(JSON.stringify(artist)));
              if (this.selectedArtist?.id === artist.id) {
                this.selectedArtist = artist;
              }
            }
            this.showToast("Artist updated", "success");
          } else {
            const artist = {
              id: generateId(),
              name,
              bio,
              bioHtml,
              createdAt: (/* @__PURE__ */ new Date()).toISOString(),
              updatedAt: (/* @__PURE__ */ new Date()).toISOString()
            };
            await dbPut("artists", artist);
            this.artists.push(artist);
            this.showToast("Artist created", "success");
          }
          this.artists.sort((a, b) => a.name.localeCompare(b.name));
          this.showArtistModal = false;
        } catch (error) {
          console.error("Error saving artist:", error);
          this.showToast("Error saving artist", "error");
        }
      },
      // Setlist CRUD
      openNewSetlist() {
        this.setlistForm = { mode: "new", id: null, name: "", description: "" };
        this.showSetlistModal = true;
      },
      // Opened from the setlist detail while editing: the dialog edits the draft's name and description.
      openEditSetlist(setlist) {
        if (!setlist || !this.setlistDraft) return;
        this.setlistForm = {
          mode: "edit",
          id: setlist.id,
          name: this.setlistDraft.name,
          description: this.setlistDraft.description
        };
        this.showSetlistModal = true;
      },
      // Opened from the locked setlist detail (#124): the dialog makes a copy of the saved setlist.
      openDuplicateSetlist() {
        const source = this.selectedSetlist;
        if (!source || this.setlistEditing) return;
        this.setlistForm = {
          mode: "duplicate",
          id: source.id,
          name: duplicateSetlistName(source.name, this.setlists.map((s) => s.name)),
          description: source.description || ""
        };
        this.showSetlistModal = true;
      },
      // Cancel, ×, Escape and the backdrop. Ignored while a copy is being saved (#124, D18).
      closeSetlistModal() {
        if (this.duplicatingSetlist) return;
        this.showSetlistModal = false;
      },
      // The Enter key and the dialog's main button: Done while editing, Duplicate for a copy, Save for a new setlist.
      submitSetlistForm() {
        if (this.setlistForm.mode === "edit") this.applySetlistForm();
        else if (this.setlistForm.mode === "duplicate") this.duplicateSetlist();
        else this.saveSetlist();
      },
      // Done: puts the name and description into the draft. Nothing is saved until the edit bar's Save.
      applySetlistForm() {
        if (!this.setlistForm.name.trim() || !this.setlistDraft) return;
        this.setlistDraft.name = this.setlistForm.name;
        this.setlistDraft.description = this.setlistForm.description;
        this.showSetlistModal = false;
        this.syncSetlistDraft();
      },
      // Creates a new setlist, saves it straight away and opens it.
      async saveSetlist() {
        const name = this.setlistForm.name.trim();
        if (!name) return;
        try {
          const setlist = {
            id: generateId(),
            name,
            description: this.setlistForm.description.trim(),
            songIds: [],
            createdAt: (/* @__PURE__ */ new Date()).toISOString(),
            updatedAt: (/* @__PURE__ */ new Date()).toISOString()
          };
          await dbPut("setlists", setlist);
          this.setlists.push(setlist);
          this.showToast("Setlist created", "success");
          this.viewSetlist(setlist);
          this.setlists.sort((a, b) => a.name.localeCompare(b.name));
          this.showSetlistModal = false;
        } catch (error) {
          console.error("Error saving setlist:", error);
          this.showToast("Error saving setlist", "error");
        }
      },
      // Saves a copy of the saved setlist (never a draft) straight away and opens it (#124, D4, D8).
      async duplicateSetlist() {
        const source = this.setlists.find((s) => s.id === this.setlistForm.id);
        if (this.duplicatingSetlist || !this.setlistForm.name.trim() || !source) return;
        this.duplicatingSetlist = true;
        const copy = buildSetlistCopy(
          source,
          this.setlistForm.name,
          this.setlistForm.description,
          generateId(),
          (/* @__PURE__ */ new Date()).toISOString()
        );
        try {
          await dbPut("setlists", copy);
        } catch (error) {
          console.error("Error duplicating setlist:", error);
          this.showToast(SETLIST_DUPLICATE_ERROR, "error");
          this.$nextTick(() => this.$refs.setlistDialog?.querySelector("#setlist-name")?.focus());
          return;
        } finally {
          this.duplicatingSetlist = false;
        }
        this.setlists.push(copy);
        this.showToast("Setlist duplicated", "success");
        this.viewSetlist(copy);
        this.setlists.sort((a, b) => a.name.localeCompare(b.name));
        this.showSetlistModal = false;
      },
      async deleteSetlist(id) {
        if (!confirm("Delete this setlist?")) return;
        try {
          await dbDelete("setlists", id);
          deleteSetlistDraft(id);
          this.setlists = this.setlists.filter((s) => s.id !== id);
          if (this.selectedSetlist?.id === id) this.selectedSetlist = null;
          this.showToast("Setlist deleted", "success");
        } catch (error) {
          this.showToast("Error deleting setlist", "error");
        }
      },
      // Always opens locked. A kept draft shows the notice on screen 11.
      viewSetlist(setlist) {
        this.selectedSetlist = setlist;
        this.recoveredDraft = readSetlistDraft(setlist.id);
        document.body.classList.add("modal-open");
      },
      // Resolve ordered songIds to song objects (null entry = missing song)
      getSetlistSongs(setlist) {
        if (!setlist || !setlist.songIds) return [];
        return setlist.songIds.map((id) => ({
          id,
          song: this.songs.find((s) => s.id === id) || null
        }));
      },
      async persistSetlist(setlist) {
        setlist.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
        await dbPut("setlists", JSON.parse(JSON.stringify(setlist)));
      },
      // Setlist editing (#8)
      unlockSetlist() {
        const saved = this.selectedSetlist;
        if (!saved) return;
        if (this.recoveredDraft) {
          this.resumeDraft();
          return;
        }
        this.setlistDraft = {
          rows: newDraftRows(saved.songIds || []),
          name: saved.name,
          description: saved.description || "",
          baseUpdatedAt: saved.updatedAt ?? null
        };
        this.startSetlistEditing();
      },
      // Resume editing on the notice: restores the kept draft, with new row keys.
      resumeDraft() {
        const saved = this.selectedSetlist;
        const stored = this.recoveredDraft;
        if (!saved || !stored) return;
        this.setlistDraft = {
          rows: newDraftRows(stored.songIds),
          name: stored.name,
          description: stored.description,
          baseUpdatedAt: saved.updatedAt ?? null
        };
        this.recoveredDraft = null;
        this.startSetlistEditing();
        this.syncSetlistDraft(stored.changedAt);
      },
      // Discard on the notice.
      discardRecoveredDraft() {
        if (!this.selectedSetlist) return;
        deleteSetlistDraft(this.selectedSetlist.id);
        this.recoveredDraft = null;
        this.focusInSetlist(() => setlistDetailElement().querySelector(".lock-btn"));
      },
      startSetlistEditing() {
        this.setlistEditing = true;
        this.announce(`Editing ${this.setlistDraft?.name}. Changes aren't saved until you select Save.`);
        this.focusInSetlist(() => setlistDetailElement().querySelector(".drag-handle") || setlistDetailElement().querySelector("[data-add-songs]"));
      },
      // Memory only: clears the draft and every drag, pick-up and menu state. Never touches localStorage.
      resetSetlistEditing() {
        const drag = pointerReorder;
        pointerReorder = null;
        drag?.cancel();
        this.dragRowKey = null;
        this.dragFromIndex = -1;
        this.pickedRowKey = null;
        this.pickedFromIndex = -1;
        this.openRowMenuKey = null;
        this.showSortMenu = false;
        this.clearSortUndo();
        this.setlistDraft = null;
        this.setlistEditing = false;
        this.showUnsavedDialog = false;
        this.unsavedDialogAction = null;
      },
      // Memory only: locks the setlist and moves focus to Unlock. Never deletes a stored draft.
      lockSetlist() {
        this.resetSetlistEditing();
        this.focusInSetlist(() => setlistDetailElement().querySelector(".lock-btn"), true);
      },
      // Saves the draft in one write and locks. Returns false if the write failed.
      async saveSetlistEdits() {
        const saved = this.selectedSetlist;
        const draft = this.setlistDraft;
        if (!saved || !draft || !this.setlistEditing) return false;
        if (!this.setlistDirty) {
          deleteSetlistDraft(saved.id);
          this.lockSetlist();
          this.announce("Setlist locked.");
          return true;
        }
        const next = {
          ...saved,
          name: draft.name.trim(),
          description: draft.description.trim(),
          songIds: draft.rows.map((row) => row.id)
        };
        try {
          await this.persistSetlist(next);
        } catch (error) {
          console.error("Error saving setlist:", error);
          this.showToast(SETLIST_SAVE_ERROR, "error");
          return false;
        }
        Object.assign(saved, next);
        this.setlists.sort((a, b) => a.name.localeCompare(b.name));
        deleteSetlistDraft(saved.id);
        this.lockSetlist();
        this.showToast("Setlist saved", "success");
        this.announce("Setlist saved and locked.");
        return true;
      },
      // The edit bar's Cancel, and Escape while editing: asks first if there are unsaved changes.
      cancelSetlistEdits() {
        if (this.setlistDirty) {
          this.unsavedDialogAction = "cancel";
          this.showUnsavedDialog = true;
          return;
        }
        if (this.selectedSetlist) deleteSetlistDraft(this.selectedSetlist.id);
        this.lockSetlist();
        this.announce("Setlist locked.");
      },
      discardSetlistEdits() {
        const dirty = this.setlistDirty;
        if (this.selectedSetlist) deleteSetlistDraft(this.selectedSetlist.id);
        this.lockSetlist();
        this.announce(dirty ? "Changes discarded. Setlist locked." : "Setlist locked.");
      },
      // The Back button: asks first if there are unsaved changes.
      requestCloseSetlist() {
        if (this.setlistEditing && this.setlistDirty) {
          this.unsavedDialogAction = "back";
          this.showUnsavedDialog = true;
          return;
        }
        this.closeSetlist();
      },
      // A choice in "Save your changes?". Save or Discard then finishes what was asked: Back closes.
      async resolveUnsaved(choice) {
        const action = this.unsavedDialogAction;
        this.showUnsavedDialog = false;
        this.unsavedDialogAction = null;
        if (choice === "keep") return;
        if (choice === "discard") {
          this.discardSetlistEdits();
          if (action === "back") this.closeSetlist();
          return;
        }
        if (await this.saveSetlistEdits() && action === "back") this.closeSetlist();
      },
      // Memory only: closes the setlist without announcing or moving focus. Never deletes a stored draft.
      closeSetlist() {
        this.resetSetlistEditing();
        this.recoveredDraft = null;
        this.selectedSetlist = null;
      },
      // Escape in the setlist detail: cancel a drag first, else act as Cancel while editing, else close.
      onSetlistEscape() {
        if (this.showSortMenu) this.closeSortMenu(true);
        else if (this.openRowMenuKey) this.closeRowMenu(true);
        else if (pointerReorder) pointerReorder.cancel();
        else if (this.pickedRowKey) this.cancelPickUp();
        else if (this.setlistEditing) this.cancelSetlistEdits();
        else this.closeSetlist();
      },
      // pointerdown on a drag handle. Drags start only from the handle, with no long-press delay.
      startRowDrag(event, key) {
        const draft = this.setlistDraft;
        if (!draft || pointerReorder || this.pickedRowKey || !event.isPrimary || event.button !== 0) return;
        const row = event.currentTarget.closest("[data-row-key]");
        const detail = setlistDetailElement();
        const list = detail.querySelector(".list-container");
        const scroller = detail.querySelector(".detail-content");
        if (!row || !list || !scroller) return;
        event.preventDefault();
        this.openRowMenuKey = null;
        this.dragRowKey = key;
        this.dragFromIndex = draft.rows.findIndex((r) => r.key === key);
        const drag = startPointerReorder({
          event,
          row,
          list,
          scroller,
          slot: list.querySelector(".drop-slot"),
          getRows: () => [...list.querySelectorAll(":scope > [data-row-key]")],
          onMove: (toIndex) => {
            const from = this.setlistDraft?.rows.findIndex((r) => r.key === key) ?? -1;
            if (from >= 0 && Math.abs(toIndex - from) === 1) this.moveDraftRow(from, toIndex);
          },
          onEnd: (cancelled) => {
            if (pointerReorder !== drag) return;
            pointerReorder = null;
            this.endRowDrag(key, cancelled);
          }
        });
        pointerReorder = drag;
      },
      // Keyboard reordering on a handle: Space or Enter picks up and drops, the arrow keys move,
      // Escape puts the song back. Focus stays on the handle throughout.
      onHandleKeydown(event, key) {
        const rows = this.setlistDraft?.rows;
        if (!rows || pointerReorder) return;
        const index = rows.findIndex((r) => r.key === key);
        if (index < 0) return;
        const row = rows[index];
        const title = this.setlistRowTitle({ ...row, song: this.songs.find((s) => s.id === row.id) || null });
        const total = rows.length;
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          if (this.pickedRowKey === key) {
            this.pickedRowKey = null;
            this.pickedFromIndex = -1;
            this.announce(`Dropped ${title} at position ${index + 1} of ${total}.`);
          } else {
            this.pickedRowKey = key;
            this.pickedFromIndex = index;
            this.announce(`Picked up ${title}, position ${index + 1} of ${total}. Use the arrow keys to move, Space to drop, Escape to cancel.`);
          }
        } else if (this.pickedRowKey === key && (event.key === "ArrowUp" || event.key === "ArrowDown")) {
          event.preventDefault();
          const to = index + (event.key === "ArrowUp" ? -1 : 1);
          if (to < 0 || to >= total) return;
          this.moveKeyboardRow(key, index, to);
          this.announce(`${title}, position ${to + 1} of ${total}.`);
        } else if (this.pickedRowKey === key && event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          this.cancelPickUp();
        }
      },
      // Moves a picked-up row and puts focus back on its handle if the re-render took it away.
      moveKeyboardRow(key, from, to) {
        refocusPending = true;
        this.moveDraftRow(from, to);
        this.$nextTick(() => {
          const handle = setlistDetailElement().querySelector(`[data-row-key="${key}"] .drag-handle`);
          if (handle && document.activeElement !== handle) handle.focus();
          refocusPending = false;
        });
      },
      // Escape during a keyboard pick-up: the song goes back to where it started.
      cancelPickUp() {
        const key = this.pickedRowKey;
        const from = this.pickedFromIndex;
        const rows = this.setlistDraft?.rows || [];
        const index = rows.findIndex((r) => r.key === key);
        this.pickedRowKey = null;
        this.pickedFromIndex = -1;
        if (!key || index < 0) return;
        const row = rows[index];
        const title = this.setlistRowTitle({ ...row, song: this.songs.find((s) => s.id === row.id) || null });
        if (index !== from) this.moveKeyboardRow(key, index, from);
        this.announce(`Cancelled. ${title} is back at position ${from + 1} of ${rows.length}.`);
      },
      // Focus moving away from a picked-up handle drops the song where it is. A blur caused only by
      // the rows re-rendering during a move doesn't count.
      onHandleBlur(key) {
        if (refocusPending) return;
        this.$nextTick(() => {
          if (this.pickedRowKey !== key) return;
          const handle = setlistDetailElement().querySelector(`[data-row-key="${key}"] .drag-handle`);
          if (document.activeElement === handle) return;
          this.pickedRowKey = null;
          this.pickedFromIndex = -1;
        });
      },
      endRowDrag(key, cancelled) {
        const from = this.dragFromIndex;
        this.dragRowKey = null;
        this.dragFromIndex = -1;
        const rows = this.setlistDraft?.rows || [];
        const index = rows.findIndex((r) => r.key === key);
        if (index < 0) return;
        if (cancelled) {
          this.moveDraftRow(index, from);
        } else if (index !== from) {
          const row = rows[index];
          const title = this.setlistRowTitle({ ...row, song: this.songs.find((s) => s.id === row.id) || null });
          this.announce(`Moved ${title} to position ${index + 1} of ${rows.length}.`);
        }
      },
      // The single place that changes the draft's order.
      moveDraftRow(from, to) {
        const draft = this.setlistDraft;
        if (!draft || from === to || from < 0 || to < 0 || from >= draft.rows.length || to >= draft.rows.length) return;
        this.clearSortUndo();
        draft.rows = moveItem(draft.rows, from, to);
        this.syncSetlistDraft();
      },
      // After each change: keeps the draft in localStorage, or deletes it when the draft matches the
      // saved setlist again.
      syncSetlistDraft(changedAt = (/* @__PURE__ */ new Date()).toISOString()) {
        const saved = this.selectedSetlist;
        const draft = this.setlistDraft;
        if (!saved || !draft) return;
        if (!this.setlistDirty) {
          deleteSetlistDraft(saved.id);
          return;
        }
        writeSetlistDraft(saved.id, {
          songIds: draft.rows.map((row) => row.id),
          name: draft.name,
          description: draft.description,
          changedAt,
          baseUpdatedAt: draft.baseUpdatedAt
        });
      },
      // Moves a row with a button or menu item, announces it and keeps focus on the moved song.
      moveSetlistRow(index, to, control) {
        const row = this.setlistDraft?.rows[index];
        if (!row || to < 0 || to >= this.setlistDraft.rows.length || to === index) return;
        this.moveDraftRow(index, to);
        const title = this.setlistRowTitle({ ...row, song: this.songs.find((s) => s.id === row.id) || null });
        this.announce(`Moved ${title} to position ${to + 1} of ${this.setlistTotal}.`);
        this.focusRowControl(row.key, control);
      },
      moveSongToTop(index) {
        this.closeRowMenu(false);
        this.moveSetlistRow(index, 0, "more");
      },
      moveSongToBottom(index) {
        this.closeRowMenu(false);
        this.moveSetlistRow(index, (this.setlistDraft?.rows.length || 1) - 1, "more");
      },
      // The ⋮ menu's Move up, Move down and Remove from setlist. Focus returns to the moved row's ⋮.
      menuMove(index, to) {
        this.closeRowMenu(false);
        this.moveSetlistRow(index, to, "more");
      },
      menuRemove(index) {
        this.closeRowMenu(false);
        this.removeSongFromSetlist(index, "more");
      },
      // The ⋮ menu is a disclosure: a list of buttons reached with Tab, closed with Escape or an outside click.
      toggleRowMenu(key) {
        if (this.openRowMenuKey === key) {
          this.closeRowMenu(true);
          return;
        }
        this.showSortMenu = false;
        this.openRowMenuKey = key;
        this.focusInSetlist(() => setlistDetailElement().querySelector(`[data-row-key="${key}"] .row-menu button:not(:disabled)`));
      },
      closeRowMenu(returnFocus) {
        const key = this.openRowMenuKey;
        this.openRowMenuKey = null;
        if (returnFocus && key) {
          this.focusInSetlist(() => setlistDetailElement().querySelector(`[data-row-key="${key}"] .row-more`));
        }
      },
      // Sort (#121). The menu is a disclosure, like the row ⋮ menu: the arrow keys, Home and End move
      // between its items, Escape closes it and returns focus to Sort, and an outside click closes it.
      toggleSortMenu() {
        if (this.showSortMenu) {
          this.closeSortMenu(true);
          return;
        }
        if (this.setlistTotal < 2) return;
        this.openRowMenuKey = null;
        this.showSortMenu = true;
        this.focusInSetlist(() => setlistDetailElement().querySelector(".sort-menu button"));
      },
      closeSortMenu(returnFocus) {
        if (!this.showSortMenu) return;
        this.showSortMenu = false;
        if (returnFocus) this.focusInSetlist(() => setlistDetailElement().querySelector("[data-sort-button]"));
      },
      onSortMenuKeydown(event) {
        const items = [...setlistDetailElement().querySelectorAll(".sort-menu button")];
        const index = items.indexOf(document.activeElement);
        let next = -1;
        if (event.key === "ArrowDown") next = (index + 1) % items.length;
        else if (event.key === "ArrowUp") next = (index - 1 + items.length) % items.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = items.length - 1;
        else if (event.key === "Tab") this.closeSortMenu(false);
        if (next >= 0) {
          event.preventDefault();
          items[next]?.focus();
        }
      },
      // Whether the draft is already in this order, for "Current order" in the menu.
      isSetlistSortedBy(mode) {
        const rows = this.setlistDraft?.rows;
        if (!rows || rows.length < 2) return false;
        const sorted = sortSetlistRows(rows, (id) => this.songs.find((s) => s.id === id), mode);
        return sorted.every((row, index) => row === rows[index]);
      },
      // Sorts the draft. Like any other edit, nothing is saved until the edit bar's Save.
      sortSetlist(mode) {
        const draft = this.setlistDraft;
        const option = SETLIST_SORT_OPTIONS.find((o) => o.mode === mode);
        if (!draft || !option) return;
        this.closeSortMenu(true);
        const before = draft.rows;
        const sorted = sortSetlistRows(before, (id) => this.songs.find((s) => s.id === id), mode);
        if (sorted.every((row, index) => row === before[index])) {
          this.announce(`Already sorted by ${option.description}.`);
          return;
        }
        draft.rows = sorted;
        this.sortUndo = { rows: before, description: option.description };
        this.sortMovedKeys = sorted.filter((row, index) => row !== before[index]).map((row) => row.key);
        this.syncSetlistDraft();
        this.announce(`Sorted ${this.songCountLabel(sorted.length)} by ${option.description}.`);
      },
      // Undo sort: puts back the order from just before the sort. Other changes stay in the draft.
      undoSetlistSort() {
        const draft = this.setlistDraft;
        const undo = this.sortUndo;
        if (!draft || !undo) return;
        draft.rows = undo.rows;
        this.clearSortUndo();
        this.syncSetlistDraft();
        this.announce("Sort undone. The songs are back in their previous order.");
        this.focusInSetlist(() => setlistDetailElement().querySelector("[data-sort-button]"));
      },
      clearSortUndo() {
        this.sortUndo = null;
        this.sortMovedKeys = [];
      },
      moveSongUp(index) {
        this.moveSetlistRow(index, index - 1, "up");
      },
      moveSongDown(index) {
        this.moveSetlistRow(index, index + 1, "down");
      },
      removeSongFromSetlist(index, control = "remove") {
        const draft = this.setlistDraft;
        const row = draft?.rows[index];
        if (!draft || !row) return;
        const title = this.setlistRowTitle({ ...row, song: this.songs.find((s) => s.id === row.id) || null });
        this.clearSortUndo();
        draft.rows = draft.rows.filter((r) => r.key !== row.key);
        this.syncSetlistDraft();
        this.announce(`Removed ${title}.`);
        const neighbour = draft.rows[index] || draft.rows[index - 1];
        if (neighbour) this.focusRowControl(neighbour.key, control);
        else this.focusInSetlist(() => setlistDetailElement().querySelector("[data-add-songs]"));
      },
      // After a move, focus the same control on the moved row. If it is now disabled or hidden, focus the handle.
      focusRowControl(key, control) {
        this.focusInSetlist(() => {
          const row = setlistDetailElement().querySelector(`[data-row-key="${key}"]`);
          const target = row?.querySelector(`[data-control="${control}"]`);
          if (target && !target.disabled && target.getClientRects().length) return target;
          return row?.querySelector('[data-control="handle"]') || null;
        });
      },
      // Focuses an element of the setlist detail once it is rendered. With `later`, waits one more
      // frame, so a dialog's own focus restore runs first.
      focusInSetlist(find, later = false) {
        const setlistId = this.selectedSetlist?.id;
        let frames = 0;
        const attempt = () => {
          if (!this.selectedSetlist || this.selectedSetlist.id !== setlistId) return;
          const target = find();
          if (target && target.getClientRects().length && !target.closest("[inert]")) {
            target.focus();
          } else if (++frames < 60) {
            requestAnimationFrame(attempt);
          }
        };
        this.$nextTick(() => later ? requestAnimationFrame(attempt) : attempt());
      },
      // Polite announcements for screen readers. Clearing first makes a repeated message read again.
      announce(message) {
        this.reorderMessage = "";
        setTimeout(() => {
          this.reorderMessage = message;
        }, 30);
      },
      // Add Songs picker
      openAddSongs() {
        this.addSongsSearch = "";
        this.selectedSongIds = (this.setlistDraft?.rows || []).map((row) => row.id);
        this.showAddSongsModal = true;
      },
      toggleSongSelection(id) {
        if (this.selectedSongIds.includes(id)) {
          this.selectedSongIds = this.selectedSongIds.filter((sid) => sid !== id);
        } else {
          this.selectedSongIds.push(id);
        }
      },
      // Kept songs stay in their order with their row keys; new songs are appended. Changes the draft only.
      confirmAddSongs() {
        const draft = this.setlistDraft;
        if (!draft) return;
        const kept = draft.rows.filter((row) => this.selectedSongIds.includes(row.id));
        const added = this.selectedSongIds.filter((id) => !draft.rows.some((row) => row.id === id));
        const rows = [...kept, ...newDraftRows(added)];
        if (rows.length !== draft.rows.length || rows.some((row, index) => row !== draft.rows[index])) this.clearSortUndo();
        draft.rows = rows;
        this.showAddSongsModal = false;
        this.syncSetlistDraft();
      },
      // Perform mode
      viewSetlistSong(index) {
        if (!this.selectedSetlist) return;
        const entries = this.getSetlistSongs(this.selectedSetlist);
        const entry = entries[index];
        if (!entry || !entry.song) return;
        this.performContext = {
          setlistId: this.selectedSetlist.id,
          name: this.selectedSetlist.name,
          index,
          total: entries.length
        };
        this.selectedSong = entry.song;
        this.songContentView = "lyrics";
        document.body.classList.add("modal-open");
      },
      performNext() {
        this.performStep(1);
      },
      performPrev() {
        this.performStep(-1);
      },
      performStep(direction) {
        if (!this.performContext) return;
        const setlist = this.setlists.find((s) => s.id === this.performContext.setlistId);
        if (!setlist) return;
        const entries = this.getSetlistSongs(setlist);
        let next = this.performContext.index + direction;
        while (next >= 0 && next < entries.length && !entries[next].song) {
          next += direction;
        }
        if (next < 0 || next >= entries.length) return;
        this.performContext = { ...this.performContext, index: next, total: entries.length };
        this.selectedSong = entries[next].song;
        this.songContentView = "lyrics";
        const focusedControl = document.activeElement;
        this.$nextTick(() => {
          if (focusedControl?.disabled) this.$refs.songDetail.querySelector("button").focus();
        });
      },
      closeSong() {
        this.selectedSong = null;
        this.performContext = null;
      },
      // Toast Notifications
      showToast(message, type = "success", action = null, actionLabel = "") {
        const id = Date.now() + Math.random();
        this.toasts.push({ id, message, type, visible: true, action, actionLabel });
        setTimeout(() => {
          this.removeToast(id);
        }, action ? 15e3 : type === "error" ? 1e4 : 4e3);
      },
      downloadImportReport(rejected) {
        const report = {
          generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
          reason: 'Songs were rejected as duplicates (same title and artist, ignoring case and surrounding spaces) or because a field is over its length limit (see "fields")',
          rejected
        };
        const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `songbook-import-errors-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      },
      // Import songs, rejecting duplicates. Returns { added, updated, rejected }.
      async importSongs(incoming, source) {
        const keys = /* @__PURE__ */ new Map();
        const byId = /* @__PURE__ */ new Map();
        for (const s of await dbGetAll("songs")) {
          byId.set(s.id, s);
          keys.set(songKey(s), s.id);
        }
        const result = { added: 0, updated: 0, rejected: [], overLimit: [] };
        for (const raw of incoming) {
          const song = normalizeSong(raw);
          const fields = Object.keys(SONG_LIMITS).filter((f) => songFieldError(f, song[f]));
          if (fields.length) {
            result.overLimit.push({ id: song.id, title: song.title, artist: song.artist || "", source, fields });
            continue;
          }
          const key = songKey(song);
          const existing = byId.get(song.id);
          if (existing) {
            const newer = !existing.updatedAt || song.updatedAt && song.updatedAt > existing.updatedAt;
            if (!newer) continue;
            const owner = keys.get(key);
            if (owner && owner !== song.id) {
              result.rejected.push({ id: song.id, title: song.title, artist: song.artist || "", source });
              continue;
            }
            if (songKey(existing) !== key) keys.delete(songKey(existing));
            if (typeof raw.starred !== "boolean") song.starred = existing.starred === true;
            if (typeof raw.flagged !== "boolean") song.flagged = existing.flagged === true;
            result.updated++;
          } else {
            if (keys.has(key)) {
              result.rejected.push({ id: song.id, title: song.title, artist: song.artist || "", source });
              continue;
            }
            result.added++;
          }
          await dbPut("songs", song);
          byId.set(song.id, song);
          keys.set(key, song.id);
        }
        return result;
      },
      reportOverLimit(overLimit) {
        const names = overLimit.map((r) => `"${r.title}" (${r.fields.map((f) => SONG_FIELD_LABELS[f]).join(", ")})`).join(", ");
        this.showToast(
          `Songs over the length limits not imported: ${names}`,
          "error",
          () => this.downloadImportReport(overLimit),
          "Download report"
        );
      },
      reportDuplicates(rejected) {
        const names = rejected.map((r) => r.artist ? `"${r.title}" by ${r.artist}` : `"${r.title}"`).join(", ");
        this.showToast(
          `Duplicate songs not imported: ${names}`,
          "error",
          () => this.downloadImportReport(rejected),
          "Download report"
        );
      },
      removeToast(id) {
        const toast = this.toasts.find((t) => t.id === id);
        if (toast) {
          toast.visible = false;
          setTimeout(() => {
            this.toasts = this.toasts.filter((t) => t.id !== id);
          }, 300);
        }
      }
    });
  }

  // src/main.ts
  window.songbookApp = songbookApp;
})();
//# sourceMappingURL=app.js.map
