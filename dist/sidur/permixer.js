import{a as re}from"./chunk-IQVD34ZK.js";import"./chunk-FW4363Y4.js";function At(i){try{return localStorage.getItem(i)||""}catch{return""}}function Z(i,s){try{s?localStorage.setItem(i,s):localStorage.removeItem(i)}catch{}}function ie(i,s){let p=new URL(location.href),v=(p.searchParams.get(i)||"").trim();if(!v)return{lykill:At(s),nyr:!1};Z(s,v),p.searchParams.delete(i);try{history.replaceState(history.state,"",p.href)}catch{}return{lykill:v,nyr:!0}}var $e="Ekkert samband.";function se(i,s){return fetch(i,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(s)}).then(p=>p.json().catch(()=>{throw new Error("Bakendinn svara\xF0i ekki eins og hann \xE1 a\xF0 gera.")}),()=>{throw new Error($e)})}var Ee="https://script.google.com/macros/s/AKfycbzQ-oaSyVQpcWQO2UkB0BkZToo-RlIdZR2Ap3iYBsb7BnAH4wkpNlWotDb_b9rdFHnG/exec",Ct="per-yfirlestur-lykill",oe="per-yfirlestur-hver";function le(){let{lykill:i,nyr:s}=ie("k",Ct);return{key:i,fresh:s}}function pe(i){let s=i.trim(),p=(/[?&]k=([^&#\s]+)/.exec(s)?.[1]||s).trim();return/^[\w-]{8,}$/.test(p)?(Z(Ct,p),!0):!1}var D={get:()=>At(oe),set:i=>Z(oe,i)};async function dt(i,s){let p=await se(Ee,{...s,k:i});if(p.rangurLykill){Z(Ct,"");let v=new Error("Hlekkurinn gildir ekki.");throw v.badKey=!0,v}return p}function me(i){let s=/^(\d{1,2}):(\d\d)$/.exec((i||"").trim());return s?Number(s[1])*60+Number(s[2]):null}var Le=["jan","feb","mar","apr","ma\xED","j\xFAn","j\xFAl","\xE1g\xFA","sep","okt","n\xF3v","des"];function zt(i){let s=/^(\d{4})-(\d\d)-(\d\d) (\d\d:\d\d)/.exec(i||"");return s?`${Number(s[3])}. ${Le[Number(s[2])-1]} kl. ${s[4]}`:""}var de=[{nafn:"Fyrri hluti",atridi:["Sullaveiki Bandormurinn","JOHL IUJV","N\xE1ttfari","Blindfold / Ampop","Haugar"]},{nafn:"Seinni hluti",atridi:["Stafr\xE6nn H\xE1kon","Opandolfo","Per:Segulsvi\xF0","Allir \xE1 svi\xF0"]}];var ce=`/* \xC6fingas\xED\xF0an (permixer.js). Sprauta\xF0 inn \xFAr JS, allt undir .pm */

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

/* Hlj\xF3msveit og stilling, undir titlinum */
.pm-meta {
  margin: -12px 0 20px;
  font-size: 14px;
  color: var(--pm-muted);
}

.pm-meta b {
  font-family: var(--pm-mono);
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--pm-accent);
}

.pm-notes {
  margin-top: 24px;
  font-size: 16px;
  line-height: 1.6;
  color: var(--pm-fg);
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
`;var ue=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],fe={Db:"C#",Eb:"D#",Gb:"F#",Ab:"G#",Bb:"A#"},Ce=[["Taktur",/drum|kick|snare|perc|trommu|slagverk|bass/],["Kassag\xEDtarar",/acoustic|akust|kassa/],["Rafg\xEDtarar",/guit|gítar|gitar|gtr/],["Hlj\xF3mbor\xF0",/piano|píanó|keys|organ|orgel|synth|rhodes|hljómb/],["S\xF6ngur",/vocal|vox|voice|söng|rödd|kór|choir|backing/],["Bl\xE1stur",/trombone|trumpet|sax|horn|básún|trompet|brass|blást/],["Anna\xF0",/.*/]],ze=["Taktur","Rafg\xEDtarar","Kassag\xEDtarar","Hlj\xF3mbor\xF0","S\xF6ngur","Bl\xE1stur","Anna\xF0"],Te=`<svg viewBox="0 0 10 16" aria-hidden="true">${[3,8,13].map(i=>`<circle cx="2.5" cy="${i}" r="1.5"/><circle cx="7.5" cy="${i}" r="1.5"/>`).join("")}</svg>`,Tt="pm-lagalisti",ge="pm-transpose",je=[["both","B\xE6\xF0i"],["chords","Hlj\xF3mar"],["lyrics","Texti"]];function A(i){return(i||"").replace(/[​-‏﻿]/g,"").trim()}var Me={\u00F0:"d",\u00FE:"th",\u00E6:"ae",\u00F6:"o"};function M(i){return A(i).toLowerCase().replace(/[ðþæö]/g,s=>Me[s]).normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}function Ne(i){let s=[],p=/([^\s:,;][^:,;\n]*?)\s*:\s*(https?:\/\/[^\s,;]+)/g,v;for(;v=p.exec(i.getAttribute("data-pm-stems")||"");)s.push([A(v[1]),v[2]]);Array.from(i.attributes).forEach(b=>{let g=A(b.value);b.name.startsWith("data-stem-")&&/^https?:\/\//.test(g)&&s.push([b.name.slice(10),g])});let d=new Set;return s.map(([b,g],u)=>{let S=M(b)||`stem-${u+1}`;for(;d.has(S);)S+="-2";return d.add(S),{id:S,name:b,url:g}})}function Oe(i){let s=i.split(":").map(Number);return!s.length||s.some(p=>!Number.isFinite(p))?null:s.reduce((p,v)=>p*60+v,0)}function He(i){return A(i).split(/[\s,;]+/).filter(Boolean).map(Oe)}function Pe(i){return Array.from(i.querySelectorAll("[data-chords]")).map(s=>{let p=s.parentElement,v=A(s.getAttribute("data-chords")||s.textContent),d=p.querySelector(".w-richtext"),b=!!A(d?.textContent);if(!v&&!b)return null;let g=A(p.querySelector(".kafli-repeat")?.lastElementChild?.textContent);return{label:A(p.querySelector("h1, h2, h3, h4")?.textContent),chords:v,repeat:/^\d+$/.test(g)?Number(g):null,lyrics:b?d:null,start:null}}).filter(Boolean)}function jt(i){let s=A(i);return/^\[[^\]]*\]$/.test(s)?"":s}function Re(i){let s=i.querySelector("[data-pm-notes]");if(!s||!jt(s.textContent))return null;let p=document.createElement("div");for(p.append(...Array.from(s.cloneNode(!0).childNodes)),p.children.length||(p.style.whiteSpace="pre-line");p.lastElementChild&&!A(p.lastElementChild.textContent)&&!A(p.lastChild.textContent);)p.lastChild.remove();return p}function Be(){return Array.from(document.querySelectorAll("[data-pm-song]")).map((i,s)=>{let p=i.closest(".w-dyn-item")||i.parentElement,v=A(i.getAttribute("data-pm-title"))||A(p.querySelector("h1, h2")?.textContent)||`Lag ${s+1}`,d=M(i.getAttribute("data-pm-song"))||M(v)||`lag-${s+1}`,b=Pe(p),g=He(i.getAttribute("data-pm-times"));return b.forEach((u,S)=>{u.start=g[S]??null}),{id:d,title:v,stems:Ne(i),sections:b,band:jt(i.getAttribute("data-pm-band")),tuning:jt(i.getAttribute("data-pm-tuning")),notes:Re(p)}})}function qe(i){let s=de.flatMap(d=>d.atridi).map(d=>[d,...d.split("/")].map(M)),p=[...new Set(i.map(d=>M(d.band)))],v=d=>{let b=M(d.band);if(!b)return 1/0;let g=s.findIndex(u=>u.includes(b));return g===-1?s.length+p.indexOf(b):g};return i.map(d=>({song:d,rank:v(d),band:p.indexOf(M(d.band))})).sort((d,b)=>d.rank===b.rank?d.band-b.band:d.rank-b.rank).map(({song:d})=>d)}function h(i){return String(i).replace(/[&<>"']/g,s=>`&#${s.charCodeAt(0)};`)}function Y(i){if(!Number.isFinite(i))return"0:00";let s=Math.max(0,Math.floor(i));return`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}function De(i){let s=i.replace(/([a-zA-Zþæöðáéíóúý])(\d+)$/,"$1 $2");return s.charAt(0).toUpperCase()+s.slice(1)}function Ie(i){let s=i.name.toLowerCase();return Ce.find(([,p])=>p.test(s))[0]}function he(i,s){return i.split("/").map((p,v)=>{let d=p.match(v?/^([A-Ga-g])([#b]?)(.*)$/:/^([A-G])([#b]?)(.*)$/);if(!d)return p;let b=d[1].toUpperCase(),g=fe[b+d[2]]||b+d[2],u=ue.indexOf(g);if(u<0)return p;let S=ue[((u+s)%12+12)%12];return(b===d[1]?S:S.toLowerCase())+d[3]}).join("/")}function Ke(i,s){return s?i.split(/(\s+|-+)/).map(p=>/^(\s+|-+)?$/.test(p)?p:he(p,s)).join(""):i}function Fe(i){for(let s of i.sections){let p=s.chords.match(/[A-G][#b]?/);if(p)return fe[p[0]]||p[0]}return null}function Ge(){let i=Be();if(!i.length)return;let s=!!document.querySelector('[data-pm-setlist="off"]'),p=M(new URL(location.href).searchParams.get("band")||""),v=s&&p?i.filter(t=>M(t.band)===p):[],d=v.length?v[0].band:"";if(d?i=v:s&&(i=qe(i)),!document.querySelector("style[data-pm-style]")){let t=document.createElement("style");t.setAttribute("data-pm-style",""),t.textContent=ce,document.head.appendChild(t)}let b=document.querySelector("[data-pm-song]").closest(".w-dyn-list"),g=document.querySelector("[data-pm-app]");g||(g=document.createElement("div"),(b||document.body).before(g)),b&&(b.hidden=!0),g.classList.add("pm");let u=re();i.forEach(t=>{u.define({id:t.id,tracks:t.stems.map(({id:e,url:n})=>({id:e,url:n}))})});let S=new Map;try{Object.entries(JSON.parse(localStorage.getItem(ge)||"{}")).forEach(([t,e])=>{Number.isInteger(e)&&e&&S.set(t,e)})}catch{}let ct="both",o=i.find(t=>`#${t.id}`===location.hash)||i[0],ut=!1,U=-1,H=new Map(i.map(t=>[t.id,t])),c=null,y=null,N=null,L=!1,gt=0,I="",j="",tt=0,P="",V=0,et="",K=new Map;g.innerHTML=`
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
      <p class="pm-meta" data-pm-el="meta" hidden></p>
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
      <div class="pm-notes" data-pm-el="notes" hidden></div>
      <div class="pm-structure" data-pm-el="structure"></div>
      <div class="pm-toolbar" data-pm-el="toolbar">
        <div class="pm-views" role="group" aria-label="S\xFDn">${je.map(([t,e])=>`<button type="button" data-pm-view="${t}">${e}</button>`).join("")}</div>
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
    </aside>`;let k=t=>g.querySelector(`[data-pm-el="${t}"]`),l={nav:k("nav"),step:k("step"),per:k("per"),introBox:k("intro-box"),introHint:k("intro-hint"),save:k("save"),status:k("status"),toolbar:k("toolbar"),title:k("title"),meta:k("meta"),notes:k("notes"),play:k("play"),time:k("time"),seek:k("seek"),note:k("note"),structure:k("structure"),key:k("key"),sections:k("sections"),count:k("count"),reset:k("reset"),strips:k("strips")};function R(t=o){return u.getSong(t.id)?.duration||0}function be(t,e){let n=t.sections.slice(e+1).find(a=>a.start!==null);return n?n.start:R(t)}function C(t){return c?.rows.get(t)?.lag||H.get(t)?.title||t}function ft(){if(!c)return{listed:i.map(e=>e.id),other:[]};let t=y||c.order;return{listed:t,other:i.map(e=>e.id).filter(e=>!t.includes(e))}}function Mt(t){let e=new URL(location.href);return e.hash="",t?e.searchParams.set("band",M(t)):e.searchParams.delete("band"),e.href}function ve(t,e){let n=[];return t.forEach((a,r)=>{let m=H.get(a).band;(!n.length||n[n.length-1].band!==m)&&n.push({band:m,rows:[]}),n[n.length-1].rows.push(e(a,r))}),n.map(({band:a,rows:r})=>`<p class="pm-songs-sub">${a?`<a href="${h(Mt(a))}" title="Bara l\xF6g ${h(a)}">${h(a)}</a>`:"Anna\xF0"}</p><ol>${r.join("")}</ol>`).join("")}function $(t){let{listed:e,other:n}=ft(),a=!!y,r=(f,q)=>{let _=e.indexOf(f),z=a?_===-1?`<span class="pm-order"><button type="button" data-pm-add="${h(f)}" aria-label="Setja ${h(C(f))} \xE1 listann">+</button></span>`:`<span class="pm-order">
              <button type="button" data-pm-move="${h(f)}" data-pm-by="-1" ${_===0?"disabled":""} aria-label="F\xE6ra ${h(C(f))} upp">\u2191</button>
              <button type="button" data-pm-move="${h(f)}" data-pm-by="1" ${_===e.length-1?"disabled":""} aria-label="F\xE6ra ${h(C(f))} ni\xF0ur">\u2193</button>
              <button type="button" data-pm-remove="${h(f)}" aria-label="Taka ${h(C(f))} af listanum">\xD7</button>
            </span>`:"";return`<li>${a?`<span class="pm-grip" data-pm-grip="${h(f)}" title="Draga til" aria-hidden="true">${Te}</span>`:""}<button type="button" data-pm-pick="${h(f)}" aria-current="${f===o.id}">
          <span class="pm-num">${q===null?"\u2013":String(q+1).padStart(2,"0")}</span>
          <span>${h(C(f))}</span></button>${z}</li>`},m=()=>`<label class="pm-who">\xC9g er <select data-pm-who>
            <option value="">veldu</option>
            ${c.names.map(f=>`<option ${f===D.get()?"selected":""}>${h(f)}</option>`).join("")}
          </select></label>`,x="";if(c){let f=e.map(z=>me(c.rows.get(z)?.lengd)),q=f.filter(z=>z===null).length,_=f.reduce((z,G)=>z+(G||0),0);x=`<div class="pm-songs-head">
          <span class="pm-total">${e.length} l\xF6g \xB7 ${Y(_)}${q?` <small>(${q} \xE1n lengdar)</small>`:""}</span>
          ${m()}
          ${a||c.stale?"":'<button type="button" class="pm-link" data-pm-order="edit">Breyta r\xF6\xF0</button>'}
          ${t?`<p class="pm-status">${h(t)}</p>`:""}
          <p class="pm-status${P?" is-warning":""}" data-pm-el="synced">${h(Gt())}</p>
        </div>`}else j&&(x=`<div class="pm-songs-head">
          <p class="pm-status${j==="loading"?"":" is-warning"}" data-pm-el="link-status">${ye[j]}</p>
          ${j==="nokey"||j==="badkey"?`<form class="pm-link-form" data-pm-el="link-form">
                  <input data-pm-el="link" placeholder="L\xEDma hlekkinn h\xE9r" aria-label="Hlekkur bandsins" autocomplete="off" autocapitalize="off" spellcheck="false">
                  <button type="submit" class="pm-save">Tengja</button>
                </form>`:""}
        </div>`);d&&(x=`<div class="pm-songs-head">
          <span class="pm-total">${h(d)}</span>
          <a href="${h(Mt(""))}">S\xFDna \xF6ll l\xF6gin</a>
        </div>`);let T=s&&!d&&i.some(f=>f.band),B=a?`<div class="pm-order-foot">
          ${D.get()?"":m()}
          <button type="button" class="pm-save" data-pm-order="save">Vista r\xF6\xF0</button>
          <button type="button" class="pm-link" data-pm-order="cancel">H\xE6tta vi\xF0</button>
          <p class="pm-status" data-pm-el="order-status" aria-live="polite"></p>
        </div>`:"";N=null,l.nav.classList.remove("is-dragging"),l.nav.classList.toggle("is-editing",a),l.nav.innerHTML=`${x}
      ${T?ve(e,r):`<ol>${e.filter(f=>H.has(f)).map(f=>r(f,e.indexOf(f))).join("")}</ol>`}
      ${n.length?`<p class="pm-songs-sub">Utan lagalista</p><ul>${n.map(f=>r(f,null)).join("")}</ul>`:""}
      ${B}`}function ht(){let{listed:t}=ft(),e=t.indexOf(o.id);return e===-1?L&&c?[t[gt-1]||null,t[gt]||null]:[null,null]:(gt=e,[t[e-1]||null,t[e+1]||null])}function nt(){let[t,e]=ht(),[n,a]=l.step.querySelectorAll("[data-pm-step]"),r=c||s;n.hidden=!r||!t,a.hidden=!r||!e,n.dataset.pmTarget=t||"",a.dataset.pmTarget=e||"",n.textContent=t?`\u2190 ${C(t)}`:"",a.textContent=e?`N\xE6st: ${C(e)} \u2192`:""}let bt=["kynning","notur","lengd"],W=t=>l.per.querySelector(`[data-pm-field="${t}"]`);function at(t=o.id){return c?.rows.get(t)||null}function Nt(){let t=at();return t?bt.filter(e=>W(e).value!==(t[e]||"")):[]}function rt(t){let e=at();if(l.per.hidden=!e||c.stale,l.per.hidden)return;let n=K.get(o.id)||e;bt.forEach(a=>{W(a).value!==(n[a]||"")&&(W(a).value=n[a]||"")}),l.introHint.textContent=e.kynning.trim()?"":"(engin enn)",Q(t)}function Q(t){let e=at(),n=Nt();n.length?K.set(o.id,Object.fromEntries(bt.map(a=>[a,W(a).value]))):K.delete(o.id),l.save.disabled=!n.length,l.status.classList.toggle("is-warning",!!t||n.length>0),l.status.textContent=t||(n.length?"\xD3vista\xF0ar breytingar":e.breytt&&e.breyttAf?`S\xED\xF0ast vista\xF0 ${zt(e.breytt)} af ${e.breyttAf}`:"")}function it(){let t=o;$(),nt(),rt(),l.title.textContent=C(t.id),l.meta.hidden=!t.band&&!t.tuning,l.meta.innerHTML=[h(t.band||""),t.tuning?`<b>${h(t.tuning)}</b>`:""].filter(Boolean).join(" \xB7 "),l.notes.hidden=!t.notes,l.notes.replaceChildren(...t.notes?[t.notes.cloneNode(!0)]:[]),l.play.disabled=!t.stems.length,l.note.hidden=!!t.stems.length,l.note.textContent=t.missing?"Ekki komi\xF0 \xED mixerinn: bara kynning og n\xF3tur.":"Engin stem fyrir \xFEetta lag \u2014 bara hlj\xF3mar og texti.",l.toolbar.hidden=!t.sections.length,U=-1,Ot(),vt(),Rt(),Bt(),st(u.getTime(t.id)),L&&$t()}function Ot(){let t=o,n=!!R(t)&&t.sections.some(a=>a.start!==null);l.structure.hidden=!t.sections.length,l.structure.innerHTML=t.sections.map((a,r)=>{let m=n&&a.start!==null?Math.max(1,be(t,r)-a.start):1,x=n&&a.start!==null?"button":"div";return`<${x} ${x==="button"?'type="button"':""} class="pm-seg" data-pm-seg="${r}"
          style="flex-grow:${m}"><span>${h(a.label||`Kafli ${r+1}`)}</span></${x}>`}).join("")}function vt(){Ht(l.sections,o,!0),g.querySelectorAll("[data-pm-view]").forEach(t=>{t.setAttribute("aria-pressed",t.dataset.pmView===ct?"true":"false")})}function Ht(t,e,n){let a=S.get(e.id)||0;t.dataset.view=ct,t.innerHTML="",e.sections.forEach((r,m)=>{let x=document.createElement("section");x.className="pm-section",x.dataset.pmSection=m;let T=n&&r.start!==null&&e.stems.length;if(x.innerHTML=`
        <${T?'button type="button"':"div"} class="pm-section-head" ${T?`data-pm-jump="${m}"`:""}>
          <span class="pm-label">${h(r.label||`Kafli ${m+1}`)}${r.repeat?` \xD7${r.repeat}`:""}</span>
          ${r.start!==null?`<span class="pm-start">${Y(r.start)}</span>`:""}
        </${T?"button":"div"}>
        ${r.chords?`<div class="pm-chords">${h(Ke(r.chords,a))}</div>`:""}`,r.lyrics){let B=document.createElement("div");B.className="pm-lyrics",B.append(...Array.from(r.lyrics.cloneNode(!0).childNodes)),x.appendChild(B)}t.appendChild(x)})}function Pt(t){let e=S.get(o.id)||0,n=Fe(o),a=e>0?`+${e}`:e<0?`${e}`:"";return n?`${he(n,e)}${a?` (${a})`:""}`:a||t}function Rt(){l.key.textContent=Pt("T\xF3nn")}function Bt(){let t=o,e=u.getSong(t.id);if(!t.stems.length){l.strips.innerHTML="",l.count.textContent="Engar r\xE1sir",l.reset.hidden=!0;return}l.reset.hidden=!1;let n=new Map;t.stems.forEach((a,r)=>{let m=Ie(a);n.has(m)||n.set(m,[]),n.get(m).push({stem:a,track:e.tracks[r]})}),l.strips.innerHTML=ze.filter(a=>n.has(a)).map(a=>`<div class="pm-group"><div class="pm-group-name">${a}</div>${n.get(a).map(({stem:r,track:m})=>`<div class="pm-strip" data-pm-strip="${h(r.id)}">
              <span class="pm-strip-name">${h(De(r.name))}</span>
              <button type="button" class="pm-ms" data-pm-mute aria-pressed="${m.muted}" aria-label="\xDEagga ${h(r.name)}">M</button>
              <button type="button" class="pm-ms" data-pm-solo aria-pressed="${m.soloed}" aria-label="S\xF3l\xF3 ${h(r.name)}">S</button>
              <input type="range" class="pm-vol" data-pm-vol min="0" max="1" step="0.01" value="${m.volume}" aria-label="Styrkur ${h(r.name)}">
              <input type="range" class="pm-pan" data-pm-pan min="-1" max="1" step="0.01" value="${m.pan}" aria-label="Pan ${h(r.name)}">
            </div>`).join("")}</div>`).join(""),qt()}function qt(){let t=u.getSong(o.id);if(!t)return;let e=t.tracks.some(a=>a.soloed),n=0;t.tracks.forEach(a=>{let r=l.strips.querySelector(`[data-pm-strip="${CSS.escape(a.id)}"]`),m=a.muted||e&&!a.soloed;m||(n+=1),r&&(r.classList.toggle("is-silent",m),r.querySelector("[data-pm-mute]").setAttribute("aria-pressed",a.muted),r.querySelector("[data-pm-solo]").setAttribute("aria-pressed",a.soloed))}),l.count.textContent=`${n} af ${t.tracks.length} r\xE1sum`}function st(t){let e=R();l.time.textContent=`${Y(t)} / ${Y(e)}`,ut||(l.seek.value=e?Math.round(t/e*1e3):0),l.structure.style.setProperty("--pm-progress",e?`${t/e*100}%`:"0%");let n=-1;o.sections.forEach((a,r)=>{a.start!==null&&t>=a.start&&(n=r)}),n!==U&&(U=n,g.querySelectorAll("[data-pm-seg], [data-pm-section]").forEach(a=>{let r=Number(a.dataset.pmSeg??a.dataset.pmSection);a.classList.toggle("is-current",r===n)}))}function xt(t){let e=i.find(r=>r.id===t);if(!e||e===o)return;let n=u.isPlaying(o.id);o=e;let a=new URL(location.href);a.hash=e.id,history.replaceState(history.state,"",a.href),e.stems.length?n?u.play(e.id):u.select(e.id):u.pause(),it()}function Dt(){o.stems.length&&(u.isPlaying(o.id)?u.pause(o.id):u.play(o.id))}function It(t){let e=o.sections[t]?.start;e!=null&&(u.isPlaying(o.id)?u.seek(e,o.id):(u.seek(e,o.id),u.play(o.id)))}function Kt(t){let e=(((S.get(o.id)||0)+t+6)%12+12)%12-6;e?S.set(o.id,e):S.delete(o.id);try{localStorage.setItem(ge,JSON.stringify(Object.fromEntries(S)))}catch{}vt(),Rt(),U=-1,st(u.getTime(o.id))}function ot(t){let e=ht()[t<0?0:1];e&&xt(e)}function yt(t){let e=new Map(t.map(n=>[n.id,n]));K.forEach((n,a)=>{let r=c?.rows?.get(a);r&&e.set(a,r)}),t.forEach(n=>{if(H.has(n.id))return;let a={id:n.id,title:n.lag,stems:[],sections:[],missing:!0};i.push(a),H.set(n.id,a)}),c={...c,rows:e,order:t.filter(n=>n.rod!==null).map(n=>n.id)}}function xe(){try{let t=JSON.parse(localStorage.getItem(Tt)||"null");return t?.log&&t.nofn?t:null}catch{return null}}function Ft(t,e=c.names){try{localStorage.setItem(Tt,JSON.stringify({nofn:e,log:t,kl:Date.now()}))}catch{}}let ye={nokey:"\xDEetta er ekki t\xF3nleikar\xF6\xF0in: t\xE6ki\xF0 er ekki me\xF0 hlekk bandsins.",badkey:"Hlekkurinn gildir ekki, svo t\xF3nleikar\xF6\xF0in s\xE9st ekki. Biddu \xD3la um n\xFDjan.",loading:"S\xE6ki t\xF3nleikar\xF6\xF0ina \u2026",failed:"N\xE1\xF0i ekki \xED t\xF3nleikar\xF6\xF0ina. Reyni aftur sj\xE1lfkrafa."};function Gt(){let t=new Date(tt),e=r=>String(r).padStart(2,"0"),n=`${e(t.getHours())}:${e(t.getMinutes())}`,a=t.toDateString()===new Date().toDateString()?`kl. ${n}`:zt(`${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())} ${n}`);return P?`${P} \xDEetta er r\xF6\xF0in fr\xE1 ${a}.`:c.stale?"S\xE6ki n\xFDjustu r\xF6\xF0ina \u2026":`R\xF6\xF0in s\xF3tt ${a}`}function Ut(){let t=g.querySelector('[data-pm-el="synced"]');t&&(t.textContent=Gt(),t.classList.toggle("is-warning",!!P))}async function Vt(){if(s)return;if(I=le().key,!I){j="nokey",$(),L&&St();return}let t=(n,a)=>{let r=o;c={...c,key:I,names:n.nofn,stale:a},et=JSON.stringify(n),yt(n.log),!location.hash&&c.order.length&&!u.isPlaying(o.id)&&(o=H.get(c.order[0])),o!==r?it():Yt()},e=xe();j="loading",e?(tt=e.kl,t({log:e.log,nofn:e.nofn},!0)):$(),await _t(t)}let ke=3e4,kt=!1,Jt=0;async function _t(t){if(!I||kt||y||document.visibilityState!=="visible")return;kt=!0,Jt=Date.now();let e=V,n;try{let a=await Promise.race([dt(I,{action:"lagalisti"}),new Promise((m,x)=>{n=setTimeout(()=>x(new Error("Ekkert svar.")),2e4)})]);if(!a.ok)throw new Error(a.villa);if(e!==V||y)return;tt=Date.now(),P="",Ft(a.log,a.nofn);let r={log:a.log,nofn:a.nofn};t?t(r,!1):(!c||c.stale||JSON.stringify(r)!==et)&&(c={...c,key:I,names:a.nofn,stale:!1},et=JSON.stringify(r),yt(a.log),Yt()),Ut()}catch(a){if(a.badKey){if(I="",t||!c){c=null,j="badkey";try{localStorage.removeItem(Tt)}catch{}(!H.get(o.id)||o.missing)&&(o=i[0]),it();return}P="Hlekkurinn gildir ekki lengur."}else P="N\xE6 ekki sambandi.";c?Ut():(j="failed",$())}finally{clearTimeout(n),kt=!1}}function Yt(){$(),nt(),rt(),l.title.textContent=C(o.id),L&&St()}function lt(){Date.now()-Jt>3e3&&_t()}document.addEventListener("visibilitychange",lt),["pageshow","focus","online"].forEach(t=>window.addEventListener(t,lt)),setInterval(lt,ke),l.nav.addEventListener("submit",t=>{if(t.preventDefault(),pe(t.target.querySelector("input").value)){Vt();return}let e=l.nav.querySelector('[data-pm-el="link-status"]');e&&(e.textContent="\xDEetta er ekki hlekkur bandsins. Hann endar \xE1 ?k= og l\xF6ngum k\xF3\xF0a.")});async function we(){let t=at(),e=Nt();if(!t||!e.length)return;if(!D.get()){Q("Veldu fyrst hver \xFE\xFA ert, efst \xED lagalistanum.");return}let n=o.id,a=Object.fromEntries(e.map(r=>[r,W(r).value]));l.save.disabled=!0,l.status.textContent="Vista \u2026",V+=1;try{let r=await dt(c.key,{action:"lagVista",id:n,hver:D.get(),breytt:t.breytt,reitir:a});if(r.arekstur){c.rows.set(n,r.lag),o.id===n&&Q(r.villa);return}if(!r.ok)throw new Error(r.villa);c.rows.set(n,r.lag),K.delete(n),V+=1,o.id===n&&rt(),$()}catch(r){o.id===n&&Q(`T\xF3kst ekki a\xF0 vista. ${r.message}`)}}function X(t){let e=g.querySelector('[data-pm-el="order-status"]');e&&(e.textContent=t)}async function Se(){if(!D.get()){X("Veldu fyrst hver \xFE\xFA ert.");return}let t=c.order,e=y;if(e.join(`
`)===t.join(`
`)){y=null,$();return}X("Vista \u2026"),V+=1;try{let n=await dt(c.key,{action:"rodVista",hver:D.get(),adur:t,rod:e.map(a=>({id:a,lag:C(a)}))});if(!n.ok&&!n.arekstur)throw new Error(n.villa);V+=1,tt=Date.now(),P="",et=JSON.stringify({log:n.log,nofn:c.names}),yt(n.log),y=n.arekstur?[...c.order]:null,Ft(n.log),$(n.arekstur?"":"R\xF6\xF0in er vistu\xF0."),nt(),K.has(o.id)||rt(),n.arekstur&&X(n.villa)}catch(n){X(`T\xF3kst ekki a\xF0 vista. ${n.message}`)}}g.addEventListener("click",t=>{let e=t.target.closest("button");if(!e||!g.contains(e))return;let n=e.dataset;if(n.pmPick)xt(n.pmPick);else if(n.pmTarget)xt(n.pmTarget);else if(n.pmEl==="stage-open")Xt(!0);else if(n.pmOrder==="edit")y=[...c.order],$();else if(n.pmOrder==="cancel")y=null,$(),nt(),lt();else if(n.pmOrder==="save")Se();else if(n.pmMove){let a=y.indexOf(n.pmMove),r=a+Number(n.pmBy);a!==-1&&r>=0&&r<y.length&&([y[a],y[r]]=[y[r],y[a]],$(),g.querySelector(`[data-pm-move="${CSS.escape(n.pmMove)}"][data-pm-by="${n.pmBy}"]:not(:disabled)`)?.focus())}else if(n.pmRemove)y=y.filter(a=>a!==n.pmRemove),$();else if(n.pmAdd)y=[...y,n.pmAdd],$();else if(n.pmEl==="play")Dt();else if(n.pmSeg!==void 0)It(Number(n.pmSeg));else if(n.pmJump!==void 0)It(Number(n.pmJump));else if(n.pmView)ct=n.pmView,vt(),U=-1,st(u.getTime(o.id));else if(n.pmTranspose)Kt(Number(n.pmTranspose));else if(n.pmEl==="reset")u.resetMix(o.id),Bt();else if(n.pmMute!==void 0||n.pmSolo!==void 0){let a=e.closest("[data-pm-strip]").dataset.pmStrip,r=u.getSong(o.id).tracks.find(x=>x.id===a),m=n.pmMute!==void 0?"muted":"soloed";u.setTrack(o.id,a,{[m]:!r[m]}),qt()}});function Wt(t){let{li:e,ph:n,offset:a}=N,r=l.nav,m=r.getBoundingClientRect(),x=r.querySelector(".pm-order-foot").getBoundingClientRect(),T=Math.max(m.top,0),B=Math.min(m.bottom,x.top,innerHeight);t<T+32?r.scrollTop-=12:t>B-24&&(r.scrollTop+=12);let f=B-m.top+r.scrollTop-e.offsetHeight;e.style.top=`${Math.min(f,t-m.top+r.scrollTop-a)}px`;let q=r.querySelector("ol"),z=[...r.querySelectorAll("ol > li, .pm-songs-sub, ul > li")].filter(G=>G!==e&&G!==n).find(G=>{let ae=G.getBoundingClientRect();return t<ae.top+ae.height/2});z?z.matches(".pm-songs-sub")?q.append(n):z.previousElementSibling!==n&&z.before(n):(r.querySelector("ul")||q).append(n)}l.nav.addEventListener("pointerdown",t=>{let e=t.target.closest("[data-pm-grip]");if(!e||!y||N||t.button!==0)return;t.preventDefault();let n=e.closest("li"),a=n.getBoundingClientRect(),r=document.createElement("li");r.className="pm-drop",r.style.height=`${a.height}px`,n.after(r),N={li:n,ph:r,id:e.dataset.pmGrip,offset:t.clientY-a.top,pointer:t.pointerId},e.setPointerCapture(t.pointerId),n.classList.add("is-dragging"),l.nav.classList.add("is-dragging"),Wt(t.clientY)}),l.nav.addEventListener("pointermove",t=>{N&&t.pointerId===N.pointer&&Wt(t.clientY)});function Qt(t){if(!N||t.pointerId!==N.pointer)return;let{li:e,ph:n,id:a}=N;t.type==="pointerup"&&l.nav.contains(n)&&(y=[...l.nav.querySelectorAll("ol > li")].filter(m=>m!==e).map(m=>m===n?a:m.querySelector("[data-pm-grip]")?.dataset.pmGrip).filter(Boolean).concat(y.filter(m=>!H.has(m)))),$()}l.nav.addEventListener("pointerup",Qt),l.nav.addEventListener("pointercancel",Qt);let wt="pm-svidshamur",E=document.createElement("div");E.className="pm-stage",E.hidden=!0,E.setAttribute("role","dialog"),E.setAttribute("aria-label","Svi\xF0shamur"),E.innerHTML=`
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
    </div>`,document.body.appendChild(E);let w=Object.fromEntries([...E.querySelectorAll("[data-pm-st]")].map(t=>[t.dataset.pmSt.replace(/-(\w)/g,(e,n)=>n.toUpperCase()),t]));function St(){let{listed:t}=ft(),e=t.indexOf(o.id),[n,a]=ht();w.pos.textContent=e===-1?"\u2013":`${String(e+1).padStart(2,"0")} / ${t.length}`;let r=!c&&!s&&j!=="loading";w.pos.classList.toggle("is-warning",r),r&&(w.pos.textContent+=" \xB7 ekki t\xF3nleikar\xF6\xF0in"),w.title.textContent=C(o.id),w.tuning.textContent=o.tuning||"",w.tuning.hidden=!o.tuning,w.key.textContent=Pt("\xB10"),w.next.textContent=a?`N\xE6st: ${C(a)}`:e===t.length-1?"S\xED\xF0asta lag":"",w.prev.hidden=!n,w.nextEdge.hidden=!a}function $t(){if(St(),Ht(w.body,o,!1),o.sections.length)pt();else if(o.notes){let t=o.notes.cloneNode(!0);t.classList.add("pm-stage-notes"),w.body.replaceChildren(t),pt()}else w.body.innerHTML='<p class="pm-stage-empty">Engir hlj\xF3mar e\xF0a texti komnir fyrir \xFEetta lag.</p>',w.body.style.columnCount=1,w.body.style.fontSize="24px"}function pt(){let t=w.body,e=()=>t.scrollHeight<=t.clientHeight+1&&t.scrollWidth<=t.clientWidth+1,n=t.clientWidth>t.clientHeight*1.1?[1,2,3]:[1,2],a={size:12,cols:1};n.forEach(r=>{t.style.columnCount=r;let m=12,x=64;for(;x-m>.5;){let T=(m+x)/2;t.style.fontSize=`${T}px`,e()?m=T:x=T}m>a.size*1.08&&(a={size:m,cols:r})}),t.style.columnCount=a.cols,t.style.fontSize=`${Math.floor(a.size)}px`,t.scrollTop=0,t.scrollLeft=0}let O=null,mt=!1;function Et(t){O&&(mt=!1),w.awake.hidden=!t||!!O||mt,w.awake.textContent=navigator.wakeLock?"Skj\xE1rinn getur slokkna\xF0. Snertu skj\xE1inn til a\xF0 halda honum vakandi.":"\xDEetta t\xE6ki getur ekki haldi\xF0 skj\xE1num vakandi. Stilltu Auto-Lock \xE1 Never."}async function J(){if(!(!L||O||document.visibilityState!=="visible")){if(!navigator.wakeLock){Et(!0);return}try{let t=await navigator.wakeLock.request("screen");if(O||!L){t.release().catch(()=>{});return}O=t,t.addEventListener("release",()=>{O===t&&(O=null,J())}),Et(!1)}catch{Et(!0)}}}["visibilitychange","fullscreenchange","webkitfullscreenchange"].forEach(t=>{document.addEventListener(t,J)}),["pointerup","touchend","click"].forEach(t=>E.addEventListener(t,J)),setInterval(J,15e3);function Xt(t){L=!0;try{localStorage.setItem(wt,"1")}catch{}if(E.hidden=!1,document.documentElement.classList.add("pm-stage-on"),J(),t){let e=document.documentElement;try{(e.requestFullscreen||e.webkitRequestFullscreen)?.call(e)?.catch?.(()=>{})}catch{}}te(),$t(),document.fonts?.ready.then(()=>L&&(o.sections.length||o.notes)&&pt())}function Zt(){L=!1;try{localStorage.removeItem(wt)}catch{}E.hidden=!0,document.documentElement.classList.remove("pm-stage-on");let t=O;O=null,t?.release().catch(()=>{}),w.awake.hidden=!0,mt=!1;try{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.webkitFullscreenElement&&document.webkitExitFullscreen()}catch{}history.state?.pmStage&&history.back()}function te(){if(history.state?.pmStage)return;let t=new URL(location.href);t.hash=o.id,history.pushState({...history.state,pmStage:!0},"",t.href)}window.addEventListener("popstate",()=>{if(L)te();else if(location.hash!==`#${o.id}`){let t=new URL(location.href);t.hash=o.id,history.replaceState(history.state,"",t.href)}});let Lt=!1;window.addEventListener("resize",()=>{!L||Lt||(Lt=!0,requestAnimationFrame(()=>{Lt=!1,L&&(o.sections.length||o.notes)&&pt()}))});let F=null,ee=0;E.addEventListener("pointerdown",t=>{F={x:t.clientX,y:t.clientY,id:t.pointerId}}),E.addEventListener("pointerup",t=>{if(!F||t.pointerId!==F.id)return;let e=t.clientX-F.x,n=t.clientY-F.y;F=null,Math.abs(e)>60&&Math.abs(e)>2*Math.abs(n)&&(ee=performance.now(),ot(e<0?1:-1))}),E.addEventListener("pointercancel",()=>{F=null}),E.addEventListener("click",t=>{if(performance.now()-ee<500)return;let e=t.target.closest("button");e&&(e.dataset.pmSt==="close"?Zt():e.dataset.pmSt==="awake"?(mt=!0,e.hidden=!0):e.dataset.pmStStep?ot(Number(e.dataset.pmStStep)):e.dataset.pmStTr&&(Kt(Number(e.dataset.pmStTr)),$t()))}),l.per.addEventListener("submit",t=>{t.preventDefault(),we()}),g.addEventListener("change",t=>{t.target.matches("[data-pm-who]")&&(D.set(t.target.value),g.querySelectorAll("[data-pm-who]").forEach(e=>{e.value=t.target.value}),X(""))}),window.addEventListener("beforeunload",t=>{K.size&&(t.preventDefault(),t.returnValue="")}),g.addEventListener("input",t=>{if(t.target.closest("[data-pm-field]")){Q();return}let e=t.target.closest("[data-pm-strip]");if(e){let n=t.target.matches("[data-pm-vol]")?"volume":"pan";u.setTrack(o.id,e.dataset.pmStrip,{[n]:parseFloat(t.target.value)})}else t.target===l.seek&&(ut=!0,l.time.textContent=`${Y(l.seek.value/1e3*R())} / ${Y(R())}`)}),l.seek.addEventListener("change",()=>{ut=!1;let t=R();t&&u.seek(l.seek.value/1e3*t,o.id)});let ne={ArrowLeft:-1,ArrowUp:-1,PageUp:-1,ArrowRight:1,ArrowDown:1,PageDown:1};document.addEventListener("keydown",t=>{if(!(t.repeat||t.altKey||t.ctrlKey||t.metaKey)){if(L){J(),ne[t.key]?(t.preventDefault(),ot(ne[t.key])):t.key==="Escape"?Zt():t.code==="Space"&&t.preventDefault();return}if(t.code==="Space"){if(t.target.closest?.("textarea, select, [contenteditable], input:not([type=range])"))return;t.preventDefault(),Dt()}else if((t.key==="ArrowLeft"||t.key==="ArrowRight")&&(c||s)&&!y){if(t.target.closest?.("textarea, select, input, [contenteditable]"))return;t.preventDefault(),ot(t.key==="ArrowLeft"?-1:1)}}}),u.on("state",({songId:t,state:e})=>{t===o.id&&(l.play.dataset.state=e,l.play.setAttribute("aria-label",e==="playing"?"Gera hl\xE9":"Spila"))}),u.on("time",({songId:t,time:e})=>{t===o.id&&(l.structure.dataset.duration!==String(R())&&(l.structure.dataset.duration=String(R()),Ot(),U=-1),st(e))}),it(),Vt();try{localStorage.getItem(wt)&&Xt(!1)}catch{}console.log(`permixer: ${i.length} l\xF6g`)}export{Ge as default};
//# sourceMappingURL=permixer.js.map
