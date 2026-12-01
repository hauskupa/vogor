import{a as Ht}from"./chunk-IQVD34ZK.js";import"./chunk-FW4363Y4.js";function dt(o){try{return localStorage.getItem(o)||""}catch{return""}}function Q(o,i){try{i?localStorage.setItem(o,i):localStorage.removeItem(o)}catch{}}function qt(o,i){let p=new URL(location.href),d=(p.searchParams.get(o)||"").trim();if(!d)return{lykill:dt(i),nyr:!1};Q(i,d),p.searchParams.delete(o);try{history.replaceState(history.state,"",p.href)}catch{}return{lykill:d,nyr:!0}}var Xt="Ekkert samband.";function Pt(o,i){return fetch(o,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(i)}).then(p=>p.json().catch(()=>{throw new Error("Bakendinn svara\xF0i ekki eins og hann \xE1 a\xF0 gera.")}),()=>{throw new Error(Xt)})}var Zt="https://script.google.com/macros/s/AKfycbzQ-oaSyVQpcWQO2UkB0BkZToo-RlIdZR2Ap3iYBsb7BnAH4wkpNlWotDb_b9rdFHnG/exec",Bt="per-yfirlestur-lykill",Rt="per-yfirlestur-hver";function It(){let{lykill:o,nyr:i}=qt("k",Bt);return{key:o,fresh:i}}var O={get:()=>dt(Rt),set:o=>Q(Rt,o)};async function X(o,i){let p=await Pt(Zt,{...i,k:o});if(p.rangurLykill){Q(Bt,"");let d=new Error("Hlekkurinn gildir ekki.");throw d.badKey=!0,d}return p}function Kt(o){let i=/^(\d{1,2}):(\d\d)$/.exec((o||"").trim());return i?Number(i[1])*60+Number(i[2]):null}var te=["jan","feb","mar","apr","ma\xED","j\xFAn","j\xFAl","\xE1g\xFA","sep","okt","n\xF3v","des"];function ct(o){let i=/^(\d{4})-(\d\d)-(\d\d) (\d\d:\d\d)/.exec(o||"");return i?`${Number(i[3])}. ${te[Number(i[2])-1]} kl. ${i[4]}`:""}var Dt=`/* \xC6fingas\xED\xF0an (permixer.js). Sprauta\xF0 inn \xFAr JS, allt undir .pm */

.pm {
  --pm-bg: #111;
  --pm-fg: #ececec;
  --pm-muted: #8c8c8c;
  --pm-line: #2a2a2a;
  --pm-accent: #f2a33a;
  --pm-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  display: grid;
  grid-template-columns: 240px minmax(0, 1fr) 320px;
  gap: 48px;
  /* Fyllir gluggann; Webflow-umgj\xF6r\xF0in m\xE1 ekki takmarka breiddina heldur */
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 40px 32px 80px;
  background: var(--pm-bg);
  color: var(--pm-fg);
  font-size: 16px;
  line-height: 1.5;
  box-sizing: border-box;
}

.pm *,
.pm *::before,
.pm *::after {
  box-sizing: inherit;
}

.pm button {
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
  padding: 6px 0;
  text-align: left;
  font-size: 14px;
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
  font-size: 12px;
  padding-top: 2px;
  flex: none;
}

/* T\xF3nleikar\xF6\xF0in (me\xF0 lykli) */
.pm-songs-head {
  display: grid;
  gap: 8px;
  padding-bottom: 12px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--pm-line);
  font-size: 13px;
  color: var(--pm-muted);
}

.pm-total {
  font-family: var(--pm-mono);
  color: var(--pm-fg);
}

.pm-total small {
  color: var(--pm-muted);
  font-size: 11px;
}

.pm-who select,
.pm-per textarea,
.pm-per input {
  font: inherit;
  color: var(--pm-fg);
  background: #1b1b1b;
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
  margin: 20px 0 4px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--pm-muted);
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
  width: 26px;
  height: 26px;
  border: 1px solid var(--pm-line) !important;
  border-radius: 4px;
  font-size: 13px;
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
  background: #1f1f1f;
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
  font-size: 13px;
}

.pm-order-foot .pm-status:empty {
  display: none;
}

.pm-save {
  padding: 6px 14px !important;
  border-radius: 4px;
  background: var(--pm-accent) !important;
  color: var(--pm-bg) !important;
  font-weight: 600;
}

.pm-status {
  margin: 0;
  width: 100%;
  font-size: 13px;
  color: var(--pm-muted);
}

.pm-status.is-warning {
  color: var(--pm-accent);
}

/* Fyrra og n\xE6sta lag */
.pm-step {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
  font-size: 13px;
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
  padding: 3px 10px !important;
  border: 1px solid var(--pm-line) !important;
  border-radius: 4px;
  color: var(--pm-fg) !important;
}

.pm-stage-open:hover {
  border-color: var(--pm-accent) !important;
}

/* Kynning og n\xF3tur */
.pm-per {
  display: grid;
  gap: 14px;
  margin-top: 24px;
  padding: 16px;
  border: 1px solid var(--pm-line);
  border-radius: 6px;
}

.pm-intro summary {
  cursor: pointer;
  font-size: 12px;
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
  font-size: 12px;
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

/* Spilari */
.pm-title {
  margin: 0 0 20px;
  font-size: 32px;
  line-height: 1.15;
  font-weight: 700;
  color: var(--pm-fg);
}

.pm-transport {
  display: flex;
  align-items: center;
  gap: 16px;
}

.pm-play {
  width: 44px;
  height: 44px;
  flex: none;
  border-radius: 50%;
  border: 1px solid var(--pm-fg) !important;
  display: grid;
  place-items: center;
}

.pm-play svg {
  width: 18px;
  height: 18px;
  fill: currentColor;
}

.pm-play .pm-icon-pause,
.pm-play[data-state="playing"] .pm-icon-play {
  display: none;
}

.pm-play[data-state="playing"] .pm-icon-pause {
  display: block;
}

.pm-play[data-state="playing"] {
  background: var(--pm-fg);
  color: var(--pm-bg);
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
  font-size: 13px;
  color: var(--pm-muted);
  white-space: nowrap;
  min-width: 92px;
}

.pm-seek {
  flex: 1;
  min-width: 0;
}

.pm-note {
  margin: 16px 0 0;
  font-size: 14px;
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
  height: 3px;
  width: 2px;
  background: var(--pm-fg);
  pointer-events: none;
}

.pm-seg {
  flex: 1 1 0;
  min-width: 0;
  border-top: 3px solid var(--pm-line) !important;
  padding-top: 6px !important;
  text-align: left;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--pm-muted);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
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
  font-size: 13px;
}

.pm-views {
  display: flex;
  gap: 16px;
}

.pm-views button {
  color: var(--pm-muted);
}

.pm-views button[aria-pressed="true"] {
  color: var(--pm-fg);
  text-decoration: underline;
  text-underline-offset: 5px;
}

.pm-transpose {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--pm-mono);
}

.pm-transpose button {
  width: 28px;
  height: 28px;
  border: 1px solid var(--pm-line) !important;
  border-radius: 4px;
  font-size: 16px;
  line-height: 1;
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

.pm-label {
  font-size: 12px;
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
  font-size: 12px;
  color: var(--pm-muted);
}

.pm-chords {
  margin-top: 8px;
  font-family: var(--pm-mono);
  font-size: 16px;
  font-weight: 600;
  color: var(--pm-fg);
}

.pm-lyrics {
  margin-top: 12px;
  font-size: 18px;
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
  font-size: 13px;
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
}

.pm-mixer-head > *,
.pm-strip > * {
  min-width: 0;
}

.pm-mixer-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 13px;
  color: var(--pm-muted);
  padding-bottom: 12px;
  border-bottom: 1px solid var(--pm-line);
}

.pm-link {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.pm-group-name {
  margin: 20px 0 6px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--pm-muted);
}

.pm-strip {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  grid-template-areas:
    "name m s"
    "vol vol pan";
  gap: 6px 6px;
  align-items: center;
  padding: 8px 0;
}

.pm-strip.is-silent .pm-strip-name,
.pm-strip.is-silent .pm-vol {
  opacity: 0.4;
}

.pm-strip-name {
  grid-area: name;
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pm-ms {
  width: 26px;
  height: 26px;
  border: 1px solid var(--pm-line) !important;
  border-radius: 4px;
  font-family: var(--pm-mono);
  font-size: 11px;
  color: var(--pm-muted) !important;
}

.pm-ms[data-pm-mute] {
  grid-area: m;
}

.pm-ms[data-pm-solo] {
  grid-area: s;
}

.pm-ms[data-pm-mute][aria-pressed="true"] {
  background: var(--pm-fg);
  border-color: var(--pm-fg) !important;
  color: var(--pm-bg) !important;
}

.pm-ms[data-pm-solo][aria-pressed="true"] {
  background: var(--pm-accent);
  border-color: var(--pm-accent) !important;
  color: var(--pm-bg) !important;
}

.pm-vol {
  grid-area: vol;
  width: 100%;
}

.pm-pan {
  grid-area: pan;
  width: 56px;
}

.pm input.pm-vol,
.pm input.pm-pan {
  accent-color: #b5b5b5;
}

@media (max-width: 1100px) {
  .pm {
    grid-template-columns: 220px minmax(0, 1fr);
  }

  .pm-mixer {
    grid-column: 1 / -1;
    position: static;
    max-height: none;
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
  --pm-accent: #f2a33a;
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

.pm-stage-title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 24px;
  font-weight: 700;
  color: var(--pm-fg);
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
`;var Ft=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],Ut={Db:"C#",Eb:"D#",Gb:"F#",Ab:"G#",Bb:"A#"},ae=[["Taktur",/drum|kick|snare|perc|trommu|slagverk|bass/],["Kassag\xEDtarar",/acoustic|akust|kassa/],["Rafg\xEDtarar",/guit|gítar|gitar|gtr/],["Hlj\xF3mbor\xF0",/piano|píanó|keys|organ|orgel|synth|rhodes|hljómb/],["S\xF6ngur",/vocal|vox|voice|söng|rödd|kór|choir|backing/],["Bl\xE1stur",/trombone|trumpet|sax|horn|básún|trompet|brass|blást/],["Anna\xF0",/.*/]],ne=["Taktur","Rafg\xEDtarar","Kassag\xEDtarar","Hlj\xF3mbor\xF0","S\xF6ngur","Bl\xE1stur","Anna\xF0"],re=`<svg viewBox="0 0 10 16" aria-hidden="true">${[3,8,13].map(o=>`<circle cx="2.5" cy="${o}" r="1.5"/><circle cx="7.5" cy="${o}" r="1.5"/>`).join("")}</svg>`,ut="pm-lagalisti",Gt="pm-transpose",oe=[["both","B\xE6\xF0i"],["chords","Hlj\xF3mar"],["lyrics","Texti"]];function z(o){return(o||"").replace(/[​-‏﻿]/g,"").trim()}var se={\u00F0:"d",\u00FE:"th",\u00E6:"ae",\u00F6:"o"};function gt(o){return z(o).toLowerCase().replace(/[ðþæö]/g,i=>se[i]).normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}function ie(o){let i=[],p=/([^\s:,;][^:,;\n]*?)\s*:\s*(https?:\/\/[^\s,;]+)/g,d;for(;d=p.exec(o.getAttribute("data-pm-stems")||"");)i.push([z(d[1]),d[2]]);Array.from(o.attributes).forEach(x=>{let s=z(x.value);x.name.startsWith("data-stem-")&&/^https?:\/\//.test(s)&&i.push([x.name.slice(10),s])});let f=new Set;return i.map(([x,s],L)=>{let y=gt(x)||`stem-${L+1}`;for(;f.has(y);)y+="-2";return f.add(y),{id:y,name:x,url:s}})}function pe(o){let i=o.split(":").map(Number);return!i.length||i.some(p=>!Number.isFinite(p))?null:i.reduce((p,d)=>p*60+d,0)}function le(o){return z(o).split(/[\s,;]+/).filter(Boolean).map(pe)}function me(o){return Array.from(o.querySelectorAll("[data-chords]")).map(i=>{let p=i.parentElement,d=z(i.getAttribute("data-chords")||i.textContent),f=p.querySelector(".w-richtext"),x=!!z(f?.textContent);if(!d&&!x)return null;let s=z(p.querySelector(".kafli-repeat")?.lastElementChild?.textContent);return{label:z(p.querySelector("h1, h2, h3, h4")?.textContent),chords:d,repeat:/^\d+$/.test(s)?Number(s):null,lyrics:x?f:null,start:null}}).filter(Boolean)}function de(){return Array.from(document.querySelectorAll("[data-pm-song]")).map((o,i)=>{let p=o.closest(".w-dyn-item")||o.parentElement,d=z(o.getAttribute("data-pm-title"))||z(p.querySelector("h1, h2")?.textContent)||`Lag ${i+1}`,f=gt(o.getAttribute("data-pm-song"))||gt(d)||`lag-${i+1}`,x=me(p),s=le(o.getAttribute("data-pm-times"));return x.forEach((L,y)=>{L.start=s[y]??null}),{id:f,title:d,stems:ie(o),sections:x}})}function h(o){return String(o).replace(/[&<>"']/g,i=>`&#${i.charCodeAt(0)};`)}function K(o){if(!Number.isFinite(o))return"0:00";let i=Math.max(0,Math.floor(o));return`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}function ce(o){let i=o.replace(/([a-zA-Zþæöðáéíóúý])(\d+)$/,"$1 $2");return i.charAt(0).toUpperCase()+i.slice(1)}function ue(o){let i=o.name.toLowerCase();return ae.find(([,p])=>p.test(i))[0]}function Vt(o,i){return o.split("/").map((p,d)=>{let f=p.match(d?/^([A-Ga-g])([#b]?)(.*)$/:/^([A-G])([#b]?)(.*)$/);if(!f)return p;let x=f[1].toUpperCase(),s=Ut[x+f[2]]||x+f[2],L=Ft.indexOf(s);if(L<0)return p;let y=Ft[((L+i)%12+12)%12];return(x===f[1]?y:y.toLowerCase())+f[3]}).join("/")}function ge(o,i){return i?o.split(/(\s+|-+)/).map(p=>/^(\s+|-+)?$/.test(p)?p:Vt(p,i)).join(""):o}function fe(o){for(let i of o.sections){let p=i.chords.match(/[A-G][#b]?/);if(p)return Ut[p[0]]||p[0]}return null}function he(){let o=de();if(!o.length)return;if(!document.querySelector("style[data-pm-style]")){let t=document.createElement("style");t.setAttribute("data-pm-style",""),t.textContent=Dt,document.head.appendChild(t)}let i=document.querySelector("[data-pm-song]").closest(".w-dyn-list"),p=document.querySelector("[data-pm-app]");p||(p=document.createElement("div"),(i||document.body).before(p)),i&&(i.hidden=!0),p.classList.add("pm");let d=Ht();o.forEach(t=>{d.define({id:t.id,tracks:t.stems.map(({id:e,url:a})=>({id:e,url:a}))})});let f=new Map;try{Object.entries(JSON.parse(localStorage.getItem(Gt)||"{}")).forEach(([t,e])=>{Number.isInteger(e)&&e&&f.set(t,e)})}catch{}let x="both",s=o.find(t=>`#${t.id}`===location.hash)||o[0],L=!1,y=-1,H=new Map(o.map(t=>[t.id,t])),u=null,b=null,C=null,A=!1,B=new Map;p.innerHTML=`
    <nav class="pm-songs" aria-label="Lagalisti" data-pm-el="nav"></nav>
    <main class="pm-main">
      <div class="pm-step" data-pm-el="step">
        <button type="button" data-pm-step="-1"></button>
        <span class="pm-step-right">
          <button type="button" data-pm-step="1"></button>
          <button type="button" class="pm-stage-open" data-pm-el="stage-open">Svi\xF0shamur</button>
        </span>
      </div>
      <h1 class="pm-title" data-pm-el="title"></h1>
      <div class="pm-transport">
        <button type="button" class="pm-play" data-pm-el="play" aria-label="Spila">
          <svg viewBox="0 0 24 24" aria-hidden="true" class="pm-icon-play"><path d="M8 5v14l11-7z"/></svg>
          <svg viewBox="0 0 24 24" aria-hidden="true" class="pm-icon-pause"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>
        </button>
        <span class="pm-time" data-pm-el="time">0:00 / 0:00</span>
        <input type="range" class="pm-seek" data-pm-el="seek" min="0" max="1000" value="0" aria-label="Sta\xF0setning \xED laginu">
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
      <div class="pm-structure" data-pm-el="structure"></div>
      <div class="pm-toolbar" data-pm-el="toolbar">
        <div class="pm-views" role="group" aria-label="S\xFDn">${oe.map(([t,e])=>`<button type="button" data-pm-view="${t}">${e}</button>`).join("")}</div>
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
      <div data-pm-el="strips"></div>
    </aside>`;let v=t=>p.querySelector(`[data-pm-el="${t}"]`),l={nav:v("nav"),step:v("step"),per:v("per"),introBox:v("intro-box"),introHint:v("intro-hint"),save:v("save"),status:v("status"),toolbar:v("toolbar"),title:v("title"),play:v("play"),time:v("time"),seek:v("seek"),note:v("note"),structure:v("structure"),key:v("key"),sections:v("sections"),count:v("count"),reset:v("reset"),strips:v("strips")};function j(t=s){return d.getSong(t.id)?.duration||0}function Jt(t,e){let a=t.sections.slice(e+1).find(n=>n.start!==null);return a?a.start:j(t)}function $(t){return u?.rows.get(t)?.lag||H.get(t)?.title||t}function Z(){if(!u)return{listed:o.map(e=>e.id),other:[]};let t=b||u.order;return{listed:t,other:o.map(e=>e.id).filter(e=>!t.includes(e))}}function E(t){let{listed:e,other:a}=Z(),n=!!b,r=(c,P)=>{let M=e.indexOf(c),N=n?M===-1?`<span class="pm-order"><button type="button" data-pm-add="${h(c)}" aria-label="Setja ${h($(c))} \xE1 listann">+</button></span>`:`<span class="pm-order">
              <button type="button" data-pm-move="${h(c)}" data-pm-by="-1" ${M===0?"disabled":""} aria-label="F\xE6ra ${h($(c))} upp">\u2191</button>
              <button type="button" data-pm-move="${h(c)}" data-pm-by="1" ${M===e.length-1?"disabled":""} aria-label="F\xE6ra ${h($(c))} ni\xF0ur">\u2193</button>
              <button type="button" data-pm-remove="${h(c)}" aria-label="Taka ${h($(c))} af listanum">\xD7</button>
            </span>`:"";return`<li>${n?`<span class="pm-grip" data-pm-grip="${h(c)}" title="Draga til" aria-hidden="true">${re}</span>`:""}<button type="button" data-pm-pick="${h(c)}" aria-current="${c===s.id}">
          <span class="pm-num">${P===null?"\u2013":String(P+1).padStart(2,"0")}</span>
          <span>${h($(c))}</span></button>${N}</li>`},m=()=>`<label class="pm-who">\xC9g er <select data-pm-who>
            <option value="">veldu</option>
            ${u.names.map(c=>`<option ${c===O.get()?"selected":""}>${h(c)}</option>`).join("")}
          </select></label>`,g="";if(u){let c=e.map(N=>Kt(u.rows.get(N)?.lengd)),P=c.filter(N=>N===null).length,M=c.reduce((N,R)=>N+(R||0),0);g=`<div class="pm-songs-head">
          <span class="pm-total">${e.length} l\xF6g \xB7 ${K(M)}${P?` <small>(${P} \xE1n lengdar)</small>`:""}</span>
          ${m()}
          ${n||u.stale?"":'<button type="button" class="pm-link" data-pm-order="edit">Breyta r\xF6\xF0</button>'}
          ${t?`<p class="pm-status">${h(t)}</p>`:""}
        </div>`}let S=n?`<div class="pm-order-foot">
          ${O.get()?"":m()}
          <button type="button" class="pm-save" data-pm-order="save">Vista r\xF6\xF0</button>
          <button type="button" class="pm-link" data-pm-order="cancel">H\xE6tta vi\xF0</button>
          <p class="pm-status" data-pm-el="order-status" aria-live="polite"></p>
        </div>`:"";C=null,l.nav.classList.remove("is-dragging"),l.nav.classList.toggle("is-editing",n),l.nav.innerHTML=`${g}
      <ol>${e.filter(c=>H.has(c)).map(c=>r(c,e.indexOf(c))).join("")}</ol>
      ${a.length?`<p class="pm-songs-sub">Utan lagalista</p><ul>${a.map(c=>r(c,null)).join("")}</ul>`:""}
      ${S}`}function tt(){let{listed:t}=Z(),e=t.indexOf(s.id);return e===-1?[null,null]:[t[e-1]||null,t[e+1]||null]}function et(){let[t,e]=tt(),[a,n]=l.step.querySelectorAll("[data-pm-step]");a.hidden=!u||!t,n.hidden=!u||!e,a.dataset.pmTarget=t||"",n.dataset.pmTarget=e||"",a.textContent=t?`\u2190 ${$(t)}`:"",n.textContent=e?`N\xE6st: ${$(e)} \u2192`:""}let at=["kynning","notur","lengd"],G=t=>l.per.querySelector(`[data-pm-field="${t}"]`);function U(t=s.id){return u?.rows.get(t)||null}function ft(){let t=U();return t?at.filter(e=>G(e).value!==(t[e]||"")):[]}function nt(t){let e=U();if(l.per.hidden=!e||u.stale,l.per.hidden)return;let a=B.get(s.id)||e;at.forEach(n=>{G(n).value=a[n]||""}),l.introHint.textContent=e.kynning.trim()?"":"(engin enn)",D(t)}function D(t){let e=U(),a=ft();a.length?B.set(s.id,Object.fromEntries(at.map(n=>[n,G(n).value]))):B.delete(s.id),l.save.disabled=!a.length,l.status.classList.toggle("is-warning",!!t||a.length>0),l.status.textContent=t||(a.length?"\xD3vista\xF0ar breytingar":e.breytt&&e.breyttAf?`S\xED\xF0ast vista\xF0 ${ct(e.breytt)} af ${e.breyttAf}`:"")}function V(){let t=s;E(),et(),nt(),l.title.textContent=$(t.id),l.play.disabled=!t.stems.length,l.note.hidden=!!t.stems.length,l.note.textContent=t.missing?"Ekki komi\xF0 \xED mixerinn: bara kynning og n\xF3tur.":"Engin stem fyrir \xFEetta lag \u2014 bara hlj\xF3mar og texti.",l.toolbar.hidden=!t.sections.length,y=-1,ht(),rt(),vt(),yt(),J(d.getTime(t.id)),A&&it()}function ht(){let t=s,a=!!j(t)&&t.sections.some(n=>n.start!==null);l.structure.hidden=!t.sections.length,l.structure.innerHTML=t.sections.map((n,r)=>{let m=a&&n.start!==null?Math.max(1,Jt(t,r)-n.start):1,g=a&&n.start!==null?"button":"div";return`<${g} ${g==="button"?'type="button"':""} class="pm-seg" data-pm-seg="${r}"
          style="flex-grow:${m}"><span>${h(n.label||`Kafli ${r+1}`)}</span></${g}>`}).join("")}function rt(){bt(l.sections,s,!0),p.querySelectorAll("[data-pm-view]").forEach(t=>{t.setAttribute("aria-pressed",t.dataset.pmView===x?"true":"false")})}function bt(t,e,a){let n=f.get(e.id)||0;t.dataset.view=x,t.innerHTML="",e.sections.forEach((r,m)=>{let g=document.createElement("section");g.className="pm-section",g.dataset.pmSection=m;let S=a&&r.start!==null&&e.stems.length;if(g.innerHTML=`
        <${S?'button type="button"':"div"} class="pm-section-head" ${S?`data-pm-jump="${m}"`:""}>
          <span class="pm-label">${h(r.label||`Kafli ${m+1}`)}${r.repeat?` \xD7${r.repeat}`:""}</span>
          ${r.start!==null?`<span class="pm-start">${K(r.start)}</span>`:""}
        </${S?"button":"div"}>
        ${r.chords?`<div class="pm-chords">${h(ge(r.chords,n))}</div>`:""}`,r.lyrics){let c=document.createElement("div");c.className="pm-lyrics",c.append(...Array.from(r.lyrics.cloneNode(!0).childNodes)),g.appendChild(c)}t.appendChild(g)})}function xt(t){let e=f.get(s.id)||0,a=fe(s),n=e>0?`+${e}`:e<0?`${e}`:"";return a?`${Vt(a,e)}${n?` (${n})`:""}`:n||t}function vt(){l.key.textContent=xt("T\xF3nn")}function yt(){let t=s,e=d.getSong(t.id);if(!t.stems.length){l.strips.innerHTML="",l.count.textContent="Engar r\xE1sir",l.reset.hidden=!0;return}l.reset.hidden=!1;let a=new Map;t.stems.forEach((n,r)=>{let m=ue(n);a.has(m)||a.set(m,[]),a.get(m).push({stem:n,track:e.tracks[r]})}),l.strips.innerHTML=ne.filter(n=>a.has(n)).map(n=>`<div class="pm-group"><div class="pm-group-name">${n}</div>${a.get(n).map(({stem:r,track:m})=>`<div class="pm-strip" data-pm-strip="${h(r.id)}">
              <span class="pm-strip-name">${h(ce(r.name))}</span>
              <button type="button" class="pm-ms" data-pm-mute aria-pressed="${m.muted}" aria-label="\xDEagga ${h(r.name)}">M</button>
              <button type="button" class="pm-ms" data-pm-solo aria-pressed="${m.soloed}" aria-label="S\xF3l\xF3 ${h(r.name)}">S</button>
              <input type="range" class="pm-vol" data-pm-vol min="0" max="1" step="0.01" value="${m.volume}" aria-label="Styrkur ${h(r.name)}">
              <input type="range" class="pm-pan" data-pm-pan min="-1" max="1" step="0.01" value="${m.pan}" aria-label="Pan ${h(r.name)}">
            </div>`).join("")}</div>`).join(""),kt()}function kt(){let t=d.getSong(s.id);if(!t)return;let e=t.tracks.some(n=>n.soloed),a=0;t.tracks.forEach(n=>{let r=l.strips.querySelector(`[data-pm-strip="${CSS.escape(n.id)}"]`),m=n.muted||e&&!n.soloed;m||(a+=1),r&&(r.classList.toggle("is-silent",m),r.querySelector("[data-pm-mute]").setAttribute("aria-pressed",n.muted),r.querySelector("[data-pm-solo]").setAttribute("aria-pressed",n.soloed))}),l.count.textContent=`${a} af ${t.tracks.length} r\xE1sum`}function J(t){let e=j();l.time.textContent=`${K(t)} / ${K(e)}`,L||(l.seek.value=e?Math.round(t/e*1e3):0),l.structure.style.setProperty("--pm-progress",e?`${t/e*100}%`:"0%");let a=-1;s.sections.forEach((n,r)=>{n.start!==null&&t>=n.start&&(a=r)}),a!==y&&(y=a,p.querySelectorAll("[data-pm-seg], [data-pm-section]").forEach(n=>{let r=Number(n.dataset.pmSeg??n.dataset.pmSection);n.classList.toggle("is-current",r===a)}))}function ot(t){let e=o.find(r=>r.id===t);if(!e||e===s)return;let a=d.isPlaying(s.id);s=e;let n=new URL(location.href);n.hash=e.id,history.replaceState(history.state,"",n.href),e.stems.length?a?d.play(e.id):d.select(e.id):d.pause(),V()}function wt(){s.stems.length&&(d.isPlaying(s.id)?d.pause(s.id):d.play(s.id))}function St(t){let e=s.sections[t]?.start;e!=null&&(d.isPlaying(s.id)?d.seek(e,s.id):(d.seek(e,s.id),d.play(s.id)))}function $t(t){let e=(((f.get(s.id)||0)+t+6)%12+12)%12-6;e?f.set(s.id,e):f.delete(s.id);try{localStorage.setItem(Gt,JSON.stringify(Object.fromEntries(f)))}catch{}rt(),vt(),y=-1,J(d.getTime(s.id))}function Y(t){let e=tt()[t<0?0:1];e&&ot(e)}function Et(t){let e=new Map(t.map(a=>[a.id,a]));t.forEach(a=>{if(H.has(a.id))return;let n={id:a.id,title:a.lag,stems:[],sections:[],missing:!0};o.push(n),H.set(a.id,n)}),u={...u,rows:e,order:t.filter(a=>a.rod!==null).map(a=>a.id)}}function Yt(){try{let t=JSON.parse(localStorage.getItem(ut)||"null");return t?.log&&t.nofn?t:null}catch{return null}}function Lt(t,e=u.names){try{localStorage.setItem(ut,JSON.stringify({nofn:e,log:t,kl:Date.now()}))}catch{}}async function Wt(){let{key:t,fresh:e}=It();if(!t)return;let a=(r,m)=>{u={key:t,names:r.nofn,stale:m},Et(r.log),!location.hash&&u.order.length&&!d.isPlaying(s.id)&&(s=H.get(u.order[0])),V()},n=Yt();n&&a(n,!0);try{let r=await X(t,{action:"lagalisti"});if(!r.ok)throw new Error(r.villa);a(r,!1),Lt(r.log,r.nofn)}catch(r){if(n&&!r.badKey){let m=new Date(n.kl),g=c=>String(c).padStart(2,"0"),S=`${m.getFullYear()}-${g(m.getMonth()+1)}-${g(m.getDate())} ${g(m.getHours())}:${g(m.getMinutes())}`;E(`N\xE1\xF0i ekki \xED n\xFDjustu r\xF6\xF0ina. \xDEetta er r\xF6\xF0in fr\xE1 ${ct(S)}; endurhla\xF0a til a\xF0 breyta henni.`);return}if(r.badKey){u=null;try{localStorage.removeItem(ut)}catch{}(!H.get(s.id)||s.missing)&&(s=o[0]),V()}(e||r.badKey)&&(l.note.hidden=!1,l.note.textContent=r.badKey?"Hlekkurinn gildir ekki, svo t\xF3nleikar\xF6\xF0in s\xE9st ekki. Biddu \xD3la um n\xFDjan.":"N\xE1\xF0i ekki \xED t\xF3nleikar\xF6\xF0ina. Reyndu a\xF0 endurhla\xF0a s\xED\xF0una.")}}async function _t(){let t=U(),e=ft();if(!t||!e.length)return;if(!O.get()){D("Veldu fyrst hver \xFE\xFA ert, efst \xED lagalistanum.");return}let a=s.id,n=Object.fromEntries(e.map(r=>[r,G(r).value]));l.save.disabled=!0,l.status.textContent="Vista \u2026";try{let r=await X(u.key,{action:"lagVista",id:a,hver:O.get(),breytt:t.breytt,reitir:n});if(r.arekstur){u.rows.set(a,r.lag),s.id===a&&D(r.villa);return}if(!r.ok)throw new Error(r.villa);u.rows.set(a,r.lag),B.delete(a),s.id===a&&nt(),E()}catch(r){s.id===a&&D(`T\xF3kst ekki a\xF0 vista. ${r.message}`)}}function F(t){let e=p.querySelector('[data-pm-el="order-status"]');e&&(e.textContent=t)}async function Qt(){if(!O.get()){F("Veldu fyrst hver \xFE\xFA ert.");return}let t=u.order,e=b;if(e.join(`
`)===t.join(`
`)){b=null,E();return}F("Vista \u2026");try{let a=await X(u.key,{action:"rodVista",hver:O.get(),adur:t,rod:e.map(n=>({id:n,lag:$(n)}))});if(!a.ok&&!a.arekstur)throw new Error(a.villa);Et(a.log),b=a.arekstur?[...u.order]:null,Lt(a.log),E(a.arekstur?"":"R\xF6\xF0in er vistu\xF0."),et(),B.has(s.id)||nt(),a.arekstur&&F(a.villa)}catch(a){F(`T\xF3kst ekki a\xF0 vista. ${a.message}`)}}p.addEventListener("click",t=>{let e=t.target.closest("button");if(!e||!p.contains(e))return;let a=e.dataset;if(a.pmPick)ot(a.pmPick);else if(a.pmTarget)ot(a.pmTarget);else if(a.pmEl==="stage-open")Ct(!0);else if(a.pmOrder==="edit")b=[...u.order],E();else if(a.pmOrder==="cancel")b=null,E(),et();else if(a.pmOrder==="save")Qt();else if(a.pmMove){let n=b.indexOf(a.pmMove),r=n+Number(a.pmBy);n!==-1&&r>=0&&r<b.length&&([b[n],b[r]]=[b[r],b[n]],E(),p.querySelector(`[data-pm-move="${CSS.escape(a.pmMove)}"][data-pm-by="${a.pmBy}"]:not(:disabled)`)?.focus())}else if(a.pmRemove)b=b.filter(n=>n!==a.pmRemove),E();else if(a.pmAdd)b=[...b,a.pmAdd],E();else if(a.pmEl==="play")wt();else if(a.pmSeg!==void 0)St(Number(a.pmSeg));else if(a.pmJump!==void 0)St(Number(a.pmJump));else if(a.pmView)x=a.pmView,rt(),y=-1,J(d.getTime(s.id));else if(a.pmTranspose)$t(Number(a.pmTranspose));else if(a.pmEl==="reset")d.resetMix(s.id),yt();else if(a.pmMute!==void 0||a.pmSolo!==void 0){let n=e.closest("[data-pm-strip]").dataset.pmStrip,r=d.getSong(s.id).tracks.find(g=>g.id===n),m=a.pmMute!==void 0?"muted":"soloed";d.setTrack(s.id,n,{[m]:!r[m]}),kt()}});function At(t){let{li:e,ph:a,offset:n}=C,r=l.nav,m=r.getBoundingClientRect(),g=r.querySelector(".pm-order-foot").getBoundingClientRect(),S=Math.max(m.top,0),c=Math.min(m.bottom,g.top,innerHeight);t<S+32?r.scrollTop-=12:t>c-24&&(r.scrollTop+=12);let P=c-m.top+r.scrollTop-e.offsetHeight;e.style.top=`${Math.min(P,t-m.top+r.scrollTop-n)}px`;let M=r.querySelector("ol"),R=[...r.querySelectorAll("ol > li, .pm-songs-sub, ul > li")].filter(_=>_!==e&&_!==a).find(_=>{let Ot=_.getBoundingClientRect();return t<Ot.top+Ot.height/2});R?R.matches(".pm-songs-sub")?M.append(a):R.previousElementSibling!==a&&R.before(a):(r.querySelector("ul")||M).append(a)}l.nav.addEventListener("pointerdown",t=>{let e=t.target.closest("[data-pm-grip]");if(!e||!b||C||t.button!==0)return;t.preventDefault();let a=e.closest("li"),n=a.getBoundingClientRect(),r=document.createElement("li");r.className="pm-drop",r.style.height=`${n.height}px`,a.after(r),C={li:a,ph:r,id:e.dataset.pmGrip,offset:t.clientY-n.top,pointer:t.pointerId},e.setPointerCapture(t.pointerId),a.classList.add("is-dragging"),l.nav.classList.add("is-dragging"),At(t.clientY)}),l.nav.addEventListener("pointermove",t=>{C&&t.pointerId===C.pointer&&At(t.clientY)});function zt(t){if(!C||t.pointerId!==C.pointer)return;let{li:e,ph:a,id:n}=C;t.type==="pointerup"&&l.nav.contains(a)&&(b=[...l.nav.querySelectorAll("ol > li")].filter(m=>m!==e).map(m=>m===a?n:m.querySelector("[data-pm-grip]")?.dataset.pmGrip).filter(Boolean).concat(b.filter(m=>!H.has(m)))),E()}l.nav.addEventListener("pointerup",zt),l.nav.addEventListener("pointercancel",zt);let st="pm-svidshamur",k=document.createElement("div");k.className="pm-stage",k.hidden=!0,k.setAttribute("role","dialog"),k.setAttribute("aria-label","Svi\xF0shamur"),k.innerHTML=`
    <div class="pm-stage-head">
      <span class="pm-stage-pos" data-pm-st="pos"></span>
      <span class="pm-stage-title" data-pm-st="title"></span>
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
    </div>`,document.body.appendChild(k);let w=Object.fromEntries([...k.querySelectorAll("[data-pm-st]")].map(t=>[t.dataset.pmSt.replace(/-(\w)/g,(e,a)=>a.toUpperCase()),t]));function it(){let{listed:t}=Z(),e=t.indexOf(s.id),[a,n]=tt();w.pos.textContent=e===-1?"\u2013":`${String(e+1).padStart(2,"0")} / ${t.length}`,w.title.textContent=$(s.id),w.key.textContent=xt("\xB10"),w.next.textContent=n?`N\xE6st: ${$(n)}`:e===t.length-1?"S\xED\xF0asta lag":"",w.prev.hidden=!a,w.nextEdge.hidden=!n,bt(w.body,s,!1),s.sections.length?pt():(w.body.innerHTML='<p class="pm-stage-empty">Engir hlj\xF3mar e\xF0a texti komnir fyrir \xFEetta lag.</p>',w.body.style.columnCount=1,w.body.style.fontSize="24px")}function pt(){let t=w.body,e=()=>t.scrollHeight<=t.clientHeight+1&&t.scrollWidth<=t.clientWidth+1,a=t.clientWidth>t.clientHeight*1.1?[1,2,3]:[1,2],n={size:12,cols:1};a.forEach(r=>{t.style.columnCount=r;let m=12,g=64;for(;g-m>.5;){let S=(m+g)/2;t.style.fontSize=`${S}px`,e()?m=S:g=S}m>n.size*1.08&&(n={size:m,cols:r})}),t.style.columnCount=n.cols,t.style.fontSize=`${Math.floor(n.size)}px`,t.scrollTop=0,t.scrollLeft=0}let T=null,W=!1;function lt(t){T&&(W=!1),w.awake.hidden=!t||!!T||W,w.awake.textContent=navigator.wakeLock?"Skj\xE1rinn getur slokkna\xF0. Snertu skj\xE1inn til a\xF0 halda honum vakandi.":"\xDEetta t\xE6ki getur ekki haldi\xF0 skj\xE1num vakandi. Stilltu Auto-Lock \xE1 Never."}async function I(){if(!(!A||T||document.visibilityState!=="visible")){if(!navigator.wakeLock){lt(!0);return}try{let t=await navigator.wakeLock.request("screen");if(T||!A){t.release().catch(()=>{});return}T=t,t.addEventListener("release",()=>{T===t&&(T=null,I())}),lt(!1)}catch{lt(!0)}}}["visibilitychange","fullscreenchange","webkitfullscreenchange"].forEach(t=>{document.addEventListener(t,I)}),["pointerup","touchend","click"].forEach(t=>k.addEventListener(t,I)),setInterval(I,15e3);function Ct(t){A=!0;try{localStorage.setItem(st,"1")}catch{}if(k.hidden=!1,document.documentElement.classList.add("pm-stage-on"),I(),t){let e=document.documentElement;try{(e.requestFullscreen||e.webkitRequestFullscreen)?.call(e)?.catch?.(()=>{})}catch{}}jt(),it(),document.fonts?.ready.then(()=>A&&pt())}function Tt(){A=!1;try{localStorage.removeItem(st)}catch{}k.hidden=!0,document.documentElement.classList.remove("pm-stage-on");let t=T;T=null,t?.release().catch(()=>{}),w.awake.hidden=!0,W=!1;try{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.webkitFullscreenElement&&document.webkitExitFullscreen()}catch{}history.state?.pmStage&&history.back()}function jt(){if(history.state?.pmStage)return;let t=new URL(location.href);t.hash=s.id,history.pushState({...history.state,pmStage:!0},"",t.href)}window.addEventListener("popstate",()=>{if(A)jt();else if(location.hash!==`#${s.id}`){let t=new URL(location.href);t.hash=s.id,history.replaceState(history.state,"",t.href)}});let mt=!1;window.addEventListener("resize",()=>{!A||mt||(mt=!0,requestAnimationFrame(()=>{mt=!1,A&&pt()}))});let q=null,Mt=0;k.addEventListener("pointerdown",t=>{q={x:t.clientX,y:t.clientY,id:t.pointerId}}),k.addEventListener("pointerup",t=>{if(!q||t.pointerId!==q.id)return;let e=t.clientX-q.x,a=t.clientY-q.y;q=null,Math.abs(e)>60&&Math.abs(e)>2*Math.abs(a)&&(Mt=performance.now(),Y(e<0?1:-1))}),k.addEventListener("pointercancel",()=>{q=null}),k.addEventListener("click",t=>{if(performance.now()-Mt<500)return;let e=t.target.closest("button");e&&(e.dataset.pmSt==="close"?Tt():e.dataset.pmSt==="awake"?(W=!0,e.hidden=!0):e.dataset.pmStStep?Y(Number(e.dataset.pmStStep)):e.dataset.pmStTr&&($t(Number(e.dataset.pmStTr)),it()))}),l.per.addEventListener("submit",t=>{t.preventDefault(),_t()}),p.addEventListener("change",t=>{t.target.matches("[data-pm-who]")&&(O.set(t.target.value),p.querySelectorAll("[data-pm-who]").forEach(e=>{e.value=t.target.value}),F(""))}),window.addEventListener("beforeunload",t=>{B.size&&(t.preventDefault(),t.returnValue="")}),p.addEventListener("input",t=>{if(t.target.closest("[data-pm-field]")){D();return}let e=t.target.closest("[data-pm-strip]");if(e){let a=t.target.matches("[data-pm-vol]")?"volume":"pan";d.setTrack(s.id,e.dataset.pmStrip,{[a]:parseFloat(t.target.value)})}else t.target===l.seek&&(L=!0,l.time.textContent=`${K(l.seek.value/1e3*j())} / ${K(j())}`)}),l.seek.addEventListener("change",()=>{L=!1;let t=j();t&&d.seek(l.seek.value/1e3*t,s.id)});let Nt={ArrowLeft:-1,ArrowUp:-1,PageUp:-1,ArrowRight:1,ArrowDown:1,PageDown:1};document.addEventListener("keydown",t=>{if(!(t.repeat||t.altKey||t.ctrlKey||t.metaKey)){if(A){I(),Nt[t.key]?(t.preventDefault(),Y(Nt[t.key])):t.key==="Escape"?Tt():t.code==="Space"&&t.preventDefault();return}if(t.code==="Space"){if(t.target.closest?.("textarea, select, [contenteditable], input:not([type=range])"))return;t.preventDefault(),wt()}else if((t.key==="ArrowLeft"||t.key==="ArrowRight")&&u&&!b){if(t.target.closest?.("textarea, select, input, [contenteditable]"))return;t.preventDefault(),Y(t.key==="ArrowLeft"?-1:1)}}}),d.on("state",({songId:t,state:e})=>{t===s.id&&(l.play.dataset.state=e,l.play.setAttribute("aria-label",e==="playing"?"Gera hl\xE9":"Spila"))}),d.on("time",({songId:t,time:e})=>{t===s.id&&(l.structure.dataset.duration!==String(j())&&(l.structure.dataset.duration=String(j()),ht(),y=-1),J(e))}),V(),Wt();try{localStorage.getItem(st)&&Ct(!1)}catch{}console.log(`permixer: ${o.length} l\xF6g`)}export{he as default};
//# sourceMappingURL=permixer.js.map
