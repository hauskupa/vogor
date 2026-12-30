import{a as be}from"./chunk-ANSQKNUN.js";import"./chunk-FW4363Y4.js";function Bt(i){try{return localStorage.getItem(i)||""}catch{return""}}function at(i,s){try{s?localStorage.setItem(i,s):localStorage.removeItem(i)}catch{}}function xe(i,s){let l=new URL(location.href),v=(l.searchParams.get(i)||"").trim();if(!v)return{lykill:Bt(s),nyr:!1};at(s,v),l.searchParams.delete(i);try{history.replaceState(history.state,"",l.href)}catch{}return{lykill:v,nyr:!0}}var De="Ekkert samband.";function ve(i,s){return fetch(i,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(s)}).then(l=>l.json().catch(()=>{throw new Error("Bakendinn svara\xF0i ekki eins og hann \xE1 a\xF0 gera.")}),()=>{throw new Error(De)})}var Ke="https://script.google.com/macros/s/AKfycbzQ-oaSyVQpcWQO2UkB0BkZToo-RlIdZR2Ap3iYBsb7BnAH4wkpNlWotDb_b9rdFHnG/exec",qt="per-yfirlestur-lykill",ye="per-yfirlestur-hver";function ke(){let{lykill:i,nyr:s}=xe("k",qt);return{key:i,fresh:s}}function we(i){let s=i.trim(),l=(/[?&]k=([^&#\s]+)/.exec(s)?.[1]||s).trim();return/^[\w-]{8,}$/.test(l)?(at(qt,l),!0):!1}var I={get:()=>Bt(ye),set:i=>at(ye,i)};async function ht(i,s){let l=await ve(Ke,{...s,k:i});if(l.rangurLykill){at(qt,"");let v=new Error("Hlekkurinn gildir ekki.");throw v.badKey=!0,v}return l}function Se(i){let s=/^(\d{1,2}):(\d\d)$/.exec((i||"").trim());return s?Number(s[1])*60+Number(s[2]):null}var Fe=["jan","feb","mar","apr","ma\xED","j\xFAn","j\xFAl","\xE1g\xFA","sep","okt","n\xF3v","des"];function It(i){let s=/^(\d{4})-(\d\d)-(\d\d) (\d\d:\d\d)/.exec(i||"");return s?`${Number(s[3])}. ${Fe[Number(s[2])-1]} kl. ${s[4]}`:""}var $e=[{nafn:"Fyrri hluti",atridi:["Sullaveiki Bandormurinn","JOHL IUJV","N\xE1ttfari","Blindfold / Ampop","Haugar"]},{nafn:"Seinni hluti",atridi:["Stafr\xE6nn H\xE1kon","Opandolfo","Per:Segulsvi\xF0","Allir \xE1 svi\xF0"]}];var Le=`/* \xC6fingas\xED\xF0an (permixer.js). Sprauta\xF0 inn \xFAr JS, allt undir .pm */

.pm {
  --pm-bg: #101211;
  --pm-panel: #181a19;
  --pm-raised: #202321;
  --pm-control: #292c2b;
  --pm-fg: #f4f1e7;
  --pm-muted: #a9b2aa;
  --pm-line: #3d403e;
  --pm-accent: #cff393;
  --pm-warn: #f7d36c;
  --pm-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  display: grid;
  grid-template-columns: 260px minmax(0, 1fr) 380px;
  gap: 40px;
  /* Fyllir gluggann; Webflow-umgj\xF6r\xF0in m\xE1 ekki takmarka breiddina heldur */
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 40px 32px 80px;
  background: var(--pm-bg);
  color: var(--pm-fg);
  font-size: 17px;
  line-height: 1.5;
  box-sizing: border-box;
  font-family: system-ui, sans-serif;
}

.pm *,
.pm *::before,
.pm *::after {
  box-sizing: inherit;
}

/* :where svo klasareglurnar (.pm-ms, .pm-seg \u2026) r\xE1\xF0i letrinu \xE1 t\xF6kkunum */
:where(.pm) button {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  padding: 0;
  cursor: pointer;
}

.pm button:disabled {
  cursor: default;
  opacity: 0.35;
}

.pm button:focus-visible,
.pm input:focus-visible {
  outline: 2px solid var(--pm-accent);
  outline-offset: 2px;
}

.pm input[type="range"] {
  accent-color: var(--pm-accent);
  margin: 0;
  cursor: pointer;
}

.pm [hidden] {
  display: none !important;
}

/* Lagalisti. Allur d\xE1lkurinn er festur \xED einu lagi (ekki bara <ol>), annars
   skrunar \u201EUtan lagalista\u201C upp yfir listann. Hann skrunar sj\xE1lfur ef hann er
   h\xE6rri en glugginn. */
.pm-songs {
  position: sticky;
  top: 24px;
  align-self: start;
  max-height: calc(100vh - 48px);
  /* Safari \xE1 iPad: 100vh telur me\xF0 \xFEa\xF0 sem sl\xF3\xF0arstikan hylur */
  max-height: calc(100dvh - 48px);
  overflow-y: auto;
  overscroll-behavior: contain;
  min-width: 0;
}

.pm-songs ol {
  list-style: none;
  margin: 0;
  padding: 0;
}

.pm-songs button {
  display: flex;
  gap: 12px;
  width: 100%;
  padding: 8px 0;
  text-align: left;
  font-size: 17px;
  line-height: 1.35;
  color: var(--pm-muted);
}

.pm-songs button:hover,
.pm-songs button[aria-current="true"] {
  color: var(--pm-fg);
}

.pm-songs button[aria-current="true"] .pm-num {
  color: var(--pm-accent);
}

.pm-num {
  font-family: var(--pm-mono);
  font-size: 14px;
  padding-top: 3px;
  flex: none;
}

/* T\xF3nleikar\xF6\xF0in (me\xF0 lykli) */
.pm-songs-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;
  padding-bottom: 12px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--pm-line);
  font-size: 15px;
  color: var(--pm-muted);
}

.pm-total {
  font-family: var(--pm-mono);
  color: var(--pm-fg);
}

.pm-total small {
  color: var(--pm-muted);
  font-size: 13px;
}

.pm-who select,
.pm-per textarea,
.pm-per input {
  font: inherit;
  color: var(--pm-fg);
  background: var(--pm-control);
  border: 1px solid var(--pm-line);
  border-radius: 4px;
}

.pm-who select {
  margin-left: 6px;
  padding: 2px 4px;
}

.pm-songs-head .pm-link {
  justify-self: start;
}

.pm-songs li {
  display: flex;
  align-items: center;
  gap: 6px;
}

.pm-songs li > button {
  flex: 1;
  min-width: 0;
}

.pm-songs-sub {
  margin: 24px 0 4px;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--pm-muted);
  font-family: var(--pm-mono);
}

.pm-songs-sub:first-child {
  margin-top: 0;
}

.pm-songs a {
  color: inherit;
  text-decoration: none;
}

.pm-songs a:hover,
.pm-songs-head a {
  color: var(--pm-fg);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.pm-songs ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.pm-order {
  display: flex;
  gap: 2px;
  flex: none;
}

.pm-order button {
  width: 32px;
  height: 32px;
  border: 1px solid var(--pm-line) !important;
  border-radius: 4px;
  font-size: 16px;
  line-height: 1;
}

/* Dregi\xF0 til \xED \u201EBreyta r\xF6\xF0\u201C: haldfangi\xF0 tekur vi\xF0 snertingu svo s\xED\xF0an
   skruni ekki \xE1 me\xF0an */
.pm-grip {
  flex: none;
  align-self: stretch;
  display: grid;
  place-items: center;
  width: 18px;
  color: var(--pm-muted);
  cursor: grab;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}

.pm-grip svg {
  width: 10px;
  height: 16px;
  fill: currentColor;
}

.pm-grip:hover {
  color: var(--pm-fg);
}

.pm-songs.is-dragging {
  user-select: none;
  -webkit-user-select: none;
  cursor: grabbing;
}

/* \xDAr fl\xE6\xF0inu, sta\xF0sett mi\xF0a\xF0 vi\xF0 .pm-songs (top \xFAr JS) */
.pm-songs li.is-dragging {
  position: absolute;
  left: 0;
  right: 0;
  z-index: 2;
  background: var(--pm-raised);
  border-radius: 4px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.6);
}

.pm-songs li.is-dragging .pm-grip {
  color: var(--pm-accent);
  cursor: grabbing;
}

.pm-songs li.pm-drop {
  border: 1px dashed var(--pm-accent);
  border-radius: 4px;
  opacity: 0.5;
}

/* Alltaf s\xFDnilegur \xED breytiham: d\xE1lkurinn skrunar s\xE9r og hnappurinn var
   annars fyrir ne\xF0an skj\xE1inn \xE1 iPad */
.pm-order-foot {
  position: sticky;
  bottom: 0;
  z-index: 3;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  padding: 12px 0;
  border-top: 1px solid var(--pm-line);
  background: var(--pm-bg);
  font-size: 15px;
}

.pm-order-foot .pm-status:empty {
  display: none;
}

/* Hlekkur bandsins l\xEDmdur inn. 16px: minna letur l\xE6tur Safari st\xE6kka s\xED\xF0una */
.pm-link-form {
  display: flex;
  gap: 6px;
}

.pm-link-form input {
  flex: 1;
  min-width: 0;
  padding: 6px 8px;
  font: inherit;
  font-size: 16px;
  color: var(--pm-fg);
  background: var(--pm-control);
  border: 1px solid var(--pm-line);
  border-radius: 4px;
}

.pm-link-form button {
  flex: none;
  width: auto;
}

.pm-save {
  padding: 9px 16px !important;
  border-radius: 6px;
  background: var(--pm-accent) !important;
  color: var(--pm-bg) !important;
  font-weight: 600;
}

.pm-status {
  margin: 0;
  width: 100%;
  font-size: 15px;
  color: var(--pm-muted);
}

.pm-status.is-warning {
  color: var(--pm-warn);
}

/* Fyrra og n\xE6sta lag */
.pm-step {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
  font-size: 15px;
  color: var(--pm-muted);
}

.pm-step button:hover {
  color: var(--pm-fg);
}

.pm-step-right {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-left: auto;
}

.pm-stage-open {
  padding: 8px 14px !important;
  border: 1px solid var(--pm-line) !important;
  border-radius: 6px;
  color: var(--pm-fg) !important;
  background: var(--pm-control);
  font-weight: 600;
}

.pm-stage-open:hover {
  border-color: var(--pm-accent) !important;
}

/* Kynning og n\xF3tur */
.pm-per {
  display: grid;
  gap: 14px;
  margin-top: 24px;
  padding: 20px;
  border: 1px solid var(--pm-line);
  border-radius: 15px;
  background: var(--pm-panel);
}

.pm-intro summary {
  cursor: pointer;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--pm-muted);
}

.pm-intro[open] summary {
  margin-bottom: 8px;
  color: var(--pm-fg);
}

.pm-field {
  display: grid;
  gap: 6px;
}

.pm-field > span,
.pm-length {
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--pm-muted);
}

.pm-per textarea {
  width: 100%;
  padding: 8px 10px;
  line-height: 1.5;
  resize: vertical;
}

.pm-per input {
  width: 5em;
  margin-left: 6px;
  padding: 4px 6px;
  font-family: var(--pm-mono);
}

.pm-per-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
}

.pm-per-foot .pm-status {
  width: auto;
  flex: 1;
}

/* Spilari. Pl\xF6tumerki\xF0, hlj\xF3msveitin og heiti\xF0 */
.pm-head {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 24px;
}

.pm-head > div {
  min-width: 0;
}

.pm-disc {
  flex: none;
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: repeating-radial-gradient(circle at center, #161814 0 2px, var(--pm-accent) 2.5px 4px);
}

.pm-disc::before {
  content: "";
  width: 42%;
  height: 42%;
  border-radius: 50%;
  background: radial-gradient(circle, #20231e 10%, var(--pm-accent) 11%);
}

.pm-title {
  margin: 0;
  font: 700 clamp(36px, 4vw, 60px) / 1.02 Arial, sans-serif;
  letter-spacing: -0.05em;
  text-transform: none;
  overflow-wrap: anywhere;
  color: var(--pm-fg);
}

/* Hlj\xF3msveit og stilling, yfir titlinum */
.pm-meta {
  margin: 0 0 6px;
  font: 600 15px / 1.4 var(--pm-mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--pm-accent);
}

/* Stillingin er skrifu\xF0 eins og \xED CMS (F#B) */
.pm-meta b {
  font-weight: 600;
  text-transform: none;
  color: var(--pm-fg);
}

.pm-notes {
  margin-top: 24px;
  font-size: 18px;
  line-height: 1.6;
  color: var(--pm-fg);
}

.pm-notes * {
  font-family: inherit;
}

.pm-notes p,
.pm-stage-notes p {
  margin: 0 0 0.8em;
  font-size: inherit;
  line-height: inherit;
  color: inherit;
}

.pm-transport {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  padding: 18px 20px;
  border: 1px solid var(--pm-line);
  border-radius: 15px;
  background: var(--pm-raised);
}

.pm-play {
  width: 72px;
  height: 48px;
  flex: none;
  border-radius: 6px;
  border: 0;
  display: grid;
  place-items: center;
  background: var(--pm-accent);
  color: #182010;
}

.pm-play svg {
  width: 24px;
  height: 24px;
  fill: currentColor;
}

.pm-play .pm-icon-pause,
.pm-play[data-state="playing"] .pm-icon-play {
  display: none;
}

.pm-play[data-state="playing"] .pm-icon-pause {
  display: block;
}

.pm-play[data-state="loading"] {
  animation: pm-pulse 1s ease-in-out infinite;
}

@keyframes pm-pulse {
  50% {
    opacity: 0.4;
  }
}

.pm-time {
  font-family: var(--pm-mono);
  font-size: 20px;
  color: var(--pm-fg);
  white-space: nowrap;
  min-width: 0;
  font-variant-numeric: tabular-nums;
}

.pm-seek-box {
  position: relative;
  flex: 1 1 200px;
  min-width: 0;
  display: flex;
}

.pm-seek {
  flex: 1;
  min-width: 0;
}

/* L\xFAppan undir t\xEDmasle\xF0anum; 8px er h\xE1lfur hnappur sle\xF0ans */
.pm-loop-range {
  position: absolute;
  top: calc(100% + 3px);
  left: calc(8px + (100% - 16px) * var(--pm-a));
  width: calc((100% - 16px) * (var(--pm-b) - var(--pm-a)));
  min-width: 3px;
  height: 5px;
  border-radius: 2px;
  background: var(--pm-muted);
  pointer-events: none;
}

.pm-loop-range.is-on {
  background: var(--pm-accent);
}

/* \xC6fing: l\xFAppa og hra\xF0i */
.pm-practice {
  flex: 1 0 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px 24px;
  padding-top: 16px;
  border-top: 1px solid var(--pm-line);
  font-size: 15px;
}

.pm-practice-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.pm-practice-group > span {
  color: var(--pm-muted);
}

.pm-practice button:not(.pm-link) {
  min-width: 38px;
  min-height: 38px;
  padding: 6px 12px;
  border: 1px solid var(--pm-line);
  border-radius: 6px;
  background: var(--pm-control);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.pm-practice button[aria-pressed="true"] {
  border-color: transparent;
  background: var(--pm-accent);
  color: #121410;
}

.pm-note {
  margin: 16px 0 0;
  font-size: 16px;
  color: var(--pm-muted);
}

/* Uppbygging */
.pm-structure {
  --pm-progress: 0%;
  position: relative;
  display: flex;
  gap: 3px;
  margin-top: 28px;
}

.pm-structure::after {
  content: "";
  position: absolute;
  left: var(--pm-progress);
  top: 0;
  height: 5px;
  width: 2px;
  background: var(--pm-fg);
  pointer-events: none;
}

.pm-seg {
  flex: 1 1 0;
  min-width: 0;
  border-top: 5px solid var(--pm-line) !important;
  padding-top: 8px !important;
  text-align: left;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--pm-muted);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-family: var(--pm-mono);
}

button.pm-seg:hover {
  color: var(--pm-fg);
}

.pm-seg.is-current {
  border-top-color: var(--pm-accent) !important;
  color: var(--pm-fg);
}

/* S\xFDn og transpose */
.pm-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-top: 36px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--pm-line);
  font-size: 16px;
}

.pm-views {
  display: flex;
  gap: 8px;
}

.pm-views button {
  min-height: 38px;
  padding: 6px 14px;
  border: 1px solid var(--pm-line);
  border-radius: 6px;
  background: var(--pm-control);
  font-size: 15px;
  font-weight: 600;
}

.pm-views button[aria-pressed="true"] {
  border-color: transparent;
  background: var(--pm-accent);
  color: #121410;
}

.pm-transpose {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--pm-mono);
}

.pm-transpose button {
  width: 38px;
  height: 38px;
  border: 1px solid var(--pm-line) !important;
  border-radius: 6px;
  font-size: 20px;
  line-height: 1;
  background: var(--pm-control);
}

.pm-transpose span {
  min-width: 56px;
  text-align: center;
}

/* Kaflar */
.pm-section {
  padding: 24px 0;
  border-bottom: 1px solid var(--pm-line);
}

.pm-section-head {
  display: flex;
  gap: 12px;
  align-items: baseline;
  text-align: left;
}

.pm-section-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.pm-section-row .pm-section-head {
  flex: 1;
  min-width: 0;
  min-height: 38px;
  align-items: center;
}

.pm-section-loop {
  flex: none;
  width: 38px;
  height: 38px;
  border: 1px solid var(--pm-line) !important;
  border-radius: 6px;
  font-size: 18px;
  line-height: 1;
  color: var(--pm-muted) !important;
  background: var(--pm-control);
}

.pm-section-loop:hover {
  color: var(--pm-fg) !important;
}

.pm-section-loop[aria-pressed="true"] {
  border-color: transparent !important;
  background: var(--pm-accent);
  color: #121410 !important;
}

.pm .pm-label {
  font-family: var(--pm-mono);
}

.pm-label {
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--pm-muted);
}

button.pm-section-head:hover .pm-label,
.pm-section.is-current .pm-label {
  color: var(--pm-accent);
}

.pm-start {
  font-family: var(--pm-mono);
  font-size: 14px;
  color: var(--pm-muted);
}

.pm-chords {
  margin-top: 8px;
  font-family: var(--pm-mono);
  font-size: 22px;
  font-weight: 600;
  color: var(--pm-fg);
}

.pm-lyrics {
  margin-top: 12px;
  font-size: 20px;
  line-height: 1.65;
  color: var(--pm-fg);
}

.pm-lyrics > * {
  margin: 0 0 0.8em;
  font-size: inherit;
  line-height: inherit;
  color: inherit;
}

.pm-lyrics h5,
.pm-lyrics strong {
  font-size: 15px;
  color: var(--pm-muted);
  font-weight: 500;
}

.pm-sections[data-view="chords"] .pm-lyrics,
.pm-sections[data-view="lyrics"] .pm-chords {
  display: none;
}

/* Mixer */
.pm-mixer {
  position: sticky;
  top: 24px;
  align-self: start;
  max-height: calc(100vh - 48px);
  overflow-y: auto;
  overflow-x: hidden;
  /* Pl\xE1ss fyrir skrunstikuna fr\xE1 byrjun, svo h\xFAn leggist ekki yfir sle\xF0ana */
  scrollbar-gutter: stable;
  padding-right: 6px;
  min-width: 0;
  padding: 0 14px 14px 20px;
  border: 1px solid var(--pm-line);
  border-radius: 15px;
  background: var(--pm-panel);
}

.pm-mixer-head > *,
.pm-strip > * {
  min-width: 0;
}

.pm-mixer-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 15px;
  color: var(--pm-muted);
  padding-bottom: 12px;
  border-bottom: 1px solid var(--pm-line);
  padding: 16px 0;
}

.pm-link {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.pm-group-name {
  margin: 22px 0 6px;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--pm-muted);
  font-family: var(--pm-mono);
}

.pm-strip {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  grid-template-areas:
    "name m s"
    "vol pan pan";
  gap: 8px 6px;
  align-items: center;
  padding: 10px 0;
}

.pm-strip.is-silent .pm-strip-name,
.pm-strip.is-silent .pm-vol {
  opacity: 0.4;
}

/* R\xE1sin hl\xF3\xF0st ekki */
.pm-strip.is-dead .pm-strip-name {
  text-decoration: line-through;
}

.pm-strip-name {
  grid-area: name;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 17px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Litur hlj\xF3\xF0f\xE6risins, --pm-c \xFAr JS */
.pm-strip-name::before {
  content: "";
  flex: none;
  width: 4px;
  height: 22px;
  border-radius: 1px;
  background: var(--pm-c);
}

.pm-ms {
  width: 36px;
  height: 34px;
  border: 1px solid var(--pm-line) !important;
  border-radius: 6px;
  font-family: var(--pm-mono);
  font-size: 15px;
  color: var(--pm-fg) !important;
  background: var(--pm-control);
  font-weight: 700;
}

.pm-ms[data-pm-mute] {
  grid-area: m;
}

.pm-ms[data-pm-solo] {
  grid-area: s;
}

.pm-ms[data-pm-mute][aria-pressed="true"] {
  background: #f49c87;
  border-color: transparent !important;
  color: var(--pm-bg) !important;
}

.pm-ms[data-pm-solo][aria-pressed="true"] {
  background: #f7d36c;
  border-color: transparent !important;
  color: var(--pm-bg) !important;
}

.pm-vol {
  grid-area: vol;
  width: 100%;
}

.pm-pan {
  grid-area: pan;
  width: 78px;
}

.pm input.pm-vol,
.pm input.pm-pan {
  accent-color: var(--pm-c);
}

@media (max-width: 1100px) {
  .pm {
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 32px;
  }

  .pm-mixer {
    grid-column: 1 / -1;
    position: static;
    max-height: none;
  }

  /* H\xF3parnir hli\xF0 vi\xF0 hli\xF0 \xED sta\xF0 sle\xF0a yfir alla breiddina */
  .pm-strips {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    column-gap: 40px;
  }
}

@media (max-width: 700px) {
  .pm {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
    padding: 24px 16px 64px;
  }

  .pm-songs {
    position: relative;
    max-height: none;
    overflow: visible;
  }

  /* Tveir d\xE1lkar svo spilarinn s\xE9 ekki langt fyrir ne\xF0an listann \xE1 s\xEDma.
     Ekki \xFEar sem l\xF6g eru dregin til. */
  .pm-songs ol:not(:has(.pm-order)) {
    columns: 2;
    column-gap: 20px;
  }

  .pm-songs li {
    break-inside: avoid;
  }

  .pm-songs button {
    font-size: 16px;
  }

  .pm-songs-sub {
    margin-top: 16px;
  }

  .pm-disc {
    width: 52px;
    height: 52px;
  }

  .pm-head {
    gap: 14px;
  }
}

/* Svi\xF0shamur (iPad \xE1 stat\xEDfi): bara hlj\xF3mar og texti, yfir allri s\xED\xF0unni.
   Er beint undir <body>, ekki inni \xED .pm, svo Webflow-umgj\xF6r\xF0in trufli ekki. */
html.pm-stage-on,
html.pm-stage-on body {
  overflow: hidden !important;
  /* L\xE1r\xE9tt strok \xE1 ekki a\xF0 ver\xF0a \u201Etil baka\u201C \xED vafranum */
  overscroll-behavior: none;
}

.pm-stage {
  --pm-fg: #f5f5f5;
  --pm-muted: #8c8c8c;
  --pm-line: #262626;
  --pm-accent: #cff393;
  --pm-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: flex;
  flex-direction: column;
  padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  background: #000;
  color: var(--pm-fg);
  line-height: 1.3;
  touch-action: pan-y;
  -webkit-user-select: none;
  user-select: none;
}

.pm-stage[hidden],
.pm-stage [hidden] {
  display: none !important;
}

.pm-stage *,
.pm-stage *::before,
.pm-stage *::after {
  box-sizing: border-box;
}

.pm-stage button {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  padding: 0;
  cursor: pointer;
}

.pm-stage-head {
  flex: none;
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 10px 16px 10px 24px;
  border-bottom: 1px solid var(--pm-line);
  font-size: 15px;
  color: var(--pm-muted);
  white-space: nowrap;
}

.pm-stage-pos {
  font-family: var(--pm-mono);
  font-size: 13px;
}

.pm-stage-pos.is-warning {
  color: var(--pm-accent);
}

.pm-stage-title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 24px;
  font-weight: 700;
  color: var(--pm-fg);
}

.pm-stage-tuning {
  flex: none;
  font-family: var(--pm-mono);
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--pm-accent);
}

.pm-stage-tr {
  flex: none;
  display: flex;
  align-items: center;
  gap: 4px;
}

.pm-stage-tr button {
  width: 40px;
  height: 40px;
  border: 1px solid var(--pm-line) !important;
  border-radius: 6px;
  font-size: 20px !important;
  line-height: 1;
  color: var(--pm-muted) !important;
}

.pm-stage-tr button:active {
  border-color: var(--pm-accent) !important;
  color: var(--pm-fg) !important;
}

.pm-stage-key {
  min-width: 4.5em;
  text-align: center;
  font-family: var(--pm-mono);
  font-weight: 600;
  color: var(--pm-accent);
}

.pm-stage-next {
  margin-left: auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pm-stage-close {
  flex: none;
  width: 40px;
  height: 40px;
  border: 1px solid var(--pm-line) !important;
  border-radius: 50%;
  font-size: 22px !important;
  line-height: 1;
  color: var(--pm-muted) !important;
}

.pm-stage-main {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
}

/* Letri\xF0 (font-size) og d\xE1lkafj\xF6ldinn koma \xFAr JS svo lagi\xF0 passi \xE1 skj\xE1inn */
/* touch-action \xFEarf l\xEDka h\xE9r: skrunsv\xE6\xF0i hunsar \xFEa\xF0 sem foreldri\xF0 segir, og
   \xFE\xE1 tekur vafrinn l\xE1r\xE9tta stroki\xF0 \xED sta\xF0 JS */
.pm-stage-body,
.pm-stage-edge {
  touch-action: pan-y;
}

.pm-stage-body {
  flex: 1;
  min-width: 0;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 0.6em 5vw 0.4em;
  column-fill: auto;
  column-gap: 2.5em;
  column-rule: 1px solid var(--pm-line);
}

.pm-stage .pm-section {
  padding: 0 0 0.75em;
  border: 0;
  break-inside: avoid;
}

.pm-stage .pm-section-head {
  display: block;
}

.pm-stage .pm-label {
  font-size: max(11px, 0.5em);
  letter-spacing: 0.1em;
  color: var(--pm-muted);
}

.pm-stage .pm-section.is-current .pm-label {
  color: var(--pm-muted);
}

.pm-stage .pm-chords {
  margin-top: 0.1em;
  font-size: 0.85em;
  font-weight: 600;
  color: var(--pm-accent);
}

.pm-stage .pm-lyrics {
  margin-top: 0.15em;
  font-size: 1em;
  line-height: 1.3;
}

.pm-stage .pm-lyrics > * {
  margin: 0 0 0.45em;
}

.pm-stage .pm-lyrics > :last-child {
  margin-bottom: 0;
}

.pm-stage .pm-lyrics h5,
.pm-stage .pm-lyrics strong {
  font-size: 0.6em;
}

.pm-stage-empty {
  margin: 0;
  color: var(--pm-muted);
}

/* S\xE9st bara ef ekki tekst a\xF0 halda skj\xE1num vakandi; smellur lokar henni */
.pm-stage .pm-stage-awake {
  position: absolute;
  left: 50%;
  bottom: 14px;
  z-index: 1;
  transform: translateX(-50%);
  max-width: 78%;
  padding: 10px 18px;
  border-radius: 6px;
  background: var(--pm-accent);
  color: #000;
  font-size: 16px;
  line-height: 1.3;
}

/* Br\xFAnirnar: smellur fer \xE1 fyrra/n\xE6sta lag */
.pm-stage-edge {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 10%;
  min-width: 56px;
}

.pm-stage-edge[data-pm-st-step="-1"] {
  left: 0;
}

.pm-stage-edge[data-pm-st-step="1"] {
  right: 0;
}

.pm-stage-edge span {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 56px;
  line-height: 1;
  color: var(--pm-fg);
  opacity: 0.12;
}

.pm-stage-edge[data-pm-st-step="-1"] span {
  left: 10px;
}

.pm-stage-edge[data-pm-st-step="1"] span {
  right: 10px;
}

.pm-stage-edge:active span {
  opacity: 0.4;
}
`;var Ee=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],Te={Db:"C#",Eb:"D#",Gb:"F#",Ab:"G#",Bb:"A#"},Ge=[["Taktur",/drum|kick|snare|perc|trommu|slagverk|bass/],["Kassag\xEDtarar",/acoustic|akust|kassa/],["Rafg\xEDtarar",/guit|gítar|gitar|gtr/],["Hlj\xF3mbor\xF0",/piano|píanó|keys|organ|orgel|synth|rhodes|hljómb/],["S\xF6ngur",/vocal|vox|voice|söng|rödd|kór|choir|backing/],["Bl\xE1stur",/trombone|trumpet|sax|horn|básún|trompet|brass|blást/],["Anna\xF0",/.*/]],Ue=["Taktur","Rafg\xEDtarar","Kassag\xEDtarar","Hlj\xF3mbor\xF0","S\xF6ngur","Bl\xE1stur","Anna\xF0"],Ve={Taktur:"#f1977e",Rafg\u00EDtarar:"#84cfbe",Kassag\u00EDtarar:"#d9b38c",Hlj\u00F3mbor\u00F0:"#8bb4df",S\u00F6ngur:"#cb9dce",Bl\u00E1stur:"#e6a56b",Anna\u00F0:"#a4b49a"},_e="#ebcb7b",Ye=`<svg viewBox="0 0 10 16" aria-hidden="true">${[3,8,13].map(i=>`<circle cx="2.5" cy="${i}" r="1.5"/><circle cx="7.5" cy="${i}" r="1.5"/>`).join("")}</svg>`,Dt="pm-lagalisti",Ae="pm-transpose",Ce="pm-aefing",je=[.5,.75,.85,1],bt=.5,We=[["both","B\xE6\xF0i"],["chords","Hlj\xF3mar"],["lyrics","Texti"]];function A(i){return(i||"").replace(/[​-‏﻿]/g,"").trim()}var Qe={\u00F0:"d",\u00FE:"th",\u00E6:"ae",\u00F6:"o"};function N(i){return A(i).toLowerCase().replace(/[ðþæö]/g,s=>Qe[s]).normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}function Xe(i){let s=[],l=/([^\s:,;][^:,;\n]*?)\s*:\s*(https?:\/\/[^\s,;]+)/g,v;for(;v=l.exec(i.getAttribute("data-pm-stems")||"");)s.push([A(v[1]),v[2]]);Array.from(i.attributes).forEach(x=>{let f=A(x.value);x.name.startsWith("data-stem-")&&/^https?:\/\//.test(f)&&s.push([x.name.slice(10),f])});let c=new Set;return s.map(([x,f],d)=>{let S=N(x)||`stem-${d+1}`;for(;c.has(S);)S+="-2";return c.add(S),{id:S,name:x,url:f}})}function Ze(i){let s=i.split(":").map(Number);return!s.length||s.some(l=>!Number.isFinite(l))?null:s.reduce((l,v)=>l*60+v,0)}function tn(i){return A(i).split(/[\s,;]+/).filter(Boolean).map(Ze)}function en(i){return Array.from(i.querySelectorAll("[data-chords]")).map(s=>{let l=s.parentElement,v=A(s.getAttribute("data-chords")||s.textContent),c=l.querySelector(".w-richtext"),x=!!A(c?.textContent);if(!v&&!x)return null;let f=A(l.querySelector(".kafli-repeat")?.lastElementChild?.textContent);return{label:A(l.querySelector("h1, h2, h3, h4")?.textContent),chords:v,repeat:/^\d+$/.test(f)?Number(f):null,lyrics:x?c:null,start:null}}).filter(Boolean)}function Kt(i){let s=A(i);return/^\[[^\]]*\]$/.test(s)?"":s}function nn(i){let s=i.querySelector("[data-pm-notes]");if(!s||!Kt(s.textContent))return null;let l=document.createElement("div");for(l.append(...Array.from(s.cloneNode(!0).childNodes)),l.children.length||(l.style.whiteSpace="pre-line");l.lastElementChild&&!A(l.lastElementChild.textContent)&&!A(l.lastChild.textContent);)l.lastChild.remove();return l}function an(){return Array.from(document.querySelectorAll("[data-pm-song]")).map((i,s)=>{let l=i.closest(".w-dyn-item")||i.parentElement,v=A(i.getAttribute("data-pm-title"))||A(l.querySelector("h1, h2")?.textContent)||`Lag ${s+1}`,c=N(i.getAttribute("data-pm-song"))||N(v)||`lag-${s+1}`,x=en(l),f=tn(i.getAttribute("data-pm-times"));return x.forEach((d,S)=>{d.start=f[S]??null}),{id:c,title:v,stems:Xe(i),sections:x,band:Kt(i.getAttribute("data-pm-band")),tuning:Kt(i.getAttribute("data-pm-tuning")),notes:nn(l)}})}function rn(i){let s=$e.flatMap(c=>c.atridi).map(c=>[c,...c.split("/")].map(N)),l=[...new Set(i.map(c=>N(c.band)))],v=c=>{let x=N(c.band);if(!x)return 1/0;let f=s.findIndex(d=>d.includes(x));return f===-1?s.length+l.indexOf(x):f};return i.map(c=>({song:c,rank:v(c),band:l.indexOf(N(c.band))})).sort((c,x)=>c.rank===x.rank?c.band-x.band:c.rank-x.rank).map(({song:c})=>c)}function b(i){return String(i).replace(/[&<>"']/g,s=>`&#${s.charCodeAt(0)};`)}function D(i){if(!Number.isFinite(i))return"0:00";let s=Math.max(0,Math.floor(i));return`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}function on(i){let s=i.replace(/([a-zA-Zþæöðáéíóúý])(\d+)$/,"$1 $2");return s.charAt(0).toUpperCase()+s.slice(1)}function ze(i){let s=i.name.toLowerCase();return Ge.find(([,l])=>l.test(s))[0]}function sn(i){return/bass/.test(i.name.toLowerCase())?_e:Ve[ze(i)]}function Me(i,s){return i.split("/").map((l,v)=>{let c=l.match(v?/^([A-Ga-g])([#b]?)(.*)$/:/^([A-G])([#b]?)(.*)$/);if(!c)return l;let x=c[1].toUpperCase(),f=Te[x+c[2]]||x+c[2],d=Ee.indexOf(f);if(d<0)return l;let S=Ee[((d+s)%12+12)%12];return(x===c[1]?S:S.toLowerCase())+c[3]}).join("/")}function pn(i,s){return s?i.split(/(\s+|-+)/).map(l=>/^(\s+|-+)?$/.test(l)?l:Me(l,s)).join(""):i}function ln(i){for(let s of i.sections){let l=s.chords.match(/[A-G][#b]?/);if(l)return Te[l[0]]||l[0]}return null}function mn(){let i=an();if(!i.length)return;let s=!!document.querySelector('[data-pm-setlist="off"]'),l=N(new URL(location.href).searchParams.get("band")||""),v=s&&l?i.filter(t=>N(t.band)===l):[],c=v.length?v[0].band:"";if(c?i=v:s&&(i=rn(i)),!document.querySelector("style[data-pm-style]")){let t=document.createElement("style");t.setAttribute("data-pm-style",""),t.textContent=Le,document.head.appendChild(t)}let x=document.querySelector("[data-pm-song]").closest(".w-dyn-list"),f=document.querySelector("[data-pm-app]");f||(f=document.createElement("div"),(x||document.body).before(f)),x&&(x.hidden=!0),f.classList.add("pm");let d=be();i.forEach(t=>{d.define({id:t.id,tracks:t.stems.map(({id:e,url:n})=>({id:e,url:n}))})});let S=new Map;try{Object.entries(JSON.parse(localStorage.getItem(Ae)||"{}")).forEach(([t,e])=>{Number.isInteger(e)&&e&&S.set(t,e)})}catch{}let Z=new Map;try{Object.entries(JSON.parse(localStorage.getItem(Ce)||"{}")).forEach(([t,e])=>{let n=h=>Number.isFinite(h)&&h>=0?h:null,a=n(e?.a),r=n(e?.b),m=a!==null&&r!==null&&r-a>=bt;Z.set(t,{a,b:r,on:m&&!!e.on,speed:je.includes(e?.speed)?e.speed:1})})}catch{}let xt="both",o=i.find(t=>`#${t.id}`===location.hash)||i[0],vt=!1,V=-1,R=new Map(i.map(t=>[t.id,t])),u=null,y=null,O=null,E=!1,yt=0,K="",M="",rt=0,B="",_=0,it="",F=new Map;f.innerHTML=`
    <nav class="pm-songs" aria-label="Lagalisti" data-pm-el="nav"></nav>
    <main class="pm-main">
      <div class="pm-step" data-pm-el="step">
        <button type="button" data-pm-step="-1"></button>
        <span class="pm-step-right">
          <button type="button" data-pm-step="1"></button>
          <button type="button" class="pm-stage-open" data-pm-el="stage-open">Svi\xF0shamur</button>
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
          <input type="range" class="pm-seek" data-pm-el="seek" min="0" max="1000" value="0" aria-label="Sta\xF0setning \xED laginu">
          <span class="pm-loop-range" data-pm-el="loop-range" hidden></span>
        </span>
        <div class="pm-practice" data-pm-el="practice">
          <div class="pm-practice-group" role="group" aria-label="L\xFAppa">
            <button type="button" data-pm-loop="a" title="L\xFAppan byrjar h\xE9r (A)"></button>
            <button type="button" data-pm-loop="b" title="L\xFAppan endar h\xE9r (B)"></button>
            <button type="button" data-pm-loop="on" title="Kveikja e\xF0a sl\xF6kkva \xE1 l\xFAppunni (L)">\u21BB L\xFAppa</button>
            <button type="button" class="pm-link" data-pm-loop="clear">Hreinsa</button>
          </div>
          <div class="pm-practice-group" role="group" aria-label="Hra\xF0i">
            <span>Hra\xF0i</span>
            ${je.map(t=>`<button type="button" data-pm-speed="${t}">${Math.round(t*100)}%</button>`).join("")}
          </div>
        </div>
      </div>
      <p class="pm-note" data-pm-el="note" hidden></p>
      <form class="pm-per" data-pm-el="per" hidden>
        <details class="pm-intro" data-pm-el="intro-box">
          <summary>Kynning <span data-pm-el="intro-hint"></span></summary>
          <textarea data-pm-field="kynning" rows="8" aria-label="Kynning \xE1 undan laginu"></textarea>
        </details>
        <label class="pm-field">
          <span>N\xF3tur fr\xE1 \xE6fingum</span>
          <textarea data-pm-field="notur" rows="2" placeholder="T.d. styttum outro, N\xF3i telur inn, n\xFD l\xEDna \xED \xF6\xF0ru erindi"></textarea>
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
        <div class="pm-views" role="group" aria-label="S\xFDn">${We.map(([t,e])=>`<button type="button" data-pm-view="${t}">${e}</button>`).join("")}</div>
        <div class="pm-transpose">
          <button type="button" data-pm-transpose="-1" aria-label="L\xE6kka um h\xE1lft\xF3n">\u2212</button>
          <span data-pm-el="key"></span>
          <button type="button" data-pm-transpose="1" aria-label="H\xE6kka um h\xE1lft\xF3n">+</button>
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
    </aside>`;let k=t=>f.querySelector(`[data-pm-el="${t}"]`),p={nav:k("nav"),step:k("step"),per:k("per"),introBox:k("intro-box"),introHint:k("intro-hint"),save:k("save"),status:k("status"),toolbar:k("toolbar"),title:k("title"),meta:k("meta"),notes:k("notes"),play:k("play"),time:k("time"),seek:k("seek"),practice:k("practice"),loopRange:k("loop-range"),note:k("note"),structure:k("structure"),key:k("key"),sections:k("sections"),count:k("count"),reset:k("reset"),strips:k("strips")};function C(t=o){return d.getSong(t.id)?.duration||0}function Ft(t,e){let n=t.sections.slice(e+1).find(a=>a.start!==null);return n?n.start:C(t)}function j(t){return u?.rows.get(t)?.lag||R.get(t)?.title||t}function kt(){if(!u)return{listed:i.map(e=>e.id),other:[]};let t=y||u.order;return{listed:t,other:i.map(e=>e.id).filter(e=>!t.includes(e))}}function Jt(t){let e=new URL(location.href);return e.hash="",t?e.searchParams.set("band",N(t)):e.searchParams.delete("band"),e.href}function Ne(t,e){let n=[];return t.forEach((a,r)=>{let m=R.get(a).band;(!n.length||n[n.length-1].band!==m)&&n.push({band:m,rows:[]}),n[n.length-1].rows.push(e(a,r))}),n.map(({band:a,rows:r})=>`<p class="pm-songs-sub">${a?`<a href="${b(Jt(a))}" title="Bara l\xF6g ${b(a)}">${b(a)}</a>`:"Anna\xF0"}</p><ol>${r.join("")}</ol>`).join("")}function $(t){let{listed:e,other:n}=kt(),a=!!y,r=(g,T)=>{let X=e.indexOf(g),z=a?X===-1?`<span class="pm-order"><button type="button" data-pm-add="${b(g)}" aria-label="Setja ${b(j(g))} \xE1 listann">+</button></span>`:`<span class="pm-order">
              <button type="button" data-pm-move="${b(g)}" data-pm-by="-1" ${X===0?"disabled":""} aria-label="F\xE6ra ${b(j(g))} upp">\u2191</button>
              <button type="button" data-pm-move="${b(g)}" data-pm-by="1" ${X===e.length-1?"disabled":""} aria-label="F\xE6ra ${b(j(g))} ni\xF0ur">\u2193</button>
              <button type="button" data-pm-remove="${b(g)}" aria-label="Taka ${b(j(g))} af listanum">\xD7</button>
            </span>`:"";return`<li>${a?`<span class="pm-grip" data-pm-grip="${b(g)}" title="Draga til" aria-hidden="true">${Ye}</span>`:""}<button type="button" data-pm-pick="${b(g)}" aria-current="${g===o.id}">
          <span class="pm-num">${T===null?"\u2013":String(T+1).padStart(2,"0")}</span>
          <span>${b(j(g))}</span></button>${z}</li>`},m=()=>`<label class="pm-who">\xC9g er <select data-pm-who>
            <option value="">veldu</option>
            ${u.names.map(g=>`<option ${g===I.get()?"selected":""}>${b(g)}</option>`).join("")}
          </select></label>`,h="";if(u){let g=e.map(z=>Se(u.rows.get(z)?.lengd)),T=g.filter(z=>z===null).length,X=g.reduce((z,U)=>z+(U||0),0);h=`<div class="pm-songs-head">
          <span class="pm-total">${e.length} l\xF6g \xB7 ${D(X)}${T?` <small>(${T} \xE1n lengdar)</small>`:""}</span>
          ${m()}
          ${a||u.stale?"":'<button type="button" class="pm-link" data-pm-order="edit">Breyta r\xF6\xF0</button>'}
          ${t?`<p class="pm-status">${b(t)}</p>`:""}
          <p class="pm-status${B?" is-warning":""}" data-pm-el="synced">${b(ae())}</p>
        </div>`}else M&&(h=`<div class="pm-songs-head">
          <p class="pm-status${M==="loading"?"":" is-warning"}" data-pm-el="link-status">${Re[M]}</p>
          ${M==="nokey"||M==="badkey"?`<form class="pm-link-form" data-pm-el="link-form">
                  <input data-pm-el="link" placeholder="L\xEDma hlekkinn h\xE9r" aria-label="Hlekkur bandsins" autocomplete="off" autocapitalize="off" spellcheck="false">
                  <button type="submit" class="pm-save">Tengja</button>
                </form>`:""}
        </div>`);c&&(h=`<div class="pm-songs-head">
          <span class="pm-total">${b(c)}</span>
          <a href="${b(Jt(""))}">S\xFDna \xF6ll l\xF6gin</a>
        </div>`);let H=s&&!c&&i.some(g=>g.band),G=a?`<div class="pm-order-foot">
          ${I.get()?"":m()}
          <button type="button" class="pm-save" data-pm-order="save">Vista r\xF6\xF0</button>
          <button type="button" class="pm-link" data-pm-order="cancel">H\xE6tta vi\xF0</button>
          <p class="pm-status" data-pm-el="order-status" aria-live="polite"></p>
        </div>`:"";O=null,p.nav.classList.remove("is-dragging"),p.nav.classList.toggle("is-editing",a),p.nav.innerHTML=`${h}
      ${H?Ne(e,r):`<ol>${e.filter(g=>R.has(g)).map(g=>r(g,e.indexOf(g))).join("")}</ol>`}
      ${n.length?`<p class="pm-songs-sub">Utan lagalista</p><ul>${n.map(g=>r(g,null)).join("")}</ul>`:""}
      ${G}`}function wt(){let{listed:t}=kt(),e=t.indexOf(o.id);return e===-1?E&&u?[t[yt-1]||null,t[yt]||null]:[null,null]:(yt=e,[t[e-1]||null,t[e+1]||null])}function ot(){let[t,e]=wt(),[n,a]=p.step.querySelectorAll("[data-pm-step]"),r=u||s;n.hidden=!r||!t,a.hidden=!r||!e,n.dataset.pmTarget=t||"",a.dataset.pmTarget=e||"",n.textContent=t?`\u2190 ${j(t)}`:"",a.textContent=e?`N\xE6st: ${j(e)} \u2192`:""}let St=["kynning","notur","lengd"],tt=t=>p.per.querySelector(`[data-pm-field="${t}"]`);function st(t=o.id){return u?.rows.get(t)||null}function Gt(){let t=st();return t?St.filter(e=>tt(e).value!==(t[e]||"")):[]}function pt(t){let e=st();if(p.per.hidden=!e||u.stale,p.per.hidden)return;let n=F.get(o.id)||e;St.forEach(a=>{tt(a).value!==(n[a]||"")&&(tt(a).value=n[a]||"")}),p.introHint.textContent=e.kynning.trim()?"":"(engin enn)",et(t)}function et(t){let e=st(),n=Gt();n.length?F.set(o.id,Object.fromEntries(St.map(a=>[a,tt(a).value]))):F.delete(o.id),p.save.disabled=!n.length,p.status.classList.toggle("is-warning",!!t||n.length>0),p.status.textContent=t||(n.length?"\xD3vista\xF0ar breytingar":e.breytt&&e.breyttAf?`S\xED\xF0ast vista\xF0 ${It(e.breytt)} af ${e.breyttAf}`:"")}function lt(){let t=o;$(),ot(),pt(),p.title.textContent=j(t.id),p.meta.hidden=!t.band&&!t.tuning,p.meta.innerHTML=[b(t.band||""),t.tuning?`<b>${b(t.tuning)}</b>`:""].filter(Boolean).join(" \xB7 "),p.notes.hidden=!t.notes,p.notes.replaceChildren(...t.notes?[t.notes.cloneNode(!0)]:[]),p.play.disabled=!t.stems.length,p.note.hidden=!!t.stems.length,p.note.textContent=t.missing?"Ekki komi\xF0 \xED mixerinn: bara kynning og n\xF3tur.":"Engin stem fyrir \xFEetta lag \u2014 bara hlj\xF3mar og texti.",p.toolbar.hidden=!t.sections.length,V=-1,Ut(),$t(),Yt(),Wt(),d.setSpeed(Y().speed),jt(),mt(d.getTime(t.id)),E&&Pt()}function Ut(){let t=o,n=!!C(t)&&t.sections.some(a=>a.start!==null);p.structure.hidden=!t.sections.length,p.structure.innerHTML=t.sections.map((a,r)=>{let m=n&&a.start!==null?Math.max(1,Ft(t,r)-a.start):1,h=n&&a.start!==null?"button":"div";return`<${h} ${h==="button"?'type="button"':""} class="pm-seg" data-pm-seg="${r}"
          style="flex-grow:${m}"><span>${b(a.label||`Kafli ${r+1}`)}</span></${h}>`}).join("")}function $t(){Vt(p.sections,o,!0),te(),f.querySelectorAll("[data-pm-view]").forEach(t=>{t.setAttribute("aria-pressed",t.dataset.pmView===xt?"true":"false")})}function Vt(t,e,n){let a=S.get(e.id)||0;t.dataset.view=xt,t.innerHTML="",e.sections.forEach((r,m)=>{let h=document.createElement("section");h.className="pm-section",h.dataset.pmSection=m;let H=n&&r.start!==null&&e.stems.length,G=b(r.label||`Kafli ${m+1}`),g=`
          <span class="pm-label">${G}${r.repeat?` \xD7${r.repeat}`:""}</span>
          ${r.start!==null?`<span class="pm-start">${D(r.start)}</span>`:""}`;if(h.innerHTML=`
        ${H?`<div class="pm-section-row">
          <button type="button" class="pm-section-head" data-pm-jump="${m}">${g}</button>
          <button type="button" class="pm-section-loop" data-pm-loop-section="${m}" aria-pressed="false" aria-label="L\xFAppa kaflann ${G}" title="L\xFAppa kaflann">\u21BB</button>
        </div>`:`<div class="pm-section-head">${g}</div>`}
        ${r.chords?`<div class="pm-chords">${b(pn(r.chords,a))}</div>`:""}`,r.lyrics){let T=document.createElement("div");T.className="pm-lyrics",T.append(...Array.from(r.lyrics.cloneNode(!0).childNodes)),h.appendChild(T)}t.appendChild(h)})}function _t(t){let e=S.get(o.id)||0,n=ln(o),a=e>0?`+${e}`:e<0?`${e}`:"";return n?`${Me(n,e)}${a?` (${a})`:""}`:a||t}function Yt(){p.key.textContent=_t("T\xF3nn")}function Wt(){let t=o,e=d.getSong(t.id);if(!t.stems.length){p.strips.innerHTML="",p.count.textContent="Engar r\xE1sir",p.reset.hidden=!0;return}p.reset.hidden=!1;let n=new Map;t.stems.forEach((a,r)=>{let m=ze(a);n.has(m)||n.set(m,[]),n.get(m).push({stem:a,track:e.tracks[r]})}),p.strips.innerHTML=Ue.filter(a=>n.has(a)).map(a=>`<div class="pm-group"><div class="pm-group-name">${a}</div>${n.get(a).map(({stem:r,track:m})=>`<div class="pm-strip" style="--pm-c:${sn(r)}" data-pm-strip="${b(r.id)}">
              <span class="pm-strip-name">${b(on(r.name))}</span>
              <button type="button" class="pm-ms" data-pm-mute aria-pressed="${m.muted}" aria-label="\xDEagga ${b(r.name)}">M</button>
              <button type="button" class="pm-ms" data-pm-solo aria-pressed="${m.soloed}" aria-label="S\xF3l\xF3 ${b(r.name)}">S</button>
              <input type="range" class="pm-vol" data-pm-vol min="0" max="1" step="0.01" value="${m.volume}" aria-label="Styrkur ${b(r.name)}">
              <input type="range" class="pm-pan" data-pm-pan min="-1" max="1" step="0.01" value="${m.pan}" aria-label="Pan ${b(r.name)}">
            </div>`).join("")}</div>`).join(""),Lt()}function Lt(){let t=d.getSong(o.id);if(!t)return;let e=t.tracks.some(r=>r.soloed&&!r.dead),n=0;t.tracks.forEach(r=>{let m=p.strips.querySelector(`[data-pm-strip="${CSS.escape(r.id)}"]`),h=r.dead||r.muted||e&&!r.soloed;h||(n+=1),m&&(m.classList.toggle("is-silent",h),m.classList.toggle("is-dead",r.dead),m.querySelector("[data-pm-mute]").setAttribute("aria-pressed",r.muted),m.querySelector("[data-pm-solo]").setAttribute("aria-pressed",r.soloed))});let a=t.tracks.filter(r=>r.dead).length;p.count.textContent=`${n} af ${t.tracks.length} r\xE1sum`+(a?` \xB7 ${a} hl\xF3\xF0st ekki`:"")}function mt(t){let e=C();p.time.textContent=`${D(t)} / ${D(e)}`,vt||(p.seek.value=e?Math.round(t/e*1e3):0),p.structure.style.setProperty("--pm-progress",e?`${t/e*100}%`:"0%");let n=-1;o.sections.forEach((a,r)=>{a.start!==null&&t>=a.start&&(n=r)}),n!==V&&(V=n,f.querySelectorAll("[data-pm-seg], [data-pm-section]").forEach(a=>{let r=Number(a.dataset.pmSeg??a.dataset.pmSection);a.classList.toggle("is-current",r===n)}))}function Et(t){let e=i.find(r=>r.id===t);if(!e||e===o)return;let n=d.isPlaying(o.id);o=e;let a=new URL(location.href);a.hash=e.id,history.replaceState(history.state,"",a.href),e.stems.length?n?d.play(e.id):d.select(e.id):d.pause(),lt()}function Qt(){o.stems.length&&(d.isPlaying(o.id)?d.pause(o.id):d.play(o.id))}function At(t){let e=o.sections[t]?.start;e!=null&&(d.isPlaying(o.id)?d.seek(e,o.id):(d.seek(e,o.id),d.play(o.id)))}function Y(t=o.id){return Z.get(t)||{a:null,b:null,on:!1,speed:1}}function q(t){let e={...Y(),...t};e.a===null&&e.b===null&&e.speed===1?Z.delete(o.id):Z.set(o.id,e);try{localStorage.setItem(Ce,JSON.stringify(Object.fromEntries(Z)))}catch{}jt()}function Xt(t){let e=Y(),n=d.getTime(o.id);if(t==="a"){let a=e.b!==null&&e.b-n>=bt;q({a:n,b:a?e.b:null,on:a&&e.on})}else if(t==="b"){let a=e.a??0;n-a>=bt&&q({a,b:n,on:!0})}else if(t==="on"){if(e.a===null||e.b===null)return;q({on:!e.on}),!e.on&&(n<e.a||n>e.b)&&d.seek(e.a,o.id)}else q({a:null,b:null,on:!1})}function Ct(t){let e=o.sections[t].start,n=Ft(o,t);return e!==null&&n-e>=bt?{a:e,b:n}:null}function Zt(t){let e=Y(),n=e.on&&Ct(t);return!!n&&Math.abs(e.a-n.a)<.05&&Math.abs(e.b-n.b)<.05}let W=null;function Oe(t){if(W=null,Zt(t)){q({on:!1});return}let e=Ct(t);e?q({...e,on:!0}):C()||(W={song:o,i:t});let n=d.getTime(o.id);(!e||!d.isPlaying(o.id)||n<e.a||n>=e.b)&&At(t)}function te(){p.sections.querySelectorAll("[data-pm-loop-section]").forEach(t=>{t.setAttribute("aria-pressed",Zt(Number(t.dataset.pmLoopSection)))})}function Pe(t){d.setSpeed(t),q({speed:t})}function jt(){let t=Y(),e=t.a!==null&&t.b!==null;p.practice.hidden=!o.stems.length;let n=r=>p.practice.querySelector(`[data-pm-loop="${r}"]`);n("a").textContent=t.a===null?"A":`A ${D(t.a)}`,n("b").textContent=t.b===null?"B":`B ${D(t.b)}`,n("on").disabled=!e,n("on").setAttribute("aria-pressed",t.on),n("clear").hidden=t.a===null&&t.b===null,te(),p.practice.querySelectorAll("[data-pm-speed]").forEach(r=>{r.setAttribute("aria-pressed",Number(r.dataset.pmSpeed)===t.speed)});let a=C();p.loopRange.hidden=!e||!a,e&&a&&(p.loopRange.classList.toggle("is-on",t.on),p.loopRange.style.setProperty("--pm-a",t.a/a),p.loopRange.style.setProperty("--pm-b",Math.min(1,t.b/a)))}let Tt=null,dt=0;setInterval(()=>{let t=Y();if(!d.isPlaying(o.id)){Tt=null;return}let e=d.getTime(o.id),n=C(),a=n?Math.min(t.b,n-.4):t.b,r=t.on&&Tt===o&&dt<=a&&e>=a&&e-dt<1;Tt=o,dt=e,r&&(dt=t.a,d.seek(t.a,o.id))},30);function ee(t){let e=(((S.get(o.id)||0)+t+6)%12+12)%12-6;e?S.set(o.id,e):S.delete(o.id);try{localStorage.setItem(Ae,JSON.stringify(Object.fromEntries(S)))}catch{}$t(),Yt(),V=-1,mt(d.getTime(o.id))}function ct(t){let e=wt()[t<0?0:1];e&&Et(e)}function zt(t){let e=new Map(t.map(n=>[n.id,n]));F.forEach((n,a)=>{let r=u?.rows?.get(a);r&&e.set(a,r)}),t.forEach(n=>{if(R.has(n.id))return;let a={id:n.id,title:n.lag,stems:[],sections:[],missing:!0};i.push(a),R.set(n.id,a)}),u={...u,rows:e,order:t.filter(n=>n.rod!==null).map(n=>n.id)}}function He(){try{let t=JSON.parse(localStorage.getItem(Dt)||"null");return t?.log&&t.nofn?t:null}catch{return null}}function ne(t,e=u.names){try{localStorage.setItem(Dt,JSON.stringify({nofn:e,log:t,kl:Date.now()}))}catch{}}let Re={nokey:"\xDEetta er ekki t\xF3nleikar\xF6\xF0in: t\xE6ki\xF0 er ekki me\xF0 hlekk bandsins.",badkey:"Hlekkurinn gildir ekki, svo t\xF3nleikar\xF6\xF0in s\xE9st ekki. Biddu \xD3la um n\xFDjan.",loading:"S\xE6ki t\xF3nleikar\xF6\xF0ina \u2026",failed:"N\xE1\xF0i ekki \xED t\xF3nleikar\xF6\xF0ina. Reyni aftur sj\xE1lfkrafa."};function ae(){let t=new Date(rt),e=r=>String(r).padStart(2,"0"),n=`${e(t.getHours())}:${e(t.getMinutes())}`,a=t.toDateString()===new Date().toDateString()?`kl. ${n}`:It(`${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())} ${n}`);return B?`${B} \xDEetta er r\xF6\xF0in fr\xE1 ${a}.`:u.stale?"S\xE6ki n\xFDjustu r\xF6\xF0ina \u2026":`R\xF6\xF0in s\xF3tt ${a}`}function re(){let t=f.querySelector('[data-pm-el="synced"]');t&&(t.textContent=ae(),t.classList.toggle("is-warning",!!B))}async function ie(){if(s)return;if(K=ke().key,!K){M="nokey",$(),E&&Ot();return}let t=(n,a)=>{let r=o;u={...u,key:K,names:n.nofn,stale:a},it=JSON.stringify(n),zt(n.log),!location.hash&&u.order.length&&!d.isPlaying(o.id)&&(o=R.get(u.order[0])),o!==r?lt():pe()},e=He();M="loading",e?(rt=e.kl,t({log:e.log,nofn:e.nofn},!0)):$(),await se(t)}let Be=3e4,Mt=!1,oe=0;async function se(t){if(!K||Mt||y||document.visibilityState!=="visible")return;Mt=!0,oe=Date.now();let e=_,n;try{let a=await Promise.race([ht(K,{action:"lagalisti"}),new Promise((m,h)=>{n=setTimeout(()=>h(new Error("Ekkert svar.")),2e4)})]);if(!a.ok)throw new Error(a.villa);if(e!==_||y)return;rt=Date.now(),B="",ne(a.log,a.nofn);let r={log:a.log,nofn:a.nofn};t?t(r,!1):(!u||u.stale||JSON.stringify(r)!==it)&&(u={...u,key:K,names:a.nofn,stale:!1},it=JSON.stringify(r),zt(a.log),pe()),re()}catch(a){if(a.badKey){if(K="",t||!u){u=null,M="badkey";try{localStorage.removeItem(Dt)}catch{}(!R.get(o.id)||o.missing)&&(o=i[0]),lt();return}B="Hlekkurinn gildir ekki lengur."}else B="N\xE6 ekki sambandi.";u?re():(M="failed",$())}finally{clearTimeout(n),Mt=!1}}function pe(){$(),ot(),pt(),p.title.textContent=j(o.id),E&&Ot()}function ut(){Date.now()-oe>3e3&&se()}document.addEventListener("visibilitychange",ut),["pageshow","focus","online"].forEach(t=>window.addEventListener(t,ut)),setInterval(ut,Be),p.nav.addEventListener("submit",t=>{if(t.preventDefault(),we(t.target.querySelector("input").value)){ie();return}let e=p.nav.querySelector('[data-pm-el="link-status"]');e&&(e.textContent="\xDEetta er ekki hlekkur bandsins. Hann endar \xE1 ?k= og l\xF6ngum k\xF3\xF0a.")});async function qe(){let t=st(),e=Gt();if(!t||!e.length)return;if(!I.get()){et("Veldu fyrst hver \xFE\xFA ert, efst \xED lagalistanum.");return}let n=o.id,a=Object.fromEntries(e.map(r=>[r,tt(r).value]));p.save.disabled=!0,p.status.textContent="Vista \u2026",_+=1;try{let r=await ht(u.key,{action:"lagVista",id:n,hver:I.get(),breytt:t.breytt,reitir:a});if(r.arekstur){u.rows.set(n,r.lag),o.id===n&&et(r.villa);return}if(!r.ok)throw new Error(r.villa);u.rows.set(n,r.lag),F.delete(n),_+=1,o.id===n&&pt(),$()}catch(r){o.id===n&&et(`T\xF3kst ekki a\xF0 vista. ${r.message}`)}}function nt(t){let e=f.querySelector('[data-pm-el="order-status"]');e&&(e.textContent=t)}async function Ie(){if(!I.get()){nt("Veldu fyrst hver \xFE\xFA ert.");return}let t=u.order,e=y;if(e.join(`
`)===t.join(`
`)){y=null,$();return}nt("Vista \u2026"),_+=1;try{let n=await ht(u.key,{action:"rodVista",hver:I.get(),adur:t,rod:e.map(a=>({id:a,lag:j(a)}))});if(!n.ok&&!n.arekstur)throw new Error(n.villa);_+=1,rt=Date.now(),B="",it=JSON.stringify({log:n.log,nofn:u.names}),zt(n.log),y=n.arekstur?[...u.order]:null,ne(n.log),$(n.arekstur?"":"R\xF6\xF0in er vistu\xF0."),ot(),F.has(o.id)||pt(),n.arekstur&&nt(n.villa)}catch(n){nt(`T\xF3kst ekki a\xF0 vista. ${n.message}`)}}f.addEventListener("click",t=>{let e=t.target.closest("button");if(!e||!f.contains(e))return;let n=e.dataset;if(n.pmPick)Et(n.pmPick);else if(n.pmTarget)Et(n.pmTarget);else if(n.pmEl==="stage-open")de(!0);else if(n.pmOrder==="edit")y=[...u.order],$();else if(n.pmOrder==="cancel")y=null,$(),ot(),ut();else if(n.pmOrder==="save")Ie();else if(n.pmMove){let a=y.indexOf(n.pmMove),r=a+Number(n.pmBy);a!==-1&&r>=0&&r<y.length&&([y[a],y[r]]=[y[r],y[a]],$(),f.querySelector(`[data-pm-move="${CSS.escape(n.pmMove)}"][data-pm-by="${n.pmBy}"]:not(:disabled)`)?.focus())}else if(n.pmRemove)y=y.filter(a=>a!==n.pmRemove),$();else if(n.pmAdd)y=[...y,n.pmAdd],$();else if(n.pmEl==="play")Qt();else if(n.pmSeg!==void 0)At(Number(n.pmSeg));else if(n.pmJump!==void 0)At(Number(n.pmJump));else if(n.pmView)xt=n.pmView,$t(),V=-1,mt(d.getTime(o.id));else if(n.pmLoopSection!==void 0)Oe(Number(n.pmLoopSection));else if(n.pmLoop)Xt(n.pmLoop);else if(n.pmSpeed)Pe(Number(n.pmSpeed));else if(n.pmTranspose)ee(Number(n.pmTranspose));else if(n.pmEl==="reset")d.resetMix(o.id),Wt();else if(n.pmMute!==void 0||n.pmSolo!==void 0){let a=e.closest("[data-pm-strip]").dataset.pmStrip,r=d.getSong(o.id).tracks.find(h=>h.id===a),m=n.pmMute!==void 0?"muted":"soloed";d.setTrack(o.id,a,{[m]:!r[m]}),Lt()}});function le(t){let{li:e,ph:n,offset:a}=O,r=p.nav,m=r.getBoundingClientRect(),h=r.querySelector(".pm-order-foot").getBoundingClientRect(),H=Math.max(m.top,0),G=Math.min(m.bottom,h.top,innerHeight);t<H+32?r.scrollTop-=12:t>G-24&&(r.scrollTop+=12);let g=G-m.top+r.scrollTop-e.offsetHeight;e.style.top=`${Math.min(g,t-m.top+r.scrollTop-a)}px`;let T=r.querySelector("ol"),z=[...r.querySelectorAll("ol > li, .pm-songs-sub, ul > li")].filter(U=>U!==e&&U!==n).find(U=>{let he=U.getBoundingClientRect();return t<he.top+he.height/2});z?z.matches(".pm-songs-sub")?T.append(n):z.previousElementSibling!==n&&z.before(n):(r.querySelector("ul")||T).append(n)}p.nav.addEventListener("pointerdown",t=>{let e=t.target.closest("[data-pm-grip]");if(!e||!y||O||t.button!==0)return;t.preventDefault();let n=e.closest("li"),a=n.getBoundingClientRect(),r=document.createElement("li");r.className="pm-drop",r.style.height=`${a.height}px`,n.after(r),O={li:n,ph:r,id:e.dataset.pmGrip,offset:t.clientY-a.top,pointer:t.pointerId},e.setPointerCapture(t.pointerId),n.classList.add("is-dragging"),p.nav.classList.add("is-dragging"),le(t.clientY)}),p.nav.addEventListener("pointermove",t=>{O&&t.pointerId===O.pointer&&le(t.clientY)});function me(t){if(!O||t.pointerId!==O.pointer)return;let{li:e,ph:n,id:a}=O;t.type==="pointerup"&&p.nav.contains(n)&&(y=[...p.nav.querySelectorAll("ol > li")].filter(m=>m!==e).map(m=>m===n?a:m.querySelector("[data-pm-grip]")?.dataset.pmGrip).filter(Boolean).concat(y.filter(m=>!R.has(m)))),$()}p.nav.addEventListener("pointerup",me),p.nav.addEventListener("pointercancel",me);let Nt="pm-svidshamur",L=document.createElement("div");L.className="pm-stage",L.hidden=!0,L.setAttribute("role","dialog"),L.setAttribute("aria-label","Svi\xF0shamur"),L.innerHTML=`
    <div class="pm-stage-head">
      <span class="pm-stage-pos" data-pm-st="pos"></span>
      <span class="pm-stage-title" data-pm-st="title"></span>
      <span class="pm-stage-tuning" data-pm-st="tuning"></span>
      <span class="pm-stage-tr" role="group" aria-label="Transpose">
        <button type="button" data-pm-st-tr="-1" aria-label="L\xE6kka um h\xE1lft\xF3n">\u2212</button>
        <span class="pm-stage-key" data-pm-st="key"></span>
        <button type="button" data-pm-st-tr="1" aria-label="H\xE6kka um h\xE1lft\xF3n">+</button>
      </span>
      <span class="pm-stage-next" data-pm-st="next"></span>
      <button type="button" class="pm-stage-close" data-pm-st="close" aria-label="Loka svi\xF0sham">\xD7</button>
    </div>
    <div class="pm-stage-main">
      <div class="pm-stage-body pm-sections" data-pm-st="body"></div>
      <button type="button" class="pm-stage-edge" data-pm-st="prev" data-pm-st-step="-1" aria-label="Fyrra lag"><span>\u2039</span></button>
      <button type="button" class="pm-stage-edge" data-pm-st="next-edge" data-pm-st-step="1" aria-label="N\xE6sta lag"><span>\u203A</span></button>
      <button type="button" class="pm-stage-awake" data-pm-st="awake" hidden></button>
    </div>`,document.body.appendChild(L);let w=Object.fromEntries([...L.querySelectorAll("[data-pm-st]")].map(t=>[t.dataset.pmSt.replace(/-(\w)/g,(e,n)=>n.toUpperCase()),t]));function Ot(){let{listed:t}=kt(),e=t.indexOf(o.id),[n,a]=wt();w.pos.textContent=e===-1?"\u2013":`${String(e+1).padStart(2,"0")} / ${t.length}`;let r=!u&&!s&&M!=="loading";w.pos.classList.toggle("is-warning",r),r&&(w.pos.textContent+=" \xB7 ekki t\xF3nleikar\xF6\xF0in"),w.title.textContent=j(o.id),w.tuning.textContent=o.tuning||"",w.tuning.hidden=!o.tuning,w.key.textContent=_t("\xB10"),w.next.textContent=a?`N\xE6st: ${j(a)}`:e===t.length-1?"S\xED\xF0asta lag":"",w.prev.hidden=!n,w.nextEdge.hidden=!a}function Pt(){if(Ot(),Vt(w.body,o,!1),o.sections.length)gt();else if(o.notes){let t=o.notes.cloneNode(!0);t.classList.add("pm-stage-notes"),w.body.replaceChildren(t),gt()}else w.body.innerHTML='<p class="pm-stage-empty">Engir hlj\xF3mar e\xF0a texti komnir fyrir \xFEetta lag.</p>',w.body.style.columnCount=1,w.body.style.fontSize="24px"}function gt(){let t=w.body,e=()=>t.scrollHeight<=t.clientHeight+1&&t.scrollWidth<=t.clientWidth+1,n=t.clientWidth>t.clientHeight*1.1?[1,2,3]:[1,2],a={size:12,cols:1};n.forEach(r=>{t.style.columnCount=r;let m=12,h=64;for(;h-m>.5;){let H=(m+h)/2;t.style.fontSize=`${H}px`,e()?m=H:h=H}m>a.size*1.08&&(a={size:m,cols:r})}),t.style.columnCount=a.cols,t.style.fontSize=`${Math.floor(a.size)}px`,t.scrollTop=0,t.scrollLeft=0}let P=null,ft=!1;function Ht(t){P&&(ft=!1),w.awake.hidden=!t||!!P||ft,w.awake.textContent=navigator.wakeLock?"Skj\xE1rinn getur slokkna\xF0. Snertu skj\xE1inn til a\xF0 halda honum vakandi.":"\xDEetta t\xE6ki getur ekki haldi\xF0 skj\xE1num vakandi. Stilltu Auto-Lock \xE1 Never."}async function Q(){if(!(!E||P||document.visibilityState!=="visible")){if(!navigator.wakeLock){Ht(!0);return}try{let t=await navigator.wakeLock.request("screen");if(P||!E){t.release().catch(()=>{});return}P=t,t.addEventListener("release",()=>{P===t&&(P=null,Q())}),Ht(!1)}catch{Ht(!0)}}}["visibilitychange","fullscreenchange","webkitfullscreenchange"].forEach(t=>{document.addEventListener(t,Q)}),["pointerup","touchend","click"].forEach(t=>L.addEventListener(t,Q)),setInterval(Q,15e3);function de(t){E=!0;try{localStorage.setItem(Nt,"1")}catch{}if(L.hidden=!1,document.documentElement.classList.add("pm-stage-on"),Q(),t){let e=document.documentElement;try{(e.requestFullscreen||e.webkitRequestFullscreen)?.call(e)?.catch?.(()=>{})}catch{}}ue(),Pt(),document.fonts?.ready.then(()=>E&&(o.sections.length||o.notes)&&gt())}function ce(){E=!1;try{localStorage.removeItem(Nt)}catch{}L.hidden=!0,document.documentElement.classList.remove("pm-stage-on");let t=P;P=null,t?.release().catch(()=>{}),w.awake.hidden=!0,ft=!1;try{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.webkitFullscreenElement&&document.webkitExitFullscreen()}catch{}history.state?.pmStage&&history.back()}function ue(){if(history.state?.pmStage)return;let t=new URL(location.href);t.hash=o.id,history.pushState({...history.state,pmStage:!0},"",t.href)}window.addEventListener("popstate",()=>{if(E)ue();else if(location.hash!==`#${o.id}`){let t=new URL(location.href);t.hash=o.id,history.replaceState(history.state,"",t.href)}});let Rt=!1;window.addEventListener("resize",()=>{!E||Rt||(Rt=!0,requestAnimationFrame(()=>{Rt=!1,E&&(o.sections.length||o.notes)&&gt()}))});let J=null,ge=0;L.addEventListener("pointerdown",t=>{J={x:t.clientX,y:t.clientY,id:t.pointerId}}),L.addEventListener("pointerup",t=>{if(!J||t.pointerId!==J.id)return;let e=t.clientX-J.x,n=t.clientY-J.y;J=null,Math.abs(e)>60&&Math.abs(e)>2*Math.abs(n)&&(ge=performance.now(),ct(e<0?1:-1))}),L.addEventListener("pointercancel",()=>{J=null}),L.addEventListener("click",t=>{if(performance.now()-ge<500)return;let e=t.target.closest("button");e&&(e.dataset.pmSt==="close"?ce():e.dataset.pmSt==="awake"?(ft=!0,e.hidden=!0):e.dataset.pmStStep?ct(Number(e.dataset.pmStStep)):e.dataset.pmStTr&&(ee(Number(e.dataset.pmStTr)),Pt()))}),p.per.addEventListener("submit",t=>{t.preventDefault(),qe()}),f.addEventListener("change",t=>{t.target.matches("[data-pm-who]")&&(I.set(t.target.value),f.querySelectorAll("[data-pm-who]").forEach(e=>{e.value=t.target.value}),nt(""))}),window.addEventListener("beforeunload",t=>{F.size&&(t.preventDefault(),t.returnValue="")}),f.addEventListener("input",t=>{if(t.target.closest("[data-pm-field]")){et();return}let e=t.target.closest("[data-pm-strip]");if(e){let n=t.target.matches("[data-pm-vol]")?"volume":"pan";d.setTrack(o.id,e.dataset.pmStrip,{[n]:parseFloat(t.target.value)})}else t.target===p.seek&&(vt=!0,p.time.textContent=`${D(p.seek.value/1e3*C())} / ${D(C())}`)}),p.seek.addEventListener("change",()=>{vt=!1;let t=C();t&&d.seek(p.seek.value/1e3*t,o.id)});let fe={ArrowLeft:-1,ArrowUp:-1,PageUp:-1,ArrowRight:1,ArrowDown:1,PageDown:1};document.addEventListener("keydown",t=>{if(!(t.repeat||t.altKey||t.ctrlKey||t.metaKey)){if(E){Q(),fe[t.key]?(t.preventDefault(),ct(fe[t.key])):t.key==="Escape"?ce():t.code==="Space"&&t.preventDefault();return}if(t.code==="Space"){if(t.target.closest?.("textarea, select, [contenteditable], input:not([type=range])"))return;t.preventDefault(),Qt()}else if(["a","b","l"].includes(t.key.toLowerCase())&&o.stems.length){if(t.target.closest?.("textarea, select, [contenteditable], input:not([type=range])"))return;Xt({a:"a",b:"b",l:"on"}[t.key.toLowerCase()])}else if((t.key==="ArrowLeft"||t.key==="ArrowRight")&&(u||s)&&!y){if(t.target.closest?.("textarea, select, input, [contenteditable]"))return;t.preventDefault(),ct(t.key==="ArrowLeft"?-1:1)}}}),d.on("state",({songId:t,state:e})=>{t===o.id&&(p.play.dataset.state=e,p.play.setAttribute("aria-label",e==="playing"?"Gera hl\xE9":"Spila"))}),d.on("time",({songId:t,time:e})=>{if(t===o.id){if(p.structure.dataset.duration!==String(C())){if(p.structure.dataset.duration=String(C()),Ut(),W&&C()){let n=W.song===o&&Ct(W.i);W=null,n&&q({...n,on:!0})}jt(),V=-1}mt(e)}}),d.on("tracks",({songId:t})=>{t===o.id&&Lt()}),lt(),ie();try{localStorage.getItem(Nt)&&de(!1)}catch{}console.log(`permixer: ${i.length} l\xF6g`)}export{mn as default};
//# sourceMappingURL=permixer.js.map
