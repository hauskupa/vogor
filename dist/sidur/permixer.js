import{a as Zt}from"./chunk-IQVD34ZK.js";import"./chunk-FW4363Y4.js";function St(i){try{return localStorage.getItem(i)||""}catch{return""}}function Y(i,o){try{o?localStorage.setItem(i,o):localStorage.removeItem(i)}catch{}}function te(i,o){let l=new URL(location.href),m=(l.searchParams.get(i)||"").trim();if(!m)return{lykill:St(o),nyr:!1};Y(o,m),l.searchParams.delete(i);try{history.replaceState(history.state,"",l.href)}catch{}return{lykill:m,nyr:!0}}var be="Ekkert samband.";function ee(i,o){return fetch(i,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(o)}).then(l=>l.json().catch(()=>{throw new Error("Bakendinn svara\xF0i ekki eins og hann \xE1 a\xF0 gera.")}),()=>{throw new Error(be)})}var ve="https://script.google.com/macros/s/AKfycbzQ-oaSyVQpcWQO2UkB0BkZToo-RlIdZR2Ap3iYBsb7BnAH4wkpNlWotDb_b9rdFHnG/exec",$t="per-yfirlestur-lykill",ne="per-yfirlestur-hver";function ae(){let{lykill:i,nyr:o}=te("k",$t);return{key:i,fresh:o}}function re(i){let o=i.trim(),l=(/[?&]k=([^&#\s]+)/.exec(o)?.[1]||o).trim();return/^[\w-]{8,}$/.test(l)?(Y($t,l),!0):!1}var q={get:()=>St(ne),set:i=>Y(ne,i)};async function lt(i,o){let l=await ee(ve,{...o,k:i});if(l.rangurLykill){Y($t,"");let m=new Error("Hlekkurinn gildir ekki.");throw m.badKey=!0,m}return l}function ie(i){let o=/^(\d{1,2}):(\d\d)$/.exec((i||"").trim());return o?Number(o[1])*60+Number(o[2]):null}var xe=["jan","feb","mar","apr","ma\xED","j\xFAn","j\xFAl","\xE1g\xFA","sep","okt","n\xF3v","des"];function Et(i){let o=/^(\d{4})-(\d\d)-(\d\d) (\d\d:\d\d)/.exec(i||"");return o?`${Number(o[3])}. ${xe[Number(o[2])-1]} kl. ${o[4]}`:""}var se=`/* \xC6fingas\xED\xF0an (permixer.js). Sprauta\xF0 inn \xFAr JS, allt undir .pm */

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
  background: #1b1b1b;
  border: 1px solid var(--pm-line);
  border-radius: 4px;
}

.pm-link-form button {
  flex: none;
  width: auto;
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
`;var oe=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],pe={Db:"C#",Eb:"D#",Gb:"F#",Ab:"G#",Bb:"A#"},ke=[["Taktur",/drum|kick|snare|perc|trommu|slagverk|bass/],["Kassag\xEDtarar",/acoustic|akust|kassa/],["Rafg\xEDtarar",/guit|gítar|gitar|gtr/],["Hlj\xF3mbor\xF0",/piano|píanó|keys|organ|orgel|synth|rhodes|hljómb/],["S\xF6ngur",/vocal|vox|voice|söng|rödd|kór|choir|backing/],["Bl\xE1stur",/trombone|trumpet|sax|horn|básún|trompet|brass|blást/],["Anna\xF0",/.*/]],we=["Taktur","Rafg\xEDtarar","Kassag\xEDtarar","Hlj\xF3mbor\xF0","S\xF6ngur","Bl\xE1stur","Anna\xF0"],Se=`<svg viewBox="0 0 10 16" aria-hidden="true">${[3,8,13].map(i=>`<circle cx="2.5" cy="${i}" r="1.5"/><circle cx="7.5" cy="${i}" r="1.5"/>`).join("")}</svg>`,Lt="pm-lagalisti",le="pm-transpose",$e=[["both","B\xE6\xF0i"],["chords","Hlj\xF3mar"],["lyrics","Texti"]];function T(i){return(i||"").replace(/[​-‏﻿]/g,"").trim()}var Ee={\u00F0:"d",\u00FE:"th",\u00E6:"ae",\u00F6:"o"};function At(i){return T(i).toLowerCase().replace(/[ðþæö]/g,o=>Ee[o]).normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}function Le(i){let o=[],l=/([^\s:,;][^:,;\n]*?)\s*:\s*(https?:\/\/[^\s,;]+)/g,m;for(;m=l.exec(i.getAttribute("data-pm-stems")||"");)o.push([T(m[1]),m[2]]);Array.from(i.attributes).forEach(v=>{let s=T(v.value);v.name.startsWith("data-stem-")&&/^https?:\/\//.test(s)&&o.push([v.name.slice(10),s])});let g=new Set;return o.map(([v,s],A)=>{let y=At(v)||`stem-${A+1}`;for(;g.has(y);)y+="-2";return g.add(y),{id:y,name:v,url:s}})}function Ae(i){let o=i.split(":").map(Number);return!o.length||o.some(l=>!Number.isFinite(l))?null:o.reduce((l,m)=>l*60+m,0)}function ze(i){return T(i).split(/[\s,;]+/).filter(Boolean).map(Ae)}function Te(i){return Array.from(i.querySelectorAll("[data-chords]")).map(o=>{let l=o.parentElement,m=T(o.getAttribute("data-chords")||o.textContent),g=l.querySelector(".w-richtext"),v=!!T(g?.textContent);if(!m&&!v)return null;let s=T(l.querySelector(".kafli-repeat")?.lastElementChild?.textContent);return{label:T(l.querySelector("h1, h2, h3, h4")?.textContent),chords:m,repeat:/^\d+$/.test(s)?Number(s):null,lyrics:v?g:null,start:null}}).filter(Boolean)}function Ce(){return Array.from(document.querySelectorAll("[data-pm-song]")).map((i,o)=>{let l=i.closest(".w-dyn-item")||i.parentElement,m=T(i.getAttribute("data-pm-title"))||T(l.querySelector("h1, h2")?.textContent)||`Lag ${o+1}`,g=At(i.getAttribute("data-pm-song"))||At(m)||`lag-${o+1}`,v=Te(l),s=ze(i.getAttribute("data-pm-times"));return v.forEach((A,y)=>{A.start=s[y]??null}),{id:g,title:m,stems:Le(i),sections:v}})}function b(i){return String(i).replace(/[&<>"']/g,o=>`&#${o.charCodeAt(0)};`)}function J(i){if(!Number.isFinite(i))return"0:00";let o=Math.max(0,Math.floor(i));return`${Math.floor(o/60)}:${String(o%60).padStart(2,"0")}`}function je(i){let o=i.replace(/([a-zA-Zþæöðáéíóúý])(\d+)$/,"$1 $2");return o.charAt(0).toUpperCase()+o.slice(1)}function Me(i){let o=i.name.toLowerCase();return ke.find(([,l])=>l.test(o))[0]}function me(i,o){return i.split("/").map((l,m)=>{let g=l.match(m?/^([A-Ga-g])([#b]?)(.*)$/:/^([A-G])([#b]?)(.*)$/);if(!g)return l;let v=g[1].toUpperCase(),s=pe[v+g[2]]||v+g[2],A=oe.indexOf(s);if(A<0)return l;let y=oe[((A+o)%12+12)%12];return(v===g[1]?y:y.toLowerCase())+g[3]}).join("/")}function Ne(i,o){return o?i.split(/(\s+|-+)/).map(l=>/^(\s+|-+)?$/.test(l)?l:me(l,o)).join(""):i}function He(i){for(let o of i.sections){let l=o.chords.match(/[A-G][#b]?/);if(l)return pe[l[0]]||l[0]}return null}function Oe(){let i=Ce();if(!i.length)return;if(!document.querySelector("style[data-pm-style]")){let t=document.createElement("style");t.setAttribute("data-pm-style",""),t.textContent=se,document.head.appendChild(t)}let o=document.querySelector("[data-pm-song]").closest(".w-dyn-list"),l=document.querySelector("[data-pm-app]");l||(l=document.createElement("div"),(o||document.body).before(l)),o&&(o.hidden=!0),l.classList.add("pm");let m=Zt();i.forEach(t=>{m.define({id:t.id,tracks:t.stems.map(({id:e,url:n})=>({id:e,url:n}))})});let g=new Map;try{Object.entries(JSON.parse(localStorage.getItem(le)||"{}")).forEach(([t,e])=>{Number.isInteger(e)&&e&&g.set(t,e)})}catch{}let v="both",s=i.find(t=>`#${t.id}`===location.hash)||i[0],A=!1,y=-1,P=new Map(i.map(t=>[t.id,t])),c=null,f=null,C=null,$=!1,pt=0,R="",W=!!document.querySelector('[data-pm-setlist="off"]'),z="",Q=0,M="",F=0,X="",D=new Map;l.innerHTML=`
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
        <div class="pm-views" role="group" aria-label="S\xFDn">${$e.map(([t,e])=>`<button type="button" data-pm-view="${t}">${e}</button>`).join("")}</div>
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
    </aside>`;let x=t=>l.querySelector(`[data-pm-el="${t}"]`),p={nav:x("nav"),step:x("step"),per:x("per"),introBox:x("intro-box"),introHint:x("intro-hint"),save:x("save"),status:x("status"),toolbar:x("toolbar"),title:x("title"),play:x("play"),time:x("time"),seek:x("seek"),note:x("note"),structure:x("structure"),key:x("key"),sections:x("sections"),count:x("count"),reset:x("reset"),strips:x("strips")};function N(t=s){return m.getSong(t.id)?.duration||0}function de(t,e){let n=t.sections.slice(e+1).find(a=>a.start!==null);return n?n.start:N(t)}function E(t){return c?.rows.get(t)?.lag||P.get(t)?.title||t}function mt(){if(!c)return{listed:i.map(e=>e.id),other:[]};let t=f||c.order;return{listed:t,other:i.map(e=>e.id).filter(e=>!t.includes(e))}}function w(t){let{listed:e,other:n}=mt(),a=!!f,r=(u,B)=>{let H=e.indexOf(u),O=a?H===-1?`<span class="pm-order"><button type="button" data-pm-add="${b(u)}" aria-label="Setja ${b(E(u))} \xE1 listann">+</button></span>`:`<span class="pm-order">
              <button type="button" data-pm-move="${b(u)}" data-pm-by="-1" ${H===0?"disabled":""} aria-label="F\xE6ra ${b(E(u))} upp">\u2191</button>
              <button type="button" data-pm-move="${b(u)}" data-pm-by="1" ${H===e.length-1?"disabled":""} aria-label="F\xE6ra ${b(E(u))} ni\xF0ur">\u2193</button>
              <button type="button" data-pm-remove="${b(u)}" aria-label="Taka ${b(E(u))} af listanum">\xD7</button>
            </span>`:"";return`<li>${a?`<span class="pm-grip" data-pm-grip="${b(u)}" title="Draga til" aria-hidden="true">${Se}</span>`:""}<button type="button" data-pm-pick="${b(u)}" aria-current="${u===s.id}">
          <span class="pm-num">${B===null?"\u2013":String(B+1).padStart(2,"0")}</span>
          <span>${b(E(u))}</span></button>${O}</li>`},d=()=>`<label class="pm-who">\xC9g er <select data-pm-who>
            <option value="">veldu</option>
            ${c.names.map(u=>`<option ${u===q.get()?"selected":""}>${b(u)}</option>`).join("")}
          </select></label>`,h="";if(c){let u=e.map(O=>ie(c.rows.get(O)?.lengd)),B=u.filter(O=>O===null).length,H=u.reduce((O,K)=>O+(K||0),0);h=`<div class="pm-songs-head">
          <span class="pm-total">${e.length} l\xF6g \xB7 ${J(H)}${B?` <small>(${B} \xE1n lengdar)</small>`:""}</span>
          ${d()}
          ${a||c.stale?"":'<button type="button" class="pm-link" data-pm-order="edit">Breyta r\xF6\xF0</button>'}
          ${t?`<p class="pm-status">${b(t)}</p>`:""}
          <p class="pm-status${M?" is-warning":""}" data-pm-el="synced">${b(Dt())}</p>
        </div>`}else z&&(h=`<div class="pm-songs-head">
          <p class="pm-status${z==="loading"?"":" is-warning"}" data-pm-el="link-status">${ue[z]}</p>
          ${z==="nokey"||z==="badkey"?`<form class="pm-link-form" data-pm-el="link-form">
                  <input data-pm-el="link" placeholder="L\xEDma hlekkinn h\xE9r" aria-label="Hlekkur bandsins" autocomplete="off" autocapitalize="off" spellcheck="false">
                  <button type="submit" class="pm-save">Tengja</button>
                </form>`:""}
        </div>`);let L=a?`<div class="pm-order-foot">
          ${q.get()?"":d()}
          <button type="button" class="pm-save" data-pm-order="save">Vista r\xF6\xF0</button>
          <button type="button" class="pm-link" data-pm-order="cancel">H\xE6tta vi\xF0</button>
          <p class="pm-status" data-pm-el="order-status" aria-live="polite"></p>
        </div>`:"";C=null,p.nav.classList.remove("is-dragging"),p.nav.classList.toggle("is-editing",a),p.nav.innerHTML=`${h}
      <ol>${e.filter(u=>P.has(u)).map(u=>r(u,e.indexOf(u))).join("")}</ol>
      ${n.length?`<p class="pm-songs-sub">Utan lagalista</p><ul>${n.map(u=>r(u,null)).join("")}</ul>`:""}
      ${L}`}function dt(){let{listed:t}=mt(),e=t.indexOf(s.id);return e===-1?$&&c?[t[pt-1]||null,t[pt]||null]:[null,null]:(pt=e,[t[e-1]||null,t[e+1]||null])}function Z(){let[t,e]=dt(),[n,a]=p.step.querySelectorAll("[data-pm-step]"),r=c||W;n.hidden=!r||!t,a.hidden=!r||!e,n.dataset.pmTarget=t||"",a.dataset.pmTarget=e||"",n.textContent=t?`\u2190 ${E(t)}`:"",a.textContent=e?`N\xE6st: ${E(e)} \u2192`:""}let ct=["kynning","notur","lengd"],U=t=>p.per.querySelector(`[data-pm-field="${t}"]`);function tt(t=s.id){return c?.rows.get(t)||null}function zt(){let t=tt();return t?ct.filter(e=>U(e).value!==(t[e]||"")):[]}function et(t){let e=tt();if(p.per.hidden=!e||c.stale,p.per.hidden)return;let n=D.get(s.id)||e;ct.forEach(a=>{U(a).value!==(n[a]||"")&&(U(a).value=n[a]||"")}),p.introHint.textContent=e.kynning.trim()?"":"(engin enn)",V(t)}function V(t){let e=tt(),n=zt();n.length?D.set(s.id,Object.fromEntries(ct.map(a=>[a,U(a).value]))):D.delete(s.id),p.save.disabled=!n.length,p.status.classList.toggle("is-warning",!!t||n.length>0),p.status.textContent=t||(n.length?"\xD3vista\xF0ar breytingar":e.breytt&&e.breyttAf?`S\xED\xF0ast vista\xF0 ${Et(e.breytt)} af ${e.breyttAf}`:"")}function nt(){let t=s;w(),Z(),et(),p.title.textContent=E(t.id),p.play.disabled=!t.stems.length,p.note.hidden=!!t.stems.length,p.note.textContent=t.missing?"Ekki komi\xF0 \xED mixerinn: bara kynning og n\xF3tur.":"Engin stem fyrir \xFEetta lag \u2014 bara hlj\xF3mar og texti.",p.toolbar.hidden=!t.sections.length,y=-1,Tt(),ut(),Mt(),Nt(),at(m.getTime(t.id)),$&&xt()}function Tt(){let t=s,n=!!N(t)&&t.sections.some(a=>a.start!==null);p.structure.hidden=!t.sections.length,p.structure.innerHTML=t.sections.map((a,r)=>{let d=n&&a.start!==null?Math.max(1,de(t,r)-a.start):1,h=n&&a.start!==null?"button":"div";return`<${h} ${h==="button"?'type="button"':""} class="pm-seg" data-pm-seg="${r}"
          style="flex-grow:${d}"><span>${b(a.label||`Kafli ${r+1}`)}</span></${h}>`}).join("")}function ut(){Ct(p.sections,s,!0),l.querySelectorAll("[data-pm-view]").forEach(t=>{t.setAttribute("aria-pressed",t.dataset.pmView===v?"true":"false")})}function Ct(t,e,n){let a=g.get(e.id)||0;t.dataset.view=v,t.innerHTML="",e.sections.forEach((r,d)=>{let h=document.createElement("section");h.className="pm-section",h.dataset.pmSection=d;let L=n&&r.start!==null&&e.stems.length;if(h.innerHTML=`
        <${L?'button type="button"':"div"} class="pm-section-head" ${L?`data-pm-jump="${d}"`:""}>
          <span class="pm-label">${b(r.label||`Kafli ${d+1}`)}${r.repeat?` \xD7${r.repeat}`:""}</span>
          ${r.start!==null?`<span class="pm-start">${J(r.start)}</span>`:""}
        </${L?"button":"div"}>
        ${r.chords?`<div class="pm-chords">${b(Ne(r.chords,a))}</div>`:""}`,r.lyrics){let u=document.createElement("div");u.className="pm-lyrics",u.append(...Array.from(r.lyrics.cloneNode(!0).childNodes)),h.appendChild(u)}t.appendChild(h)})}function jt(t){let e=g.get(s.id)||0,n=He(s),a=e>0?`+${e}`:e<0?`${e}`:"";return n?`${me(n,e)}${a?` (${a})`:""}`:a||t}function Mt(){p.key.textContent=jt("T\xF3nn")}function Nt(){let t=s,e=m.getSong(t.id);if(!t.stems.length){p.strips.innerHTML="",p.count.textContent="Engar r\xE1sir",p.reset.hidden=!0;return}p.reset.hidden=!1;let n=new Map;t.stems.forEach((a,r)=>{let d=Me(a);n.has(d)||n.set(d,[]),n.get(d).push({stem:a,track:e.tracks[r]})}),p.strips.innerHTML=we.filter(a=>n.has(a)).map(a=>`<div class="pm-group"><div class="pm-group-name">${a}</div>${n.get(a).map(({stem:r,track:d})=>`<div class="pm-strip" data-pm-strip="${b(r.id)}">
              <span class="pm-strip-name">${b(je(r.name))}</span>
              <button type="button" class="pm-ms" data-pm-mute aria-pressed="${d.muted}" aria-label="\xDEagga ${b(r.name)}">M</button>
              <button type="button" class="pm-ms" data-pm-solo aria-pressed="${d.soloed}" aria-label="S\xF3l\xF3 ${b(r.name)}">S</button>
              <input type="range" class="pm-vol" data-pm-vol min="0" max="1" step="0.01" value="${d.volume}" aria-label="Styrkur ${b(r.name)}">
              <input type="range" class="pm-pan" data-pm-pan min="-1" max="1" step="0.01" value="${d.pan}" aria-label="Pan ${b(r.name)}">
            </div>`).join("")}</div>`).join(""),Ht()}function Ht(){let t=m.getSong(s.id);if(!t)return;let e=t.tracks.some(a=>a.soloed),n=0;t.tracks.forEach(a=>{let r=p.strips.querySelector(`[data-pm-strip="${CSS.escape(a.id)}"]`),d=a.muted||e&&!a.soloed;d||(n+=1),r&&(r.classList.toggle("is-silent",d),r.querySelector("[data-pm-mute]").setAttribute("aria-pressed",a.muted),r.querySelector("[data-pm-solo]").setAttribute("aria-pressed",a.soloed))}),p.count.textContent=`${n} af ${t.tracks.length} r\xE1sum`}function at(t){let e=N();p.time.textContent=`${J(t)} / ${J(e)}`,A||(p.seek.value=e?Math.round(t/e*1e3):0),p.structure.style.setProperty("--pm-progress",e?`${t/e*100}%`:"0%");let n=-1;s.sections.forEach((a,r)=>{a.start!==null&&t>=a.start&&(n=r)}),n!==y&&(y=n,l.querySelectorAll("[data-pm-seg], [data-pm-section]").forEach(a=>{let r=Number(a.dataset.pmSeg??a.dataset.pmSection);a.classList.toggle("is-current",r===n)}))}function gt(t){let e=i.find(r=>r.id===t);if(!e||e===s)return;let n=m.isPlaying(s.id);s=e;let a=new URL(location.href);a.hash=e.id,history.replaceState(history.state,"",a.href),e.stems.length?n?m.play(e.id):m.select(e.id):m.pause(),nt()}function Ot(){s.stems.length&&(m.isPlaying(s.id)?m.pause(s.id):m.play(s.id))}function qt(t){let e=s.sections[t]?.start;e!=null&&(m.isPlaying(s.id)?m.seek(e,s.id):(m.seek(e,s.id),m.play(s.id)))}function Pt(t){let e=(((g.get(s.id)||0)+t+6)%12+12)%12-6;e?g.set(s.id,e):g.delete(s.id);try{localStorage.setItem(le,JSON.stringify(Object.fromEntries(g)))}catch{}ut(),Mt(),y=-1,at(m.getTime(s.id))}function rt(t){let e=dt()[t<0?0:1];e&&gt(e)}function ft(t){let e=new Map(t.map(n=>[n.id,n]));D.forEach((n,a)=>{let r=c?.rows?.get(a);r&&e.set(a,r)}),t.forEach(n=>{if(P.has(n.id))return;let a={id:n.id,title:n.lag,stems:[],sections:[],missing:!0};i.push(a),P.set(n.id,a)}),c={...c,rows:e,order:t.filter(n=>n.rod!==null).map(n=>n.id)}}function ce(){try{let t=JSON.parse(localStorage.getItem(Lt)||"null");return t?.log&&t.nofn?t:null}catch{return null}}function Rt(t,e=c.names){try{localStorage.setItem(Lt,JSON.stringify({nofn:e,log:t,kl:Date.now()}))}catch{}}let ue={nokey:"\xDEetta er ekki t\xF3nleikar\xF6\xF0in: t\xE6ki\xF0 er ekki me\xF0 hlekk bandsins.",badkey:"Hlekkurinn gildir ekki, svo t\xF3nleikar\xF6\xF0in s\xE9st ekki. Biddu \xD3la um n\xFDjan.",loading:"S\xE6ki t\xF3nleikar\xF6\xF0ina \u2026",failed:"N\xE1\xF0i ekki \xED t\xF3nleikar\xF6\xF0ina. Reyni aftur sj\xE1lfkrafa."};function Dt(){let t=new Date(Q),e=r=>String(r).padStart(2,"0"),n=`${e(t.getHours())}:${e(t.getMinutes())}`,a=t.toDateString()===new Date().toDateString()?`kl. ${n}`:Et(`${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())} ${n}`);return M?`${M} \xDEetta er r\xF6\xF0in fr\xE1 ${a}.`:c.stale?"S\xE6ki n\xFDjustu r\xF6\xF0ina \u2026":`R\xF6\xF0in s\xF3tt ${a}`}function It(){let t=l.querySelector('[data-pm-el="synced"]');t&&(t.textContent=Dt(),t.classList.toggle("is-warning",!!M))}async function Bt(){if(W)return;if(R=ae().key,!R){z="nokey",w(),$&&vt();return}let t=(n,a)=>{let r=s;c={...c,key:R,names:n.nofn,stale:a},X=JSON.stringify(n),ft(n.log),!location.hash&&c.order.length&&!m.isPlaying(s.id)&&(s=P.get(c.order[0])),s!==r?nt():Gt()},e=ce();z="loading",e?(Q=e.kl,t({log:e.log,nofn:e.nofn},!0)):w(),await Ft(t)}let ge=3e4,ht=!1,Kt=0;async function Ft(t){if(!R||ht||f||document.visibilityState!=="visible")return;ht=!0,Kt=Date.now();let e=F,n;try{let a=await Promise.race([lt(R,{action:"lagalisti"}),new Promise((d,h)=>{n=setTimeout(()=>h(new Error("Ekkert svar.")),2e4)})]);if(!a.ok)throw new Error(a.villa);if(e!==F||f)return;Q=Date.now(),M="",Rt(a.log,a.nofn);let r={log:a.log,nofn:a.nofn};t?t(r,!1):(!c||c.stale||JSON.stringify(r)!==X)&&(c={...c,key:R,names:a.nofn,stale:!1},X=JSON.stringify(r),ft(a.log),Gt()),It()}catch(a){if(a.badKey){if(R="",t||!c){c=null,z="badkey";try{localStorage.removeItem(Lt)}catch{}(!P.get(s.id)||s.missing)&&(s=i[0]),nt();return}M="Hlekkurinn gildir ekki lengur."}else M="N\xE6 ekki sambandi.";c?It():(z="failed",w())}finally{clearTimeout(n),ht=!1}}function Gt(){w(),Z(),et(),p.title.textContent=E(s.id),$&&vt()}function it(){Date.now()-Kt>3e3&&Ft()}document.addEventListener("visibilitychange",it),["pageshow","focus","online"].forEach(t=>window.addEventListener(t,it)),setInterval(it,ge),p.nav.addEventListener("submit",t=>{if(t.preventDefault(),re(t.target.querySelector("input").value)){Bt();return}let e=p.nav.querySelector('[data-pm-el="link-status"]');e&&(e.textContent="\xDEetta er ekki hlekkur bandsins. Hann endar \xE1 ?k= og l\xF6ngum k\xF3\xF0a.")});async function fe(){let t=tt(),e=zt();if(!t||!e.length)return;if(!q.get()){V("Veldu fyrst hver \xFE\xFA ert, efst \xED lagalistanum.");return}let n=s.id,a=Object.fromEntries(e.map(r=>[r,U(r).value]));p.save.disabled=!0,p.status.textContent="Vista \u2026",F+=1;try{let r=await lt(c.key,{action:"lagVista",id:n,hver:q.get(),breytt:t.breytt,reitir:a});if(r.arekstur){c.rows.set(n,r.lag),s.id===n&&V(r.villa);return}if(!r.ok)throw new Error(r.villa);c.rows.set(n,r.lag),D.delete(n),F+=1,s.id===n&&et(),w()}catch(r){s.id===n&&V(`T\xF3kst ekki a\xF0 vista. ${r.message}`)}}function _(t){let e=l.querySelector('[data-pm-el="order-status"]');e&&(e.textContent=t)}async function he(){if(!q.get()){_("Veldu fyrst hver \xFE\xFA ert.");return}let t=c.order,e=f;if(e.join(`
`)===t.join(`
`)){f=null,w();return}_("Vista \u2026"),F+=1;try{let n=await lt(c.key,{action:"rodVista",hver:q.get(),adur:t,rod:e.map(a=>({id:a,lag:E(a)}))});if(!n.ok&&!n.arekstur)throw new Error(n.villa);F+=1,Q=Date.now(),M="",X=JSON.stringify({log:n.log,nofn:c.names}),ft(n.log),f=n.arekstur?[...c.order]:null,Rt(n.log),w(n.arekstur?"":"R\xF6\xF0in er vistu\xF0."),Z(),D.has(s.id)||et(),n.arekstur&&_(n.villa)}catch(n){_(`T\xF3kst ekki a\xF0 vista. ${n.message}`)}}l.addEventListener("click",t=>{let e=t.target.closest("button");if(!e||!l.contains(e))return;let n=e.dataset;if(n.pmPick)gt(n.pmPick);else if(n.pmTarget)gt(n.pmTarget);else if(n.pmEl==="stage-open")Vt(!0);else if(n.pmOrder==="edit")f=[...c.order],w();else if(n.pmOrder==="cancel")f=null,w(),Z(),it();else if(n.pmOrder==="save")he();else if(n.pmMove){let a=f.indexOf(n.pmMove),r=a+Number(n.pmBy);a!==-1&&r>=0&&r<f.length&&([f[a],f[r]]=[f[r],f[a]],w(),l.querySelector(`[data-pm-move="${CSS.escape(n.pmMove)}"][data-pm-by="${n.pmBy}"]:not(:disabled)`)?.focus())}else if(n.pmRemove)f=f.filter(a=>a!==n.pmRemove),w();else if(n.pmAdd)f=[...f,n.pmAdd],w();else if(n.pmEl==="play")Ot();else if(n.pmSeg!==void 0)qt(Number(n.pmSeg));else if(n.pmJump!==void 0)qt(Number(n.pmJump));else if(n.pmView)v=n.pmView,ut(),y=-1,at(m.getTime(s.id));else if(n.pmTranspose)Pt(Number(n.pmTranspose));else if(n.pmEl==="reset")m.resetMix(s.id),Nt();else if(n.pmMute!==void 0||n.pmSolo!==void 0){let a=e.closest("[data-pm-strip]").dataset.pmStrip,r=m.getSong(s.id).tracks.find(h=>h.id===a),d=n.pmMute!==void 0?"muted":"soloed";m.setTrack(s.id,a,{[d]:!r[d]}),Ht()}});function Jt(t){let{li:e,ph:n,offset:a}=C,r=p.nav,d=r.getBoundingClientRect(),h=r.querySelector(".pm-order-foot").getBoundingClientRect(),L=Math.max(d.top,0),u=Math.min(d.bottom,h.top,innerHeight);t<L+32?r.scrollTop-=12:t>u-24&&(r.scrollTop+=12);let B=u-d.top+r.scrollTop-e.offsetHeight;e.style.top=`${Math.min(B,t-d.top+r.scrollTop-a)}px`;let H=r.querySelector("ol"),K=[...r.querySelectorAll("ol > li, .pm-songs-sub, ul > li")].filter(ot=>ot!==e&&ot!==n).find(ot=>{let Xt=ot.getBoundingClientRect();return t<Xt.top+Xt.height/2});K?K.matches(".pm-songs-sub")?H.append(n):K.previousElementSibling!==n&&K.before(n):(r.querySelector("ul")||H).append(n)}p.nav.addEventListener("pointerdown",t=>{let e=t.target.closest("[data-pm-grip]");if(!e||!f||C||t.button!==0)return;t.preventDefault();let n=e.closest("li"),a=n.getBoundingClientRect(),r=document.createElement("li");r.className="pm-drop",r.style.height=`${a.height}px`,n.after(r),C={li:n,ph:r,id:e.dataset.pmGrip,offset:t.clientY-a.top,pointer:t.pointerId},e.setPointerCapture(t.pointerId),n.classList.add("is-dragging"),p.nav.classList.add("is-dragging"),Jt(t.clientY)}),p.nav.addEventListener("pointermove",t=>{C&&t.pointerId===C.pointer&&Jt(t.clientY)});function Ut(t){if(!C||t.pointerId!==C.pointer)return;let{li:e,ph:n,id:a}=C;t.type==="pointerup"&&p.nav.contains(n)&&(f=[...p.nav.querySelectorAll("ol > li")].filter(d=>d!==e).map(d=>d===n?a:d.querySelector("[data-pm-grip]")?.dataset.pmGrip).filter(Boolean).concat(f.filter(d=>!P.has(d)))),w()}p.nav.addEventListener("pointerup",Ut),p.nav.addEventListener("pointercancel",Ut);let bt="pm-svidshamur",S=document.createElement("div");S.className="pm-stage",S.hidden=!0,S.setAttribute("role","dialog"),S.setAttribute("aria-label","Svi\xF0shamur"),S.innerHTML=`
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
    </div>`,document.body.appendChild(S);let k=Object.fromEntries([...S.querySelectorAll("[data-pm-st]")].map(t=>[t.dataset.pmSt.replace(/-(\w)/g,(e,n)=>n.toUpperCase()),t]));function vt(){let{listed:t}=mt(),e=t.indexOf(s.id),[n,a]=dt();k.pos.textContent=e===-1?"\u2013":`${String(e+1).padStart(2,"0")} / ${t.length}`;let r=!c&&!W&&z!=="loading";k.pos.classList.toggle("is-warning",r),r&&(k.pos.textContent+=" \xB7 ekki t\xF3nleikar\xF6\xF0in"),k.title.textContent=E(s.id),k.key.textContent=jt("\xB10"),k.next.textContent=a?`N\xE6st: ${E(a)}`:e===t.length-1?"S\xED\xF0asta lag":"",k.prev.hidden=!n,k.nextEdge.hidden=!a}function xt(){vt(),Ct(k.body,s,!1),s.sections.length?yt():(k.body.innerHTML='<p class="pm-stage-empty">Engir hlj\xF3mar e\xF0a texti komnir fyrir \xFEetta lag.</p>',k.body.style.columnCount=1,k.body.style.fontSize="24px")}function yt(){let t=k.body,e=()=>t.scrollHeight<=t.clientHeight+1&&t.scrollWidth<=t.clientWidth+1,n=t.clientWidth>t.clientHeight*1.1?[1,2,3]:[1,2],a={size:12,cols:1};n.forEach(r=>{t.style.columnCount=r;let d=12,h=64;for(;h-d>.5;){let L=(d+h)/2;t.style.fontSize=`${L}px`,e()?d=L:h=L}d>a.size*1.08&&(a={size:d,cols:r})}),t.style.columnCount=a.cols,t.style.fontSize=`${Math.floor(a.size)}px`,t.scrollTop=0,t.scrollLeft=0}let j=null,st=!1;function kt(t){j&&(st=!1),k.awake.hidden=!t||!!j||st,k.awake.textContent=navigator.wakeLock?"Skj\xE1rinn getur slokkna\xF0. Snertu skj\xE1inn til a\xF0 halda honum vakandi.":"\xDEetta t\xE6ki getur ekki haldi\xF0 skj\xE1num vakandi. Stilltu Auto-Lock \xE1 Never."}async function G(){if(!(!$||j||document.visibilityState!=="visible")){if(!navigator.wakeLock){kt(!0);return}try{let t=await navigator.wakeLock.request("screen");if(j||!$){t.release().catch(()=>{});return}j=t,t.addEventListener("release",()=>{j===t&&(j=null,G())}),kt(!1)}catch{kt(!0)}}}["visibilitychange","fullscreenchange","webkitfullscreenchange"].forEach(t=>{document.addEventListener(t,G)}),["pointerup","touchend","click"].forEach(t=>S.addEventListener(t,G)),setInterval(G,15e3);function Vt(t){$=!0;try{localStorage.setItem(bt,"1")}catch{}if(S.hidden=!1,document.documentElement.classList.add("pm-stage-on"),G(),t){let e=document.documentElement;try{(e.requestFullscreen||e.webkitRequestFullscreen)?.call(e)?.catch?.(()=>{})}catch{}}Yt(),xt(),document.fonts?.ready.then(()=>$&&yt())}function _t(){$=!1;try{localStorage.removeItem(bt)}catch{}S.hidden=!0,document.documentElement.classList.remove("pm-stage-on");let t=j;j=null,t?.release().catch(()=>{}),k.awake.hidden=!0,st=!1;try{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.webkitFullscreenElement&&document.webkitExitFullscreen()}catch{}history.state?.pmStage&&history.back()}function Yt(){if(history.state?.pmStage)return;let t=new URL(location.href);t.hash=s.id,history.pushState({...history.state,pmStage:!0},"",t.href)}window.addEventListener("popstate",()=>{if($)Yt();else if(location.hash!==`#${s.id}`){let t=new URL(location.href);t.hash=s.id,history.replaceState(history.state,"",t.href)}});let wt=!1;window.addEventListener("resize",()=>{!$||wt||(wt=!0,requestAnimationFrame(()=>{wt=!1,$&&yt()}))});let I=null,Wt=0;S.addEventListener("pointerdown",t=>{I={x:t.clientX,y:t.clientY,id:t.pointerId}}),S.addEventListener("pointerup",t=>{if(!I||t.pointerId!==I.id)return;let e=t.clientX-I.x,n=t.clientY-I.y;I=null,Math.abs(e)>60&&Math.abs(e)>2*Math.abs(n)&&(Wt=performance.now(),rt(e<0?1:-1))}),S.addEventListener("pointercancel",()=>{I=null}),S.addEventListener("click",t=>{if(performance.now()-Wt<500)return;let e=t.target.closest("button");e&&(e.dataset.pmSt==="close"?_t():e.dataset.pmSt==="awake"?(st=!0,e.hidden=!0):e.dataset.pmStStep?rt(Number(e.dataset.pmStStep)):e.dataset.pmStTr&&(Pt(Number(e.dataset.pmStTr)),xt()))}),p.per.addEventListener("submit",t=>{t.preventDefault(),fe()}),l.addEventListener("change",t=>{t.target.matches("[data-pm-who]")&&(q.set(t.target.value),l.querySelectorAll("[data-pm-who]").forEach(e=>{e.value=t.target.value}),_(""))}),window.addEventListener("beforeunload",t=>{D.size&&(t.preventDefault(),t.returnValue="")}),l.addEventListener("input",t=>{if(t.target.closest("[data-pm-field]")){V();return}let e=t.target.closest("[data-pm-strip]");if(e){let n=t.target.matches("[data-pm-vol]")?"volume":"pan";m.setTrack(s.id,e.dataset.pmStrip,{[n]:parseFloat(t.target.value)})}else t.target===p.seek&&(A=!0,p.time.textContent=`${J(p.seek.value/1e3*N())} / ${J(N())}`)}),p.seek.addEventListener("change",()=>{A=!1;let t=N();t&&m.seek(p.seek.value/1e3*t,s.id)});let Qt={ArrowLeft:-1,ArrowUp:-1,PageUp:-1,ArrowRight:1,ArrowDown:1,PageDown:1};document.addEventListener("keydown",t=>{if(!(t.repeat||t.altKey||t.ctrlKey||t.metaKey)){if($){G(),Qt[t.key]?(t.preventDefault(),rt(Qt[t.key])):t.key==="Escape"?_t():t.code==="Space"&&t.preventDefault();return}if(t.code==="Space"){if(t.target.closest?.("textarea, select, [contenteditable], input:not([type=range])"))return;t.preventDefault(),Ot()}else if((t.key==="ArrowLeft"||t.key==="ArrowRight")&&(c||W)&&!f){if(t.target.closest?.("textarea, select, input, [contenteditable]"))return;t.preventDefault(),rt(t.key==="ArrowLeft"?-1:1)}}}),m.on("state",({songId:t,state:e})=>{t===s.id&&(p.play.dataset.state=e,p.play.setAttribute("aria-label",e==="playing"?"Gera hl\xE9":"Spila"))}),m.on("time",({songId:t,time:e})=>{t===s.id&&(p.structure.dataset.duration!==String(N())&&(p.structure.dataset.duration=String(N()),Tt(),y=-1),at(e))}),nt(),Bt();try{localStorage.getItem(bt)&&Vt(!1)}catch{}console.log(`permixer: ${i.length} l\xF6g`)}export{Oe as default};
//# sourceMappingURL=permixer.js.map
