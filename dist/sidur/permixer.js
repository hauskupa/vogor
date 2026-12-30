import{a as ce}from"./chunk-IQVD34ZK.js";import"./chunk-FW4363Y4.js";function Nt(i){try{return localStorage.getItem(i)||""}catch{return""}}function nt(i,s){try{s?localStorage.setItem(i,s):localStorage.removeItem(i)}catch{}}function ue(i,s){let l=new URL(location.href),v=(l.searchParams.get(i)||"").trim();if(!v)return{lykill:Nt(s),nyr:!1};nt(s,v),l.searchParams.delete(i);try{history.replaceState(history.state,"",l.href)}catch{}return{lykill:v,nyr:!0}}var Pe="Ekkert samband.";function ge(i,s){return fetch(i,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(s)}).then(l=>l.json().catch(()=>{throw new Error("Bakendinn svara\xF0i ekki eins og hann \xE1 a\xF0 gera.")}),()=>{throw new Error(Pe)})}var Re="https://script.google.com/macros/s/AKfycbzQ-oaSyVQpcWQO2UkB0BkZToo-RlIdZR2Ap3iYBsb7BnAH4wkpNlWotDb_b9rdFHnG/exec",Ot="per-yfirlestur-lykill",fe="per-yfirlestur-hver";function he(){let{lykill:i,nyr:s}=ue("k",Ot);return{key:i,fresh:s}}function be(i){let s=i.trim(),l=(/[?&]k=([^&#\s]+)/.exec(s)?.[1]||s).trim();return/^[\w-]{8,}$/.test(l)?(nt(Ot,l),!0):!1}var q={get:()=>Nt(fe),set:i=>nt(fe,i)};async function ft(i,s){let l=await ge(Re,{...s,k:i});if(l.rangurLykill){nt(Ot,"");let v=new Error("Hlekkurinn gildir ekki.");throw v.badKey=!0,v}return l}function xe(i){let s=/^(\d{1,2}):(\d\d)$/.exec((i||"").trim());return s?Number(s[1])*60+Number(s[2]):null}var Be=["jan","feb","mar","apr","ma\xED","j\xFAn","j\xFAl","\xE1g\xFA","sep","okt","n\xF3v","des"];function Ht(i){let s=/^(\d{4})-(\d\d)-(\d\d) (\d\d:\d\d)/.exec(i||"");return s?`${Number(s[3])}. ${Be[Number(s[2])-1]} kl. ${s[4]}`:""}var ve=[{nafn:"Fyrri hluti",atridi:["Sullaveiki Bandormurinn","JOHL IUJV","N\xE1ttfari","Blindfold / Ampop","Haugar"]},{nafn:"Seinni hluti",atridi:["Stafr\xE6nn H\xE1kon","Opandolfo","Per:Segulsvi\xF0","Allir \xE1 svi\xF0"]}];var ye=`/* \xC6fingas\xED\xF0an (permixer.js). Sprauta\xF0 inn \xFAr JS, allt undir .pm */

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
`;var ke=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],Ee={Db:"C#",Eb:"D#",Gb:"F#",Ab:"G#",Bb:"A#"},qe=[["Taktur",/drum|kick|snare|perc|trommu|slagverk|bass/],["Kassag\xEDtarar",/acoustic|akust|kassa/],["Rafg\xEDtarar",/guit|gítar|gitar|gtr/],["Hlj\xF3mbor\xF0",/piano|píanó|keys|organ|orgel|synth|rhodes|hljómb/],["S\xF6ngur",/vocal|vox|voice|söng|rödd|kór|choir|backing/],["Bl\xE1stur",/trombone|trumpet|sax|horn|básún|trompet|brass|blást/],["Anna\xF0",/.*/]],De=["Taktur","Rafg\xEDtarar","Kassag\xEDtarar","Hlj\xF3mbor\xF0","S\xF6ngur","Bl\xE1stur","Anna\xF0"],Ke={Taktur:"#f1977e",Rafg\u00EDtarar:"#84cfbe",Kassag\u00EDtarar:"#d9b38c",Hlj\u00F3mbor\u00F0:"#8bb4df",S\u00F6ngur:"#cb9dce",Bl\u00E1stur:"#e6a56b",Anna\u00F0:"#a4b49a"},Fe="#ebcb7b",Je=`<svg viewBox="0 0 10 16" aria-hidden="true">${[3,8,13].map(i=>`<circle cx="2.5" cy="${i}" r="1.5"/><circle cx="7.5" cy="${i}" r="1.5"/>`).join("")}</svg>`,Pt="pm-lagalisti",we="pm-transpose",Se="pm-aefing",$e=[.5,.75,.85,1],Rt=.5,Ge=[["both","B\xE6\xF0i"],["chords","Hlj\xF3mar"],["lyrics","Texti"]];function A(i){return(i||"").replace(/[​-‏﻿]/g,"").trim()}var Ue={\u00F0:"d",\u00FE:"th",\u00E6:"ae",\u00F6:"o"};function N(i){return A(i).toLowerCase().replace(/[ðþæö]/g,s=>Ue[s]).normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}function Ve(i){let s=[],l=/([^\s:,;][^:,;\n]*?)\s*:\s*(https?:\/\/[^\s,;]+)/g,v;for(;v=l.exec(i.getAttribute("data-pm-stems")||"");)s.push([A(v[1]),v[2]]);Array.from(i.attributes).forEach(b=>{let g=A(b.value);b.name.startsWith("data-stem-")&&/^https?:\/\//.test(g)&&s.push([b.name.slice(10),g])});let c=new Set;return s.map(([b,g],d)=>{let S=N(b)||`stem-${d+1}`;for(;c.has(S);)S+="-2";return c.add(S),{id:S,name:b,url:g}})}function _e(i){let s=i.split(":").map(Number);return!s.length||s.some(l=>!Number.isFinite(l))?null:s.reduce((l,v)=>l*60+v,0)}function Ye(i){return A(i).split(/[\s,;]+/).filter(Boolean).map(_e)}function We(i){return Array.from(i.querySelectorAll("[data-chords]")).map(s=>{let l=s.parentElement,v=A(s.getAttribute("data-chords")||s.textContent),c=l.querySelector(".w-richtext"),b=!!A(c?.textContent);if(!v&&!b)return null;let g=A(l.querySelector(".kafli-repeat")?.lastElementChild?.textContent);return{label:A(l.querySelector("h1, h2, h3, h4")?.textContent),chords:v,repeat:/^\d+$/.test(g)?Number(g):null,lyrics:b?c:null,start:null}}).filter(Boolean)}function Bt(i){let s=A(i);return/^\[[^\]]*\]$/.test(s)?"":s}function Qe(i){let s=i.querySelector("[data-pm-notes]");if(!s||!Bt(s.textContent))return null;let l=document.createElement("div");for(l.append(...Array.from(s.cloneNode(!0).childNodes)),l.children.length||(l.style.whiteSpace="pre-line");l.lastElementChild&&!A(l.lastElementChild.textContent)&&!A(l.lastChild.textContent);)l.lastChild.remove();return l}function Xe(){return Array.from(document.querySelectorAll("[data-pm-song]")).map((i,s)=>{let l=i.closest(".w-dyn-item")||i.parentElement,v=A(i.getAttribute("data-pm-title"))||A(l.querySelector("h1, h2")?.textContent)||`Lag ${s+1}`,c=N(i.getAttribute("data-pm-song"))||N(v)||`lag-${s+1}`,b=We(l),g=Ye(i.getAttribute("data-pm-times"));return b.forEach((d,S)=>{d.start=g[S]??null}),{id:c,title:v,stems:Ve(i),sections:b,band:Bt(i.getAttribute("data-pm-band")),tuning:Bt(i.getAttribute("data-pm-tuning")),notes:Qe(l)}})}function Ze(i){let s=ve.flatMap(c=>c.atridi).map(c=>[c,...c.split("/")].map(N)),l=[...new Set(i.map(c=>N(c.band)))],v=c=>{let b=N(c.band);if(!b)return 1/0;let g=s.findIndex(d=>d.includes(b));return g===-1?s.length+l.indexOf(b):g};return i.map(c=>({song:c,rank:v(c),band:l.indexOf(N(c.band))})).sort((c,b)=>c.rank===b.rank?c.band-b.band:c.rank-b.rank).map(({song:c})=>c)}function h(i){return String(i).replace(/[&<>"']/g,s=>`&#${s.charCodeAt(0)};`)}function D(i){if(!Number.isFinite(i))return"0:00";let s=Math.max(0,Math.floor(i));return`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}function tn(i){let s=i.replace(/([a-zA-Zþæöðáéíóúý])(\d+)$/,"$1 $2");return s.charAt(0).toUpperCase()+s.slice(1)}function Le(i){let s=i.name.toLowerCase();return qe.find(([,l])=>l.test(s))[0]}function en(i){return/bass/.test(i.name.toLowerCase())?Fe:Ke[Le(i)]}function Ae(i,s){return i.split("/").map((l,v)=>{let c=l.match(v?/^([A-Ga-g])([#b]?)(.*)$/:/^([A-G])([#b]?)(.*)$/);if(!c)return l;let b=c[1].toUpperCase(),g=Ee[b+c[2]]||b+c[2],d=ke.indexOf(g);if(d<0)return l;let S=ke[((d+s)%12+12)%12];return(b===c[1]?S:S.toLowerCase())+c[3]}).join("/")}function nn(i,s){return s?i.split(/(\s+|-+)/).map(l=>/^(\s+|-+)?$/.test(l)?l:Ae(l,s)).join(""):i}function an(i){for(let s of i.sections){let l=s.chords.match(/[A-G][#b]?/);if(l)return Ee[l[0]]||l[0]}return null}function rn(){let i=Xe();if(!i.length)return;let s=!!document.querySelector('[data-pm-setlist="off"]'),l=N(new URL(location.href).searchParams.get("band")||""),v=s&&l?i.filter(t=>N(t.band)===l):[],c=v.length?v[0].band:"";if(c?i=v:s&&(i=Ze(i)),!document.querySelector("style[data-pm-style]")){let t=document.createElement("style");t.setAttribute("data-pm-style",""),t.textContent=ye,document.head.appendChild(t)}let b=document.querySelector("[data-pm-song]").closest(".w-dyn-list"),g=document.querySelector("[data-pm-app]");g||(g=document.createElement("div"),(b||document.body).before(g)),b&&(b.hidden=!0),g.classList.add("pm");let d=ce();i.forEach(t=>{d.define({id:t.id,tracks:t.stems.map(({id:e,url:n})=>({id:e,url:n}))})});let S=new Map;try{Object.entries(JSON.parse(localStorage.getItem(we)||"{}")).forEach(([t,e])=>{Number.isInteger(e)&&e&&S.set(t,e)})}catch{}let W=new Map;try{Object.entries(JSON.parse(localStorage.getItem(Se)||"{}")).forEach(([t,e])=>{let n=x=>Number.isFinite(x)&&x>=0?x:null,a=n(e?.a),r=n(e?.b),m=a!==null&&r!==null&&r-a>=Rt;W.set(t,{a,b:r,on:m&&!!e.on,speed:$e.includes(e?.speed)?e.speed:1})})}catch{}let ht="both",o=i.find(t=>`#${t.id}`===location.hash)||i[0],bt=!1,U=-1,P=new Map(i.map(t=>[t.id,t])),u=null,y=null,O=null,L=!1,xt=0,K="",z="",at=0,R="",V=0,rt="",F=new Map;g.innerHTML=`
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
            ${$e.map(t=>`<button type="button" data-pm-speed="${t}">${Math.round(t*100)}%</button>`).join("")}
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
        <div class="pm-views" role="group" aria-label="S\xFDn">${Ge.map(([t,e])=>`<button type="button" data-pm-view="${t}">${e}</button>`).join("")}</div>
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
    </aside>`;let k=t=>g.querySelector(`[data-pm-el="${t}"]`),p={nav:k("nav"),step:k("step"),per:k("per"),introBox:k("intro-box"),introHint:k("intro-hint"),save:k("save"),status:k("status"),toolbar:k("toolbar"),title:k("title"),meta:k("meta"),notes:k("notes"),play:k("play"),time:k("time"),seek:k("seek"),practice:k("practice"),loopRange:k("loop-range"),note:k("note"),structure:k("structure"),key:k("key"),sections:k("sections"),count:k("count"),reset:k("reset"),strips:k("strips")};function M(t=o){return d.getSong(t.id)?.duration||0}function Ce(t,e){let n=t.sections.slice(e+1).find(a=>a.start!==null);return n?n.start:M(t)}function C(t){return u?.rows.get(t)?.lag||P.get(t)?.title||t}function vt(){if(!u)return{listed:i.map(e=>e.id),other:[]};let t=y||u.order;return{listed:t,other:i.map(e=>e.id).filter(e=>!t.includes(e))}}function It(t){let e=new URL(location.href);return e.hash="",t?e.searchParams.set("band",N(t)):e.searchParams.delete("band"),e.href}function je(t,e){let n=[];return t.forEach((a,r)=>{let m=P.get(a).band;(!n.length||n[n.length-1].band!==m)&&n.push({band:m,rows:[]}),n[n.length-1].rows.push(e(a,r))}),n.map(({band:a,rows:r})=>`<p class="pm-songs-sub">${a?`<a href="${h(It(a))}" title="Bara l\xF6g ${h(a)}">${h(a)}</a>`:"Anna\xF0"}</p><ol>${r.join("")}</ol>`).join("")}function $(t){let{listed:e,other:n}=vt(),a=!!y,r=(f,I)=>{let Y=e.indexOf(f),j=a?Y===-1?`<span class="pm-order"><button type="button" data-pm-add="${h(f)}" aria-label="Setja ${h(C(f))} \xE1 listann">+</button></span>`:`<span class="pm-order">
              <button type="button" data-pm-move="${h(f)}" data-pm-by="-1" ${Y===0?"disabled":""} aria-label="F\xE6ra ${h(C(f))} upp">\u2191</button>
              <button type="button" data-pm-move="${h(f)}" data-pm-by="1" ${Y===e.length-1?"disabled":""} aria-label="F\xE6ra ${h(C(f))} ni\xF0ur">\u2193</button>
              <button type="button" data-pm-remove="${h(f)}" aria-label="Taka ${h(C(f))} af listanum">\xD7</button>
            </span>`:"";return`<li>${a?`<span class="pm-grip" data-pm-grip="${h(f)}" title="Draga til" aria-hidden="true">${Je}</span>`:""}<button type="button" data-pm-pick="${h(f)}" aria-current="${f===o.id}">
          <span class="pm-num">${I===null?"\u2013":String(I+1).padStart(2,"0")}</span>
          <span>${h(C(f))}</span></button>${j}</li>`},m=()=>`<label class="pm-who">\xC9g er <select data-pm-who>
            <option value="">veldu</option>
            ${u.names.map(f=>`<option ${f===q.get()?"selected":""}>${h(f)}</option>`).join("")}
          </select></label>`,x="";if(u){let f=e.map(j=>xe(u.rows.get(j)?.lengd)),I=f.filter(j=>j===null).length,Y=f.reduce((j,G)=>j+(G||0),0);x=`<div class="pm-songs-head">
          <span class="pm-total">${e.length} l\xF6g \xB7 ${D(Y)}${I?` <small>(${I} \xE1n lengdar)</small>`:""}</span>
          ${m()}
          ${a||u.stale?"":'<button type="button" class="pm-link" data-pm-order="edit">Breyta r\xF6\xF0</button>'}
          ${t?`<p class="pm-status">${h(t)}</p>`:""}
          <p class="pm-status${R?" is-warning":""}" data-pm-el="synced">${h(Xt())}</p>
        </div>`}else z&&(x=`<div class="pm-songs-head">
          <p class="pm-status${z==="loading"?"":" is-warning"}" data-pm-el="link-status">${Me[z]}</p>
          ${z==="nokey"||z==="badkey"?`<form class="pm-link-form" data-pm-el="link-form">
                  <input data-pm-el="link" placeholder="L\xEDma hlekkinn h\xE9r" aria-label="Hlekkur bandsins" autocomplete="off" autocapitalize="off" spellcheck="false">
                  <button type="submit" class="pm-save">Tengja</button>
                </form>`:""}
        </div>`);c&&(x=`<div class="pm-songs-head">
          <span class="pm-total">${h(c)}</span>
          <a href="${h(It(""))}">S\xFDna \xF6ll l\xF6gin</a>
        </div>`);let T=s&&!c&&i.some(f=>f.band),B=a?`<div class="pm-order-foot">
          ${q.get()?"":m()}
          <button type="button" class="pm-save" data-pm-order="save">Vista r\xF6\xF0</button>
          <button type="button" class="pm-link" data-pm-order="cancel">H\xE6tta vi\xF0</button>
          <p class="pm-status" data-pm-el="order-status" aria-live="polite"></p>
        </div>`:"";O=null,p.nav.classList.remove("is-dragging"),p.nav.classList.toggle("is-editing",a),p.nav.innerHTML=`${x}
      ${T?je(e,r):`<ol>${e.filter(f=>P.has(f)).map(f=>r(f,e.indexOf(f))).join("")}</ol>`}
      ${n.length?`<p class="pm-songs-sub">Utan lagalista</p><ul>${n.map(f=>r(f,null)).join("")}</ul>`:""}
      ${B}`}function yt(){let{listed:t}=vt(),e=t.indexOf(o.id);return e===-1?L&&u?[t[xt-1]||null,t[xt]||null]:[null,null]:(xt=e,[t[e-1]||null,t[e+1]||null])}function it(){let[t,e]=yt(),[n,a]=p.step.querySelectorAll("[data-pm-step]"),r=u||s;n.hidden=!r||!t,a.hidden=!r||!e,n.dataset.pmTarget=t||"",a.dataset.pmTarget=e||"",n.textContent=t?`\u2190 ${C(t)}`:"",a.textContent=e?`N\xE6st: ${C(e)} \u2192`:""}let kt=["kynning","notur","lengd"],Q=t=>p.per.querySelector(`[data-pm-field="${t}"]`);function ot(t=o.id){return u?.rows.get(t)||null}function qt(){let t=ot();return t?kt.filter(e=>Q(e).value!==(t[e]||"")):[]}function st(t){let e=ot();if(p.per.hidden=!e||u.stale,p.per.hidden)return;let n=F.get(o.id)||e;kt.forEach(a=>{Q(a).value!==(n[a]||"")&&(Q(a).value=n[a]||"")}),p.introHint.textContent=e.kynning.trim()?"":"(engin enn)",X(t)}function X(t){let e=ot(),n=qt();n.length?F.set(o.id,Object.fromEntries(kt.map(a=>[a,Q(a).value]))):F.delete(o.id),p.save.disabled=!n.length,p.status.classList.toggle("is-warning",!!t||n.length>0),p.status.textContent=t||(n.length?"\xD3vista\xF0ar breytingar":e.breytt&&e.breyttAf?`S\xED\xF0ast vista\xF0 ${Ht(e.breytt)} af ${e.breyttAf}`:"")}function pt(){let t=o;$(),it(),st(),p.title.textContent=C(t.id),p.meta.hidden=!t.band&&!t.tuning,p.meta.innerHTML=[h(t.band||""),t.tuning?`<b>${h(t.tuning)}</b>`:""].filter(Boolean).join(" \xB7 "),p.notes.hidden=!t.notes,p.notes.replaceChildren(...t.notes?[t.notes.cloneNode(!0)]:[]),p.play.disabled=!t.stems.length,p.note.hidden=!!t.stems.length,p.note.textContent=t.missing?"Ekki komi\xF0 \xED mixerinn: bara kynning og n\xF3tur.":"Engin stem fyrir \xFEetta lag \u2014 bara hlj\xF3mar og texti.",p.toolbar.hidden=!t.sections.length,U=-1,Dt(),wt(),Jt(),Gt(),d.setSpeed(Z().speed),$t(),lt(d.getTime(t.id)),L&&Tt()}function Dt(){let t=o,n=!!M(t)&&t.sections.some(a=>a.start!==null);p.structure.hidden=!t.sections.length,p.structure.innerHTML=t.sections.map((a,r)=>{let m=n&&a.start!==null?Math.max(1,Ce(t,r)-a.start):1,x=n&&a.start!==null?"button":"div";return`<${x} ${x==="button"?'type="button"':""} class="pm-seg" data-pm-seg="${r}"
          style="flex-grow:${m}"><span>${h(a.label||`Kafli ${r+1}`)}</span></${x}>`}).join("")}function wt(){Kt(p.sections,o,!0),g.querySelectorAll("[data-pm-view]").forEach(t=>{t.setAttribute("aria-pressed",t.dataset.pmView===ht?"true":"false")})}function Kt(t,e,n){let a=S.get(e.id)||0;t.dataset.view=ht,t.innerHTML="",e.sections.forEach((r,m)=>{let x=document.createElement("section");x.className="pm-section",x.dataset.pmSection=m;let T=n&&r.start!==null&&e.stems.length;if(x.innerHTML=`
        <${T?'button type="button"':"div"} class="pm-section-head" ${T?`data-pm-jump="${m}"`:""}>
          <span class="pm-label">${h(r.label||`Kafli ${m+1}`)}${r.repeat?` \xD7${r.repeat}`:""}</span>
          ${r.start!==null?`<span class="pm-start">${D(r.start)}</span>`:""}
        </${T?"button":"div"}>
        ${r.chords?`<div class="pm-chords">${h(nn(r.chords,a))}</div>`:""}`,r.lyrics){let B=document.createElement("div");B.className="pm-lyrics",B.append(...Array.from(r.lyrics.cloneNode(!0).childNodes)),x.appendChild(B)}t.appendChild(x)})}function Ft(t){let e=S.get(o.id)||0,n=an(o),a=e>0?`+${e}`:e<0?`${e}`:"";return n?`${Ae(n,e)}${a?` (${a})`:""}`:a||t}function Jt(){p.key.textContent=Ft("T\xF3nn")}function Gt(){let t=o,e=d.getSong(t.id);if(!t.stems.length){p.strips.innerHTML="",p.count.textContent="Engar r\xE1sir",p.reset.hidden=!0;return}p.reset.hidden=!1;let n=new Map;t.stems.forEach((a,r)=>{let m=Le(a);n.has(m)||n.set(m,[]),n.get(m).push({stem:a,track:e.tracks[r]})}),p.strips.innerHTML=De.filter(a=>n.has(a)).map(a=>`<div class="pm-group"><div class="pm-group-name">${a}</div>${n.get(a).map(({stem:r,track:m})=>`<div class="pm-strip" style="--pm-c:${en(r)}" data-pm-strip="${h(r.id)}">
              <span class="pm-strip-name">${h(tn(r.name))}</span>
              <button type="button" class="pm-ms" data-pm-mute aria-pressed="${m.muted}" aria-label="\xDEagga ${h(r.name)}">M</button>
              <button type="button" class="pm-ms" data-pm-solo aria-pressed="${m.soloed}" aria-label="S\xF3l\xF3 ${h(r.name)}">S</button>
              <input type="range" class="pm-vol" data-pm-vol min="0" max="1" step="0.01" value="${m.volume}" aria-label="Styrkur ${h(r.name)}">
              <input type="range" class="pm-pan" data-pm-pan min="-1" max="1" step="0.01" value="${m.pan}" aria-label="Pan ${h(r.name)}">
            </div>`).join("")}</div>`).join(""),Ut()}function Ut(){let t=d.getSong(o.id);if(!t)return;let e=t.tracks.some(a=>a.soloed),n=0;t.tracks.forEach(a=>{let r=p.strips.querySelector(`[data-pm-strip="${CSS.escape(a.id)}"]`),m=a.muted||e&&!a.soloed;m||(n+=1),r&&(r.classList.toggle("is-silent",m),r.querySelector("[data-pm-mute]").setAttribute("aria-pressed",a.muted),r.querySelector("[data-pm-solo]").setAttribute("aria-pressed",a.soloed))}),p.count.textContent=`${n} af ${t.tracks.length} r\xE1sum`}function lt(t){let e=M();p.time.textContent=`${D(t)} / ${D(e)}`,bt||(p.seek.value=e?Math.round(t/e*1e3):0),p.structure.style.setProperty("--pm-progress",e?`${t/e*100}%`:"0%");let n=-1;o.sections.forEach((a,r)=>{a.start!==null&&t>=a.start&&(n=r)}),n!==U&&(U=n,g.querySelectorAll("[data-pm-seg], [data-pm-section]").forEach(a=>{let r=Number(a.dataset.pmSeg??a.dataset.pmSection);a.classList.toggle("is-current",r===n)}))}function St(t){let e=i.find(r=>r.id===t);if(!e||e===o)return;let n=d.isPlaying(o.id);o=e;let a=new URL(location.href);a.hash=e.id,history.replaceState(history.state,"",a.href),e.stems.length?n?d.play(e.id):d.select(e.id):d.pause(),pt()}function Vt(){o.stems.length&&(d.isPlaying(o.id)?d.pause(o.id):d.play(o.id))}function _t(t){let e=o.sections[t]?.start;e!=null&&(d.isPlaying(o.id)?d.seek(e,o.id):(d.seek(e,o.id),d.play(o.id)))}function Z(t=o.id){return W.get(t)||{a:null,b:null,on:!1,speed:1}}function tt(t){let e={...Z(),...t};e.a===null&&e.b===null&&e.speed===1?W.delete(o.id):W.set(o.id,e);try{localStorage.setItem(Se,JSON.stringify(Object.fromEntries(W)))}catch{}$t()}function Yt(t){let e=Z(),n=d.getTime(o.id);if(t==="a"){let a=e.b!==null&&e.b-n>=Rt;tt({a:n,b:a?e.b:null,on:a&&e.on})}else if(t==="b"){let a=e.a??0;n-a>=Rt&&tt({a,b:n,on:!0})}else if(t==="on"){if(e.a===null||e.b===null)return;tt({on:!e.on}),!e.on&&(n<e.a||n>e.b)&&d.seek(e.a,o.id)}else tt({a:null,b:null,on:!1})}function Te(t){d.setSpeed(t),tt({speed:t})}function $t(){let t=Z(),e=t.a!==null&&t.b!==null;p.practice.hidden=!o.stems.length;let n=r=>p.practice.querySelector(`[data-pm-loop="${r}"]`);n("a").textContent=t.a===null?"A":`A ${D(t.a)}`,n("b").textContent=t.b===null?"B":`B ${D(t.b)}`,n("on").disabled=!e,n("on").setAttribute("aria-pressed",t.on),n("clear").hidden=t.a===null&&t.b===null,p.practice.querySelectorAll("[data-pm-speed]").forEach(r=>{r.setAttribute("aria-pressed",Number(r.dataset.pmSpeed)===t.speed)});let a=M();p.loopRange.hidden=!e||!a,e&&a&&(p.loopRange.classList.toggle("is-on",t.on),p.loopRange.style.setProperty("--pm-a",t.a/a),p.loopRange.style.setProperty("--pm-b",Math.min(1,t.b/a)))}let Et=null,mt=0;setInterval(()=>{let t=Z();if(!d.isPlaying(o.id)){Et=null;return}let e=d.getTime(o.id),n=M(),a=n?Math.min(t.b,n-.4):t.b,r=t.on&&Et===o&&mt<=a&&e>=a&&e-mt<1;Et=o,mt=e,r&&(mt=t.a,d.seek(t.a,o.id))},30);function Wt(t){let e=(((S.get(o.id)||0)+t+6)%12+12)%12-6;e?S.set(o.id,e):S.delete(o.id);try{localStorage.setItem(we,JSON.stringify(Object.fromEntries(S)))}catch{}wt(),Jt(),U=-1,lt(d.getTime(o.id))}function dt(t){let e=yt()[t<0?0:1];e&&St(e)}function Lt(t){let e=new Map(t.map(n=>[n.id,n]));F.forEach((n,a)=>{let r=u?.rows?.get(a);r&&e.set(a,r)}),t.forEach(n=>{if(P.has(n.id))return;let a={id:n.id,title:n.lag,stems:[],sections:[],missing:!0};i.push(a),P.set(n.id,a)}),u={...u,rows:e,order:t.filter(n=>n.rod!==null).map(n=>n.id)}}function ze(){try{let t=JSON.parse(localStorage.getItem(Pt)||"null");return t?.log&&t.nofn?t:null}catch{return null}}function Qt(t,e=u.names){try{localStorage.setItem(Pt,JSON.stringify({nofn:e,log:t,kl:Date.now()}))}catch{}}let Me={nokey:"\xDEetta er ekki t\xF3nleikar\xF6\xF0in: t\xE6ki\xF0 er ekki me\xF0 hlekk bandsins.",badkey:"Hlekkurinn gildir ekki, svo t\xF3nleikar\xF6\xF0in s\xE9st ekki. Biddu \xD3la um n\xFDjan.",loading:"S\xE6ki t\xF3nleikar\xF6\xF0ina \u2026",failed:"N\xE1\xF0i ekki \xED t\xF3nleikar\xF6\xF0ina. Reyni aftur sj\xE1lfkrafa."};function Xt(){let t=new Date(at),e=r=>String(r).padStart(2,"0"),n=`${e(t.getHours())}:${e(t.getMinutes())}`,a=t.toDateString()===new Date().toDateString()?`kl. ${n}`:Ht(`${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())} ${n}`);return R?`${R} \xDEetta er r\xF6\xF0in fr\xE1 ${a}.`:u.stale?"S\xE6ki n\xFDjustu r\xF6\xF0ina \u2026":`R\xF6\xF0in s\xF3tt ${a}`}function Zt(){let t=g.querySelector('[data-pm-el="synced"]');t&&(t.textContent=Xt(),t.classList.toggle("is-warning",!!R))}async function te(){if(s)return;if(K=he().key,!K){z="nokey",$(),L&&jt();return}let t=(n,a)=>{let r=o;u={...u,key:K,names:n.nofn,stale:a},rt=JSON.stringify(n),Lt(n.log),!location.hash&&u.order.length&&!d.isPlaying(o.id)&&(o=P.get(u.order[0])),o!==r?pt():ae()},e=ze();z="loading",e?(at=e.kl,t({log:e.log,nofn:e.nofn},!0)):$(),await ne(t)}let Ne=3e4,At=!1,ee=0;async function ne(t){if(!K||At||y||document.visibilityState!=="visible")return;At=!0,ee=Date.now();let e=V,n;try{let a=await Promise.race([ft(K,{action:"lagalisti"}),new Promise((m,x)=>{n=setTimeout(()=>x(new Error("Ekkert svar.")),2e4)})]);if(!a.ok)throw new Error(a.villa);if(e!==V||y)return;at=Date.now(),R="",Qt(a.log,a.nofn);let r={log:a.log,nofn:a.nofn};t?t(r,!1):(!u||u.stale||JSON.stringify(r)!==rt)&&(u={...u,key:K,names:a.nofn,stale:!1},rt=JSON.stringify(r),Lt(a.log),ae()),Zt()}catch(a){if(a.badKey){if(K="",t||!u){u=null,z="badkey";try{localStorage.removeItem(Pt)}catch{}(!P.get(o.id)||o.missing)&&(o=i[0]),pt();return}R="Hlekkurinn gildir ekki lengur."}else R="N\xE6 ekki sambandi.";u?Zt():(z="failed",$())}finally{clearTimeout(n),At=!1}}function ae(){$(),it(),st(),p.title.textContent=C(o.id),L&&jt()}function ct(){Date.now()-ee>3e3&&ne()}document.addEventListener("visibilitychange",ct),["pageshow","focus","online"].forEach(t=>window.addEventListener(t,ct)),setInterval(ct,Ne),p.nav.addEventListener("submit",t=>{if(t.preventDefault(),be(t.target.querySelector("input").value)){te();return}let e=p.nav.querySelector('[data-pm-el="link-status"]');e&&(e.textContent="\xDEetta er ekki hlekkur bandsins. Hann endar \xE1 ?k= og l\xF6ngum k\xF3\xF0a.")});async function Oe(){let t=ot(),e=qt();if(!t||!e.length)return;if(!q.get()){X("Veldu fyrst hver \xFE\xFA ert, efst \xED lagalistanum.");return}let n=o.id,a=Object.fromEntries(e.map(r=>[r,Q(r).value]));p.save.disabled=!0,p.status.textContent="Vista \u2026",V+=1;try{let r=await ft(u.key,{action:"lagVista",id:n,hver:q.get(),breytt:t.breytt,reitir:a});if(r.arekstur){u.rows.set(n,r.lag),o.id===n&&X(r.villa);return}if(!r.ok)throw new Error(r.villa);u.rows.set(n,r.lag),F.delete(n),V+=1,o.id===n&&st(),$()}catch(r){o.id===n&&X(`T\xF3kst ekki a\xF0 vista. ${r.message}`)}}function et(t){let e=g.querySelector('[data-pm-el="order-status"]');e&&(e.textContent=t)}async function He(){if(!q.get()){et("Veldu fyrst hver \xFE\xFA ert.");return}let t=u.order,e=y;if(e.join(`
`)===t.join(`
`)){y=null,$();return}et("Vista \u2026"),V+=1;try{let n=await ft(u.key,{action:"rodVista",hver:q.get(),adur:t,rod:e.map(a=>({id:a,lag:C(a)}))});if(!n.ok&&!n.arekstur)throw new Error(n.villa);V+=1,at=Date.now(),R="",rt=JSON.stringify({log:n.log,nofn:u.names}),Lt(n.log),y=n.arekstur?[...u.order]:null,Qt(n.log),$(n.arekstur?"":"R\xF6\xF0in er vistu\xF0."),it(),F.has(o.id)||st(),n.arekstur&&et(n.villa)}catch(n){et(`T\xF3kst ekki a\xF0 vista. ${n.message}`)}}g.addEventListener("click",t=>{let e=t.target.closest("button");if(!e||!g.contains(e))return;let n=e.dataset;if(n.pmPick)St(n.pmPick);else if(n.pmTarget)St(n.pmTarget);else if(n.pmEl==="stage-open")oe(!0);else if(n.pmOrder==="edit")y=[...u.order],$();else if(n.pmOrder==="cancel")y=null,$(),it(),ct();else if(n.pmOrder==="save")He();else if(n.pmMove){let a=y.indexOf(n.pmMove),r=a+Number(n.pmBy);a!==-1&&r>=0&&r<y.length&&([y[a],y[r]]=[y[r],y[a]],$(),g.querySelector(`[data-pm-move="${CSS.escape(n.pmMove)}"][data-pm-by="${n.pmBy}"]:not(:disabled)`)?.focus())}else if(n.pmRemove)y=y.filter(a=>a!==n.pmRemove),$();else if(n.pmAdd)y=[...y,n.pmAdd],$();else if(n.pmEl==="play")Vt();else if(n.pmSeg!==void 0)_t(Number(n.pmSeg));else if(n.pmJump!==void 0)_t(Number(n.pmJump));else if(n.pmView)ht=n.pmView,wt(),U=-1,lt(d.getTime(o.id));else if(n.pmLoop)Yt(n.pmLoop);else if(n.pmSpeed)Te(Number(n.pmSpeed));else if(n.pmTranspose)Wt(Number(n.pmTranspose));else if(n.pmEl==="reset")d.resetMix(o.id),Gt();else if(n.pmMute!==void 0||n.pmSolo!==void 0){let a=e.closest("[data-pm-strip]").dataset.pmStrip,r=d.getSong(o.id).tracks.find(x=>x.id===a),m=n.pmMute!==void 0?"muted":"soloed";d.setTrack(o.id,a,{[m]:!r[m]}),Ut()}});function re(t){let{li:e,ph:n,offset:a}=O,r=p.nav,m=r.getBoundingClientRect(),x=r.querySelector(".pm-order-foot").getBoundingClientRect(),T=Math.max(m.top,0),B=Math.min(m.bottom,x.top,innerHeight);t<T+32?r.scrollTop-=12:t>B-24&&(r.scrollTop+=12);let f=B-m.top+r.scrollTop-e.offsetHeight;e.style.top=`${Math.min(f,t-m.top+r.scrollTop-a)}px`;let I=r.querySelector("ol"),j=[...r.querySelectorAll("ol > li, .pm-songs-sub, ul > li")].filter(G=>G!==e&&G!==n).find(G=>{let de=G.getBoundingClientRect();return t<de.top+de.height/2});j?j.matches(".pm-songs-sub")?I.append(n):j.previousElementSibling!==n&&j.before(n):(r.querySelector("ul")||I).append(n)}p.nav.addEventListener("pointerdown",t=>{let e=t.target.closest("[data-pm-grip]");if(!e||!y||O||t.button!==0)return;t.preventDefault();let n=e.closest("li"),a=n.getBoundingClientRect(),r=document.createElement("li");r.className="pm-drop",r.style.height=`${a.height}px`,n.after(r),O={li:n,ph:r,id:e.dataset.pmGrip,offset:t.clientY-a.top,pointer:t.pointerId},e.setPointerCapture(t.pointerId),n.classList.add("is-dragging"),p.nav.classList.add("is-dragging"),re(t.clientY)}),p.nav.addEventListener("pointermove",t=>{O&&t.pointerId===O.pointer&&re(t.clientY)});function ie(t){if(!O||t.pointerId!==O.pointer)return;let{li:e,ph:n,id:a}=O;t.type==="pointerup"&&p.nav.contains(n)&&(y=[...p.nav.querySelectorAll("ol > li")].filter(m=>m!==e).map(m=>m===n?a:m.querySelector("[data-pm-grip]")?.dataset.pmGrip).filter(Boolean).concat(y.filter(m=>!P.has(m)))),$()}p.nav.addEventListener("pointerup",ie),p.nav.addEventListener("pointercancel",ie);let Ct="pm-svidshamur",E=document.createElement("div");E.className="pm-stage",E.hidden=!0,E.setAttribute("role","dialog"),E.setAttribute("aria-label","Svi\xF0shamur"),E.innerHTML=`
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
    </div>`,document.body.appendChild(E);let w=Object.fromEntries([...E.querySelectorAll("[data-pm-st]")].map(t=>[t.dataset.pmSt.replace(/-(\w)/g,(e,n)=>n.toUpperCase()),t]));function jt(){let{listed:t}=vt(),e=t.indexOf(o.id),[n,a]=yt();w.pos.textContent=e===-1?"\u2013":`${String(e+1).padStart(2,"0")} / ${t.length}`;let r=!u&&!s&&z!=="loading";w.pos.classList.toggle("is-warning",r),r&&(w.pos.textContent+=" \xB7 ekki t\xF3nleikar\xF6\xF0in"),w.title.textContent=C(o.id),w.tuning.textContent=o.tuning||"",w.tuning.hidden=!o.tuning,w.key.textContent=Ft("\xB10"),w.next.textContent=a?`N\xE6st: ${C(a)}`:e===t.length-1?"S\xED\xF0asta lag":"",w.prev.hidden=!n,w.nextEdge.hidden=!a}function Tt(){if(jt(),Kt(w.body,o,!1),o.sections.length)ut();else if(o.notes){let t=o.notes.cloneNode(!0);t.classList.add("pm-stage-notes"),w.body.replaceChildren(t),ut()}else w.body.innerHTML='<p class="pm-stage-empty">Engir hlj\xF3mar e\xF0a texti komnir fyrir \xFEetta lag.</p>',w.body.style.columnCount=1,w.body.style.fontSize="24px"}function ut(){let t=w.body,e=()=>t.scrollHeight<=t.clientHeight+1&&t.scrollWidth<=t.clientWidth+1,n=t.clientWidth>t.clientHeight*1.1?[1,2,3]:[1,2],a={size:12,cols:1};n.forEach(r=>{t.style.columnCount=r;let m=12,x=64;for(;x-m>.5;){let T=(m+x)/2;t.style.fontSize=`${T}px`,e()?m=T:x=T}m>a.size*1.08&&(a={size:m,cols:r})}),t.style.columnCount=a.cols,t.style.fontSize=`${Math.floor(a.size)}px`,t.scrollTop=0,t.scrollLeft=0}let H=null,gt=!1;function zt(t){H&&(gt=!1),w.awake.hidden=!t||!!H||gt,w.awake.textContent=navigator.wakeLock?"Skj\xE1rinn getur slokkna\xF0. Snertu skj\xE1inn til a\xF0 halda honum vakandi.":"\xDEetta t\xE6ki getur ekki haldi\xF0 skj\xE1num vakandi. Stilltu Auto-Lock \xE1 Never."}async function _(){if(!(!L||H||document.visibilityState!=="visible")){if(!navigator.wakeLock){zt(!0);return}try{let t=await navigator.wakeLock.request("screen");if(H||!L){t.release().catch(()=>{});return}H=t,t.addEventListener("release",()=>{H===t&&(H=null,_())}),zt(!1)}catch{zt(!0)}}}["visibilitychange","fullscreenchange","webkitfullscreenchange"].forEach(t=>{document.addEventListener(t,_)}),["pointerup","touchend","click"].forEach(t=>E.addEventListener(t,_)),setInterval(_,15e3);function oe(t){L=!0;try{localStorage.setItem(Ct,"1")}catch{}if(E.hidden=!1,document.documentElement.classList.add("pm-stage-on"),_(),t){let e=document.documentElement;try{(e.requestFullscreen||e.webkitRequestFullscreen)?.call(e)?.catch?.(()=>{})}catch{}}pe(),Tt(),document.fonts?.ready.then(()=>L&&(o.sections.length||o.notes)&&ut())}function se(){L=!1;try{localStorage.removeItem(Ct)}catch{}E.hidden=!0,document.documentElement.classList.remove("pm-stage-on");let t=H;H=null,t?.release().catch(()=>{}),w.awake.hidden=!0,gt=!1;try{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.webkitFullscreenElement&&document.webkitExitFullscreen()}catch{}history.state?.pmStage&&history.back()}function pe(){if(history.state?.pmStage)return;let t=new URL(location.href);t.hash=o.id,history.pushState({...history.state,pmStage:!0},"",t.href)}window.addEventListener("popstate",()=>{if(L)pe();else if(location.hash!==`#${o.id}`){let t=new URL(location.href);t.hash=o.id,history.replaceState(history.state,"",t.href)}});let Mt=!1;window.addEventListener("resize",()=>{!L||Mt||(Mt=!0,requestAnimationFrame(()=>{Mt=!1,L&&(o.sections.length||o.notes)&&ut()}))});let J=null,le=0;E.addEventListener("pointerdown",t=>{J={x:t.clientX,y:t.clientY,id:t.pointerId}}),E.addEventListener("pointerup",t=>{if(!J||t.pointerId!==J.id)return;let e=t.clientX-J.x,n=t.clientY-J.y;J=null,Math.abs(e)>60&&Math.abs(e)>2*Math.abs(n)&&(le=performance.now(),dt(e<0?1:-1))}),E.addEventListener("pointercancel",()=>{J=null}),E.addEventListener("click",t=>{if(performance.now()-le<500)return;let e=t.target.closest("button");e&&(e.dataset.pmSt==="close"?se():e.dataset.pmSt==="awake"?(gt=!0,e.hidden=!0):e.dataset.pmStStep?dt(Number(e.dataset.pmStStep)):e.dataset.pmStTr&&(Wt(Number(e.dataset.pmStTr)),Tt()))}),p.per.addEventListener("submit",t=>{t.preventDefault(),Oe()}),g.addEventListener("change",t=>{t.target.matches("[data-pm-who]")&&(q.set(t.target.value),g.querySelectorAll("[data-pm-who]").forEach(e=>{e.value=t.target.value}),et(""))}),window.addEventListener("beforeunload",t=>{F.size&&(t.preventDefault(),t.returnValue="")}),g.addEventListener("input",t=>{if(t.target.closest("[data-pm-field]")){X();return}let e=t.target.closest("[data-pm-strip]");if(e){let n=t.target.matches("[data-pm-vol]")?"volume":"pan";d.setTrack(o.id,e.dataset.pmStrip,{[n]:parseFloat(t.target.value)})}else t.target===p.seek&&(bt=!0,p.time.textContent=`${D(p.seek.value/1e3*M())} / ${D(M())}`)}),p.seek.addEventListener("change",()=>{bt=!1;let t=M();t&&d.seek(p.seek.value/1e3*t,o.id)});let me={ArrowLeft:-1,ArrowUp:-1,PageUp:-1,ArrowRight:1,ArrowDown:1,PageDown:1};document.addEventListener("keydown",t=>{if(!(t.repeat||t.altKey||t.ctrlKey||t.metaKey)){if(L){_(),me[t.key]?(t.preventDefault(),dt(me[t.key])):t.key==="Escape"?se():t.code==="Space"&&t.preventDefault();return}if(t.code==="Space"){if(t.target.closest?.("textarea, select, [contenteditable], input:not([type=range])"))return;t.preventDefault(),Vt()}else if(["a","b","l"].includes(t.key.toLowerCase())&&o.stems.length){if(t.target.closest?.("textarea, select, [contenteditable], input:not([type=range])"))return;Yt({a:"a",b:"b",l:"on"}[t.key.toLowerCase()])}else if((t.key==="ArrowLeft"||t.key==="ArrowRight")&&(u||s)&&!y){if(t.target.closest?.("textarea, select, input, [contenteditable]"))return;t.preventDefault(),dt(t.key==="ArrowLeft"?-1:1)}}}),d.on("state",({songId:t,state:e})=>{t===o.id&&(p.play.dataset.state=e,p.play.setAttribute("aria-label",e==="playing"?"Gera hl\xE9":"Spila"))}),d.on("time",({songId:t,time:e})=>{t===o.id&&(p.structure.dataset.duration!==String(M())&&(p.structure.dataset.duration=String(M()),Dt(),$t(),U=-1),lt(e))}),pt(),te();try{localStorage.getItem(Ct)&&oe(!1)}catch{}console.log(`permixer: ${i.length} l\xF6g`)}export{rn as default};
//# sourceMappingURL=permixer.js.map
