// src/permixer.js
//
// Æfingasíðan fyrir jólatónleikana: lagalisti, kaflar með hljómum og texta,
// og mixer fyrir stemin, allt á einni síðu.
//
// Gögnin koma úr CMS-lista á síðunni. Í hverju atriði er embed:
//   <div hidden data-pm-song="[Slug]" data-pm-title="[Name]"
//        data-pm-stems="[Rásir]" data-pm-times="[Kaflatímar]"></div>
// og kaflahólfin sem fyrir eru: hvert hólf er foreldri [data-chords] og
// geymir fyrirsögn (h2), texta (.w-richtext) og endurtekningar (.kafli-repeat).
// Rásir: "drums: https://…" á hverri línu. Kaflatímar: "0:00, 0:12.45, 0:58".
// Valfrjálst: data-pm-band, data-pm-tuning og [data-pm-notes] í atriðinu.
// Sjá WEBFLOW_PERMIXER.md.
//
// Með lykli (?k=…) bætist við tónleikaröð, kynningar og nótur frá æfingum úr
// Sheet-i bandsins (permixerSetlist.js). Án hans gildir röð CMS-listans.

import { createStemEngine } from "./stemEngine.js";
import { readKey, pasteKey, who, call, lengthSeconds, shortStamp } from "./permixerSetlist.js";
import { DAGSKRA } from "./oli50/gogn.js";
import css from "./permixer.css";

const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLATS = { Db: "C#", Eb: "D#", Gb: "F#", Ab: "G#", Bb: "A#" };

// Fyrsta regla sem passar ræður (kassagítar á undan gítar); GROUP_ORDER
// er röðin í mixernum.
const GROUPS = [
  ["Taktur", /drum|kick|snare|perc|trommu|slagverk|bass/],
  ["Kassagítarar", /acoustic|akust|kassa/],
  ["Rafgítarar", /guit|gítar|gitar|gtr/],
  ["Hljómborð", /piano|píanó|keys|organ|orgel|synth|rhodes|hljómb/],
  ["Söngur", /vocal|vox|voice|söng|rödd|kór|choir|backing/],
  ["Blástur", /trombone|trumpet|sax|horn|básún|trompet|brass|blást/],
  ["Annað", /.*/],
];
const GROUP_ORDER = ["Taktur", "Rafgítarar", "Kassagítarar", "Hljómborð", "Söngur", "Blástur", "Annað"];

// Litur hljóðfærisins í mixernum
const COLORS = {
  Taktur: "#f1977e",
  Rafgítarar: "#84cfbe",
  Kassagítarar: "#d9b38c",
  Hljómborð: "#8bb4df",
  Söngur: "#cb9dce",
  Blástur: "#e6a56b",
  Annað: "#a4b49a",
};
const BASS_COLOR = "#ebcb7b";

const GRIP = `<svg viewBox="0 0 10 16" aria-hidden="true">${[3, 8, 13]
  .map((y) => `<circle cx="2.5" cy="${y}" r="1.5"/><circle cx="7.5" cy="${y}" r="1.5"/>`)
  .join("")}</svg>`;

const SETLIST_CACHE = "pm-lagalisti";
const TRANSPOSE_KEY = "pm-transpose";
const PRACTICE_KEY = "pm-aefing";
const SPEEDS = [0.5, 0.75, 0.85, 1];
const MIN_LOOP = 0.5; // stysta lúppa í sek.

const VIEWS = [
  ["both", "Bæði"],
  ["chords", "Hljómar"],
  ["lyrics", "Texti"],
];

// -----------------------------------------------------------
// Lesið úr CMS
// -----------------------------------------------------------
function clean(text) {
  return (text || "").replace(/[​-‏﻿]/g, "").trim();
}

const ICELANDIC = { ð: "d", þ: "th", æ: "ae", ö: "o" };

function slugify(text) {
  return clean(text)
    .toLowerCase()
    .replace(/[ðþæö]/g, (c) => ICELANDIC[c])
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Stem koma úr data-pm-stems ("heiti: slóð" á línu) og/eða sér attribute
// á hverja rás, data-stem-<heiti>="slóð" (t.d. úr referenced item). Tóm
// gildi eru hunsuð.
function readStems(el) {
  const pairs = [];
  const re = /([^\s:,;][^:,;\n]*?)\s*:\s*(https?:\/\/[^\s,;]+)/g;
  let m;
  while ((m = re.exec(el.getAttribute("data-pm-stems") || ""))) {
    pairs.push([clean(m[1]), m[2]]);
  }
  Array.from(el.attributes).forEach((attr) => {
    const url = clean(attr.value);
    if (attr.name.startsWith("data-stem-") && /^https?:\/\//.test(url)) {
      pairs.push([attr.name.slice("data-stem-".length), url]);
    }
  });

  const seen = new Set();
  return pairs.map(([name, url], i) => {
    let id = slugify(name) || `stem-${i + 1}`;
    while (seen.has(id)) id += "-2";
    seen.add(id);
    return { id, name, url };
  });
}

function parseTime(token) {
  const parts = token.split(":").map(Number);
  if (!parts.length || parts.some((n) => !Number.isFinite(n))) return null;
  return parts.reduce((total, n) => total * 60 + n, 0);
}

function parseTimes(text) {
  return clean(text)
    .split(/[\s,;]+/)
    .filter(Boolean)
    .map(parseTime);
}

function readSections(item) {
  return Array.from(item.querySelectorAll("[data-chords]"))
    .map((chordsEl) => {
      const slot = chordsEl.parentElement;
      const chords = clean(chordsEl.getAttribute("data-chords") || chordsEl.textContent);
      const rte = slot.querySelector(".w-richtext");
      const hasLyrics = !!clean(rte?.textContent);
      if (!chords && !hasLyrics) return null;

      const repeatText = clean(slot.querySelector(".kafli-repeat")?.lastElementChild?.textContent);
      return {
        label: clean(slot.querySelector("h1, h2, h3, h4")?.textContent),
        chords,
        repeat: /^\d+$/.test(repeatText) ? Number(repeatText) : null,
        lyrics: hasLyrics ? rte : null,
        start: null,
      };
    })
    .filter(Boolean);
}

// Reitur úr CMS. "[Heiti]" stendur eftir ef reiturinn var skrifaður í embed-ið
// í stað þess að vera settur inn með + Add Field.
function bound(text) {
  const value = clean(text);
  return /^\[[^\]]*\]$/.test(value) ? "" : value;
}

// Nótur: [data-pm-notes] einhvers staðar í atriðinu, Rich text eða hreinn texti
function readNotes(item) {
  const el = item.querySelector("[data-pm-notes]");
  if (!el || !bound(el.textContent)) return null;
  const notes = document.createElement("div");
  notes.append(...Array.from(el.cloneNode(true).childNodes));
  if (!notes.children.length) notes.style.whiteSpace = "pre-line";
  // Webflow skilur oft eftir tómar málsgreinar aftast
  while (notes.lastElementChild && !clean(notes.lastElementChild.textContent) && !clean(notes.lastChild.textContent)) {
    notes.lastChild.remove();
  }
  return notes;
}

function readSongs() {
  return Array.from(document.querySelectorAll("[data-pm-song]")).map((el, index) => {
    const item = el.closest(".w-dyn-item") || el.parentElement;
    const title =
      clean(el.getAttribute("data-pm-title")) ||
      clean(item.querySelector("h1, h2")?.textContent) ||
      `Lag ${index + 1}`;
    const id = slugify(el.getAttribute("data-pm-song")) || slugify(title) || `lag-${index + 1}`;
    const sections = readSections(item);

    const times = parseTimes(el.getAttribute("data-pm-times"));
    sections.forEach((section, i) => {
      section.start = times[i] ?? null;
    });

    return {
      id,
      title,
      stems: readStems(el),
      sections,
      band: bound(el.getAttribute("data-pm-band")),
      tuning: bound(el.getAttribute("data-pm-tuning")),
      notes: readNotes(item),
    };
  });
}

// Lög sömu hljómsveitar saman, sveitirnar í röð dagskrárinnar á /oli50
// ("Blindfold / Ampop" á við báðar). Sveitir utan hennar koma á eftir í röð
// CMS-listans og lög án sveitar síðast. Innan sveitar gildir CMS-röðin.
function groupByBand(songs) {
  const programme = DAGSKRA.flatMap((h) => h.atridi).map((name) => [name, ...name.split("/")].map(slugify));
  const seen = [...new Set(songs.map((s) => slugify(s.band)))];
  const rank = (song) => {
    const band = slugify(song.band);
    if (!band) return Infinity;
    const i = programme.findIndex((names) => names.includes(band));
    return i === -1 ? programme.length + seen.indexOf(band) : i;
  };
  // Tvær sveitir í sama atriði mega ekki blandast heldur
  return songs
    .map((song) => ({ song, rank: rank(song), band: seen.indexOf(slugify(song.band)) }))
    .sort((a, b) => (a.rank === b.rank ? a.band - b.band : a.rank - b.rank))
    .map(({ song }) => song);
}

// -----------------------------------------------------------
// Hjálparföll
// -----------------------------------------------------------
function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function stemLabel(name) {
  const spaced = name.replace(/([a-zA-Zþæöðáéíóúý])(\d+)$/, "$1 $2");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function groupOf(stem) {
  const key = stem.name.toLowerCase();
  return GROUPS.find(([, re]) => re.test(key))[0];
}

function colorOf(stem) {
  return /bass/.test(stem.name.toLowerCase()) ? BASS_COLOR : COLORS[groupOf(stem)];
}

function transposeChord(chord, steps) {
  return chord
    .split("/")
    .map((part, nr) => {
      // Bassanótan á eftir / má vera með litlum staf (E/d#) og heldur honum
      const m = part.match(nr ? /^([A-Ga-g])([#b]?)(.*)$/ : /^([A-G])([#b]?)(.*)$/);
      if (!m) return part;
      const letter = m[1].toUpperCase();
      const root = FLATS[letter + m[2]] || letter + m[2];
      const i = NOTES.indexOf(root);
      if (i < 0) return part;
      const note = NOTES[(((i + steps) % 12) + 12) % 12];
      return (letter === m[1] ? note : note.toLowerCase()) + m[3];
    })
    .join("/");
}

function transposeLine(line, steps) {
  if (!steps) return line;
  return line
    .split(/(\s+|-+)/)
    .map((part) => (/^(\s+|-+)?$/.test(part) ? part : transposeChord(part, steps)))
    .join("");
}

function firstRoot(song) {
  for (const section of song.sections) {
    const m = section.chords.match(/[A-G][#b]?/);
    if (m) return FLATS[m[0]] || m[0];
  }
  return null;
}

// -----------------------------------------------------------
// Síðan
// -----------------------------------------------------------
export function setupPermixer() {
  let songs = readSongs();
  if (!songs.length) return;

  // data-pm-setlist="off" (á embed-inu eða [data-pm-app]): síðan er ekki tengd
  // tónleikaröð Per, þótt vafrinn sé með lykilinn. Röð CMS-listans gildir.
  const noSetlist = !!document.querySelector('[data-pm-setlist="off"]');

  // ?band=stafraenn-hakon: bara lög þeirrar hljómsveitar. Óþekkt heiti sýnir allt.
  const bandParam = slugify(new URL(location.href).searchParams.get("band") || "");
  const bandSongs = noSetlist && bandParam ? songs.filter((s) => slugify(s.band) === bandParam) : [];
  const onlyBand = bandSongs.length ? bandSongs[0].band : "";
  if (onlyBand) songs = bandSongs;
  else if (noSetlist) songs = groupByBand(songs);

  if (!document.querySelector("style[data-pm-style]")) {
    const style = document.createElement("style");
    style.setAttribute("data-pm-style", "");
    style.textContent = css;
    document.head.appendChild(style);
  }

  // CMS-listinn er bara gagnauppspretta; viðmótið fer í [data-pm-app]
  // eða beint á undan listanum ef það element vantar.
  const source = document.querySelector("[data-pm-song]").closest(".w-dyn-list");
  let app = document.querySelector("[data-pm-app]");
  if (!app) {
    app = document.createElement("div");
    (source || document.body).before(app);
  }
  if (source) source.hidden = true;
  app.classList.add("pm");

  const engine = createStemEngine();
  songs.forEach((song) => {
    engine.define({ id: song.id, tracks: song.stems.map(({ id, url }) => ({ id, url })) });
  });

  // songId -> hálftónar. Geymt í tækinu svo tónn sem er valinn á æfingu
  // haldi sér á tónleikunum, líka eftir endurhleðslu.
  const transpose = new Map();
  try {
    Object.entries(JSON.parse(localStorage.getItem(TRANSPOSE_KEY) || "{}")).forEach(([id, n]) => {
      if (Number.isInteger(n) && n) transpose.set(id, n);
    });
  } catch {}
  // songId -> { a, b, on, speed }: lúppan (sek.) og hraðinn, geymt í tækinu
  const practice = new Map();
  try {
    Object.entries(JSON.parse(localStorage.getItem(PRACTICE_KEY) || "{}")).forEach(([id, p]) => {
      const time = (v) => (Number.isFinite(v) && v >= 0 ? v : null);
      const a = time(p?.a);
      const b = time(p?.b);
      const valid = a !== null && b !== null && b - a >= MIN_LOOP;
      practice.set(id, { a, b, on: valid && !!p.on, speed: SPEEDS.includes(p?.speed) ? p.speed : 1 });
    });
  } catch {}
  let view = "both";
  let current = songs.find((s) => `#${s.id}` === location.hash) || songs[0];
  let dragging = false;
  let activeSection = -1;

  const byId = new Map(songs.map((s) => [s.id, s]));
  // Lagalistinn úr Sheet-inu: { key, order: [id], rows: Map(id -> lína), names }
  let setlist = null;
  let editOrder = null; // röðin á meðan verið er að breyta henni
  let drag = null; // lag sem er verið að draga í „Breyta röð“
  let stageOpen = false;
  let lastAt = 0; // sæti lagsins sem er opið, ef það er tekið af listanum á meðan
  let setlistKey = "";
  let linkState = ""; // án lista: "nokey" | "badkey" | "loading" | "failed"
  let syncedAt = 0; // hvenær Sheet-ið svaraði síðast
  let syncFailed = "";
  let saves = 0; // hækkar við vistun; svar sem lagði af stað á undan henni gildir ekki
  let lastLog = "";
  const drafts = new Map(); // id -> óvistaðir reitir (kynning, nótur, lengd)

  app.innerHTML = `
    <nav class="pm-songs" aria-label="Lagalisti" data-pm-el="nav"></nav>
    <main class="pm-main">
      <div class="pm-step" data-pm-el="step">
        <button type="button" data-pm-step="-1"></button>
        <span class="pm-step-right">
          <button type="button" data-pm-step="1"></button>
          <button type="button" class="pm-stage-open" data-pm-el="stage-open">Sviðshamur</button>
        </span>
      </div>
      <div class="pm-head">
        <span class="pm-disc" aria-hidden="true"></span>
        <div>
          <p class="pm-meta" data-pm-el="meta" hidden></p>
          <h1 class="pm-title" data-pm-el="title"></h1>
        </div>
      </div>
      <div class="pm-transport">
        <button type="button" class="pm-play" data-pm-el="play" aria-label="Spila">
          <svg viewBox="0 0 24 24" aria-hidden="true" class="pm-icon-play"><path d="M8 5v14l11-7z"/></svg>
          <svg viewBox="0 0 24 24" aria-hidden="true" class="pm-icon-pause"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>
        </button>
        <span class="pm-time" data-pm-el="time">0:00 / 0:00</span>
        <span class="pm-seek-box">
          <input type="range" class="pm-seek" data-pm-el="seek" min="0" max="1000" value="0" aria-label="Staðsetning í laginu">
          <span class="pm-loop-range" data-pm-el="loop-range" hidden></span>
        </span>
        <div class="pm-practice" data-pm-el="practice">
          <div class="pm-practice-group" role="group" aria-label="Lúppa">
            <button type="button" data-pm-loop="a" title="Lúppan byrjar hér (A)"></button>
            <button type="button" data-pm-loop="b" title="Lúppan endar hér (B)"></button>
            <button type="button" data-pm-loop="on" title="Kveikja eða slökkva á lúppunni (L)">↻ Lúppa</button>
            <button type="button" class="pm-link" data-pm-loop="clear">Hreinsa</button>
          </div>
          <div class="pm-practice-group" role="group" aria-label="Hraði">
            <span>Hraði</span>
            ${SPEEDS.map((v) => `<button type="button" data-pm-speed="${v}">${Math.round(v * 100)}%</button>`).join("")}
          </div>
        </div>
      </div>
      <p class="pm-note" data-pm-el="note" hidden></p>
      <form class="pm-per" data-pm-el="per" hidden>
        <details class="pm-intro" data-pm-el="intro-box">
          <summary>Kynning <span data-pm-el="intro-hint"></span></summary>
          <textarea data-pm-field="kynning" rows="8" aria-label="Kynning á undan laginu"></textarea>
        </details>
        <label class="pm-field">
          <span>Nótur frá æfingum</span>
          <textarea data-pm-field="notur" rows="2" placeholder="T.d. styttum outro, Nói telur inn, ný lína í öðru erindi"></textarea>
        </label>
        <div class="pm-per-foot">
          <label class="pm-length">Lengd <input data-pm-field="lengd" placeholder="m:ss" size="5"></label>
          <button type="submit" class="pm-save" data-pm-el="save">Vista</button>
          <p class="pm-status" data-pm-el="status" aria-live="polite"></p>
        </div>
      </form>
      <div class="pm-notes" data-pm-el="notes" hidden></div>
      <div class="pm-structure" data-pm-el="structure"></div>
      <div class="pm-toolbar" data-pm-el="toolbar">
        <div class="pm-views" role="group" aria-label="Sýn">${VIEWS.map(
          ([key, label]) => `<button type="button" data-pm-view="${key}">${label}</button>`
        ).join("")}</div>
        <div class="pm-transpose">
          <button type="button" data-pm-transpose="-1" aria-label="Lækka um hálftón">−</button>
          <span data-pm-el="key"></span>
          <button type="button" data-pm-transpose="1" aria-label="Hækka um hálftón">+</button>
        </div>
      </div>
      <div class="pm-sections" data-pm-el="sections"></div>
    </main>
    <aside class="pm-mixer" aria-label="Mixer">
      <div class="pm-mixer-head">
        <span data-pm-el="count"></span>
        <button type="button" class="pm-link" data-pm-el="reset">Endurstilla</button>
      </div>
      <div class="pm-strips" data-pm-el="strips"></div>
    </aside>`;

  const $ = (name) => app.querySelector(`[data-pm-el="${name}"]`);
  const els = {
    nav: $("nav"),
    step: $("step"),
    per: $("per"),
    introBox: $("intro-box"),
    introHint: $("intro-hint"),
    save: $("save"),
    status: $("status"),
    toolbar: $("toolbar"),
    title: $("title"),
    meta: $("meta"),
    notes: $("notes"),
    play: $("play"),
    time: $("time"),
    seek: $("seek"),
    practice: $("practice"),
    loopRange: $("loop-range"),
    note: $("note"),
    structure: $("structure"),
    key: $("key"),
    sections: $("sections"),
    count: $("count"),
    reset: $("reset"),
    strips: $("strips"),
  };

  // ---------------------------------------------------------
  // Teikning
  // ---------------------------------------------------------
  function duration(song = current) {
    return engine.getSong(song.id)?.duration || 0;
  }

  function sectionEnd(song, i) {
    const next = song.sections.slice(i + 1).find((s) => s.start !== null);
    return next ? next.start : duration(song);
  }

  // -- Lagalistinn --

  function titleOf(id) {
    return setlist?.rows.get(id)?.lag || byId.get(id)?.title || id;
  }

  // Lög á listanum í röð, og hin sem eru í CMS eða Sheet-inu en ekki á listanum
  function navGroups() {
    if (!setlist) return { listed: songs.map((s) => s.id), other: [] };
    const listed = editOrder || setlist.order;
    return { listed, other: songs.map((s) => s.id).filter((id) => !listed.includes(id)) };
  }

  // Full slóð, því Webflow setur <base> á síðuna
  function bandUrl(band) {
    const url = new URL(location.href);
    url.hash = "";
    if (band) url.searchParams.set("band", slugify(band));
    else url.searchParams.delete("band");
    return url.href;
  }

  // Listinn undir heitum hljómsveitanna (groupByBand sér um röðina)
  function bandLists(listed, item) {
    const runs = [];
    listed.forEach((id, i) => {
      const band = byId.get(id).band;
      if (!runs.length || runs[runs.length - 1].band !== band) runs.push({ band, rows: [] });
      runs[runs.length - 1].rows.push(item(id, i));
    });
    return runs
      .map(({ band, rows }) => {
        const name = band
          ? `<a href="${esc(bandUrl(band))}" title="Bara lög ${esc(band)}">${esc(band)}</a>`
          : "Annað";
        return `<p class="pm-songs-sub">${name}</p><ol>${rows.join("")}</ol>`;
      })
      .join("");
  }

  function renderNav(message) {
    const { listed, other } = navGroups();
    const editing = !!editOrder;
    const item = (id, i) => {
      const at = listed.indexOf(id);
      const controls = !editing
        ? ""
        : at === -1
          ? `<span class="pm-order"><button type="button" data-pm-add="${esc(id)}" aria-label="Setja ${esc(titleOf(id))} á listann">+</button></span>`
          : `<span class="pm-order">
              <button type="button" data-pm-move="${esc(id)}" data-pm-by="-1" ${at === 0 ? "disabled" : ""} aria-label="Færa ${esc(titleOf(id))} upp">↑</button>
              <button type="button" data-pm-move="${esc(id)}" data-pm-by="1" ${at === listed.length - 1 ? "disabled" : ""} aria-label="Færa ${esc(titleOf(id))} niður">↓</button>
              <button type="button" data-pm-remove="${esc(id)}" aria-label="Taka ${esc(titleOf(id))} af listanum">×</button>
            </span>`;
      const grip = editing
        ? `<span class="pm-grip" data-pm-grip="${esc(id)}" title="Draga til" aria-hidden="true">${GRIP}</span>`
        : "";
      return `<li>${grip}<button type="button" data-pm-pick="${esc(id)}" aria-current="${id === current.id}">
          <span class="pm-num">${i === null ? "–" : String(i + 1).padStart(2, "0")}</span>
          <span>${esc(titleOf(id))}</span></button>${controls}</li>`;
    };

    const whoSelect = () => `<label class="pm-who">Ég er <select data-pm-who>
            <option value="">veldu</option>
            ${setlist.names.map((n) => `<option ${n === who.get() ? "selected" : ""}>${esc(n)}</option>`).join("")}
          </select></label>`;

    let head = "";
    if (setlist) {
      const lengths = listed.map((id) => lengthSeconds(setlist.rows.get(id)?.lengd));
      const missing = lengths.filter((s) => s === null).length;
      const total = lengths.reduce((sum, s) => sum + (s || 0), 0);
      head = `<div class="pm-songs-head">
          <span class="pm-total">${listed.length} lög · ${formatTime(total)}${missing ? ` <small>(${missing} án lengdar)</small>` : ""}</span>
          ${whoSelect()}
          ${editing || setlist.stale ? "" : `<button type="button" class="pm-link" data-pm-order="edit">Breyta röð</button>`}
          ${message ? `<p class="pm-status">${esc(message)}</p>` : ""}
          <p class="pm-status${syncFailed ? " is-warning" : ""}" data-pm-el="synced">${esc(syncText())}</p>
        </div>`;
    } else if (linkState) {
      head = `<div class="pm-songs-head">
          <p class="pm-status${linkState === "loading" ? "" : " is-warning"}" data-pm-el="link-status">${LINK_TEXT[linkState]}</p>
          ${
            linkState === "nokey" || linkState === "badkey"
              ? `<form class="pm-link-form" data-pm-el="link-form">
                  <input data-pm-el="link" placeholder="Líma hlekkinn hér" aria-label="Hlekkur bandsins" autocomplete="off" autocapitalize="off" spellcheck="false">
                  <button type="submit" class="pm-save">Tengja</button>
                </form>`
              : ""
          }
        </div>`;
    }
    if (onlyBand) {
      head = `<div class="pm-songs-head">
          <span class="pm-total">${esc(onlyBand)}</span>
          <a href="${esc(bandUrl(""))}">Sýna öll lögin</a>
        </div>`;
    }
    const byBand = noSetlist && !onlyBand && songs.some((s) => s.band);
    const foot = editing
      ? `<div class="pm-order-foot">
          ${who.get() ? "" : whoSelect()}
          <button type="button" class="pm-save" data-pm-order="save">Vista röð</button>
          <button type="button" class="pm-link" data-pm-order="cancel">Hætta við</button>
          <p class="pm-status" data-pm-el="order-status" aria-live="polite"></p>
        </div>`
      : "";

    drag = null;
    els.nav.classList.remove("is-dragging");
    els.nav.classList.toggle("is-editing", editing);
    els.nav.innerHTML = `${head}
      ${
        byBand
          ? bandLists(listed, item)
          : `<ol>${listed.filter((id) => byId.has(id)).map((id) => item(id, listed.indexOf(id))).join("")}</ol>`
      }
      ${other.length ? `<p class="pm-songs-sub">Utan lagalista</p><ul>${other.map((id) => item(id, null)).join("")}</ul>` : ""}
      ${foot}`;
  }

  // Fyrra og næsta lag í tónleikaröð
  function neighbours() {
    const { listed } = navGroups();
    const i = listed.indexOf(current.id);
    if (i === -1) {
      // Á sviðinu má aldrei verða strand: lagið sem tók sætið er næst
      return stageOpen && setlist ? [listed[lastAt - 1] || null, listed[lastAt] || null] : [null, null];
    }
    lastAt = i;
    return [listed[i - 1] || null, listed[i + 1] || null];
  }

  function renderStep() {
    const [prev, next] = neighbours();
    const [back, fwd] = els.step.querySelectorAll("[data-pm-step]");
    const ordered = setlist || noSetlist;
    back.hidden = !ordered || !prev;
    fwd.hidden = !ordered || !next;
    back.dataset.pmTarget = prev || "";
    fwd.dataset.pmTarget = next || "";
    back.textContent = prev ? `← ${titleOf(prev)}` : "";
    fwd.textContent = next ? `Næst: ${titleOf(next)} →` : "";
  }

  // -- Kynning, nótur og lengd --

  const FIELDS = ["kynning", "notur", "lengd"];
  const field = (name) => els.per.querySelector(`[data-pm-field="${name}"]`);

  function savedRow(id = current.id) {
    return setlist?.rows.get(id) || null;
  }

  function changedFields() {
    const row = savedRow();
    if (!row) return [];
    return FIELDS.filter((f) => field(f).value !== (row[f] || ""));
  }

  function renderPer(message) {
    const row = savedRow();
    els.per.hidden = !row || setlist.stale;
    if (els.per.hidden) return;
    const draft = drafts.get(current.id) || row;
    FIELDS.forEach((f) => {
      // Óbreyttur reitur látinn vera, annars hoppar bendillinn í honum
      if (field(f).value !== (draft[f] || "")) field(f).value = draft[f] || "";
    });
    els.introHint.textContent = row.kynning.trim() ? "" : "(engin enn)";
    renderPerState(message);
  }

  function renderPerState(message) {
    const row = savedRow();
    const changed = changedFields();
    if (changed.length) drafts.set(current.id, Object.fromEntries(FIELDS.map((f) => [f, field(f).value])));
    else drafts.delete(current.id);
    els.save.disabled = !changed.length;
    els.status.classList.toggle("is-warning", !!message || changed.length > 0);
    els.status.textContent =
      message ||
      (changed.length
        ? "Óvistaðar breytingar"
        : row.breytt && row.breyttAf
          ? `Síðast vistað ${shortStamp(row.breytt)} af ${row.breyttAf}`
          : "");
  }

  function renderSong() {
    const song = current;
    renderNav();
    renderStep();
    renderPer();
    els.title.textContent = titleOf(song.id);
    els.meta.hidden = !song.band && !song.tuning;
    els.meta.innerHTML = [esc(song.band || ""), song.tuning ? `<b>${esc(song.tuning)}</b>` : ""].filter(Boolean).join(" · ");
    els.notes.hidden = !song.notes;
    els.notes.replaceChildren(...(song.notes ? [song.notes.cloneNode(true)] : []));
    els.play.disabled = !song.stems.length;
    els.note.hidden = !!song.stems.length;
    els.note.textContent = song.missing
      ? "Ekki komið í mixerinn: bara kynning og nótur."
      : "Engin stem fyrir þetta lag — bara hljómar og texti.";
    els.toolbar.hidden = !song.sections.length;
    activeSection = -1;
    renderStructure();
    renderSections();
    renderKey();
    renderStrips();
    engine.setSpeed(practiceOf().speed);
    renderPractice();
    renderTime(engine.getTime(song.id));
    if (stageOpen) renderStage();
  }

  function renderStructure() {
    const song = current;
    const total = duration(song);
    const timed = !!total && song.sections.some((s) => s.start !== null);
    els.structure.hidden = !song.sections.length;
    els.structure.innerHTML = song.sections
      .map((s, i) => {
        const grow = timed && s.start !== null ? Math.max(1, sectionEnd(song, i) - s.start) : 1;
        const tag = timed && s.start !== null ? "button" : "div";
        return `<${tag} ${tag === "button" ? 'type="button"' : ""} class="pm-seg" data-pm-seg="${i}"
          style="flex-grow:${grow}"><span>${esc(s.label || `Kafli ${i + 1}`)}</span></${tag}>`;
      })
      .join("");
  }

  function renderSections() {
    fillSections(els.sections, current, true);
    renderSectionLoops();
    app.querySelectorAll("[data-pm-view]").forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.pmView === view ? "true" : "false");
    });
  }

  // Kaflar lagsins inn í container; á sviðinu (jumpable = false) hoppar
  // smellur á kafla ekki í hljóðið og ekki er hægt að lúppa hann
  function fillSections(container, song, jumpable) {
    const steps = transpose.get(song.id) || 0;
    container.dataset.view = view;
    container.innerHTML = "";
    song.sections.forEach((s, i) => {
      const section = document.createElement("section");
      section.className = "pm-section";
      section.dataset.pmSection = i;
      const jump = jumpable && s.start !== null && song.stems.length;
      const label = esc(s.label || `Kafli ${i + 1}`);
      const head = `
          <span class="pm-label">${label}${s.repeat ? ` ×${s.repeat}` : ""}</span>
          ${s.start !== null ? `<span class="pm-start">${formatTime(s.start)}</span>` : ""}`;
      section.innerHTML = `
        ${
          jump
            ? `<div class="pm-section-row">
          <button type="button" class="pm-section-head" data-pm-jump="${i}">${head}</button>
          <button type="button" class="pm-section-loop" data-pm-loop-section="${i}" aria-pressed="false" aria-label="Lúppa kaflann ${label}" title="Lúppa kaflann">↻</button>
        </div>`
            : `<div class="pm-section-head">${head}</div>`
        }
        ${s.chords ? `<div class="pm-chords">${esc(transposeLine(s.chords, steps))}</div>` : ""}`;
      if (s.lyrics) {
        const lyrics = document.createElement("div");
        lyrics.className = "pm-lyrics";
        lyrics.append(...Array.from(s.lyrics.cloneNode(true).childNodes));
        section.appendChild(lyrics);
      }
      container.appendChild(section);
    });
  }

  function keyLabel(fallback) {
    const steps = transpose.get(current.id) || 0;
    const root = firstRoot(current);
    const sign = steps > 0 ? `+${steps}` : steps < 0 ? `${steps}` : "";
    return root ? `${transposeChord(root, steps)}${sign ? ` (${sign})` : ""}` : sign || fallback;
  }

  function renderKey() {
    els.key.textContent = keyLabel("Tónn");
  }

  function renderStrips() {
    const song = current;
    const state = engine.getSong(song.id);
    if (!song.stems.length) {
      els.strips.innerHTML = "";
      els.count.textContent = "Engar rásir";
      els.reset.hidden = true;
      return;
    }
    els.reset.hidden = false;

    const groups = new Map();
    song.stems.forEach((stem, i) => {
      const group = groupOf(stem);
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push({ stem, track: state.tracks[i] });
    });

    els.strips.innerHTML = GROUP_ORDER.filter((name) => groups.has(name))
      .map(
        (name) => `<div class="pm-group"><div class="pm-group-name">${name}</div>${groups
          .get(name)
          .map(
            ({ stem, track }) => `<div class="pm-strip" style="--pm-c:${colorOf(stem)}" data-pm-strip="${esc(stem.id)}">
              <span class="pm-strip-name">${esc(stemLabel(stem.name))}</span>
              <button type="button" class="pm-ms" data-pm-mute aria-pressed="${track.muted}" aria-label="Þagga ${esc(stem.name)}">M</button>
              <button type="button" class="pm-ms" data-pm-solo aria-pressed="${track.soloed}" aria-label="Sóló ${esc(stem.name)}">S</button>
              <input type="range" class="pm-vol" data-pm-vol min="0" max="1" step="0.01" value="${track.volume}" aria-label="Styrkur ${esc(stem.name)}">
              <input type="range" class="pm-pan" data-pm-pan min="-1" max="1" step="0.01" value="${track.pan}" aria-label="Pan ${esc(stem.name)}">
            </div>`
          )
          .join("")}</div>`
      )
      .join("");
    renderMixState();
  }

  function renderMixState() {
    const state = engine.getSong(current.id);
    if (!state) return;
    const anySolo = state.tracks.some((t) => t.soloed && !t.dead);
    let audible = 0;
    state.tracks.forEach((t) => {
      const strip = els.strips.querySelector(`[data-pm-strip="${CSS.escape(t.id)}"]`);
      const silent = t.dead || t.muted || (anySolo && !t.soloed);
      if (!silent) audible += 1;
      if (!strip) return;
      strip.classList.toggle("is-silent", silent);
      strip.classList.toggle("is-dead", t.dead);
      strip.querySelector("[data-pm-mute]").setAttribute("aria-pressed", t.muted);
      strip.querySelector("[data-pm-solo]").setAttribute("aria-pressed", t.soloed);
    });
    const dead = state.tracks.filter((t) => t.dead).length;
    els.count.textContent =
      `${audible} af ${state.tracks.length} rásum` + (dead ? ` · ${dead} hlóðst ekki` : "");
  }

  function renderTime(time) {
    const total = duration();
    els.time.textContent = `${formatTime(time)} / ${formatTime(total)}`;
    if (!dragging) els.seek.value = total ? Math.round((time / total) * 1000) : 0;
    els.structure.style.setProperty("--pm-progress", total ? `${(time / total) * 100}%` : "0%");

    let active = -1;
    current.sections.forEach((s, i) => {
      if (s.start !== null && time >= s.start) active = i;
    });
    if (active !== activeSection) {
      activeSection = active;
      app.querySelectorAll("[data-pm-seg], [data-pm-section]").forEach((el) => {
        const i = Number(el.dataset.pmSeg ?? el.dataset.pmSection);
        el.classList.toggle("is-current", i === active);
      });
    }
  }

  // ---------------------------------------------------------
  // Aðgerðir
  // ---------------------------------------------------------
  function pick(songId) {
    const next = songs.find((s) => s.id === songId);
    if (!next || next === current) return;
    const wasPlaying = engine.isPlaying(current.id);
    current = next;
    // Full slóð: Webflow setur <base> á síðuna, svo "#lag" eitt og sér
    // myndi vísa á forsíðuna
    const url = new URL(location.href);
    url.hash = next.id;
    history.replaceState(history.state, "", url.href);
    if (next.stems.length) {
      if (wasPlaying) engine.play(next.id);
      else engine.select(next.id);
    } else {
      engine.pause();
    }
    renderSong();
  }

  function togglePlay() {
    if (!current.stems.length) return;
    if (engine.isPlaying(current.id)) engine.pause(current.id);
    else engine.play(current.id);
  }

  function jumpTo(i) {
    const start = current.sections[i]?.start;
    if (start === null || start === undefined) return;
    if (!engine.isPlaying(current.id)) {
      engine.seek(start, current.id);
      engine.play(current.id);
    } else {
      engine.seek(start, current.id);
    }
  }

  // -- Lúppa og hraði --

  function practiceOf(id = current.id) {
    return practice.get(id) || { a: null, b: null, on: false, speed: 1 };
  }

  function setPractice(patch) {
    const p = { ...practiceOf(), ...patch };
    if (p.a === null && p.b === null && p.speed === 1) practice.delete(current.id);
    else practice.set(current.id, p);
    try {
      localStorage.setItem(PRACTICE_KEY, JSON.stringify(Object.fromEntries(practice)));
    } catch {}
    renderPractice();
  }

  function setLoop(what) {
    const p = practiceOf();
    const now = engine.getTime(current.id);
    if (what === "a") {
      const keepB = p.b !== null && p.b - now >= MIN_LOOP;
      setPractice({ a: now, b: keepB ? p.b : null, on: keepB && p.on });
    } else if (what === "b") {
      const a = p.a ?? 0;
      if (now - a >= MIN_LOOP) setPractice({ a, b: now, on: true });
    } else if (what === "on") {
      if (p.a === null || p.b === null) return;
      setPractice({ on: !p.on });
      if (!p.on && (now < p.a || now > p.b)) engine.seek(p.a, current.id);
    } else {
      setPractice({ a: null, b: null, on: false });
    }
  }

  // Kaflinn endar þar sem sá næsti byrjar, sá síðasti þar sem lagið endar
  function sectionLoop(i) {
    const a = current.sections[i].start;
    const b = sectionEnd(current, i);
    return a !== null && b - a >= MIN_LOOP ? { a, b } : null;
  }

  function isSectionLoop(i) {
    const p = practiceOf();
    const loop = p.on && sectionLoop(i);
    return !!loop && Math.abs(p.a - loop.a) < 0.05 && Math.abs(p.b - loop.b) < 0.05;
  }

  let waitingLoop = null; // síðasti kaflinn, valinn áður en lengd lagsins er þekkt
  function loopSection(i) {
    waitingLoop = null;
    if (isSectionLoop(i)) {
      setPractice({ on: false });
      return;
    }
    const loop = sectionLoop(i);
    if (loop) setPractice({ ...loop, on: true });
    else if (!duration()) waitingLoop = { song: current, i };
    // Sé kaflinn þegar í gangi heldur hann áfram, annars er hoppað á hann
    const now = engine.getTime(current.id);
    if (!loop || !engine.isPlaying(current.id) || now < loop.a || now >= loop.b) jumpTo(i);
  }

  function renderSectionLoops() {
    els.sections.querySelectorAll("[data-pm-loop-section]").forEach((b) => {
      b.setAttribute("aria-pressed", isSectionLoop(Number(b.dataset.pmLoopSection)));
    });
  }

  function setSpeed(value) {
    engine.setSpeed(value);
    setPractice({ speed: value });
  }

  function renderPractice() {
    const p = practiceOf();
    const whole = p.a !== null && p.b !== null;
    els.practice.hidden = !current.stems.length;
    const button = (key) => els.practice.querySelector(`[data-pm-loop="${key}"]`);
    button("a").textContent = p.a === null ? "A" : `A ${formatTime(p.a)}`;
    button("b").textContent = p.b === null ? "B" : `B ${formatTime(p.b)}`;
    button("on").disabled = !whole;
    button("on").setAttribute("aria-pressed", p.on);
    button("clear").hidden = p.a === null && p.b === null;
    renderSectionLoops();
    els.practice.querySelectorAll("[data-pm-speed]").forEach((b) => {
      b.setAttribute("aria-pressed", Number(b.dataset.pmSpeed) === p.speed);
    });
    const total = duration();
    els.loopRange.hidden = !whole || !total;
    if (whole && total) {
      els.loopRange.classList.toggle("is-on", p.on);
      els.loopRange.style.setProperty("--pm-a", p.a / total);
      els.loopRange.style.setProperty("--pm-b", Math.min(1, p.b / total));
    }
  }

  // "time" kemur bara á 200 ms fresti, of gróft fyrir lúppu. Bara þegar spilað
  // er yfir B: sé hoppað fram fyrir B heldur lagið áfram.
  let loopSong = null;
  let loopAt = 0;
  setInterval(() => {
    const p = practiceOf();
    // Fylgst með líka þegar slökkt er: B setur lúppuna í gang á staðnum
    if (!engine.isPlaying(current.id)) {
      loopSong = null;
      return;
    }
    const now = engine.getTime(current.id);
    // Vélin stoppar lagið sjálf rétt fyrir endann
    const total = duration();
    const end = total ? Math.min(p.b, total - 0.4) : p.b;
    const crossed = p.on && loopSong === current && loopAt <= end && now >= end && now - loopAt < 1;
    loopSong = current;
    loopAt = now;
    if (crossed) {
      loopAt = p.a;
      engine.seek(p.a, current.id);
    }
  }, 30);

  // Transpose um hálftóna, á bilinu −6 til +5 (12 hálftónar = sami tónn)
  function shiftKey(by) {
    const n = ((((transpose.get(current.id) || 0) + by + 6) % 12) + 12) % 12 - 6;
    if (n) transpose.set(current.id, n);
    else transpose.delete(current.id);
    try {
      localStorage.setItem(TRANSPOSE_KEY, JSON.stringify(Object.fromEntries(transpose)));
    } catch {}
    renderSections();
    renderKey();
    activeSection = -1;
    renderTime(engine.getTime(current.id));
  }

  function step(by) {
    const target = neighbours()[by < 0 ? 0 : 1];
    if (target) pick(target);
  }

  // -- Lagalistinn úr Sheet-inu --

  function applySetlist(log) {
    const rows = new Map(log.map((row) => [row.id, row]));
    // Lag með óvistuðum reitum heldur línunni sem var breytt, svo vistun þess
    // rekist á nýrri texta frá öðrum í stað þess að skrifa yfir hann
    drafts.forEach((_, id) => {
      const row = setlist?.rows?.get(id);
      if (row) rows.set(id, row);
    });
    // Lög á listanum sem eru ekki komin í CMS fá tóma síðu með kynningu og nótum
    log.forEach((row) => {
      if (byId.has(row.id)) return;
      const song = { id: row.id, title: row.lag, stems: [], sections: [], missing: true };
      songs.push(song);
      byId.set(row.id, song);
    });
    setlist = { ...setlist, rows, order: log.filter((row) => row.rod !== null).map((row) => row.id) };
  }

  // Síðasta röðin geymd í tækinu, ef netið á tónleikastað bregst
  function readCache() {
    try {
      const c = JSON.parse(localStorage.getItem(SETLIST_CACHE) || "null");
      return c?.log && c.nofn ? c : null;
    } catch {
      return null;
    }
  }

  function cacheSetlist(log, nofn = setlist.names) {
    try {
      localStorage.setItem(SETLIST_CACHE, JSON.stringify({ nofn, log, kl: Date.now() }));
    } catch {}
  }

  const LINK_TEXT = {
    nokey: "Þetta er ekki tónleikaröðin: tækið er ekki með hlekk bandsins.",
    badkey: "Hlekkurinn gildir ekki, svo tónleikaröðin sést ekki. Biddu Óla um nýjan.",
    loading: "Sæki tónleikaröðina …",
    failed: "Náði ekki í tónleikaröðina. Reyni aftur sjálfkrafa.",
  };

  function syncText() {
    const d = new Date(syncedAt);
    const p = (n) => String(n).padStart(2, "0");
    const clock = `${p(d.getHours())}:${p(d.getMinutes())}`;
    const when =
      d.toDateString() === new Date().toDateString()
        ? `kl. ${clock}`
        : shortStamp(`${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${clock}`);
    if (syncFailed) return `${syncFailed} Þetta er röðin frá ${when}.`;
    return setlist.stale ? "Sæki nýjustu röðina …" : `Röðin sótt ${when}`;
  }

  function renderSynced() {
    const p = app.querySelector('[data-pm-el="synced"]');
    if (!p) return;
    p.textContent = syncText();
    p.classList.toggle("is-warning", !!syncFailed);
  }

  async function loadSetlist() {
    if (noSetlist) return;
    setlistKey = readKey().key;
    if (!setlistKey) {
      linkState = "nokey";
      renderNav();
      if (stageOpen) renderStageHead();
      return;
    }
    const show = (r, stale) => {
      const before = current;
      setlist = { ...setlist, key: setlistKey, names: r.nofn, stale };
      lastLog = JSON.stringify(r);
      applySetlist(r.log);
      // Án #lags í slóðinni byrjar síðan á fyrsta lagi kvöldsins. Stemin
      // hlaðast þegar ýtt er á play, eins og við fyrstu opnun.
      if (!location.hash && setlist.order.length && !engine.isPlaying(current.id)) {
        current = byId.get(setlist.order[0]);
      }
      if (current !== before) renderSong();
      else renderSetlist();
    };
    // Röðin sem tækið man birtist strax, svo CMS-röðin sjáist ekki á meðan
    // beðið er eftir Sheet-inu. Ekki er hægt að breyta neinu fyrr en nýja
    // útgáfan er komin: annars slyppi vistun fram hjá árekstrarvörninni.
    const cached = readCache();
    linkState = "loading";
    if (cached) {
      syncedAt = cached.kl;
      show({ log: cached.log, nofn: cached.nofn }, true);
    } else {
      renderNav();
    }
    await syncSetlist(show);
  }

  // Ný röð af öðru tæki birtist án endurhleðslu: síðan spyr Sheet-ið á hálfrar
  // mínútu fresti og um leið og hún kemur aftur í forgrunn. Lagið sem er opið
  // helst opið. Ekkert er sótt á meðan röðinni er breytt hér.
  const SYNC_EVERY = 30000;
  let syncing = false;
  let syncTried = 0;
  async function syncSetlist(show) {
    if (!setlistKey || syncing || editOrder || document.visibilityState !== "visible") return;
    syncing = true;
    syncTried = Date.now();
    const at = saves;
    let timer;
    try {
      const r = await Promise.race([
        call(setlistKey, { action: "lagalisti" }),
        // Beiðni sem var í loftinu þegar tækið sofnaði svarar stundum aldrei
        new Promise((_, no) => {
          timer = setTimeout(() => no(new Error("Ekkert svar.")), 20000);
        }),
      ]);
      if (!r.ok) throw new Error(r.villa);
      if (at !== saves || editOrder) return;
      syncedAt = Date.now();
      syncFailed = "";
      cacheSetlist(r.log, r.nofn);
      const fresh = { log: r.log, nofn: r.nofn };
      if (show) show(fresh, false);
      else if (!setlist || setlist.stale || JSON.stringify(fresh) !== lastLog) {
        setlist = { ...setlist, key: setlistKey, names: r.nofn, stale: false };
        lastLog = JSON.stringify(fresh);
        applySetlist(r.log);
        renderSetlist();
      }
      renderSynced();
    } catch (err) {
      if (err.badKey) {
        setlistKey = "";
        if (show || !setlist) {
          // Geymda röðin er ekki heldur ætluð þessum hlekk
          setlist = null;
          linkState = "badkey";
          try {
            localStorage.removeItem(SETLIST_CACHE);
          } catch {}
          if (!byId.get(current.id) || current.missing) current = songs[0];
          renderSong();
          return;
        }
        syncFailed = "Hlekkurinn gildir ekki lengur.";
      } else {
        syncFailed = "Næ ekki sambandi.";
      }
      if (setlist) renderSynced();
      else {
        linkState = "failed";
        renderNav();
      }
    } finally {
      clearTimeout(timer);
      syncing = false;
    }
  }

  // Listinn teiknaður upp á nýtt án þess að hrófla við laginu sem er opið
  function renderSetlist() {
    renderNav();
    renderStep();
    renderPer();
    els.title.textContent = titleOf(current.id);
    if (stageOpen) renderStageHead();
  }

  function syncSoon() {
    if (Date.now() - syncTried > 3000) syncSetlist();
  }
  document.addEventListener("visibilitychange", syncSoon);
  ["pageshow", "focus", "online"].forEach((type) => window.addEventListener(type, syncSoon));
  setInterval(syncSoon, SYNC_EVERY);

  els.nav.addEventListener("submit", (e) => {
    e.preventDefault();
    if (pasteKey(e.target.querySelector("input").value)) {
      loadSetlist();
      return;
    }
    const p = els.nav.querySelector('[data-pm-el="link-status"]');
    if (p) p.textContent = "Þetta er ekki hlekkur bandsins. Hann endar á ?k= og löngum kóða.";
  });

  async function saveSong() {
    const row = savedRow();
    const changed = changedFields();
    if (!row || !changed.length) return;
    if (!who.get()) {
      renderPerState("Veldu fyrst hver þú ert, efst í lagalistanum.");
      return;
    }
    const id = current.id;
    const reitir = Object.fromEntries(changed.map((f) => [f, field(f).value]));
    els.save.disabled = true;
    els.status.textContent = "Vista …";
    saves += 1;
    try {
      const r = await call(setlist.key, { action: "lagVista", id, hver: who.get(), breytt: row.breytt, reitir });
      if (r.arekstur) {
        // Einhver vistaði á meðan: nýja útgáfan verður grunnurinn, textinn í reitunum heldur sér
        setlist.rows.set(id, r.lag);
        if (current.id === id) renderPerState(r.villa);
        return;
      }
      if (!r.ok) throw new Error(r.villa);
      setlist.rows.set(id, r.lag);
      drafts.delete(id);
      saves += 1;
      if (current.id === id) renderPer();
      renderNav();
    } catch (err) {
      if (current.id === id) renderPerState(`Tókst ekki að vista. ${err.message}`);
    }
  }

  function orderStatus(text) {
    const p = app.querySelector('[data-pm-el="order-status"]');
    if (p) p.textContent = text;
  }

  async function saveOrder() {
    if (!who.get()) {
      orderStatus("Veldu fyrst hver þú ert.");
      return;
    }
    const before = setlist.order;
    const after = editOrder;
    if (after.join("\n") === before.join("\n")) {
      editOrder = null;
      renderNav();
      return;
    }
    orderStatus("Vista …");
    saves += 1;
    try {
      const r = await call(setlist.key, {
        action: "rodVista",
        hver: who.get(),
        adur: before,
        rod: after.map((id) => ({ id, lag: titleOf(id) })),
      });
      if (!r.ok && !r.arekstur) throw new Error(r.villa);
      saves += 1;
      syncedAt = Date.now();
      syncFailed = "";
      lastLog = JSON.stringify({ log: r.log, nofn: setlist.names });
      applySetlist(r.log);
      editOrder = r.arekstur ? [...setlist.order] : null;
      cacheSetlist(r.log);
      renderNav(r.arekstur ? "" : "Röðin er vistuð.");
      renderStep();
      // Reitir lagsins sem er opið lesnir úr nýju gögnunum, nema þar sé óvistað
      if (!drafts.has(current.id)) renderPer();
      if (r.arekstur) orderStatus(r.villa);
    } catch (err) {
      orderStatus(`Tókst ekki að vista. ${err.message}`);
    }
  }

  app.addEventListener("click", (e) => {
    const target = e.target.closest("button");
    if (!target || !app.contains(target)) return;
    const d = target.dataset;

    if (d.pmPick) pick(d.pmPick);
    else if (d.pmTarget) pick(d.pmTarget);
    else if (d.pmEl === "stage-open") openStage(true);
    else if (d.pmOrder === "edit") {
      editOrder = [...setlist.order];
      renderNav();
    } else if (d.pmOrder === "cancel") {
      editOrder = null;
      renderNav();
      renderStep();
      syncSoon();
    } else if (d.pmOrder === "save") saveOrder();
    else if (d.pmMove) {
      const i = editOrder.indexOf(d.pmMove);
      const j = i + Number(d.pmBy);
      if (i !== -1 && j >= 0 && j < editOrder.length) {
        [editOrder[i], editOrder[j]] = [editOrder[j], editOrder[i]];
        renderNav();
        app.querySelector(`[data-pm-move="${CSS.escape(d.pmMove)}"][data-pm-by="${d.pmBy}"]:not(:disabled)`)?.focus();
      }
    } else if (d.pmRemove) {
      editOrder = editOrder.filter((id) => id !== d.pmRemove);
      renderNav();
    } else if (d.pmAdd) {
      editOrder = [...editOrder, d.pmAdd];
      renderNav();
    } else if (d.pmEl === "play") togglePlay();
    else if (d.pmSeg !== undefined) jumpTo(Number(d.pmSeg));
    else if (d.pmJump !== undefined) jumpTo(Number(d.pmJump));
    else if (d.pmView) {
      view = d.pmView;
      renderSections();
      activeSection = -1;
      renderTime(engine.getTime(current.id));
    } else if (d.pmLoopSection !== undefined) {
      loopSection(Number(d.pmLoopSection));
    } else if (d.pmLoop) {
      setLoop(d.pmLoop);
    } else if (d.pmSpeed) {
      setSpeed(Number(d.pmSpeed));
    } else if (d.pmTranspose) {
      shiftKey(Number(d.pmTranspose));
    } else if (d.pmEl === "reset") {
      engine.resetMix(current.id);
      renderStrips();
    } else if (d.pmMute !== undefined || d.pmSolo !== undefined) {
      const id = target.closest("[data-pm-strip]").dataset.pmStrip;
      const track = engine.getSong(current.id).tracks.find((t) => t.id === id);
      const key = d.pmMute !== undefined ? "muted" : "soloed";
      engine.setTrack(current.id, id, { [key]: !track[key] });
      renderMixState();
    }
  });

  // -- Dregið til í „Breyta röð“ (mús og fingur) --
  // Línan sem er dregin fer úr flæðinu og eltir bendilinn, en verður kyrr í
  // DOM-inu (annars missir snertiskjár taktinn). Staðgengill sýnir hvar hún
  // lendir. Niður í „Utan lagalista“ tekur lag af listanum, þaðan upp setur
  // það á. Röðin er lesin úr <ol> þegar sleppt er.
  function dragTo(y) {
    const { li, ph, offset } = drag;
    const nav = els.nav;
    const box = nav.getBoundingClientRect();
    // Brúnirnar eru þær sem sjást: dálkurinn nær út af skjánum í löngu skruni
    const foot = nav.querySelector(".pm-order-foot").getBoundingClientRect();
    const top = Math.max(box.top, 0);
    const bottom = Math.min(box.bottom, foot.top, innerHeight);
    if (y < top + 32) nav.scrollTop -= 12;
    else if (y > bottom - 24) nav.scrollTop += 12;
    const max = bottom - box.top + nav.scrollTop - li.offsetHeight;
    li.style.top = `${Math.min(max, y - box.top + nav.scrollTop - offset)}px`;

    const ol = nav.querySelector("ol");
    const marks = [...nav.querySelectorAll("ol > li, .pm-songs-sub, ul > li")].filter((el) => el !== li && el !== ph);
    const below = marks.find((el) => {
      const r = el.getBoundingClientRect();
      return y < r.top + r.height / 2;
    });
    if (!below) (nav.querySelector("ul") || ol).append(ph);
    else if (below.matches(".pm-songs-sub")) ol.append(ph);
    else if (below.previousElementSibling !== ph) below.before(ph);
  }

  els.nav.addEventListener("pointerdown", (e) => {
    const grip = e.target.closest("[data-pm-grip]");
    if (!grip || !editOrder || drag || e.button !== 0) return;
    e.preventDefault();
    const li = grip.closest("li");
    const r = li.getBoundingClientRect();
    const ph = document.createElement("li");
    ph.className = "pm-drop";
    ph.style.height = `${r.height}px`;
    li.after(ph);
    drag = { li, ph, id: grip.dataset.pmGrip, offset: e.clientY - r.top, pointer: e.pointerId };
    grip.setPointerCapture(e.pointerId);
    li.classList.add("is-dragging");
    els.nav.classList.add("is-dragging");
    dragTo(e.clientY);
  });

  els.nav.addEventListener("pointermove", (e) => {
    if (drag && e.pointerId === drag.pointer) dragTo(e.clientY);
  });

  function endDrag(e) {
    if (!drag || e.pointerId !== drag.pointer) return;
    const { li, ph, id } = drag;
    if (e.type === "pointerup" && els.nav.contains(ph)) {
      const order = [...els.nav.querySelectorAll("ol > li")]
        .filter((el) => el !== li)
        .map((el) => (el === ph ? id : el.querySelector("[data-pm-grip]")?.dataset.pmGrip))
        .filter(Boolean);
      // Lög sem eru ekki teiknuð (vantar í CMS og Sheet) halda sér aftast
      editOrder = order.concat(editOrder.filter((x) => !byId.has(x)));
    }
    renderNav();
  }
  els.nav.addEventListener("pointerup", endDrag);
  els.nav.addEventListener("pointercancel", endDrag);

  // ---------------------------------------------------------
  // Sviðshamur: bara hljómar og texti, fyrir iPad á statífi
  // ---------------------------------------------------------
  // Allt lagið á einn skjá (letrið stillt svo það passi, 1–3 dálkar).
  // Næsta/fyrra lag: brúnir skjásins, strok, örvar, PageUp/PageDown (fótstig).
  // Skjárinn slokknar ekki á meðan. Tækið man haminn milli heimsókna.
  const STAGE_KEY = "pm-svidshamur";
  const stage = document.createElement("div");
  stage.className = "pm-stage";
  stage.hidden = true;
  stage.setAttribute("role", "dialog");
  stage.setAttribute("aria-label", "Sviðshamur");
  stage.innerHTML = `
    <div class="pm-stage-head">
      <span class="pm-stage-pos" data-pm-st="pos"></span>
      <span class="pm-stage-title" data-pm-st="title"></span>
      <span class="pm-stage-tuning" data-pm-st="tuning"></span>
      <span class="pm-stage-tr" role="group" aria-label="Transpose">
        <button type="button" data-pm-st-tr="-1" aria-label="Lækka um hálftón">−</button>
        <span class="pm-stage-key" data-pm-st="key"></span>
        <button type="button" data-pm-st-tr="1" aria-label="Hækka um hálftón">+</button>
      </span>
      <span class="pm-stage-next" data-pm-st="next"></span>
      <button type="button" class="pm-stage-close" data-pm-st="close" aria-label="Loka sviðsham">×</button>
    </div>
    <div class="pm-stage-main">
      <div class="pm-stage-body pm-sections" data-pm-st="body"></div>
      <button type="button" class="pm-stage-edge" data-pm-st="prev" data-pm-st-step="-1" aria-label="Fyrra lag"><span>‹</span></button>
      <button type="button" class="pm-stage-edge" data-pm-st="next-edge" data-pm-st-step="1" aria-label="Næsta lag"><span>›</span></button>
      <button type="button" class="pm-stage-awake" data-pm-st="awake" hidden></button>
    </div>`;
  document.body.appendChild(stage);
  const st = Object.fromEntries(
    [...stage.querySelectorAll("[data-pm-st]")].map((el) => [el.dataset.pmSt.replace(/-(\w)/g, (_, c) => c.toUpperCase()), el])
  );

  function renderStageHead() {
    const { listed } = navGroups();
    const at = listed.indexOf(current.id);
    const [prev, next] = neighbours();
    st.pos.textContent = at === -1 ? "–" : `${String(at + 1).padStart(2, "0")} / ${listed.length}`;
    // Án lykils er þetta röð CMS-listans, ekki kvöldsins
    const unordered = !setlist && !noSetlist && linkState !== "loading";
    st.pos.classList.toggle("is-warning", unordered);
    if (unordered) st.pos.textContent += " · ekki tónleikaröðin";
    st.title.textContent = titleOf(current.id);
    st.tuning.textContent = current.tuning || "";
    st.tuning.hidden = !current.tuning;
    st.key.textContent = keyLabel("±0");
    st.next.textContent = next ? `Næst: ${titleOf(next)}` : at === listed.length - 1 ? "Síðasta lag" : "";
    st.prev.hidden = !prev;
    st.nextEdge.hidden = !next;
  }

  function renderStage() {
    renderStageHead();
    fillSections(st.body, current, false);
    if (current.sections.length) {
      fitStage();
    } else if (current.notes) {
      // Engir kaflar komnir: nóturnar eru þá það sem hægt er að spila eftir
      const notes = current.notes.cloneNode(true);
      notes.classList.add("pm-stage-notes");
      st.body.replaceChildren(notes);
      fitStage();
    } else {
      st.body.innerHTML = `<p class="pm-stage-empty">Engir hljómar eða texti komnir fyrir þetta lag.</p>`;
      st.body.style.columnCount = 1;
      st.body.style.fontSize = "24px";
    }
  }

  // Stærsta letur þar sem lagið passar; fleiri dálkar bara ef þeir gefa
  // a.m.k. 8% stærra letur
  function fitStage() {
    const body = st.body;
    const fits = () => body.scrollHeight <= body.clientHeight + 1 && body.scrollWidth <= body.clientWidth + 1;
    const counts = body.clientWidth > body.clientHeight * 1.1 ? [1, 2, 3] : [1, 2];
    let best = { size: 12, cols: 1 };
    counts.forEach((cols) => {
      body.style.columnCount = cols;
      let lo = 12;
      let hi = 64;
      while (hi - lo > 0.5) {
        const mid = (lo + hi) / 2;
        body.style.fontSize = `${mid}px`;
        if (fits()) lo = mid;
        else hi = mid;
      }
      if (lo > best.size * 1.08) best = { size: lo, cols };
    });
    body.style.columnCount = best.cols;
    body.style.fontSize = `${Math.floor(best.size)}px`;
    body.scrollTop = 0;
    body.scrollLeft = 0;
  }

  // Skjánum haldið vakandi. Safari leyfir það bara í kjölfar snertingar
  // (transient activation), og requestFullscreen eyðir þeirri snertingu, svo
  // keepAwake verður að vera á undan. Á snertiskjá telst pointerdown ekki
  // snerting; pointerup, touchend, click og keydown gera það. Eftir fyrsta
  // leyfið má sækja lásinn aftur án snertingar (visibilitychange, tíminn).
  let wakeLock = null;
  let awakeHidden = false; // viðvöruninni var lokað

  function renderAwake(failed) {
    if (wakeLock) awakeHidden = false;
    st.awake.hidden = !failed || !!wakeLock || awakeHidden;
    st.awake.textContent = navigator.wakeLock
      ? "Skjárinn getur slokknað. Snertu skjáinn til að halda honum vakandi."
      : "Þetta tæki getur ekki haldið skjánum vakandi. Stilltu Auto-Lock á Never.";
  }

  async function keepAwake() {
    if (!stageOpen || wakeLock || document.visibilityState !== "visible") return;
    if (!navigator.wakeLock) {
      renderAwake(true);
      return;
    }
    try {
      const lock = await navigator.wakeLock.request("screen");
      if (wakeLock || !stageOpen) {
        // Önnur beiðni varð á undan, eða hamnum var lokað á meðan
        lock.release().catch(() => {});
        return;
      }
      wakeLock = lock;
      lock.addEventListener("release", () => {
        if (wakeLock !== lock) return;
        wakeLock = null;
        keepAwake();
      });
      renderAwake(false);
    } catch {
      renderAwake(true);
    }
  }
  ["visibilitychange", "fullscreenchange", "webkitfullscreenchange"].forEach((type) => {
    document.addEventListener(type, keepAwake);
  });
  ["pointerup", "touchend", "click"].forEach((type) => stage.addEventListener(type, keepAwake));
  setInterval(keepAwake, 15000);

  function openStage(gesture) {
    stageOpen = true;
    try {
      localStorage.setItem(STAGE_KEY, "1");
    } catch {}
    stage.hidden = false;
    document.documentElement.classList.add("pm-stage-on");
    keepAwake(); // á undan fullscreen, sjá að ofan
    if (gesture) {
      const root = document.documentElement;
      try {
        const req = root.requestFullscreen || root.webkitRequestFullscreen;
        req?.call(root)?.catch?.(() => {});
      } catch {}
    }
    guardHistory();
    renderStage();
    document.fonts?.ready.then(() => stageOpen && (current.sections.length || current.notes) && fitStage());
  }

  function closeStage() {
    stageOpen = false;
    try {
      localStorage.removeItem(STAGE_KEY);
    } catch {}
    stage.hidden = true;
    document.documentElement.classList.remove("pm-stage-on");
    const lock = wakeLock;
    wakeLock = null;
    lock?.release().catch(() => {});
    st.awake.hidden = true;
    awakeHidden = false;
    try {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else if (document.webkitFullscreenElement) document.webkitExitFullscreen();
    } catch {}
    if (history.state?.pmStage) history.back();
  }

  // Strok frá brún skjásins er „til baka“ í Safari á iPad og yrði ekki
  // stöðvað. Sviðshamurinn á sína eigin færslu í sögunni; fari hún, er hún
  // sett aftur og síðan helst opin. Bara × og Esc loka.
  function guardHistory() {
    if (history.state?.pmStage) return;
    const url = new URL(location.href);
    url.hash = current.id;
    history.pushState({ ...history.state, pmStage: true }, "", url.href);
  }
  window.addEventListener("popstate", () => {
    if (stageOpen) {
      guardHistory();
    } else if (location.hash !== `#${current.id}`) {
      // Eftir lokun: slóðin bendi áfram á lagið sem er opið
      const url = new URL(location.href);
      url.hash = current.id;
      history.replaceState(history.state, "", url.href);
    }
  });

  let fitQueued = false;
  window.addEventListener("resize", () => {
    if (!stageOpen || fitQueued) return;
    fitQueued = true;
    requestAnimationFrame(() => {
      fitQueued = false;
      if (stageOpen && (current.sections.length || current.notes)) fitStage();
    });
  });

  // Strok til hliðar = næsta/fyrra lag; smellur á brún gerir það sama
  let swipe = null;
  let swipedAt = 0;
  stage.addEventListener("pointerdown", (e) => {
    swipe = { x: e.clientX, y: e.clientY, id: e.pointerId };
  });
  stage.addEventListener("pointerup", (e) => {
    if (!swipe || e.pointerId !== swipe.id) return;
    const dx = e.clientX - swipe.x;
    const dy = e.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) {
      swipedAt = performance.now();
      step(dx < 0 ? 1 : -1);
    }
  });
  stage.addEventListener("pointercancel", () => {
    swipe = null;
  });
  stage.addEventListener("click", (e) => {
    if (performance.now() - swipedAt < 500) return;
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.pmSt === "close") closeStage();
    else if (b.dataset.pmSt === "awake") {
      awakeHidden = true;
      b.hidden = true;
    } else if (b.dataset.pmStStep) step(Number(b.dataset.pmStStep));
    else if (b.dataset.pmStTr) {
      shiftKey(Number(b.dataset.pmStTr));
      renderStage();
    }
  });

  els.per.addEventListener("submit", (e) => {
    e.preventDefault();
    saveSong();
  });

  app.addEventListener("change", (e) => {
    if (!e.target.matches("[data-pm-who]")) return;
    who.set(e.target.value);
    app.querySelectorAll("[data-pm-who]").forEach((s) => {
      s.value = e.target.value;
    });
    orderStatus("");
  });

  window.addEventListener("beforeunload", (e) => {
    if (!drafts.size) return;
    e.preventDefault();
    e.returnValue = "";
  });

  app.addEventListener("input", (e) => {
    if (e.target.closest("[data-pm-field]")) {
      renderPerState();
      return;
    }
    const strip = e.target.closest("[data-pm-strip]");
    if (strip) {
      const key = e.target.matches("[data-pm-vol]") ? "volume" : "pan";
      engine.setTrack(current.id, strip.dataset.pmStrip, { [key]: parseFloat(e.target.value) });
    } else if (e.target === els.seek) {
      dragging = true;
      els.time.textContent = `${formatTime((els.seek.value / 1000) * duration())} / ${formatTime(duration())}`;
    }
  });

  els.seek.addEventListener("change", () => {
    dragging = false;
    const total = duration();
    if (total) engine.seek((els.seek.value / 1000) * total, current.id);
  });

  // Bil = play/pause, örvar = fyrra/næsta lag, nema verið sé að skrifa í reit
  // Í sviðsham: örvar og PageUp/PageDown (það sem fótstig senda) fletta, Esc lokar
  const STAGE_STEP = { ArrowLeft: -1, ArrowUp: -1, PageUp: -1, ArrowRight: 1, ArrowDown: 1, PageDown: 1 };
  document.addEventListener("keydown", (e) => {
    if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
    if (stageOpen) {
      keepAwake();
      if (STAGE_STEP[e.key]) {
        e.preventDefault();
        step(STAGE_STEP[e.key]);
      } else if (e.key === "Escape") closeStage();
      else if (e.code === "Space") e.preventDefault();
      return;
    }
    if (e.code === "Space") {
      if (e.target.closest?.("textarea, select, [contenteditable], input:not([type=range])")) return;
      e.preventDefault();
      togglePlay();
    } else if (["a", "b", "l"].includes(e.key.toLowerCase()) && current.stems.length) {
      if (e.target.closest?.("textarea, select, [contenteditable], input:not([type=range])")) return;
      setLoop({ a: "a", b: "b", l: "on" }[e.key.toLowerCase()]);
    } else if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && (setlist || noSetlist) && !editOrder) {
      // Sleðar nota örvarnar sjálfir
      if (e.target.closest?.("textarea, select, input, [contenteditable]")) return;
      e.preventDefault();
      step(e.key === "ArrowLeft" ? -1 : 1);
    }
  });

  engine.on("state", ({ songId, state }) => {
    if (songId !== current.id) return;
    els.play.dataset.state = state;
    els.play.setAttribute("aria-label", state === "playing" ? "Gera hlé" : "Spila");
  });

  engine.on("time", ({ songId, time }) => {
    if (songId !== current.id) return;
    if (els.structure.dataset.duration !== String(duration())) {
      els.structure.dataset.duration = String(duration());
      renderStructure();
      if (waitingLoop && duration()) {
        const loop = waitingLoop.song === current && sectionLoop(waitingLoop.i);
        waitingLoop = null;
        if (loop) setPractice({ ...loop, on: true });
      }
      renderPractice();
      activeSection = -1;
    }
    renderTime(time);
  });

  engine.on("tracks", ({ songId }) => {
    if (songId === current.id) renderMixState();
  });

  renderSong();
  // Á undan sviðshamnum: geymda röðin ræður þá hvaða lag opnast
  loadSetlist();
  try {
    if (localStorage.getItem(STAGE_KEY)) openStage(false);
  } catch {}
  console.log(`permixer: ${songs.length} lög`);
}
