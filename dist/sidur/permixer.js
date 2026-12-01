import{a as Ct}from"./chunk-IQVD34ZK.js";import"./chunk-FW4363Y4.js";function pt(s){try{return localStorage.getItem(s)||""}catch{return""}}function J(s,o){try{o?localStorage.setItem(s,o):localStorage.removeItem(s)}catch{}}function Tt(s,o){let l=new URL(location.href),m=(l.searchParams.get(s)||"").trim();if(!m)return{lykill:pt(o),nyr:!1};J(o,m),l.searchParams.delete(s);try{history.replaceState(history.state,"",l.href)}catch{}return{lykill:m,nyr:!0}}var Vt="Ekkert samband.";function jt(s,o){return fetch(s,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(o)}).then(l=>l.json().catch(()=>{throw new Error("Bakendinn svara\xF0i ekki eins og hann \xE1 a\xF0 gera.")}),()=>{throw new Error(Vt)})}var Jt="https://script.google.com/macros/s/AKfycbzQ-oaSyVQpcWQO2UkB0BkZToo-RlIdZR2Ap3iYBsb7BnAH4wkpNlWotDb_b9rdFHnG/exec",Nt="per-yfirlestur-lykill",Mt="per-yfirlestur-hver";function Ot(){let{lykill:s,nyr:o}=Tt("k",Nt);return{key:s,fresh:o}}var O={get:()=>pt(Mt),set:s=>J(Mt,s)};async function Y(s,o){let l=await jt(Jt,{...o,k:s});if(l.rangurLykill){J(Nt,"");let m=new Error("Hlekkurinn gildir ekki.");throw m.badKey=!0,m}return l}function Ht(s){let o=/^(\d{1,2}):(\d\d)$/.exec((s||"").trim());return o?Number(o[1])*60+Number(o[2]):null}var Yt=["jan","feb","mar","apr","ma\xED","j\xFAn","j\xFAl","\xE1g\xFA","sep","okt","n\xF3v","des"];function lt(s){let o=/^(\d{4})-(\d\d)-(\d\d) (\d\d:\d\d)/.exec(s||"");return o?`${Number(o[3])}. ${Yt[Number(o[2])-1]} kl. ${o[4]}`:""}var qt=`/* \xC6fingas\xED\xF0an (permixer.js). Sprauta\xF0 inn \xFAr JS, allt undir .pm */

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

.pm-order-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  font-size: 13px;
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
`;var Pt=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],It={Db:"C#",Eb:"D#",Gb:"F#",Ab:"G#",Bb:"A#"},_t=[["Taktur",/drum|kick|snare|perc|trommu|slagverk|bass/],["Kassag\xEDtarar",/acoustic|akust|kassa/],["Rafg\xEDtarar",/guit|gítar|gitar|gtr/],["Hlj\xF3mbor\xF0",/piano|píanó|keys|organ|orgel|synth|rhodes|hljómb/],["S\xF6ngur",/vocal|vox|voice|söng|rödd|kór|choir|backing/],["Bl\xE1stur",/trombone|trumpet|sax|horn|básún|trompet|brass|blást/],["Anna\xF0",/.*/]],Qt=["Taktur","Rafg\xEDtarar","Kassag\xEDtarar","Hlj\xF3mbor\xF0","S\xF6ngur","Bl\xE1stur","Anna\xF0"],Xt=`<svg viewBox="0 0 10 16" aria-hidden="true">${[3,8,13].map(s=>`<circle cx="2.5" cy="${s}" r="1.5"/><circle cx="7.5" cy="${s}" r="1.5"/>`).join("")}</svg>`,Rt="pm-lagalisti",Bt="pm-transpose",Zt=[["both","B\xE6\xF0i"],["chords","Hlj\xF3mar"],["lyrics","Texti"]];function C(s){return(s||"").replace(/[​-‏﻿]/g,"").trim()}var te={\u00F0:"d",\u00FE:"th",\u00E6:"ae",\u00F6:"o"};function mt(s){return C(s).toLowerCase().replace(/[ðþæö]/g,o=>te[o]).normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}function ee(s){let o=[],l=/([^\s:,;][^:,;\n]*?)\s*:\s*(https?:\/\/[^\s,;]+)/g,m;for(;m=l.exec(s.getAttribute("data-pm-stems")||"");)o.push([C(m[1]),m[2]]);Array.from(s.attributes).forEach(b=>{let i=C(b.value);b.name.startsWith("data-stem-")&&/^https?:\/\//.test(i)&&o.push([b.name.slice(10),i])});let u=new Set;return o.map(([b,i],L)=>{let v=mt(b)||`stem-${L+1}`;for(;u.has(v);)v+="-2";return u.add(v),{id:v,name:b,url:i}})}function ae(s){let o=s.split(":").map(Number);return!o.length||o.some(l=>!Number.isFinite(l))?null:o.reduce((l,m)=>l*60+m,0)}function ne(s){return C(s).split(/[\s,;]+/).filter(Boolean).map(ae)}function re(s){return Array.from(s.querySelectorAll("[data-chords]")).map(o=>{let l=o.parentElement,m=C(o.getAttribute("data-chords")||o.textContent),u=l.querySelector(".w-richtext"),b=!!C(u?.textContent);if(!m&&!b)return null;let i=C(l.querySelector(".kafli-repeat")?.lastElementChild?.textContent);return{label:C(l.querySelector("h1, h2, h3, h4")?.textContent),chords:m,repeat:/^\d+$/.test(i)?Number(i):null,lyrics:b?u:null,start:null}}).filter(Boolean)}function se(){return Array.from(document.querySelectorAll("[data-pm-song]")).map((s,o)=>{let l=s.closest(".w-dyn-item")||s.parentElement,m=C(s.getAttribute("data-pm-title"))||C(l.querySelector("h1, h2")?.textContent)||`Lag ${o+1}`,u=mt(s.getAttribute("data-pm-song"))||mt(m)||`lag-${o+1}`,b=re(l),i=ne(s.getAttribute("data-pm-times"));return b.forEach((L,v)=>{L.start=i[v]??null}),{id:u,title:m,stems:ee(s),sections:b}})}function h(s){return String(s).replace(/[&<>"']/g,o=>`&#${o.charCodeAt(0)};`)}function R(s){if(!Number.isFinite(s))return"0:00";let o=Math.max(0,Math.floor(s));return`${Math.floor(o/60)}:${String(o%60).padStart(2,"0")}`}function ie(s){let o=s.replace(/([a-zA-Zþæöðáéíóúý])(\d+)$/,"$1 $2");return o.charAt(0).toUpperCase()+o.slice(1)}function oe(s){let o=s.name.toLowerCase();return _t.find(([,l])=>l.test(o))[0]}function Kt(s,o){return s.split("/").map((l,m)=>{let u=l.match(m?/^([A-Ga-g])([#b]?)(.*)$/:/^([A-G])([#b]?)(.*)$/);if(!u)return l;let b=u[1].toUpperCase(),i=It[b+u[2]]||b+u[2],L=Pt.indexOf(i);if(L<0)return l;let v=Pt[((L+o)%12+12)%12];return(b===u[1]?v:v.toLowerCase())+u[3]}).join("/")}function pe(s,o){return o?s.split(/(\s+|-+)/).map(l=>/^(\s+|-+)?$/.test(l)?l:Kt(l,o)).join(""):s}function le(s){for(let o of s.sections){let l=o.chords.match(/[A-G][#b]?/);if(l)return It[l[0]]||l[0]}return null}function me(){let s=se();if(!s.length)return;if(!document.querySelector("style[data-pm-style]")){let t=document.createElement("style");t.setAttribute("data-pm-style",""),t.textContent=qt,document.head.appendChild(t)}let o=document.querySelector("[data-pm-song]").closest(".w-dyn-list"),l=document.querySelector("[data-pm-app]");l||(l=document.createElement("div"),(o||document.body).before(l)),o&&(o.hidden=!0),l.classList.add("pm");let m=Ct();s.forEach(t=>{m.define({id:t.id,tracks:t.stems.map(({id:e,url:a})=>({id:e,url:a}))})});let u=new Map;try{Object.entries(JSON.parse(localStorage.getItem(Bt)||"{}")).forEach(([t,e])=>{Number.isInteger(e)&&e&&u.set(t,e)})}catch{}let b="both",i=s.find(t=>`#${t.id}`===location.hash)||s[0],L=!1,v=-1,H=new Map(s.map(t=>[t.id,t])),g=null,f=null,T=null,A=!1,q=new Map;l.innerHTML=`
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
        <div class="pm-views" role="group" aria-label="S\xFDn">${Zt.map(([t,e])=>`<button type="button" data-pm-view="${t}">${e}</button>`).join("")}</div>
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
    </aside>`;let x=t=>l.querySelector(`[data-pm-el="${t}"]`),p={nav:x("nav"),step:x("step"),per:x("per"),introBox:x("intro-box"),introHint:x("intro-hint"),save:x("save"),status:x("status"),toolbar:x("toolbar"),title:x("title"),play:x("play"),time:x("time"),seek:x("seek"),note:x("note"),structure:x("structure"),key:x("key"),sections:x("sections"),count:x("count"),reset:x("reset"),strips:x("strips")};function M(t=i){return m.getSong(t.id)?.duration||0}function Dt(t,e){let a=t.sections.slice(e+1).find(n=>n.start!==null);return a?a.start:M(t)}function E(t){return g?.rows.get(t)?.lag||H.get(t)?.title||t}function W(){if(!g)return{listed:s.map(e=>e.id),other:[]};let t=f||g.order;return{listed:t,other:s.map(e=>e.id).filter(e=>!t.includes(e))}}function z(){let{listed:t,other:e}=W(),a=!!f,n=(d,y)=>{let k=t.indexOf(d),w=a?k===-1?`<span class="pm-order"><button type="button" data-pm-add="${h(d)}" aria-label="Setja ${h(E(d))} \xE1 listann">+</button></span>`:`<span class="pm-order">
              <button type="button" data-pm-move="${h(d)}" data-pm-by="-1" ${k===0?"disabled":""} aria-label="F\xE6ra ${h(E(d))} upp">\u2191</button>
              <button type="button" data-pm-move="${h(d)}" data-pm-by="1" ${k===t.length-1?"disabled":""} aria-label="F\xE6ra ${h(E(d))} ni\xF0ur">\u2193</button>
              <button type="button" data-pm-remove="${h(d)}" aria-label="Taka ${h(E(d))} af listanum">\xD7</button>
            </span>`:"";return`<li>${a?`<span class="pm-grip" data-pm-grip="${h(d)}" title="Draga til" aria-hidden="true">${Xt}</span>`:""}<button type="button" data-pm-pick="${h(d)}" aria-current="${d===i.id}">
          <span class="pm-num">${y===null?"\u2013":String(y+1).padStart(2,"0")}</span>
          <span>${h(E(d))}</span></button>${w}</li>`},r="";if(g){let d=t.map(w=>Ht(g.rows.get(w)?.lengd)),y=d.filter(w=>w===null).length,k=d.reduce((w,I)=>w+(I||0),0);r=`<div class="pm-songs-head">
          <span class="pm-total">${t.length} l\xF6g \xB7 ${R(k)}${y?` <small>(${y} \xE1n lengdar)</small>`:""}</span>
          <label class="pm-who">\xC9g er <select data-pm-who>
            <option value="">veldu</option>
            ${g.names.map(w=>`<option ${w===O.get()?"selected":""}>${h(w)}</option>`).join("")}
          </select></label>
          ${a?"":'<button type="button" class="pm-link" data-pm-order="edit">Breyta r\xF6\xF0</button>'}
        </div>`}let c=a?`<div class="pm-order-foot">
          <button type="button" class="pm-save" data-pm-order="save">Vista r\xF6\xF0</button>
          <button type="button" class="pm-link" data-pm-order="cancel">H\xE6tta vi\xF0</button>
          <p class="pm-status" data-pm-el="order-status" aria-live="polite"></p>
        </div>`:"";T=null,p.nav.classList.remove("is-dragging"),p.nav.classList.toggle("is-editing",a),p.nav.innerHTML=`${r}
      <ol>${t.filter(d=>H.has(d)).map(d=>n(d,t.indexOf(d))).join("")}</ol>
      ${e.length?`<p class="pm-songs-sub">Utan lagalista</p><ul>${e.map(d=>n(d,null)).join("")}</ul>`:""}
      ${c}`}function _(){let{listed:t}=W(),e=t.indexOf(i.id);return e===-1?[null,null]:[t[e-1]||null,t[e+1]||null]}function Q(){let[t,e]=_(),[a,n]=p.step.querySelectorAll("[data-pm-step]");a.hidden=!g||!t,n.hidden=!g||!e,a.dataset.pmTarget=t||"",n.dataset.pmTarget=e||"",a.textContent=t?`\u2190 ${E(t)}`:"",n.textContent=e?`N\xE6st: ${E(e)} \u2192`:""}let X=["kynning","notur","lengd"],K=t=>p.per.querySelector(`[data-pm-field="${t}"]`);function D(t=i.id){return g?.rows.get(t)||null}function dt(){let t=D();return t?X.filter(e=>K(e).value!==(t[e]||"")):[]}function Z(t){let e=D();if(p.per.hidden=!e,!e)return;let a=q.get(i.id)||e;X.forEach(n=>{K(n).value=a[n]||""}),p.introHint.textContent=e.kynning.trim()?"":"(engin enn)",B(t)}function B(t){let e=D(),a=dt();a.length?q.set(i.id,Object.fromEntries(X.map(n=>[n,K(n).value]))):q.delete(i.id),p.save.disabled=!a.length,p.status.classList.toggle("is-warning",!!t||a.length>0),p.status.textContent=t||(a.length?"\xD3vista\xF0ar breytingar":e.breytt&&e.breyttAf?`S\xED\xF0ast vista\xF0 ${lt(e.breytt)} af ${e.breyttAf}`:"")}function tt(){let t=i;z(),Q(),Z(),p.title.textContent=E(t.id),p.play.disabled=!t.stems.length,p.note.hidden=!!t.stems.length,p.note.textContent=t.missing?"Ekki komi\xF0 \xED mixerinn: bara kynning og n\xF3tur.":"Engin stem fyrir \xFEetta lag \u2014 bara hlj\xF3mar og texti.",p.toolbar.hidden=!t.sections.length,v=-1,ct(),et(),ft(),ht(),F(m.getTime(t.id)),A&&rt()}function ct(){let t=i,a=!!M(t)&&t.sections.some(n=>n.start!==null);p.structure.hidden=!t.sections.length,p.structure.innerHTML=t.sections.map((n,r)=>{let c=a&&n.start!==null?Math.max(1,Dt(t,r)-n.start):1,d=a&&n.start!==null?"button":"div";return`<${d} ${d==="button"?'type="button"':""} class="pm-seg" data-pm-seg="${r}"
          style="flex-grow:${c}"><span>${h(n.label||`Kafli ${r+1}`)}</span></${d}>`}).join("")}function et(){ut(p.sections,i,!0),l.querySelectorAll("[data-pm-view]").forEach(t=>{t.setAttribute("aria-pressed",t.dataset.pmView===b?"true":"false")})}function ut(t,e,a){let n=u.get(e.id)||0;t.dataset.view=b,t.innerHTML="",e.sections.forEach((r,c)=>{let d=document.createElement("section");d.className="pm-section",d.dataset.pmSection=c;let y=a&&r.start!==null&&e.stems.length;if(d.innerHTML=`
        <${y?'button type="button"':"div"} class="pm-section-head" ${y?`data-pm-jump="${c}"`:""}>
          <span class="pm-label">${h(r.label||`Kafli ${c+1}`)}${r.repeat?` \xD7${r.repeat}`:""}</span>
          ${r.start!==null?`<span class="pm-start">${R(r.start)}</span>`:""}
        </${y?"button":"div"}>
        ${r.chords?`<div class="pm-chords">${h(pe(r.chords,n))}</div>`:""}`,r.lyrics){let k=document.createElement("div");k.className="pm-lyrics",k.append(...Array.from(r.lyrics.cloneNode(!0).childNodes)),d.appendChild(k)}t.appendChild(d)})}function gt(t){let e=u.get(i.id)||0,a=le(i),n=e>0?`+${e}`:e<0?`${e}`:"";return a?`${Kt(a,e)}${n?` (${n})`:""}`:n||t}function ft(){p.key.textContent=gt("T\xF3nn")}function ht(){let t=i,e=m.getSong(t.id);if(!t.stems.length){p.strips.innerHTML="",p.count.textContent="Engar r\xE1sir",p.reset.hidden=!0;return}p.reset.hidden=!1;let a=new Map;t.stems.forEach((n,r)=>{let c=oe(n);a.has(c)||a.set(c,[]),a.get(c).push({stem:n,track:e.tracks[r]})}),p.strips.innerHTML=Qt.filter(n=>a.has(n)).map(n=>`<div class="pm-group"><div class="pm-group-name">${n}</div>${a.get(n).map(({stem:r,track:c})=>`<div class="pm-strip" data-pm-strip="${h(r.id)}">
              <span class="pm-strip-name">${h(ie(r.name))}</span>
              <button type="button" class="pm-ms" data-pm-mute aria-pressed="${c.muted}" aria-label="\xDEagga ${h(r.name)}">M</button>
              <button type="button" class="pm-ms" data-pm-solo aria-pressed="${c.soloed}" aria-label="S\xF3l\xF3 ${h(r.name)}">S</button>
              <input type="range" class="pm-vol" data-pm-vol min="0" max="1" step="0.01" value="${c.volume}" aria-label="Styrkur ${h(r.name)}">
              <input type="range" class="pm-pan" data-pm-pan min="-1" max="1" step="0.01" value="${c.pan}" aria-label="Pan ${h(r.name)}">
            </div>`).join("")}</div>`).join(""),bt()}function bt(){let t=m.getSong(i.id);if(!t)return;let e=t.tracks.some(n=>n.soloed),a=0;t.tracks.forEach(n=>{let r=p.strips.querySelector(`[data-pm-strip="${CSS.escape(n.id)}"]`),c=n.muted||e&&!n.soloed;c||(a+=1),r&&(r.classList.toggle("is-silent",c),r.querySelector("[data-pm-mute]").setAttribute("aria-pressed",n.muted),r.querySelector("[data-pm-solo]").setAttribute("aria-pressed",n.soloed))}),p.count.textContent=`${a} af ${t.tracks.length} r\xE1sum`}function F(t){let e=M();p.time.textContent=`${R(t)} / ${R(e)}`,L||(p.seek.value=e?Math.round(t/e*1e3):0),p.structure.style.setProperty("--pm-progress",e?`${t/e*100}%`:"0%");let a=-1;i.sections.forEach((n,r)=>{n.start!==null&&t>=n.start&&(a=r)}),a!==v&&(v=a,l.querySelectorAll("[data-pm-seg], [data-pm-section]").forEach(n=>{let r=Number(n.dataset.pmSeg??n.dataset.pmSection);n.classList.toggle("is-current",r===a)}))}function at(t){let e=s.find(r=>r.id===t);if(!e||e===i)return;let a=m.isPlaying(i.id);i=e;let n=new URL(location.href);n.hash=e.id,history.replaceState(history.state,"",n.href),e.stems.length?a?m.play(e.id):m.select(e.id):m.pause(),tt()}function xt(){i.stems.length&&(m.isPlaying(i.id)?m.pause(i.id):m.play(i.id))}function vt(t){let e=i.sections[t]?.start;e!=null&&(m.isPlaying(i.id)?m.seek(e,i.id):(m.seek(e,i.id),m.play(i.id)))}function yt(t){let e=(((u.get(i.id)||0)+t+6)%12+12)%12-6;e?u.set(i.id,e):u.delete(i.id);try{localStorage.setItem(Bt,JSON.stringify(Object.fromEntries(u)))}catch{}et(),ft(),v=-1,F(m.getTime(i.id))}function G(t){let e=_()[t<0?0:1];e&&at(e)}function kt(t){let e=new Map(t.map(a=>[a.id,a]));t.forEach(a=>{if(H.has(a.id))return;let n={id:a.id,title:a.lag,stems:[],sections:[],missing:!0};s.push(n),H.set(a.id,n)}),g={...g,rows:e,order:t.filter(a=>a.rod!==null).map(a=>a.id)}}async function Ft(){let{key:t,fresh:e}=Ot();if(!t)return;let a=n=>{g={key:t,names:n.nofn},kt(n.log),!location.hash&&g.order.length&&!m.isPlaying(i.id)&&(i=H.get(g.order[0])),tt()};try{let n=await Y(t,{action:"lagalisti"});if(!n.ok)throw new Error(n.villa);a(n);try{localStorage.setItem(Rt,JSON.stringify({nofn:n.nofn,log:n.log,kl:Date.now()}))}catch{}}catch(n){let r=null;try{r=!n.badKey&&JSON.parse(localStorage.getItem(Rt)||"null")}catch{}if(r?.log){a(r),p.note.hidden=!1;let c=new Date(r.kl),d=k=>String(k).padStart(2,"0"),y=`${c.getFullYear()}-${d(c.getMonth()+1)}-${d(c.getDate())} ${d(c.getHours())}:${d(c.getMinutes())}`;p.note.textContent=`N\xE1\xF0i ekki \xED n\xFDjustu t\xF3nleikar\xF6\xF0ina; s\xFDni r\xF6\xF0ina eins og h\xFAn var ${lt(y)}.`;return}(e||n.badKey)&&(p.note.hidden=!1,p.note.textContent=n.badKey?"Hlekkurinn gildir ekki, svo t\xF3nleikar\xF6\xF0in s\xE9st ekki. Biddu \xD3la um n\xFDjan.":"N\xE1\xF0i ekki \xED t\xF3nleikar\xF6\xF0ina. Reyndu a\xF0 endurhla\xF0a s\xED\xF0una.")}}async function Gt(){let t=D(),e=dt();if(!t||!e.length)return;if(!O.get()){B("Veldu fyrst hver \xFE\xFA ert, efst \xED lagalistanum.");return}let a=i.id,n=Object.fromEntries(e.map(r=>[r,K(r).value]));p.save.disabled=!0,p.status.textContent="Vista \u2026";try{let r=await Y(g.key,{action:"lagVista",id:a,hver:O.get(),breytt:t.breytt,reitir:n});if(r.arekstur){g.rows.set(a,r.lag),i.id===a&&B(r.villa);return}if(!r.ok)throw new Error(r.villa);g.rows.set(a,r.lag),q.delete(a),i.id===a&&Z(),z()}catch(r){i.id===a&&B(`T\xF3kst ekki a\xF0 vista. ${r.message}`)}}function U(t){let e=l.querySelector('[data-pm-el="order-status"]');e&&(e.textContent=t)}async function Ut(){if(!O.get()){U("Veldu fyrst hver \xFE\xFA ert.");return}let t=g.order,e=f;if(e.join(`
`)===t.join(`
`)){f=null,z();return}U("Vista \u2026");try{let a=await Y(g.key,{action:"rodVista",hver:O.get(),adur:t,rod:e.map(n=>({id:n,lag:E(n)}))});if(!a.ok&&!a.arekstur)throw new Error(a.villa);kt(a.log),f=a.arekstur?[...g.order]:null,z(),Q(),q.has(i.id)||Z(),a.arekstur&&U(a.villa)}catch(a){U(`T\xF3kst ekki a\xF0 vista. ${a.message}`)}}l.addEventListener("click",t=>{let e=t.target.closest("button");if(!e||!l.contains(e))return;let a=e.dataset;if(a.pmPick)at(a.pmPick);else if(a.pmTarget)at(a.pmTarget);else if(a.pmEl==="stage-open")$t(!0);else if(a.pmOrder==="edit")f=[...g.order],z();else if(a.pmOrder==="cancel")f=null,z(),Q();else if(a.pmOrder==="save")Ut();else if(a.pmMove){let n=f.indexOf(a.pmMove),r=n+Number(a.pmBy);n!==-1&&r>=0&&r<f.length&&([f[n],f[r]]=[f[r],f[n]],z(),l.querySelector(`[data-pm-move="${CSS.escape(a.pmMove)}"][data-pm-by="${a.pmBy}"]:not(:disabled)`)?.focus())}else if(a.pmRemove)f=f.filter(n=>n!==a.pmRemove),z();else if(a.pmAdd)f=[...f,a.pmAdd],z();else if(a.pmEl==="play")xt();else if(a.pmSeg!==void 0)vt(Number(a.pmSeg));else if(a.pmJump!==void 0)vt(Number(a.pmJump));else if(a.pmView)b=a.pmView,et(),v=-1,F(m.getTime(i.id));else if(a.pmTranspose)yt(Number(a.pmTranspose));else if(a.pmEl==="reset")m.resetMix(i.id),ht();else if(a.pmMute!==void 0||a.pmSolo!==void 0){let n=e.closest("[data-pm-strip]").dataset.pmStrip,r=m.getSong(i.id).tracks.find(d=>d.id===n),c=a.pmMute!==void 0?"muted":"soloed";m.setTrack(i.id,n,{[c]:!r[c]}),bt()}});function wt(t){let{li:e,ph:a,offset:n}=T,r=p.nav,c=r.getBoundingClientRect();t<c.top+32?r.scrollTop-=12:t>c.bottom-32&&(r.scrollTop+=12),e.style.top=`${t-c.top+r.scrollTop-n}px`;let d=r.querySelector("ol"),k=[...r.querySelectorAll("ol > li, .pm-songs-sub, ul > li")].filter(w=>w!==e&&w!==a).find(w=>{let I=w.getBoundingClientRect();return t<I.top+I.height/2});k?k.matches(".pm-songs-sub")?d.append(a):k.previousElementSibling!==a&&k.before(a):(r.querySelector("ul")||d).append(a)}p.nav.addEventListener("pointerdown",t=>{let e=t.target.closest("[data-pm-grip]");if(!e||!f||T||t.button!==0)return;t.preventDefault();let a=e.closest("li"),n=a.getBoundingClientRect(),r=document.createElement("li");r.className="pm-drop",r.style.height=`${n.height}px`,a.after(r),T={li:a,ph:r,id:e.dataset.pmGrip,offset:t.clientY-n.top,pointer:t.pointerId},e.setPointerCapture(t.pointerId),a.classList.add("is-dragging"),p.nav.classList.add("is-dragging"),wt(t.clientY)}),p.nav.addEventListener("pointermove",t=>{T&&t.pointerId===T.pointer&&wt(t.clientY)});function St(t){if(!T||t.pointerId!==T.pointer)return;let{li:e,ph:a,id:n}=T;t.type==="pointerup"&&p.nav.contains(a)&&(f=[...p.nav.querySelectorAll("ol > li")].filter(c=>c!==e).map(c=>c===a?n:c.querySelector("[data-pm-grip]")?.dataset.pmGrip).filter(Boolean).concat(f.filter(c=>!H.has(c)))),z()}p.nav.addEventListener("pointerup",St),p.nav.addEventListener("pointercancel",St);let nt="pm-svidshamur",S=document.createElement("div");S.className="pm-stage",S.hidden=!0,S.setAttribute("role","dialog"),S.setAttribute("aria-label","Svi\xF0shamur"),S.innerHTML=`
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
    </div>`,document.body.appendChild(S);let $=Object.fromEntries([...S.querySelectorAll("[data-pm-st]")].map(t=>[t.dataset.pmSt.replace(/-(\w)/g,(e,a)=>a.toUpperCase()),t]));function rt(){let{listed:t}=W(),e=t.indexOf(i.id),[a,n]=_();$.pos.textContent=e===-1?"\u2013":`${String(e+1).padStart(2,"0")} / ${t.length}`,$.title.textContent=E(i.id),$.key.textContent=gt("\xB10"),$.next.textContent=n?`N\xE6st: ${E(n)}`:e===t.length-1?"S\xED\xF0asta lag":"",$.prev.hidden=!a,$.nextEdge.hidden=!n,ut($.body,i,!1),i.sections.length?st():($.body.innerHTML='<p class="pm-stage-empty">Engir hlj\xF3mar e\xF0a texti komnir fyrir \xFEetta lag.</p>',$.body.style.columnCount=1,$.body.style.fontSize="24px")}function st(){let t=$.body,e=()=>t.scrollHeight<=t.clientHeight+1&&t.scrollWidth<=t.clientWidth+1,a=t.clientWidth>t.clientHeight*1.1?[1,2,3]:[1,2],n={size:12,cols:1};a.forEach(r=>{t.style.columnCount=r;let c=12,d=64;for(;d-c>.5;){let y=(c+d)/2;t.style.fontSize=`${y}px`,e()?c=y:d=y}c>n.size*1.08&&(n={size:c,cols:r})}),t.style.columnCount=n.cols,t.style.fontSize=`${Math.floor(n.size)}px`,t.scrollTop=0,t.scrollLeft=0}let j=null,V=!1;function it(t){j&&(V=!1),$.awake.hidden=!t||!!j||V,$.awake.textContent=navigator.wakeLock?"Skj\xE1rinn getur slokkna\xF0. Snertu skj\xE1inn til a\xF0 halda honum vakandi.":"\xDEetta t\xE6ki getur ekki haldi\xF0 skj\xE1num vakandi. Stilltu Auto-Lock \xE1 Never."}async function P(){if(!(!A||j||document.visibilityState!=="visible")){if(!navigator.wakeLock){it(!0);return}try{let t=await navigator.wakeLock.request("screen");if(j||!A){t.release().catch(()=>{});return}j=t,t.addEventListener("release",()=>{j===t&&(j=null,P())}),it(!1)}catch{it(!0)}}}["visibilitychange","fullscreenchange","webkitfullscreenchange"].forEach(t=>{document.addEventListener(t,P)}),["pointerup","touchend","click"].forEach(t=>S.addEventListener(t,P)),setInterval(P,15e3);function $t(t){A=!0;try{localStorage.setItem(nt,"1")}catch{}if(S.hidden=!1,document.documentElement.classList.add("pm-stage-on"),P(),t){let e=document.documentElement;try{(e.requestFullscreen||e.webkitRequestFullscreen)?.call(e)?.catch?.(()=>{})}catch{}}Lt(),rt(),document.fonts?.ready.then(()=>A&&st())}function Et(){A=!1;try{localStorage.removeItem(nt)}catch{}S.hidden=!0,document.documentElement.classList.remove("pm-stage-on");let t=j;j=null,t?.release().catch(()=>{}),$.awake.hidden=!0,V=!1;try{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.webkitFullscreenElement&&document.webkitExitFullscreen()}catch{}history.state?.pmStage&&history.back()}function Lt(){if(history.state?.pmStage)return;let t=new URL(location.href);t.hash=i.id,history.pushState({...history.state,pmStage:!0},"",t.href)}window.addEventListener("popstate",()=>{if(A)Lt();else if(location.hash!==`#${i.id}`){let t=new URL(location.href);t.hash=i.id,history.replaceState(history.state,"",t.href)}});let ot=!1;window.addEventListener("resize",()=>{!A||ot||(ot=!0,requestAnimationFrame(()=>{ot=!1,A&&st()}))});let N=null,At=0;S.addEventListener("pointerdown",t=>{N={x:t.clientX,y:t.clientY,id:t.pointerId}}),S.addEventListener("pointerup",t=>{if(!N||t.pointerId!==N.id)return;let e=t.clientX-N.x,a=t.clientY-N.y;N=null,Math.abs(e)>60&&Math.abs(e)>2*Math.abs(a)&&(At=performance.now(),G(e<0?1:-1))}),S.addEventListener("pointercancel",()=>{N=null}),S.addEventListener("click",t=>{if(performance.now()-At<500)return;let e=t.target.closest("button");e&&(e.dataset.pmSt==="close"?Et():e.dataset.pmSt==="awake"?(V=!0,e.hidden=!0):e.dataset.pmStStep?G(Number(e.dataset.pmStStep)):e.dataset.pmStTr&&(yt(Number(e.dataset.pmStTr)),rt()))}),p.per.addEventListener("submit",t=>{t.preventDefault(),Gt()}),l.addEventListener("change",t=>{t.target.matches("[data-pm-who]")&&O.set(t.target.value)}),window.addEventListener("beforeunload",t=>{q.size&&(t.preventDefault(),t.returnValue="")}),l.addEventListener("input",t=>{if(t.target.closest("[data-pm-field]")){B();return}let e=t.target.closest("[data-pm-strip]");if(e){let a=t.target.matches("[data-pm-vol]")?"volume":"pan";m.setTrack(i.id,e.dataset.pmStrip,{[a]:parseFloat(t.target.value)})}else t.target===p.seek&&(L=!0,p.time.textContent=`${R(p.seek.value/1e3*M())} / ${R(M())}`)}),p.seek.addEventListener("change",()=>{L=!1;let t=M();t&&m.seek(p.seek.value/1e3*t,i.id)});let zt={ArrowLeft:-1,ArrowUp:-1,PageUp:-1,ArrowRight:1,ArrowDown:1,PageDown:1};document.addEventListener("keydown",t=>{if(!(t.repeat||t.altKey||t.ctrlKey||t.metaKey)){if(A){P(),zt[t.key]?(t.preventDefault(),G(zt[t.key])):t.key==="Escape"?Et():t.code==="Space"&&t.preventDefault();return}if(t.code==="Space"){if(t.target.closest?.("textarea, select, [contenteditable], input:not([type=range])"))return;t.preventDefault(),xt()}else if((t.key==="ArrowLeft"||t.key==="ArrowRight")&&g&&!f){if(t.target.closest?.("textarea, select, input, [contenteditable]"))return;t.preventDefault(),G(t.key==="ArrowLeft"?-1:1)}}}),m.on("state",({songId:t,state:e})=>{t===i.id&&(p.play.dataset.state=e,p.play.setAttribute("aria-label",e==="playing"?"Gera hl\xE9":"Spila"))}),m.on("time",({songId:t,time:e})=>{t===i.id&&(p.structure.dataset.duration!==String(M())&&(p.structure.dataset.duration=String(M()),ct(),v=-1),F(e))}),tt();try{localStorage.getItem(nt)&&$t(!1)}catch{}Ft(),console.log(`permixer: ${s.length} l\xF6g`)}export{me as default};
//# sourceMappingURL=permixer.js.map
