/* Heilsusíðan (vogorrecords.com/olafur/heilsa2). Búin til úr webflow-embed.html í
   garmin-dashboard með vogor_utgafa.cjs: ekki breyta hér. Í Webflow:
   <div data-heilsa data-api="<slóð Apps Script>"></div> og dist/heilsa-hledsla.js */
(function () {
  var rot = document.querySelector("[data-heilsa]");
  if (!rot || rot.getAttribute("data-heilsa-komid")) return;
  rot.setAttribute("data-heilsa-komid", "1");
  var api = rot.getAttribute("data-api") || "";
  if (!new RegExp("^https:\\/\\/script\\.google\\.com\\/macros\\/s\\/[\\w-]+\\/exec$").test(api)) {
    rot.textContent = "Heilsusíðan: data-api vantar eða er ógilt í embed-inu.";
    return;
  }
  window.__mpHeilsaApi = api;
  var letur = document.createElement("link");
  letur.rel = "stylesheet";
  letur.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap";
  document.head.appendChild(letur);
  var still = document.createElement("style");
  still.textContent = ".mp-root {\n--mp-bakgrunnur: #F2F2F6;\n--mp-spjald: #FFFFFF;\n--mp-texti: #14151A;\n--mp-mid: #3F4350;\n--mp-dauft: #5D6270;\n--mp-daufara: #8A8E9B;\n--mp-lina: #ECECF1;\n--mp-flotur: #F5F5F8;\n--mp-stika-bak: #EEEEF3;\n--mp-fjola: #6941C6;\n--mp-fjola-dokk: #5A35B4;\n--mp-fjola-ljos: #EFEAFB;\n--mp-fjola-bil: #DCD3F5;\n--mp-gott: #176B33;\n--mp-athuga: #9A5B00;\n--mp-merki: #C81E1E;\n--mp-radius: 24px;\n--mp-radius-sm: 14px;\nfont-family: 'Inter', system-ui, -apple-system, sans-serif;\nfont-variant-numeric: tabular-nums;\ncolor: var(--mp-texti);\nbackground: var(--mp-bakgrunnur);\nmax-width: 40rem;\nmargin: 0 auto;\npadding: 20px 16px 40px;\nborder-radius: 28px;\ndisplay: flex;\nflex-direction: column;\ngap: 16px;\nbox-sizing: border-box;\nline-height: 1.4;\n}\n.mp-root *, .mp-root *::before, .mp-root *::after { box-sizing: border-box; }\n.mp-root [hidden] { display: none !important; }\n.mp-root h1, .mp-root h2, .mp-root h3, .mp-root p { margin: 0; }\n.mp-loading { color: var(--mp-dauft); padding: 1rem; }\n.mp-card, .mp-pane, .mp-throun { display: flex; flex-direction: column; gap: 16px; }\n.mp-haus { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 0 4px; flex-wrap: wrap; }\n.mp-haus-dags { font-size: 15px; font-weight: 700; }\n.mp-haus-uppfaert { font-size: 12px; color: var(--mp-dauft); }\n.mp-flipar { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: var(--mp-radius-sm); background: #E4E4EB; }\n.mp-flipi { min-height: 40px; border: none; border-radius: 10px; background: transparent; color: var(--mp-mid); font: inherit; font-size: 14px; font-weight: 500; cursor: pointer; }\n.mp-flipi[aria-pressed=\"true\"] { background: var(--mp-spjald); color: var(--mp-texti); font-weight: 600; box-shadow: 0 1px 2px rgba(20, 21, 26, 0.08); }\n.mp-databilun { background: #FDECEA; color: #742A2A; border-radius: var(--mp-radius-sm); padding: 12px 14px; font-size: 13px; display: flex; flex-direction: column; gap: 4px; }\n.mp-spjald { background: var(--mp-spjald); border-radius: var(--mp-radius); padding: 20px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 1px 2px rgba(20, 21, 26, 0.04); }\n.mp-spjald-haus { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.mp-spjald-titill { display: flex; align-items: center; gap: 10px; }\n.mp-spjald-titill h2 { font-size: 18px; font-weight: 700; }\n.mp-titill-hopur { display: flex; flex-direction: column; gap: 1px; min-width: 0; }\n.mp-titill-hopur h2 { font-size: 18px; font-weight: 700; }\n.mp-titill-hopur h3 { font-size: 17px; font-weight: 700; }\n.mp-titill-hopur span { font-size: 13px; color: var(--mp-dauft); }\n.mp-takn { width: 32px; height: 32px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex: none; }\n.mp-takn-bati { background: #DDF3F0; color: #0E7A70; }\n.mp-takn-aefing { background: #FDEBDD; color: #C2410C; }\n.mp-takn-alag { background: #E6EEFB; color: #2456B8; }\n.mp-takn-naering { background: #E3F5E6; color: #237A34; }\n.mp-takn-styrkur { background: #F3E8FF; color: #7E22CE; }\n.mp-pilla { padding: 5px 10px; border-radius: 999px; background: var(--mp-flotur); color: var(--mp-mid); font-size: 12px; font-weight: 600; white-space: nowrap; }\n.mp-pilla-fjola { background: var(--mp-fjola-ljos); color: var(--mp-fjola-dokk); }\n.mp-smatt { font-size: 12px; color: var(--mp-dauft); }\n.mp-smatt-feitt { font-size: 13px; font-weight: 600; color: var(--mp-dauft); }\n.mp-gildi { font-size: 20px; font-weight: 700; }\n.mp-gildi-sm { font-size: 16px; }\n.mp-dauft { color: var(--mp-daufara); }\n.mp-rad { font-size: 14px; color: var(--mp-mid); line-height: 1.45; }\n.mp-hetja { align-items: center; text-align: center; gap: 12px; }\n.mp-hringur { position: relative; width: 200px; height: 200px; }\n.mp-hringur svg { width: 100%; height: 100%; display: block; }\n.mp-hringur-midja { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; }\n.mp-hringur-merki { font-size: 10px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--mp-dauft); }\n.mp-hringur-tala { font-size: 64px; font-weight: 700; letter-spacing: -0.03em; line-height: 1; }\n.mp-hringur-undir { font-size: 13px; color: var(--mp-dauft); }\n.mp-hetja-texti { display: flex; flex-direction: column; align-items: center; gap: 6px; }\n.mp-yfirmerki { display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--mp-fjola-dokk); }\n.mp-punktur { width: 8px; height: 8px; border-radius: 999px; background: var(--mp-fjola); }\n.mp-titill { font-size: 26px; font-weight: 700; letter-spacing: -0.015em; line-height: 1.15; }\n.mp-lysing { font-size: 14px; color: var(--mp-mid); line-height: 1.45; }\n.mp-valkostur { margin-top: 6px; padding: 10px 14px; border-radius: var(--mp-radius-sm); background: var(--mp-fjola-ljos); color: var(--mp-fjola-dokk); font-size: 13px; line-height: 1.45; text-align: left; }\n.mp-valkostir { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: 6px; }\n.mp-val { min-height: 36px; padding: 6px 14px; border: 1px solid var(--mp-lina); border-radius: 999px; background: var(--mp-spjald); color: var(--mp-mid); font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; }\n.mp-val:hover { border-color: var(--mp-fjola-bil); color: var(--mp-texti); }\n.mp-val:focus-visible { outline: 2px solid var(--mp-fjola); outline-offset: 2px; }\n.mp-val[aria-pressed=\"true\"] { background: var(--mp-fjola); border-color: var(--mp-fjola); color: #fff; }\n.mp-valkost-texti { padding: 10px 14px; border-radius: var(--mp-radius-sm); background: var(--mp-fjola-ljos); color: var(--mp-fjola-dokk); font-size: 13px; line-height: 1.45; }\n.mp-aefing-listi { gap: 6px; font-size: 14px; color: var(--mp-mid); }\n.mp-aefing-listi li { padding-left: 14px; position: relative; }\n.mp-aefing-listi li::before { content: \"\"; position: absolute; left: 0; top: 0.6em; width: 6px; height: 6px; border-radius: 999px; background: var(--mp-fjola-bil); }\n.mp-lokid { font-size: 13px; font-weight: 600; color: var(--mp-dauft); }\n.mp-lokid[data-sama=\"ja\"] { color: var(--mp-gott); }\n.mp-aefing-heiti { font-size: 24px; font-weight: 700; letter-spacing: -0.015em; line-height: 1.15; }\n.mp-rit-hluti { display: flex; flex-direction: column; gap: 6px; }\n.mp-rit { position: relative; height: 92px; display: flex; align-items: flex-end; gap: 3px; }\n.mp-rit-ftp { position: absolute; left: 0; right: 0; bottom: 83.3%; border-top: 1px dashed #B7B9C4; }\n.mp-rit-ftp-merki { position: absolute; left: 0; bottom: 86%; font-size: 11px; font-weight: 500; color: var(--mp-dauft); }\n.mp-bil { border-radius: 6px 6px 0 0; background: var(--mp-fjola-bil); min-width: 2px; }\n.mp-bil-hart { background: var(--mp-fjola); }\n.mp-rit-as { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--mp-dauft); }\n.mp-thrir { display: flex; border-top: 1px solid var(--mp-lina); border-bottom: 1px solid var(--mp-lina); }\n.mp-thrir > div { flex: 1 1 0; display: flex; flex-direction: column; gap: 2px; padding: 12px 0 12px 14px; border-left: 1px solid var(--mp-lina); min-width: 0; }\n.mp-thrir > div:first-child, .mp-thrir > [hidden]:first-child + div { padding-left: 0; border-left: none; }\n.mp-thrir .mp-gildi { font-size: 18px; overflow-wrap: anywhere; }\n.mp-yfirlit { font-size: 14px; color: var(--mp-mid); }\n.mp-intervals { display: flex; flex-direction: column; gap: 2px; font-size: 14px; }\n.mp-radir { display: flex; flex-direction: column; }\n.mp-rod { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 12px 0; border-top: 1px solid var(--mp-lina); }\n.mp-rod-texti { display: flex; flex-direction: column; gap: 2px; min-width: 0; font-size: 15px; font-weight: 500; }\n.mp-rod-gildi { font-size: 22px; font-weight: 700; white-space: nowrap; }\n.mp-rod-haegri { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; flex: none; }\n.mp-rod-haegri b { font-size: 15px; }\n.mp-venjulegt, .mp-rod-undir { font-size: 12px; font-weight: 500; color: var(--mp-dauft); }\n.mp-hrv-stada { font-size: 12px; font-weight: 500; color: var(--mp-dauft); }\n.mp-athugasemd { padding: 12px 14px; border-radius: var(--mp-radius-sm); background: var(--mp-flotur); font-size: 13px; color: var(--mp-mid); line-height: 1.45; }\n.mp-gott { color: var(--mp-gott) !important; }\n.mp-athuga { color: var(--mp-athuga) !important; }\n.mp-listi { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }\n.mp-listi li { position: relative; padding-left: 18px; font-size: 15px; line-height: 1.45; }\n.mp-listi li::before { content: \"\"; position: absolute; left: 0; top: 7px; width: 8px; height: 8px; border-radius: 999px; background: #2F9E44; }\n.mp-tafla { display: flex; flex-direction: column; }\n.mp-tafla-haus, .mp-tafla-rod { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) minmax(0, 1fr); gap: 8px; }\n.mp-tafla-haus { padding: 4px 0 8px; font-size: 12px; font-weight: 600; color: var(--mp-dauft); }\n.mp-tafla-rod { padding: 10px 0; border-top: 1px solid var(--mp-lina); font-size: 15px; }\n.mp-tafla-haus > :not(:first-child), .mp-tafla-rod > :not(:first-child) { text-align: right; }\n.mp-tafla-rod > span:first-child { color: var(--mp-mid); }\n.mp-tafla-rod > span:nth-child(2) { color: var(--mp-dauft); }\n.mp-tafla[data-aaetlun=\"nei\"] .mp-tafla-haus,\n.mp-tafla[data-aaetlun=\"nei\"] .mp-tafla-rod { grid-template-columns: minmax(0, 1fr) auto; }\n.mp-tafla[data-aaetlun=\"nei\"] .mp-tafla-haus > :nth-child(2),\n.mp-tafla[data-aaetlun=\"nei\"] .mp-tafla-rod > :nth-child(2) { display: none; }\n.mp-reitir { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }\n.mp-reitur { padding: 12px 14px; border-radius: var(--mp-radius-sm); background: var(--mp-flotur); display: flex; flex-direction: column; gap: 2px; min-width: 0; }\n.mp-reitur-breidur { grid-column: 1 / -1; }\n.mp-takn-mynd { display: flex; }\n.mp-lestur { display: flex; flex-direction: column; gap: 12px; }\n.mp-akefd-par { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }\n.mp-akefd-par > [hidden] + .mp-akefd-hlid { grid-column: 1 / -1; }\n.mp-akefd-hlid { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; padding: 12px 14px; border-radius: var(--mp-radius-sm); background: var(--mp-flotur); min-width: 0; }\n.mp-stig { display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 15px; font-weight: 700; background: #ECECF1; color: var(--mp-texti); }\n.mp-lestur-dom { font-size: 15px; font-weight: 600; }\n.mp-bil-hluti, .mp-sett-hluti { display: flex; flex-direction: column; gap: 6px; }\n.mp-bilstika { display: flex; gap: 2px; height: 28px; }\n.mp-bilstika-blokk { min-width: 4px; border-radius: 4px; display: flex; align-items: center; padding-left: 6px; font-size: 12px; font-weight: 600; white-space: nowrap; }\n.mp-skyring { display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: 12px; color: var(--mp-dauft); }\n.mp-skyring-lidur { display: inline-flex; align-items: center; gap: 5px; }\n.mp-skyring-litur { width: 10px; height: 10px; border-radius: 3px; flex: none; }\n.mp-akefd-vika { display: flex; flex-direction: column; gap: 8px; border-top: 1px solid var(--mp-lina); padding-top: 14px; }\n.mp-akefd-grind { display: grid; grid-template-columns: 40px repeat(7, minmax(0, 1fr)); gap: 4px; align-items: center; }\n.mp-akefd-dagur { text-align: center; font-size: 12px; font-weight: 600; color: var(--mp-dauft); }\n.mp-akefd-idag { color: var(--mp-texti); }\n.mp-akefd-rodheiti { font-size: 12px; color: var(--mp-dauft); }\n.mp-akefd-reitur { height: 26px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; background: var(--mp-flotur); color: var(--mp-daufara); }\n.mp-takn-vika { background: var(--mp-fjola-ljos); color: var(--mp-fjola-dokk); }\n.mp-vikan-takkar { display: flex; gap: 6px; flex: none; }\n.mp-vikan-or { width: 36px; height: 36px; border: 1px solid var(--mp-lina); border-radius: 999px; background: var(--mp-spjald); color: var(--mp-mid); font: inherit; font-size: 20px; line-height: 1; cursor: pointer; }\n.mp-vikan-or:disabled { opacity: 0.35; cursor: default; }\n.mp-vikan-or:focus-visible, .mp-vikan-chip:focus-visible { outline: 2px solid var(--mp-fjola); outline-offset: 2px; }\n.mp-vikan-dagar { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; touch-action: pan-y; }\n.mp-vikan-chip { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 0; min-width: 0; border: 1px solid transparent; border-radius: 12px; background: var(--mp-flotur); color: var(--mp-dauft); font: inherit; cursor: pointer; }\n.mp-vikan-chip[aria-pressed=\"true\"] { border-color: var(--mp-fjola); background: var(--mp-fjola-ljos); color: var(--mp-texti); }\n.mp-vikan-chip-vd { font-size: 11px; font-weight: 600; }\n.mp-vikan-chip-dags { font-size: 15px; font-weight: 700; color: var(--mp-texti); }\n.mp-vikan-chip[data-idag=\"ja\"] .mp-vikan-chip-vd { color: var(--mp-fjola-dokk); }\n.mp-vikan-stika { width: 70%; height: 6px; border-radius: 999px; background: var(--mp-lina); }\n.mp-vikan-stika[data-plan=\"ja\"] { background: transparent; border: 1.5px dashed var(--mp-daufara); }\n.mp-vikan-dagur { display: flex; flex-direction: column; gap: 10px; }\n.mp-vikan-dagur-haus { display: flex; flex-direction: column; gap: 2px; }\n.mp-vikan-dagur-haus b { font-size: 15px; }\n.mp-vikan-blokk { display: flex; flex-direction: column; gap: 6px; padding: 12px 14px; border-radius: var(--mp-radius-sm); background: var(--mp-flotur); }\n.mp-vikan-blokk-plan { background: transparent; border: 1.5px dashed var(--mp-fjola-bil); }\n.mp-vikan-blokk-haus { display: flex; justify-content: space-between; align-items: center; gap: 8px; }\n.mp-vikan-blokk-haus b { font-size: 15px; min-width: 0; }\n.mp-vikan-blokk .mp-stig { font-size: 12px; padding: 2px 8px; flex: none; }\n.mp-vikan-texti { font-size: 13px; color: var(--mp-mid); line-height: 1.45; }\n.mp-stikur { display: flex; flex-direction: column; gap: 10px; }\n.mp-stika-rod { display: grid; grid-template-columns: 84px minmax(0, 1fr) 40px; gap: 10px; align-items: center; font-size: 13px; color: var(--mp-mid); }\n.mp-stika-rod b { font-size: 15px; color: var(--mp-texti); text-align: right; }\n.mp-stika { height: 10px; border-radius: 999px; background: var(--mp-stika-bak); overflow: hidden; }\n.mp-stika-fylling { height: 100%; width: 0; border-radius: 999px; background: #2F6BDB; }\n.mp-stika-ljos { background: #A9C1F0; }\n.mp-matur { border-top: 1px solid var(--mp-lina); padding-top: 12px; }\n.mp-matur summary { cursor: pointer; font-size: 15px; font-weight: 600; min-height: 32px; }\n.mp-matur-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 12px; font-size: 13px; }\n.mp-matur-grid ul { margin: 6px 0 0; padding-left: 16px; }\n.mp-matur-grid li b { font-weight: 600; color: var(--mp-dauft); }\n.mp-matur-heiti { font-weight: 700; }\n.mp-matur-heiti span { font-weight: 400; color: var(--mp-dauft); }\n.mp-kaflaheiti { margin: 4px 4px 0; font-size: 22px; font-weight: 700; letter-spacing: -0.01em; }\n.mp-hapunktur { background: var(--mp-spjald); border-radius: 20px; padding: 18px; display: flex; flex-direction: column; gap: 10px; box-shadow: 0 1px 2px rgba(20, 21, 26, 0.04); }\n.mp-hapunktur p { font-size: 17px; font-weight: 600; line-height: 1.35; }\n.mp-hapunktur-merki { font-size: 12px; font-weight: 600; color: var(--mp-fjola-dokk); }\n.mp-hapunktur[data-att=\"upp\"] .mp-hapunktur-merki { color: var(--mp-gott); }\n.mp-hapunktur[data-att=\"nidur\"] .mp-hapunktur-merki { color: var(--mp-merki); }\n.mp-vika { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }\n.mp-vika > div { display: flex; flex-direction: column; gap: 4px; }\n.mp-vika-fyrra { text-align: right; }\n.mp-stort { font-size: 28px; font-weight: 700; letter-spacing: -0.02em; }\n.mp-graf { border-top: 1px solid var(--mp-lina); padding-top: 8px; }\n.mp-throun-ath, .mp-tomt { font-size: 12px; color: var(--mp-dauft); padding: 0 4px; }\n.mp-refresh { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px; padding: 4px 4px 0; }\n.mp-refresh-username { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }\n.mp-refresh-key { flex: 1 1 14rem; display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600; color: var(--mp-mid); }\n.mp-refresh-key input { min-height: 48px; padding: 0 14px; border-radius: var(--mp-radius-sm); border: 1px solid #DADAE2; background: var(--mp-spjald); color: var(--mp-texti); font: inherit; font-size: 15px; width: 100%; }\n.mp-refresh-btn { min-height: 48px; padding: 0 18px; border-radius: var(--mp-radius-sm); border: none; background: var(--mp-fjola); color: #FFFFFF; font: inherit; font-size: 15px; font-weight: 600; cursor: pointer; }\n.mp-refresh-btn:disabled { opacity: 0.55; cursor: default; }\n.mp-refresh-status { flex-basis: 100%; font-size: 13px; color: var(--mp-mid); }\n.mp-refresh-help { flex-basis: 100%; font-size: 12px; color: var(--mp-dauft); line-height: 1.45; }\n.mp-error { background: #FDECEA; color: #742A2A; border-radius: var(--mp-radius-sm); padding: 12px 14px; font-size: 14px; }\n@media (max-width: 380px) {\n.mp-root { padding: 16px 12px 32px; border-radius: 0; }\n.mp-spjald { padding: 16px; }\n.mp-hringur { width: 176px; height: 176px; }\n.mp-hringur-tala { font-size: 56px; }\n.mp-thrir .mp-gildi { font-size: 16px; }\n}";
  document.head.appendChild(still);
  rot.innerHTML = "<div class=\"mp-root\">\n<div class=\"mp-loading\" data-mp=\"loading\">Sæki gögn...</div>\n<div class=\"mp-card\" data-mp=\"card\" hidden>\n<header class=\"mp-haus\">\n<span class=\"mp-haus-dags\"><span data-mp=\"date\"></span> · Vika <span data-mp=\"week\"></span></span>\n<span class=\"mp-haus-uppfaert\">Uppfært <span data-mp=\"updated-at\">óþekkt</span></span>\n</header>\n<nav class=\"mp-flipar\" aria-label=\"Kaflar\">\n<button type=\"button\" class=\"mp-flipi\" data-mp=\"flipi-idag\" aria-pressed=\"true\" onclick=\"mpFlipi('idag')\">Í dag</button>\n<button type=\"button\" class=\"mp-flipi\" data-mp=\"flipi-naering\" aria-pressed=\"false\" onclick=\"mpFlipi('naering')\">Næring</button>\n<button type=\"button\" class=\"mp-flipi\" data-mp=\"flipi-throun\" aria-pressed=\"false\" onclick=\"mpFlipi('throun')\">Þróun</button>\n</nav>\n<div class=\"mp-databilun\" data-mp=\"garmin-error\" hidden>\n<strong data-mp=\"data-error-title\">⚠ Gögn vantar</strong>\n<div data-mp=\"garmin-error-detail\"></div>\n</div>\n<div class=\"mp-pane\" data-mp=\"pane-idag\">\n<section class=\"mp-spjald mp-hetja\" data-mp=\"header\">\n<div class=\"mp-hringur\">\n<svg viewBox=\"0 0 232 232\" role=\"img\" aria-label=\"Training Readiness\" data-mp=\"tr-svg\">\n<circle cx=\"116\" cy=\"116\" r=\"100\" fill=\"none\" stroke=\"#EEEEF3\" stroke-width=\"14\"></circle>\n<circle data-mp=\"tr-boginn\" cx=\"116\" cy=\"116\" r=\"100\" fill=\"none\" stroke=\"#6941C6\"\nstroke-width=\"14\" stroke-linecap=\"round\" stroke-dasharray=\"0 629\"\ntransform=\"rotate(-90 116 116)\"></circle>\n<line data-mp=\"tr-merki\" x1=\"116\" y1=\"5\" x2=\"116\" y2=\"27\" stroke=\"#14151A\"\nstroke-width=\"2.5\" stroke-linecap=\"round\" visibility=\"hidden\"></line>\n</svg>\n<div class=\"mp-hringur-midja\">\n<span class=\"mp-hringur-merki\">Training Readiness</span>\n<span class=\"mp-hringur-tala\" data-mp=\"training-readiness\"></span>\n<span class=\"mp-hringur-undir\" data-mp=\"training-readiness-venjulegt\"></span>\n</div>\n</div>\n<div class=\"mp-hetja-texti\">\n<span class=\"mp-yfirmerki\"><span class=\"mp-punktur\" data-mp=\"akefd-punktur\"></span>Plan dagsins</span>\n<h1 class=\"mp-titill\" data-mp=\"recommendation\"></h1>\n<p class=\"mp-lysing\" data-mp=\"description\"></p>\n<div class=\"mp-valkostur\" data-mp=\"valkostur\" hidden></div>\n<div class=\"mp-valkostir\" data-mp=\"valkostir\" role=\"group\" aria-label=\"Velja æfingu dagsins\" hidden></div>\n</div>\n</section>\n<section class=\"mp-spjald\" data-mp=\"workout-card\" hidden>\n<div class=\"mp-spjald-haus\">\n<span class=\"mp-pilla mp-pilla-fjola\">Æfing dagsins</span>\n<span class=\"mp-lokid\" data-mp=\"done-badge\" hidden></span>\n</div>\n<h2 class=\"mp-aefing-heiti\" data-mp=\"workout-name\"></h2>\n<p class=\"mp-valkost-texti\" data-mp=\"valkost-texti\" hidden></p>\n<div class=\"mp-rit-hluti\" data-mp=\"rit-hluti\" hidden>\n<div class=\"mp-rit\" data-mp=\"aefing-rit\" role=\"img\" aria-label=\"Uppbygging æfingarinnar\">\n<div class=\"mp-rit-ftp\"></div>\n<span class=\"mp-rit-ftp-merki\" data-mp=\"rit-ftp\"></span>\n</div>\n<div class=\"mp-rit-as\"><span>0</span><span data-mp=\"rit-midja\"></span><span data-mp=\"rit-lengd\"></span></div>\n</div>\n<div class=\"mp-thrir\" data-mp=\"thrir\">\n<div data-mp=\"watts-reitur\"><span class=\"mp-smatt\">Á bilum</span><span class=\"mp-gildi\" data-mp=\"watts\"></span></div>\n<div data-mp=\"hr-reitur\"><span class=\"mp-smatt\">Púls</span><span class=\"mp-gildi\" data-mp=\"hr\"></span></div>\n<div data-mp=\"cadence-reitur\"><span class=\"mp-smatt\">Cadence</span><span class=\"mp-gildi\" data-mp=\"cadence\"></span></div>\n</div>\n<p class=\"mp-yfirlit\">\n<span data-mp=\"duration\"></span> alls<span data-mp=\"avg-watts-hluti\">, meðalafl <span data-mp=\"avg-watts\"></span></span><span data-mp=\"pct-hluti\"> · <span data-mp=\"pct\"></span></span><span data-mp=\"peak-hluti\"> · toppur <span data-mp=\"peak-watts\"></span></span>\n</p>\n<div class=\"mp-intervals\" data-mp=\"intervals-row\" hidden>\n<span class=\"mp-smatt\" data-mp=\"intervals-merki\">Uppbygging</span>\n<span data-mp=\"intervals\"></span>\n</div>\n<ul class=\"mp-listi mp-aefing-listi\" data-mp=\"aefing-listi\" hidden></ul>\n<p class=\"mp-rad\" data-mp=\"tip\"></p>\n</section>\n<section class=\"mp-spjald\" data-mp=\"garmin\">\n<div class=\"mp-spjald-titill\">\n<span class=\"mp-takn mp-takn-bati\" aria-hidden=\"true\">\n<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 20s-7-4.35-7-9.5A4 4 0 0 1 12 8a4 4 0 0 1 7 2.5C19 15.65 12 20 12 20z\"></path></svg>\n</span>\n<h2>Bati</h2>\n</div>\n<div class=\"mp-radir\">\n<div class=\"mp-rod\">\n<div class=\"mp-rod-texti\"><span>HRV <span class=\"mp-hrv-stada\" data-mp=\"hrv-status\"></span></span><span class=\"mp-venjulegt\" data-mp=\"hrv-value-venjulegt\"></span></div>\n<span class=\"mp-rod-gildi\" data-mp=\"hrv-value\"></span>\n</div>\n<div class=\"mp-rod\">\n<div class=\"mp-rod-texti\"><span>Púls í hvíld</span><span class=\"mp-venjulegt\" data-mp=\"rhr-venjulegt\"></span></div>\n<span class=\"mp-rod-gildi\" data-mp=\"rhr\"></span>\n</div>\n<div class=\"mp-rod\">\n<div class=\"mp-rod-texti\"><span>Svefn</span><span class=\"mp-venjulegt\" data-mp=\"sleep-venjulegt\"></span></div>\n<span class=\"mp-rod-gildi\" data-mp=\"sleep\"></span>\n</div>\n<div class=\"mp-rod\">\n<div class=\"mp-rod-texti\"><span>Body Battery</span><span class=\"mp-venjulegt\" data-mp=\"battery-venjulegt\"></span></div>\n<span class=\"mp-rod-gildi\" data-mp=\"battery\"></span>\n</div>\n</div>\n<div class=\"mp-athugasemd\" data-mp=\"oxl\" hidden></div>\n</section>\n<section class=\"mp-spjald\" data-mp=\"styrkur\" hidden>\n<div class=\"mp-spjald-titill\">\n<span class=\"mp-takn mp-takn-styrkur\" aria-hidden=\"true\">\n<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12\"></path></svg>\n</span>\n<div class=\"mp-titill-hopur\"><h2>Styrkur í dag</h2><span data-mp=\"styrkur-name\"></span></div>\n</div>\n<ul class=\"mp-listi\" data-mp=\"styrkur-list\"></ul>\n<p class=\"mp-rad\" data-mp=\"styrkur-tip\"></p>\n</section>\n<section class=\"mp-spjald\" data-mp=\"execution\" hidden>\n<div class=\"mp-spjald-titill\">\n<span class=\"mp-takn mp-takn-aefing\" aria-hidden=\"true\">\n<span class=\"mp-takn-mynd\" data-mp=\"takn-hjol\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"6\" cy=\"17\" r=\"3.5\"></circle><circle cx=\"18\" cy=\"17\" r=\"3.5\"></circle><path d=\"M6 17l4-8h5l3 8\"></path><path d=\"M9 6h3\"></path></svg></span>\n<span class=\"mp-takn-mynd\" data-mp=\"takn-hlaup\" hidden><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\"></path><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\"></path><path d=\"M16 17h4\"></path><path d=\"M4 13h4\"></path></svg></span>\n<span class=\"mp-takn-mynd\" data-mp=\"takn-fjall\" hidden><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m8 3 4 8 5-5 5 15H2L8 3z\"></path></svg></span>\n<span class=\"mp-takn-mynd\" data-mp=\"takn-styrkur\" hidden><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14.4 14.4 9.6 9.6\"></path><path d=\"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z\"></path><path d=\"m21.5 21.5-1.4-1.4\"></path><path d=\"M3.9 3.9 2.5 2.5\"></path><path d=\"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z\"></path></svg></span>\n<span class=\"mp-takn-mynd\" data-mp=\"takn-annad\" hidden><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 12h-4l-3 9L9 3l-3 9H2\"></path></svg></span>\n</span>\n<div class=\"mp-titill-hopur\"><h2>Síðasta æfing</h2><span data-mp=\"execution-meta\"></span></div>\n</div>\n<div class=\"mp-lestur\" data-mp=\"lestur\" hidden>\n<div class=\"mp-akefd-par\">\n<div class=\"mp-akefd-hlid\" data-mp=\"lestur-maelt-hlid\">\n<span class=\"mp-smatt\">Mælt með</span>\n<span class=\"mp-stig\" data-mp=\"lestur-maelt\"></span>\n<span class=\"mp-smatt\" data-mp=\"lestur-maelt-heiti\"></span>\n</div>\n<div class=\"mp-akefd-hlid\">\n<span class=\"mp-smatt\">Gert</span>\n<span class=\"mp-stig\" data-mp=\"lestur-gert\"></span>\n<span class=\"mp-smatt\" data-mp=\"lestur-gert-heiti\"></span>\n</div>\n</div>\n<p class=\"mp-lestur-dom\" data-mp=\"lestur-samanburdur\" hidden></p>\n<p class=\"mp-rad\" data-mp=\"lestur-texti\"></p>\n<div class=\"mp-bil-hluti\" data-mp=\"bilstika-hluti\" hidden>\n<span class=\"mp-smatt\">Tími í púlsbilum</span>\n<div class=\"mp-bilstika\" data-mp=\"bilstika\" role=\"img\"></div>\n<div class=\"mp-skyring\" data-mp=\"bilstika-skyring\"></div>\n</div>\n<div class=\"mp-sett-hluti\" data-mp=\"lestur-sett-hluti\" hidden>\n<span class=\"mp-smatt\" data-mp=\"lestur-sett-plan\"></span>\n<div class=\"mp-radir\" data-mp=\"lestur-sett\"></div>\n</div>\n<div class=\"mp-reitir\" data-mp=\"lestur-reitir\"></div>\n<p class=\"mp-athugasemd\" data-mp=\"lestur-abending\" hidden></p>\n</div>\n<div class=\"mp-tafla\" data-mp=\"ex-ride-stats\">\n<div class=\"mp-tafla-haus\"><span></span><span data-mp=\"ex-aaetlun-haus\">Áætlun</span><span>Gert</span></div>\n<div class=\"mp-tafla-rod\"><span>Tími</span><span data-mp=\"ex-duration-target\"></span><b data-mp=\"ex-duration\"></b></div>\n<div class=\"mp-tafla-rod\"><span>Meðalafl</span><span data-mp=\"ex-watts-target\"></span><b data-mp=\"ex-avg-watts\"></b></div>\n<div class=\"mp-tafla-rod\"><span>Hámarksafl</span><span data-mp=\"ex-max-watts-target\"></span><b data-mp=\"ex-max-watts\"></b></div>\n<div class=\"mp-tafla-rod\"><span>Meðalpúls</span><span data-mp=\"ex-hr-target\"></span><b data-mp=\"ex-hr\"></b></div>\n<div class=\"mp-tafla-rod\"><span>Hámarkspúls</span><span data-mp=\"ex-max-hr-target\"></span><b data-mp=\"ex-max-hr\"></b></div>\n<div class=\"mp-tafla-rod\"><span>Orka</span><span></span><b data-mp=\"ex-kj\"></b></div>\n</div>\n<div class=\"mp-reitir\" data-mp=\"ex-hike-stats\" hidden>\n<div class=\"mp-reitur\"><span class=\"mp-smatt\">Tími</span><span class=\"mp-gildi\" data-mp=\"ex-hike-duration\"></span></div>\n<div class=\"mp-reitur\"><span class=\"mp-smatt\">Hækkun</span><span class=\"mp-gildi\" data-mp=\"ex-elevation\"></span></div>\n<div class=\"mp-reitur\"><span class=\"mp-smatt\">Meðalpúls</span><span class=\"mp-gildi\" data-mp=\"ex-hike-hr\"></span></div>\n<div class=\"mp-reitur\"><span class=\"mp-smatt\">Relative Effort</span><span class=\"mp-gildi\" data-mp=\"ex-suffer\"></span></div>\n<div class=\"mp-reitur mp-reitur-breidur\"><span class=\"mp-smatt\">Training Effect</span><span class=\"mp-gildi mp-gildi-sm\" data-mp=\"ex-te\"></span></div>\n</div>\n<div class=\"mp-akefd-vika\" data-mp=\"akefd-vika-hluti\" hidden>\n<span class=\"mp-smatt-feitt\">Ákefð síðustu 7 daga</span>\n<div class=\"mp-akefd-grind\" data-mp=\"akefd-vika\" role=\"table\" aria-label=\"Ákefð síðustu 7 daga: mælt með og gert\"></div>\n<div class=\"mp-skyring\" aria-hidden=\"true\">\n<span class=\"mp-skyring-lidur\"><i class=\"mp-skyring-litur\" style=\"background:#ECECF1\"></i>H Hvíld</span>\n<span class=\"mp-skyring-lidur\"><i class=\"mp-skyring-litur\" style=\"background:#A58CE6\"></i>L Létt</span>\n<span class=\"mp-skyring-lidur\"><i class=\"mp-skyring-litur\" style=\"background:#8462D8\"></i>Z2</span>\n<span class=\"mp-skyring-lidur\"><i class=\"mp-skyring-litur\" style=\"background:#6941C6\"></i>SS Tempó/SS</span>\n<span class=\"mp-skyring-lidur\"><i class=\"mp-skyring-litur\" style=\"background:#45238F\"></i>VO2</span>\n</div>\n</div>\n</section>\n<section class=\"mp-spjald\" data-mp=\"vikan-spjald\" hidden>\n<div class=\"mp-spjald-haus\">\n<div class=\"mp-spjald-titill\">\n<span class=\"mp-takn mp-takn-vika\" aria-hidden=\"true\">\n<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"></rect><path d=\"M16 2v4\"></path><path d=\"M8 2v4\"></path><path d=\"M3 10h18\"></path></svg>\n</span>\n<div class=\"mp-titill-hopur\"><h2>Vikan</h2><span data-mp=\"vikan-bil\"></span></div>\n</div>\n<div class=\"mp-vikan-takkar\">\n<button type=\"button\" class=\"mp-vikan-or\" data-mp=\"vikan-fyrri\" aria-label=\"Fyrri vika\">&#8249;</button>\n<button type=\"button\" class=\"mp-vikan-or\" data-mp=\"vikan-naesta\" aria-label=\"Næsta vika\">&#8250;</button>\n</div>\n</div>\n<div class=\"mp-vikan-dagar\" data-mp=\"vikan-dagar\" role=\"group\" aria-label=\"Dagar vikunnar\"></div>\n<p class=\"mp-smatt\" data-mp=\"vikan-samtals\"></p>\n<div class=\"mp-vikan-dagur\" data-mp=\"vikan-dagur\" aria-live=\"polite\"></div>\n<p class=\"mp-athugasemd\" data-mp=\"vikan-ath\" hidden></p>\n</section>\n<section class=\"mp-spjald\" data-mp=\"training-status-row\" hidden>\n<div class=\"mp-spjald-haus\">\n<div class=\"mp-spjald-titill\">\n<span class=\"mp-takn mp-takn-alag\" aria-hidden=\"true\">\n<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 20V10\"></path><path d=\"M10 20V4\"></path><path d=\"M16 20v-7\"></path><path d=\"M22 20H2\"></path></svg>\n</span>\n<h2>Álag</h2>\n</div>\n<span class=\"mp-pilla\" data-mp=\"training-status\"></span>\n</div>\n<div class=\"mp-stikur\">\n<div class=\"mp-stika-rod\"><span>Bráðaálag</span><div class=\"mp-stika\"><div data-mp=\"ts-acute-bar\" class=\"mp-stika-fylling\"></div></div><b data-mp=\"ts-acute\"></b></div>\n<div class=\"mp-stika-rod\"><span>Langtíma</span><div class=\"mp-stika\"><div data-mp=\"ts-chronic-bar\" class=\"mp-stika-fylling mp-stika-ljos\"></div></div><b data-mp=\"ts-chronic\"></b></div>\n</div>\n<div class=\"mp-reitir\">\n<div class=\"mp-reitur\"><span class=\"mp-smatt\">Hlutfall</span><span class=\"mp-gildi\" data-mp=\"ts-ratio\"></span></div>\n<div class=\"mp-reitur\"><span class=\"mp-smatt\">VO2max</span><span class=\"mp-gildi\" data-mp=\"ts-vo2\"></span></div>\n</div>\n</section>\n</div>\n<div class=\"mp-pane\" data-mp=\"pane-naering\" hidden>\n<section class=\"mp-spjald\" data-mp=\"nutrition\" hidden>\n<div class=\"mp-spjald-titill\">\n<span class=\"mp-takn mp-takn-naering\" aria-hidden=\"true\">\n<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 19c0-8 5-14 15-14 0 9-6 14-13 14\"></path><path d=\"M5 19l8-8\"></path></svg>\n</span>\n<div class=\"mp-titill-hopur\"><h2 data-mp=\"nutrition-title\"></h2></div>\n</div>\n<ul class=\"mp-listi\" data-mp=\"nutrition-tips\"></ul>\n<div class=\"mp-reitir\">\n<div class=\"mp-reitur\"><span class=\"mp-smatt\">Prótein á dag</span><span class=\"mp-gildi mp-gildi-sm\">150–180 g</span></div>\n<div class=\"mp-reitur\"><span class=\"mp-smatt\">Orkuhalli</span><span class=\"mp-gildi mp-gildi-sm\">~500 kcal</span></div>\n</div>\n<details class=\"mp-matur\">\n<summary>Matarlisti — hvað á ég að borða?</summary>\n<div class=\"mp-matur-grid\">\n<div>\n<div class=\"mp-matur-heiti\">Prótein <span>alla daga</span></div>\n<ul>\n<li>Harðfiskur 50 g <b>~40 g</b></li>\n<li>Kjúklingabringa 200 g <b>~50 g</b></li>\n<li>Þorskur / ýsa 200 g <b>~36 g</b></li>\n<li>Túnfiskur, 1 dós <b>~30 g</b></li>\n<li>Lax / bleikja 150 g <b>~30 g</b></li>\n<li>Nautahakk / lamb 150 g <b>~30 g</b></li>\n<li>Rækjur 150 g <b>~27 g</b></li>\n<li>Kotasæla 200 g <b>~24 g</b></li>\n<li>Hreint skyr 200 g <b>~22 g</b></li>\n<li>Hleðsla <b>~22 g</b></li>\n<li>3 egg <b>~18 g</b></li>\n</ul>\n</div>\n<div>\n<div class=\"mp-matur-heiti\">Fita <span>í hófi — 9 kcal/g</span></div>\n<ul>\n<li>Ólífuolía, smjör</li>\n<li>Avókadó</li>\n<li>Hnetur og möndlur — lúka</li>\n<li>Ostur</li>\n<li>Lýsi — omega-3 og D-vítamín</li>\n<li>Lax, makríll, egg</li>\n<li>Chia- og hörfræ</li>\n</ul>\n</div>\n<div>\n<div class=\"mp-matur-heiti\">Kolvetni <span>mán, þri, langar æfingar</span></div>\n<ul>\n<li>Hafragrautur</li>\n<li>Bananar</li>\n<li>Döðlur</li>\n<li>Rúgbrauð, flatkökur</li>\n<li>Kartöflur, sætar kartöflur</li>\n<li>Hrísgrjón, pasta</li>\n<li>Ber</li>\n</ul>\n</div>\n<div>\n<div class=\"mp-matur-heiti\">Grænmeti <span>frítt, alla daga</span></div>\n<ul>\n<li>Spergilkál, blómkál</li>\n<li>Spínat, kál</li>\n<li>Gúrka, paprika</li>\n<li>Kúrbítur, sveppir</li>\n<li>Tómatar, laukur</li>\n</ul>\n</div>\n</div>\n</details>\n</section>\n</div>\n<div class=\"mp-pane\" data-mp=\"pane-throun\" hidden>\n<div class=\"mp-throun\" data-mp=\"throun\" hidden>\n<h2 class=\"mp-kaflaheiti\">Hápunktar</h2>\n<article class=\"mp-hapunktur\" data-mp=\"framfarir-kort\" hidden>\n<span class=\"mp-hapunktur-merki\">Sama æfing yfir tíma</span>\n<p data-mp=\"framfarir-setning\"></p>\n<span class=\"mp-smatt\" data-mp=\"framfarir-smaa\"></span>\n</article>\n<article class=\"mp-hapunktur\" data-mp=\"ftp-kort\" hidden>\n<span class=\"mp-hapunktur-merki\">FTP</span>\n<p data-mp=\"ftp-abending\"></p>\n<span class=\"mp-smatt\" data-mp=\"ftp-smaa\"></span>\n</article>\n<section class=\"mp-spjald\" data-mp=\"vikan\" hidden>\n<div class=\"mp-vika\">\n<div><span class=\"mp-smatt-feitt\">Þessi vika</span><span class=\"mp-stort\" data-mp=\"vikan-i-ar\"></span><span class=\"mp-smatt\" data-mp=\"vikan-i-ar-sma\"></span></div>\n<div class=\"mp-vika-fyrra\" data-mp=\"vikan-fyrra-hluti\" hidden><span class=\"mp-smatt-feitt\">Í fyrra</span><span class=\"mp-stort mp-dauft\" data-mp=\"vikan-i-fyrra\"></span><span class=\"mp-smatt\" data-mp=\"vikan-i-fyrra-sma\"></span></div>\n</div>\n<div class=\"mp-graf\" data-mp=\"vikur-kort\" hidden>\n<canvas data-mp=\"chart-vikur\" height=\"140\"></canvas>\n</div>\n</section>\n<section class=\"mp-spjald\" data-mp=\"wbpm-kort\" hidden>\n<div class=\"mp-vika\">\n<div><span class=\"mp-smatt-feitt\">W/bpm · síðustu 24 mánuðir</span><span class=\"mp-stort\" data-mp=\"wbpm\"></span></div>\n</div>\n<div class=\"mp-graf\"><canvas data-mp=\"chart-wbpm\" height=\"130\"></canvas></div>\n</section>\n<section class=\"mp-spjald\" data-mp=\"framfarir-hluti\" hidden>\n<div class=\"mp-titill-hopur\"><h3>Sama æfing yfir tíma</h3><span>Meðalafl og meðalpúls, fyrsta → nýjasta skipti</span></div>\n<div class=\"mp-radir\" data-mp=\"framfarir\"></div>\n</section>\n<section class=\"mp-spjald\" data-mp=\"hlaup-hluti\" hidden>\n<div class=\"mp-titill-hopur\"><h3>Brettahlaup</h3><span>Lesið af myndum · meðal- / hámarkspúls</span></div>\n<div class=\"mp-radir\" data-mp=\"hlaup\"></div>\n</section>\n<p class=\"mp-throun-ath\" data-mp=\"throun-ath\" hidden></p>\n</div>\n<p class=\"mp-tomt\" data-mp=\"throun-tomt\">Engin þróunargögn enn.</p>\n</div>\n</div>\n<form id=\"mp-refresh-form\" class=\"mp-refresh\" method=\"post\" autocomplete=\"on\"\nonsubmit=\"event.preventDefault(); mpRefresh();\">\n<input class=\"mp-refresh-username\" type=\"text\" id=\"mp-refresh-username\" name=\"username\"\nvalue=\"Morgunplan\" autocomplete=\"username\" tabindex=\"-1\" aria-hidden=\"true\">\n<label class=\"mp-refresh-key\" for=\"mp-refresh-password\">Uppfærslukóði\n<input type=\"password\" id=\"mp-refresh-password\" name=\"password\" data-mp=\"refresh-key\"\nrequired minlength=\"32\" autocomplete=\"current-password\" autocapitalize=\"none\"\nspellcheck=\"false\" enterkeyhint=\"go\" aria-describedby=\"mp-refresh-help\">\n</label>\n<button type=\"submit\" class=\"mp-refresh-btn\" data-mp=\"refresh-btn\">Uppfæra núna</button>\n<span class=\"mp-refresh-status\" data-mp=\"refresh-status\" role=\"status\" aria-live=\"polite\"></span>\n<small id=\"mp-refresh-help\" class=\"mp-refresh-help\">Vistaðu kóðann í lykilorðastjóranum til að fylla hann sjálfkrafa inn næst.</small>\n</form>\n<div class=\"mp-error\" data-mp=\"error\" hidden></div>\n</div>";

  // Gröfin þurfa Chart.js; gögnin bíða ekki lengur en 8 s eftir því
  var keyrt = false;
  function keyra() { if (keyrt) return; keyrt = true; kodi(); }
  if (window.Chart) { keyra(); return; }
  var s = document.createElement("script");
  s.src = "https://cdn.jsdelivr.net/npm/chart.js@4/dist/chart.umd.min.js";
  s.onload = keyra;
  s.onerror = keyra;
  document.head.appendChild(s);
  setTimeout(keyra, 8000);

  function kodi() {
(function() {
if (window.__mpEmbedVirkt) {
console.warn("Morgunplan: embed er nú þegar í gangi á þessari síðu — sleppi tvöfölduninni.");
return;
}
window.__mpEmbedVirkt = true;
var API = window.__mpHeilsaApi || "";
var COLORS = {
rest:      "#C81E1E",
recovery:  "#D97706",
z2:        "#2F9E44",
sweetspot: "#2F6BDB",
vo2:       "#6941C6",
unknown:   "#8A8E9B"
};
var FJOLA = "#6941C6";
function el(key) { return document.querySelector('[data-mp="' + key + '"]'); }
function show(key) { var e = el(key); if (e) e.hidden = false; }
function hide(key) { var e = el(key); if (e) e.hidden = true; }
function set(key, text) { var e = el(key); if (e) e.textContent = text; }
function komma(v) {
if (typeof v === "number" && Number.isFinite(v)) return String(v).replace(".", ",");
if (typeof v === "string" && /^-?\d+\.\d+$/.test(v.trim())) return v.trim().replace(".", ",");
return v;
}
function val(v, suffix) { return v !== null && v !== undefined && v !== "" ? komma(v) + (suffix || "") : "—"; }
function tala1(v) {
var n = Number(v);
return v !== null && v !== "" && Number.isFinite(n) ? n.toFixed(1).replace(".", ",") : "—";
}
function setList(key, text) {
var e = el(key);
if (!e) return;
e.textContent = "";
(text || "").split(" · ").forEach(function(t) {
if (!t) return;
var li = document.createElement("li");
li.textContent = t;
e.appendChild(li);
});
}
function baetaVid(foreldri, tag, texti, klasi) {
var b = document.createElement(tag);
if (klasi) b.className = klasi;
if (texti !== undefined) b.textContent = texti;
if (foreldri) foreldri.appendChild(b);
return b;
}
var DAGAR = ["Sunnudagur", "Mánudagur", "Þriðjudagur", "Miðvikudagur", "Fimmtudagur", "Föstudagur", "Laugardagur"];
var MANUDIR = ["janúar", "febrúar", "mars", "apríl", "maí", "júní", "júlí", "ágúst",
"september", "október", "nóvember", "desember"];
function dagsLangt(iso) {
var p = String(iso || "").split("-");
if (p.length !== 3) return iso || "";
var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
if (!Number.isFinite(d.getTime())) return iso;
return DAGAR[d.getUTCDay()] + " " + (+p[2]) + ". " + MANUDIR[+p[1] - 1];
}
function dagsStutt(iso) {
var p = String(iso || "").split("-");
return p.length === 3 ? parseInt(p[2], 10) + "." + parseInt(p[1], 10) + "." : "";
}
function anVikudags(t) {
return String(t || "").replace(/^(Mánu|Þriðju|Miðviku|Fimmtu|Föstu|Laugar|Sunnu)dagur:\s*/, "");
}
function pulsBil(t) {
return String(t || "").replace(/\s*bpm\s*$/i, "").replace(/(\d)\s*-\s*(\d)/g, "$1–$2");
}
function fallegSett(t) {
return String(t || "").replace(/(\d)x(\d)/g, "$1×$2").replace(/(\d) min\b/g, "$1 mín")
.replace(/\s*FTP\s*\/\s*/g, " · ").replace(/\s*FTP\s*$/, "");
}
var HRV_STODUR = { BALANCED: "Jafnvægi", UNBALANCED: "Ójafnvægi", LOW: "Lágt", POOR: "Lélegt" };
function formerki(n) { return (n > 0 ? "+" : n < 0 ? "−" : "±") + Math.abs(n); }
function byggjaGraf(canvas, lykill, config) {
if (!canvas) return;
if (window[lykill]) {
try { window[lykill].destroy(); } catch (e) {}
window[lykill] = null;
}
try {
var fyrra = Chart.getChart(canvas);
if (fyrra) fyrra.destroy();
} catch (e) {}
try {
window[lykill] = new Chart(canvas, config);
} catch (e) {
console.error("Morgunplan graf (" + lykill + "):", e.message);
}
}
var STODULITIR = {
uppbyggjandi: ["#E3F5E6", "#176B33"],
toppform:     ["#E3F5E6", "#176B33"],
vidhald:      ["#E6EEFB", "#2456B8"],
bati:         ["#E6EEFB", "#2456B8"],
skilarlitlu:  ["#FDF1DC", "#9A5B00"],
afthjalfun:   ["#FDF1DC", "#9A5B00"],
ofmikid:      ["#FDECEA", "#C81E1E"],
alagofhatt:   ["#FDECEA", "#C81E1E"]
};
function stadaLykill(s) {
return (s || "").toLowerCase()
.replace(/[áàä]/g, "a").replace(/[éè]/g, "e")
.replace(/[íì]/g, "i").replace(/[óò]/g, "o")
.replace(/[úù]/g, "u").replace(/[ý]/g, "y")
.replace(/ð/g, "d").replace(/þ/g, "th")
.replace(/æ/g, "ae").replace(/ö/g, "o")
.replace(/[^a-z0-9]/g, "");   // tolustafir halda ser: "z2", "vo2"
}
function getIntensity(rec) {
var k = stadaLykill(rec);
if (!k) return "unknown";
if (k.indexOf("endurhaefing") !== -1) return "recovery";
if (k.indexOf("hvild") !== -1) return "rest";
if (k.indexOf("bata") !== -1) return "recovery";
if (k.indexOf("vo2") !== -1) return "vo2";
if (k.indexOf("sweet") !== -1) return "sweetspot";
if (k.indexOf("z2") !== -1) return "z2";
if (k.indexOf("hlaup") !== -1 || k.indexOf("esja") !== -1 || k.indexOf("brekk") !== -1) return "z2";
return "unknown";
}
function skiptaLysingu(texti) {
var ut = { adal: [], valkostur: [], oxl: "" };
String(texti || "").split(" | ").forEach(function(h) {
h = h.trim();
if (!h) return;
if (/^Training Readiness = \d+\/100\.?$/.test(h)) return;
if (/^Öxl/.test(h)) { ut.oxl = h; return; }
if (/^(Í stuði\?|Þungur í dag\?)/.test(h)) { ut.valkostur.push(h); return; }
ut.adal.push(/[.!?]$/.test(h) ? h : h + ".");
});
return ut;
}
var GRUNNLINA_REITIR = {
training_readiness: "training-readiness",
hrv_value: "hrv-value",
body_battery: "battery",
resting_hr: "rhr",
sleep_hours: "sleep"
};
var GRUNNLINA_LITIR = { betra: "#176B33", verra: "#9A5B00", merki: "#C81E1E" };
var HRINGLITIR = { betra: "#2F9E44", verra: "#D97706", merki: "#C81E1E" };
function lesaGrunnlinu(texti) {
if (typeof texti !== "string" || !texti) return null;
try {
var g = JSON.parse(texti);
return g && typeof g.maelingar === "object" && g.maelingar ? g : null;
} catch (e) { return null; }
}
function grunnTala(lykill, v) {
var n = Number(v);
if (!Number.isFinite(n)) return "";
return lykill === "sleep_hours" ? n.toFixed(1).replace(".", ",") : String(Math.round(n));
}
function synaGrunnlinu(g) {
Object.keys(GRUNNLINA_REITIR).forEach(function(lykill) {
var reitur = GRUNNLINA_REITIR[lykill];
var m = g ? g.maelingar[lykill] : null;
var undir = el(reitur + "-venjulegt");
if (!undir) return;
undir.style.color = (m && GRUNNLINA_LITIR[m.stada]) || "";
if (!m) { undir.textContent = ""; return; }
var or = m.att === "upp" ? "▲ " : m.att === "nidur" ? "▼ " : "";
var bil = Array.isArray(m.bil) && m.bil.length === 2
? "bil " + grunnTala(lykill, m.bil[0]) + "–" + grunnTala(lykill, m.bil[1]) : "";
var venjul = grunnTala(lykill, m.venjulegt);
undir.textContent = or + (bil || (venjul ? "venjul. " + venjul : ""));
});
}
function synaHring(tr, m) {
var n = Number(tr);
var gilt = tr !== null && tr !== undefined && tr !== "" && Number.isFinite(n);
set("training-readiness", gilt ? String(Math.round(n)) : "—");
var boginn = el("tr-boginn");
if (boginn && boginn.setAttribute) {
var lengd = gilt ? Math.max(0, Math.min(100, n)) * 6.283 : 0;
boginn.setAttribute("stroke-dasharray", lengd.toFixed(1) + " 629");
boginn.setAttribute("stroke", (m && HRINGLITIR[m.stada]) || FJOLA);
}
var merki = el("tr-merki");
if (merki && merki.setAttribute) {
var venjul = m ? Number(m.venjulegt) : NaN;
if (Number.isFinite(venjul)) {
merki.setAttribute("transform", "rotate(" + (Math.max(0, Math.min(100, venjul)) * 3.6).toFixed(1) + " 116 116)");
merki.setAttribute("visibility", "visible");
} else {
merki.setAttribute("visibility", "hidden");
}
}
var svg = el("tr-svg");
if (svg && svg.setAttribute) {
svg.setAttribute("aria-label", "Training Readiness " + (gilt ? Math.round(n) : "óþekkt") + " af 100" +
(m && Number.isFinite(Number(m.venjulegt)) ? ", venjulega " + Math.round(m.venjulegt) : ""));
}
}
var SETT = /(\d+)x(\d+)\s*min\s*@\s*(\d+)%.*?\/\s*(\d+)\s*min.*?@\s*(\d+)%/;
function aefingarBil(intervals, pct, lengd) {
var p = Number(pct), L = Number(lengd);
if (!Number.isFinite(p) || p <= 0 || !Number.isFinite(L) || L <= 0) return [];
var upph = { min: 5, pct: (40 + p) / 2, hart: false };
var nidur = { min: 5, pct: 45, hart: false };
var m = SETT.exec(intervals || "");
if (m) {
var bil = [upph];
for (var i = 0; i < +m[1]; i++) {
bil.push({ min: +m[2], pct: +m[3], hart: true });
bil.push({ min: +m[4], pct: +m[5], hart: false });
}
bil.push(nidur);
return bil;
}
return [upph, { min: Math.max(1, L - 10), pct: p, hart: p >= 75 }, nidur];
}
function teiknaAefingu(d) {
var rit = el("aefing-rit");
var bil = aefingarBil(d.workout_intervals, d.workout_pct, d.workout_duration);
if (!rit || !bil.length) { hide("rit-hluti"); return; }
if (rit.children && rit.removeChild) {
while (rit.children.length > 2) rit.removeChild(rit.lastChild);
}
bil.forEach(function(b) {
var div = baetaVid(rit, "div", undefined, "mp-bil" + (b.hart ? " mp-bil-hart" : ""));
div.style.flex = String(b.min);
div.style.height = Math.min(100, b.pct / 120 * 100).toFixed(1) + "%";
});
set("rit-ftp", d.workout_watts && d.workout_pct
? "FTP " + Math.round(d.workout_watts / (d.workout_pct / 100)) + " W" : "FTP");
set("rit-midja", d.workout_intervals ? fallegSett(d.workout_intervals) : (d.workout_pct ? d.workout_pct + "% FTP" : ""));
set("rit-lengd", val(d.workout_duration, " mín"));
show("rit-hluti");
hide("intervals-row");
}
function samaAefing(d) {
if (!d.last_activity_date || d.last_activity_date !== d.date || !d.workout_name) return false;
if (d.workout_file) {
var plan = stadaLykill(String(d.workout_name).replace(/\s*\+\s*\d+\s*mín$/, ""));
return !!plan && stadaLykill(d.last_activity_name).indexOf(plan) !== -1;
}
var gangaHlaup = /^(Run|Walk|Hike|TrailRun)$/.test(d.last_activity_type || "");
return gangaHlaup && /hlaup|brekk|esja/.test(stadaLykill(d.workout_name));
}
var VAL_LYKILL = "mp-valkostur";
var dagsGogn = null, valkostirDags = [];
function lesaValkosti(texti) {
if (typeof texti !== "string" || !texti) return [];
try {
var g = JSON.parse(texti);
if (!g || !Array.isArray(g.valkostir)) return [];
return g.valkostir.filter(function(v) { return v && v.lykill && v.merki && v.aefing; });
} catch (e) { return []; }
}
function munaVal(dags) {
try {
var v = JSON.parse(window.localStorage.getItem(VAL_LYKILL) || "null");
return v && v.dags === dags ? v.lykill : null;
} catch (e) { return null; }
}
function vistaVal(dags, lykill) {
try { window.localStorage.setItem(VAL_LYKILL, JSON.stringify({ dags: dags, lykill: lykill })); } catch (e) { }
}
function aefingPlansins(d) {
return { name: d.workout_name, file: d.workout_file, duration_min: d.workout_duration,
main_power_w: d.workout_watts, main_power_pct: d.workout_pct, hr_target: d.workout_hr,
cadence: d.workout_cadence, intervals: d.workout_intervals, tip: d.workout_tip,
expected_avg_w: d.workout_avg_w, peak_power_w: d.workout_peak_watts };
}
function prosenta(p) {
var n = Number(p);
if (!Number.isFinite(n) || n <= 0) return null;
return n <= 3 ? Math.round(n * 100) : Math.round(n);
}
function fyllaAefingu(w, v) {
var pct = prosenta(w.main_power_pct), wott = w.main_power_w;
set("workout-name", w.name || "—");
set("duration", val(w.duration_min, " mín"));
if (wott) { show("watts-reitur"); set("watts", wott + " W"); } else hide("watts-reitur");
if (w.cadence) { show("cadence-reitur"); set("cadence", val(w.cadence)); } else hide("cadence-reitur");
if (w.hr_target) { show("hr-reitur"); set("hr", pulsBil(w.hr_target)); } else hide("hr-reitur");
if (wott || w.cadence || w.hr_target) show("thrir"); else hide("thrir");
set("intervals-merki", v && v.tegund === "uti" ? "Leið" : "Uppbygging");
if (w.expected_avg_w) { show("avg-watts-hluti"); set("avg-watts", "~" + w.expected_avg_w + " W"); }
else hide("avg-watts-hluti");
if (pct) { show("pct-hluti"); set("pct", pct + "% FTP"); } else hide("pct-hluti");
if (w.peak_power_w && w.peak_power_w !== wott) { show("peak-hluti"); set("peak-watts", w.peak_power_w + " W"); }
else hide("peak-hluti");
if (w.intervals) { show("intervals-row"); set("intervals", fallegSett(w.intervals)); } else hide("intervals-row");
var listi = el("aefing-listi");
if (listi) {
listi.textContent = "";
var aefingar = Array.isArray(w.aefingar) ? w.aefingar : [];
aefingar.forEach(function(t) { baetaVid(listi, "li", String(t)); });
listi.hidden = !aefingar.length;
}
set("tip", w.tip || "");
var skyring = v ? [v.texti, v.athugasemd].filter(Boolean).join(" ") : "";
set("valkost-texti", skyring);
if (skyring) show("valkost-texti"); else hide("valkost-texti");
teiknaAefingu({ workout_intervals: w.intervals, workout_pct: pct,
workout_duration: w.duration_min, workout_watts: wott });
}
function merkjaLokid(d, v) {
if (!d.last_activity_date || d.last_activity_date !== d.date) { hide("done-badge"); return; }
var sama = !v || v.lykill === "plan" ? samaAefing(d)
: (v.strava || []).indexOf(d.last_activity_type) !== -1;
show("done-badge");
set("done-badge", sama ? "✓ Lokið" : "Önnur æfing í dag");
var merki = el("done-badge");
if (merki && merki.setAttribute) merki.setAttribute("data-sama", sama ? "ja" : "nei");
}
function velja(lykill, vista) {
var v = valkostirDags.filter(function(x) { return x.lykill === lykill; })[0];
if (!v || !dagsGogn) return;
if (vista) vistaVal(dagsGogn.date, v.lykill);
var reitur = el("valkostir");
if (reitur && reitur.children) {
Array.prototype.forEach.call(reitur.children, function(b) {
if (b.setAttribute && b.mpVal) b.setAttribute("aria-pressed", b.mpVal === v.lykill ? "true" : "false");
});
}
fyllaAefingu(v.lykill === "plan" ? aefingPlansins(dagsGogn) : v.aefing, v.lykill === "plan" ? null : v);
merkjaLokid(dagsGogn, v);
}
window.mpVelja = function(lykill) { velja(lykill, true); };
function synaValkosti(d) {
var reitur = el("valkostir");
if (!reitur) return;
reitur.textContent = "";
if (valkostirDags.length < 2) { reitur.hidden = true; return; }
valkostirDags.forEach(function(v) {
var b = baetaVid(reitur, "button", v.merki, "mp-val");
b.type = "button";
b.mpVal = v.lykill;
if (b.setAttribute) b.setAttribute("aria-pressed", "false");
b.onclick = function() { window.mpVelja(v.lykill); };
});
reitur.hidden = false;
var munad = munaVal(d.date);
velja(valkostirDags.some(function(v) { return v.lykill === munad; }) ? munad : "plan", false);
}
var STIG_LITIR = ["#ECECF1", "#A58CE6", "#8462D8", "#6941C6", "#45238F"];
var STIG_LETUR = ["#5D6270", "#14151A", "#FFFFFF", "#FFFFFF", "#FFFFFF"];
var STIG_NOFN = ["Hvíld", "Létt", "Z2", "Tempó/SS", "VO2"];
var STIG_STUTT = ["H", "L", "Z2", "SS", "VO2"];
var DAGSTAFIR = ["M", "Þ", "M", "F", "F", "L", "S"];  // Python: mánudagur = 0
var TAKN = ["hjol", "hlaup", "fjall", "styrkur", "annad"];
function gildStig(s) { var n = Number(s); return Number.isInteger(n) && n >= 0 && n <= 4 ? n : null; }
function litaStig(e, s) {
if (!e || s === null) return;
e.style.background = STIG_LITIR[s];
e.style.color = STIG_LETUR[s];
}
function synaTakn(nafn) {
TAKN.forEach(function(t) { if (t === nafn) show("takn-" + t); else hide("takn-" + t); });
}
function taknTegundar(tegund) {
if (/Ride$/.test(tegund)) return "hjol";
if (tegund === "Hike") return "fjall";
if (/Run$|^Walk$/.test(tegund)) return "hlaup";
if (/^(WeightTraining|Workout|Crossfit)$/.test(tegund)) return "styrkur";
return "annad";
}
function afstaedurDagur(iso, today, yesterday) {
return iso === today ? "í dag" : iso === yesterday ? "í gær" : dagsStutt(iso);
}
function teiknaBil(bil) {
var stika = el("bilstika"), skyring = el("bilstika-skyring");
var min = bil && Array.isArray(bil.min) && bil.min.length === 4 ? bil.min.map(Number) : null;
var heild = min ? min.reduce(function(a, b) { return a + (Number.isFinite(b) && b > 0 ? b : 0); }, 0) : 0;
if (!stika || !skyring || !(heild > 0)) { hide("bilstika-hluti"); return; }
var m = Array.isArray(bil.mork) ? bil.mork : [];
var svid = ["undir " + m[0], m[0] + "–" + m[1], m[1] + "–" + m[2], m[2] + "+"];
stika.textContent = "";
skyring.textContent = "";
var lysing = [];
min.forEach(function(mn, k) {
var hl = Math.round(100 * (mn > 0 ? mn : 0) / heild);
lysing.push(STIG_NOFN[k + 1] + " " + hl + "%");
var inni = hl >= 12, teiknud = hl >= 1;
if (teiknud) {
var b = baetaVid(stika, "div", inni ? hl + "%" : "", "mp-bilstika-blokk");
b.style.flex = String(mn);
litaStig(b, k + 1);
if (b.setAttribute) b.setAttribute("title", STIG_NOFN[k + 1] + " (" + svid[k] + "): " + hl + "% · " + Math.round(mn) + " mín");
}
var lidur = baetaVid(skyring, "span", undefined, "mp-skyring-lidur");
var litur = baetaVid(lidur, "i", undefined, "mp-skyring-litur");
litur.style.background = STIG_LITIR[k + 1];
baetaVid(lidur, "span", STIG_NOFN[k + 1] + " " + svid[k] + (teiknud && !inni ? " · " + hl + "%" : ""));
});
if (stika.setAttribute) stika.setAttribute("aria-label", "Tími í púlsbilum: " + lysing.join(", "));
show("bilstika-hluti");
}
function synaLestur(s, today, yesterday) {
var gert = gildStig(s.stig);
if (gert === null || !s.flokkur_texti) return false;
show("lestur");
hide("ex-ride-stats");
hide("ex-hike-stats");
synaTakn(s.flokkur === "fjallganga" ? "fjall"
: ({ hjol: "hjol", hlaup: "hlaup", ganga: "hlaup", styrkur: "styrkur" })[s.ithrott] || "annad");
set("execution-meta", s.flokkur_texti + " · " + afstaedurDagur(s.dags, today, yesterday));
var maelt = s.maelt ? gildStig(s.maelt.stig) : null;
if (maelt !== null) {
show("lestur-maelt-hlid");
set("lestur-maelt", STIG_NOFN[maelt]);
litaStig(el("lestur-maelt"), maelt);
set("lestur-maelt-heiti", s.maelt.heiti || "");
} else hide("lestur-maelt-hlid");
set("lestur-gert", STIG_NOFN[gert]);
litaStig(el("lestur-gert"), gert);
set("lestur-gert-heiti", s.flokkur_texti);
set("lestur-samanburdur", s.samanburdur || "");
if (s.samanburdur) show("lestur-samanburdur"); else hide("lestur-samanburdur");
set("lestur-texti", (s.texti || "") + (s.nakvaemt === false ? " Þrepið er gróft mat úr meðaltölum." : ""));
teiknaBil(s.bil);
var sl = el("lestur-sett");
if (sl && Array.isArray(s.sett) && s.sett.length) {
sl.textContent = "";
s.sett.forEach(function(x) {
var rod = baetaVid(sl, "div", undefined, "mp-rod");
var v = baetaVid(rod, "div", undefined, "mp-rod-texti");
baetaVid(v, "span", "Sett " + x.nr);
baetaVid(v, "span", tala1(x.min) + " mín" + (x.max_puls ? " · hæst " + x.max_puls : ""), "mp-rod-undir");
var h = baetaVid(rod, "div", undefined, "mp-rod-haegri");
baetaVid(h, "b", x.w ? x.w + " W" : "—");
baetaVid(h, "span", x.puls_lok ? "púls í lok " + x.puls_lok : "", "mp-rod-undir");
});
var p = s.sett_plan;
set("lestur-sett-plan", p && p.w ? "Plan: " + p.w + " W" + (p.puls ? " · púls " + pulsBil(p.puls) : "") : "");
show("lestur-sett-hluti");
} else hide("lestur-sett-hluti");
var rt = el("lestur-reitir");
if (rt) {
rt.textContent = "";
(Array.isArray(s.reitir) ? s.reitir : []).forEach(function(par) {
if (!Array.isArray(par) || par.length < 2) return;
var gildi = String(par[1]);
var r = baetaVid(rt, "div", undefined, "mp-reitur" + (gildi.length > 16 ? " mp-reitur-breidur" : ""));
baetaVid(r, "span", String(par[0]), "mp-smatt");
baetaVid(r, "span", gildi, "mp-gildi mp-gildi-sm");
});
}
set("lestur-abending", s.abending || "");
if (s.abending) show("lestur-abending"); else hide("lestur-abending");
return true;
}
function synaAkefdVikunnar(vika) {
var grind = el("akefd-vika");
var dagar = Array.isArray(vika) ? vika.filter(function(d) { return d && d.dags; }) : [];
if (!grind || !dagar.length) { hide("akefd-vika-hluti"); return; }
grind.textContent = "";
baetaVid(grind, "span", "");
dagar.forEach(function(d) {
var c = baetaVid(grind, "span", DAGSTAFIR[d.vikudagur] || "", "mp-akefd-dagur" + (d.idag ? " mp-akefd-idag" : ""));
if (c.setAttribute) c.setAttribute("title", dagsLangt(d.dags));
});
[["Mælt", "maelt"], ["Gert", "gert"]].forEach(function(rod) {
baetaVid(grind, "span", rod[0], "mp-akefd-rodheiti");
dagar.forEach(function(d) {
var x = d[rod[1]], s = x ? gildStig(x.stig) : null;
var c = baetaVid(grind, "span", s === null ? "·" : STIG_STUTT[s], "mp-akefd-reitur");
litaStig(c, s);
var lysing = rod[1] === "maelt"
? "Mælt með: " + (s === null ? "óþekkt" : (x.heiti ? x.heiti + " (" + STIG_NOFN[s] + ")" : STIG_NOFN[s]))
: "Gert: " + (s === null ? "ekkert enn" : STIG_NOFN[s] +
(Array.isArray(x.aefingar) && x.aefingar.length ? " · " + x.aefingar.join(", ") : ""));
if (c.setAttribute) c.setAttribute("title", dagsStutt(d.dags) + " " + lysing);
});
});
show("akefd-vika-hluti");
}
var MAN_STUTT = ["jan.", "feb.", "mars", "apr.", "maí", "júní", "júlí", "ágú.", "sep.", "okt.", "nóv.", "des."];
var vikan = null;  // {vikur: [[7 dagar], ...], vika, nuVika, valinn}
var strokTengt = false;
function lesaDaga(texti) {
if (typeof texti !== "string" || !texti) return null;
try {
var g = JSON.parse(texti);
return g && typeof g === "object" && !Array.isArray(g) ? g : null;
} catch (e) { return null; }
}
function stuttDags(iso) {
var p = String(iso || "").split("-");
return p.length === 3 ? parseInt(p[2], 10) + ". " + MAN_STUTT[+p[1] - 1] : "";
}
function vikuBil(vika) {
var a = vika[0].dags, b = vika[vika.length - 1].dags;
return (a.slice(5, 7) === b.slice(5, 7) ? parseInt(a.slice(8), 10) + "." : stuttDags(a)) + "–" + stuttDags(b);
}
function vikuHeiti(n, nu) {
if (n === nu) return "Þessi vika";
if (n === nu - 1) return "Síðasta vika";
if (n === nu + 1) return "Næsta vika";
return n < nu ? "Fyrir " + (nu - n) + " vikum" : "Eftir " + (n - nu) + " vikur";
}
function timiTexti(min) {
min = Math.round(min);
return min < 60 ? min + " mín" : Math.floor(min / 60) + " klst" + (min % 60 ? " " + (min % 60) + " mín" : "");
}
function stigDags(d) {
if (!Array.isArray(d.gert)) return null;
if (!d.gert.length) return d.idag ? null : 0;
var m = 0;
d.gert.forEach(function(a) { var s = gildStig(a && a.stig); if (s !== null && s > m) m = s; });
return m;
}
function formTexti(f) {
if (!f || typeof f !== "object") return "";
var t = [];
if (Number.isFinite(f.tr)) t.push("TR " + f.tr);
if (Number.isFinite(f.hrv)) t.push("HRV " + f.hrv);
if (Number.isFinite(f.svefn)) t.push("svefn " + tala1(f.svefn) + " klst");
if (Number.isFinite(f.hp)) t.push("hvíldarpúls " + f.hp);
if (Number.isFinite(f.bb)) t.push("Body Battery " + f.bb);
return t.join(" · ");
}
function stigPilla(foreldri, s) {
s = gildStig(s);
if (s === null) return;
litaStig(baetaVid(foreldri, "span", STIG_NOFN[s], "mp-stig"), s);
}
function vikanAefing(r, a) {
if (!a || typeof a !== "object") return;
var k = baetaVid(r, "div", undefined, "mp-vikan-blokk");
var h = baetaVid(k, "div", undefined, "mp-vikan-blokk-haus");
baetaVid(h, "b", (a.heiti || a.nafn || "Æfing") + (a.klukkan ? " · kl. " + a.klukkan : ""));
stigPilla(h, a.stig);
var tolur = [];
if (Number.isFinite(a.min)) tolur.push(a.min + " mín");
if (Number.isFinite(a.w)) tolur.push(a.w + " W");
if (Number.isFinite(a.km)) tolur.push(tala1(a.km) + " km");
if (Number.isFinite(a.haekkun)) tolur.push(a.haekkun + " m hækkun");
if (Number.isFinite(a.puls)) tolur.push("púls " + a.puls + (Number.isFinite(a.max_puls) ? " (hæst " + a.max_puls + ")" : ""));
if (tolur.length) baetaVid(k, "span", tolur.join(" · "), "mp-smatt");
var les = a.lestur && typeof a.lestur === "object" ? a.lestur : {};
if (les.samanburdur) baetaVid(k, "p", les.samanburdur, "mp-vikan-texti");
if (les.texti) baetaVid(k, "p", les.texti, "mp-vikan-texti");
var reitir = (Array.isArray(les.reitir) ? les.reitir : []).filter(function(par) {
return Array.isArray(par) && par.length >= 2;
}).map(function(par) { return par[0] + ": " + par[1]; });
if (reitir.length) baetaVid(k, "span", reitir.join(" · "), "mp-smatt");
if (les.abending) baetaVid(k, "p", les.abending, "mp-vikan-texti");
}
function teiknaPlan(r, p, idag) {
var k = baetaVid(r, "div", undefined, "mp-vikan-blokk mp-vikan-blokk-plan");
var h = baetaVid(k, "div", undefined, "mp-vikan-blokk-haus");
baetaVid(h, "b", (idag ? "Í dag: " : "Planið: ") + (p.aefing || p.texti || "—"));
stigPilla(h, p.stig);
var undir = [];
if (p.aefing && p.texti) undir.push(p.texti);
if (Number.isFinite(p.min)) undir.push(p.min + " mín");
if (undir.length) baetaVid(k, "span", undir.join(" · "), "mp-smatt");
if (p.styrkur) baetaVid(k, "span", "Og: " + p.styrkur, "mp-smatt");
if (!idag) baetaVid(k, "p", "Tillaga. Formið að morgni ræður og þú velur.", "mp-vikan-texti");
}
function teiknaDag(d) {
var r = el("vikan-dagur");
if (!r || !d) return;
r.textContent = "";
var haus = baetaVid(r, "div", undefined, "mp-vikan-dagur-haus");
baetaVid(haus, "b", dagsLangt(d.dags) + (d.idag ? " · í dag" : ""));
var form = formTexti(d.form);
if (form) baetaVid(haus, "span", "Morgunn: " + form, "mp-smatt");
if (d.maelt && d.maelt.texti) baetaVid(haus, "span", "Mælt með: " + d.maelt.texti, "mp-smatt");
if (d.gert === null) {
baetaVid(r, "p", "Æfingarnar náðust ekki úr Garmin, svo ekki sést hvað var gert.", "mp-vikan-texti");
} else if (Array.isArray(d.gert)) {
if (!d.gert.length) baetaVid(r, "p", d.idag ? "Engin æfing skráð enn í dag." : "Engin æfing skráð: hvíldardagur.", "mp-vikan-texti");
d.gert.forEach(function(a) { vikanAefing(r, a); });
}
var gertIdag = Array.isArray(d.gert) && d.gert.length;
if (d.plan && typeof d.plan === "object" && !gertIdag && d.gert !== null) teiknaPlan(r, d.plan, d.idag);
}
function teiknaViku() {
var v = vikan, vika = v.vikur[v.vika];
set("vikan-bil", vikuHeiti(v.vika, v.nuVika) + " · " + vikuBil(vika));
var fyrri = el("vikan-fyrri"), naesta = el("vikan-naesta");
if (fyrri) fyrri.disabled = v.vika === 0;
if (naesta) naesta.disabled = v.vika === v.vikur.length - 1;
var rod = el("vikan-dagar");
if (rod) {
rod.textContent = "";
vika.forEach(function(d) {
var b = baetaVid(rod, "button", undefined, "mp-vikan-chip");
b.type = "button";
if (b.setAttribute) {
b.setAttribute("aria-pressed", d.dags === v.valinn ? "true" : "false");
b.setAttribute("aria-label", dagsLangt(d.dags));
if (d.idag) b.setAttribute("data-idag", "ja");
}
baetaVid(b, "span", DAGSTAFIR[d.vd] || "", "mp-vikan-chip-vd");
baetaVid(b, "span", String(parseInt(d.dags.slice(8), 10)), "mp-vikan-chip-dags");
var stika = baetaVid(b, "span", undefined, "mp-vikan-stika");
var s = stigDags(d);
if (s !== null) {
if (s > 0) stika.style.background = STIG_LITIR[s];  // hvíld heldur grunnlitnum
} else if (d.plan && typeof d.plan === "object") {
if (stika.setAttribute) stika.setAttribute("data-plan", "ja");
var ps = gildStig(d.plan.stig);
if (ps !== null && ps > 0) stika.style.borderColor = STIG_LITIR[ps];
}
b.onclick = function() { vikan.valinn = d.dags; teiknaViku(); };
});
}
var fjoldi = 0, minutur = 0, lidnir = 0, framundan = 0;
vika.forEach(function(d) {
if (Array.isArray(d.gert)) {
lidnir++;
d.gert.forEach(function(a) { fjoldi++; minutur += Number.isFinite(a && a.min) ? a.min : 0; });
} else if (d.gert === undefined && d.plan && d.plan.akefd !== "rest") framundan++;
});
var samtals = [];
if (lidnir) samtals.push(fjoldi ? "Gert: " + fjoldi + (fjoldi === 1 ? " æfing" : " æfingar") + ", " + timiTexti(minutur)
: "Engin æfing skráð");
if (framundan) samtals.push("framundan " + framundan + (framundan === 1 ? " æfing" : " æfingar") + " í plani");
var st = samtals.join(" · ");
set("vikan-samtals", st ? st.charAt(0).toUpperCase() + st.slice(1) : "");
teiknaDag(vika.filter(function(d) { return d.dags === v.valinn; })[0] || vika[0]);
}
function flettaViku(n) {
if (!vikan) return;
var ny = Math.max(0, Math.min(vikan.vikur.length - 1, vikan.vika + n));
if (ny === vikan.vika) return;
var vd = vikan.vikur[vikan.vika].filter(function(d) { return d.dags === vikan.valinn; })[0];
var nyVika = vikan.vikur[ny];
var idag = nyVika.filter(function(d) { return d.idag; })[0];
vikan.vika = ny;
vikan.valinn = (idag || nyVika[vd ? vd.vd : 0] || nyVika[0]).dags;
teiknaViku();
}
function strokVikunnar(e) {
if (!e || !e.addEventListener) return;
var x0 = null, y0 = 0;
e.addEventListener("touchstart", function(ev) {
var t = ev.touches && ev.touches[0];
x0 = t ? t.clientX : null; y0 = t ? t.clientY : 0;
}, { passive: true });
e.addEventListener("touchend", function(ev) {
var t = ev.changedTouches && ev.changedTouches[0];
if (!t || x0 === null) return;
var dx = t.clientX - x0, dy = t.clientY - y0;
x0 = null;
if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) flettaViku(dx > 0 ? -1 : 1);
}, { passive: true });
}
function synaVikuna(texti) {
var g = lesaDaga(texti);
if (!g) { hide("vikan-spjald"); return false; }
var ath = (Array.isArray(g.athugasemdir) ? g.athugasemdir : []).concat(g.villa ? [g.villa] : []);
set("vikan-ath", ath.join(" "));
if (ath.length) show("vikan-ath"); else hide("vikan-ath");
var dagar = Array.isArray(g.dagar) ? g.dagar.filter(function(d) {
return d && typeof d.dags === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d.dags) && Number.isInteger(d.vd);
}) : [];
if (!dagar.length || dagar[0].vd !== 0 || dagar.length % 7) {
if (ath.length) { show("vikan-spjald"); hide("vikan-dagar"); } else hide("vikan-spjald");
return false;
}
var vikur = [];
for (var i = 0; i < dagar.length; i += 7) vikur.push(dagar.slice(i, i + 7));
var idag = dagar.filter(function(d) { return d.idag; })[0] || dagar.filter(function(d) { return Array.isArray(d.gert); }).pop() || dagar[0];
var nu = Math.floor(dagar.indexOf(idag) / 7);
vikan = { vikur: vikur, vika: nu, nuVika: nu, valinn: idag.dags };
var fyrri = el("vikan-fyrri"), naesta = el("vikan-naesta");
if (fyrri) fyrri.onclick = function() { flettaViku(-1); };
if (naesta) naesta.onclick = function() { flettaViku(1); };
if (!strokTengt) { strokVikunnar(el("vikan-spjald")); strokTengt = true; }
show("vikan-dagar");
show("vikan-spjald");
teiknaViku();
return true;
}
function lesaGreiningu(texti) {
if (typeof texti !== "string" || !texti) return null;
try {
var g = JSON.parse(texti);
return g && typeof g === "object" ? g : null;
} catch (e) { return null; }
}
function bestaFramfor(framfarir) {
var besta = null;
(framfarir || []).forEach(function(h) {
if (!h || !Array.isArray(h.lotur) || h.lotur.length < 2) return;
if (!(h.breyting_w > 0) || h.breyting_puls > 3) return;
if (!besta || h.breyting_w > besta.breyting_w) besta = h;
});
return besta;
}
function synaThroun(g) {
if (!g) return false;
var eitthvad = false;
var besta = bestaFramfor(g.framfarir);
if (besta) {
var a = besta.lotur[0], b = besta.lotur[besta.lotur.length - 1];
set("framfarir-setning", besta.heiti + ": " + besta.breyting_w + " W meira afl síðan " +
dagsStutt(a.dags) + (besta.breyting_puls <= -3
? ", og " + (-besta.breyting_puls) + " slögum lægri púls."
: ", á nánast sama púlsi."));
set("framfarir-smaa", "Meðalpúls " + a.puls + " → " + b.puls + " · " + a.w + " → " + b.w + " W");
show("framfarir-kort");
eitthvad = true;
}
if (g.ftp && g.ftp.texti) {
set("ftp-abending", g.ftp.texti);
var kort = el("ftp-kort");
if (kort && kort.setAttribute) kort.setAttribute("data-att", g.ftp.att || "");
var ftpEl = el("ftp-abending");
if (ftpEl && ftpEl.setAttribute) ftpEl.setAttribute("data-att", g.ftp.att || "");
set("ftp-smaa", Array.isArray(g.ftp.maxpuls) && g.ftp.maxpuls.length
? "Hæsti púls í síðustu Sweet Spot: " + g.ftp.maxpuls.join(", ") + " · mark 145–152" : "");
show("ftp-kort");
eitthvad = true;
}
var v = g.vikan;
if (v && v.i_ar) {
show("vikan");
set("vikan-i-ar", tala1(v.i_ar.klst) + " klst");
set("vikan-i-ar-sma", v.i_ar.aefingar + " æfingar · RE " + v.i_ar.re);
if (v.i_fyrra && v.i_fyrra_til_dags) {
show("vikan-fyrra-hluti");
set("vikan-i-fyrra", tala1(v.i_fyrra.klst) + " klst");
set("vikan-i-fyrra-sma", tala1(v.i_fyrra_til_dags.klst) + " klst til dags");
}
eitthvad = true;
}
var ff = el("framfarir");
if (Array.isArray(g.framfarir) && g.framfarir.length && ff) {
show("framfarir-hluti");
ff.textContent = "";
g.framfarir.forEach(function(h) {
var lotur = h.lotur || [];
if (lotur.length < 2) return;
var a = lotur[0], b = lotur[lotur.length - 1];
var rod = baetaVid(ff, "div", undefined, "mp-rod");
var vinstri = baetaVid(rod, "div", undefined, "mp-rod-texti");
baetaVid(vinstri, "span", h.heiti);
baetaVid(vinstri, "span", dagsStutt(a.dags) + " → " + dagsStutt(b.dags) + " · " + a.w + " → " + b.w + " W",
"mp-rod-undir");
var haegri = baetaVid(rod, "div", undefined, "mp-rod-haegri");
baetaVid(haegri, "b", formerki(h.breyting_w) + " W", h.breyting_w > 0 ? "mp-gott" : "");
var slog = Math.abs(h.breyting_puls) === 1 ? " slag" : " slög";
baetaVid(haegri, "span", formerki(h.breyting_puls) + slog,
"mp-rod-undir " + (h.breyting_puls <= 0 ? "mp-gott" : h.breyting_puls > 2 ? "mp-athuga" : ""));
});
eitthvad = true;
}
var hl = el("hlaup");
if (Array.isArray(g.hlaup) && g.hlaup.length && hl) {
show("hlaup-hluti");
hl.textContent = "";
g.hlaup.forEach(function(r) {
var rod = baetaVid(hl, "div", undefined, "mp-rod");
var vinstri = baetaVid(rod, "div", undefined, "mp-rod-texti");
baetaVid(vinstri, "span", dagsStutt(r.dags));
var halli = r.halli === null || r.halli === undefined ? "" : " · " + tala1(r.halli) + "% halli";
baetaVid(vinstri, "span", tala1(r.hradi) + " km/klst" + halli +
(r.min ? " · " + Math.round(r.min) + " mín" : ""), "mp-rod-undir");
baetaVid(rod, "b", r.puls ? r.puls + (r.max_puls ? " / " + r.max_puls : "") : "—");
});
eitthvad = true;
}
var ath = [].concat(g.athugasemdir || [], g.villur || []);
if (ath.length) {
show("throun-ath");
set("throun-ath", ath.join(" · "));
}
if (eitthvad || ath.length) {
show("throun");
hide("throun-tomt");
}
return eitthvad;
}
var grof = null;
function teiknaGrof() {
if (!grof) return;
var g = grof;
grof = null;
if (g.vikur.length) {
show("vikur-kort");
byggjaGraf(el("chart-vikur"), "_mpVikurChart", {
type: "bar",
data: {
labels: g.vikur.map(function(w) { return dagsStutt(w.vika); }),
datasets: [{
label: "Í ár",
data: g.vikur.map(function(w) { return w.klst; }),
backgroundColor: FJOLA,
borderRadius: 3,
barPercentage: 0.55,
grouped: false,
order: 1
}, {
label: "Í fyrra",
data: g.vikur.map(function(w) { return w.klst_ifyrra; }),
backgroundColor: "#E4E4EB",
borderRadius: 4,
barPercentage: 0.95,
grouped: false,
order: 2
}]
},
options: {
plugins: { legend: { display: true, labels: { boxWidth: 10, font: { family: "Inter" } } } },
scales: {
x: { grid: { display: false }, ticks: { font: { family: "Inter", size: 10 }, maxRotation: 0, autoSkip: true } },
y: { beginAtZero: true, grid: { color: "#ECECF1" }, ticks: { font: { family: "Inter", size: 10 } } }
}
}
});
}
if (g.weeks.length) {
var manudir = ["jan", "feb", "mar", "apr", "maí", "jún", "júl", "ágú", "sep", "okt", "nóv", "des"];
byggjaGraf(el("chart-wbpm"), "_mpWbpmChart", {
type: "line",
data: {
labels: g.weeks.map(function(w) {
var p = String(w.week).split("-");
return manudir[parseInt(p[1], 10) - 1] + " " + String(p[0]).slice(2);
}),
datasets: [{
data: g.weeks.map(function(w) { return w.w_per_bpm; }),
borderColor: FJOLA,
backgroundColor: "rgba(105, 65, 198, 0.10)",
borderWidth: 2.5,
pointRadius: 0,
tension: 0.3,
fill: true,
spanGaps: true
}]
},
options: {
plugins: { legend: { display: false } },
scales: {
x: { grid: { display: false }, ticks: { font: { family: "Inter", size: 10 }, maxRotation: 0, autoSkip: true } },
y: { min: 0.8, max: 1.6, grid: { color: "#ECECF1" }, ticks: { stepSize: 0.2, font: { family: "Inter", size: 10 } } }
}
}
});
}
}
var FLIPAR = ["idag", "naering", "throun"];
window.mpFlipi = function(nafn) {
if (FLIPAR.indexOf(nafn) === -1) return;
FLIPAR.forEach(function(f) {
var takki = el("flipi-" + f);
if (takki && takki.setAttribute) takki.setAttribute("aria-pressed", f === nafn ? "true" : "false");
if (f === nafn) show("pane-" + f); else hide("pane-" + f);
});
if (nafn === "throun") teiknaGrof();
};
var lastUpdatedAt = null;
function fetchData() {
return fetch(API, { cache: "no-store" }).then(function(r) {
if (!r.ok) throw new Error("Gögn skiluðu HTTP " + r.status);
return r.json();
});
}
fetchData()
.then(function(d) {
if (d.error) throw new Error(d.error);
lastUpdatedAt = d.updated_at || null;
var now = new Date();
var today = now.toISOString().slice(0, 10);
var yesterday = new Date(now.getTime() - 86400000).toISOString().slice(0, 10);
var updated = Date.parse(d.updated_at);
var age = now.getTime() - updated;
var stale = d.date !== today || !Number.isFinite(updated) || age < 0 || age > 8 * 3600000;
if (Number.isFinite(updated)) {
var uppf = new Date(updated);
var klukka = uppf.toISOString().slice(11, 16);   // Ísland er á UTC
var uppfDags = uppf.toISOString().slice(0, 10);
set("updated-at", (uppfDags === today ? "" : dagsStutt(uppfDags) + " ") + "kl. " + klukka);
} else {
set("updated-at", "óþekkt");
}
var punktur = el("akefd-punktur");
if (punktur) punktur.style.background = stale ? COLORS.unknown : COLORS[getIntensity(d.recommendation)] || COLORS.unknown;
var villur = [];
if (d.garmin_error) villur.push("Garmin — " + d.garmin_error);
if (d.strava_error) villur.push("Strava — " + d.strava_error);
if (stale) villur.push("Gögn eru úrelt eða tími síðustu uppfærslu er óþekktur. Æfingaráðlegging bíður uppfærslu.");
if (villur.length) {
show("garmin-error");
set("data-error-title", stale ? "⚠ Gögn þarfnast uppfærslu" : "⚠ Gögn vantar");
set("garmin-error-detail", villur.join("  |  "));
}
dagsGogn = d;
valkostirDags = stale ? [] : lesaValkosti(d.valkostir);
var lysing = skiptaLysingu(d.description);
set("recommendation", stale ? "Ráðlegging bíður uppfærslu" : anVikudags(d.recommendation) || "—");
set("description", stale ? "Síðasta gagnadagsetning: " + (d.date || "óþekkt") + "." : lysing.adal.join(" "));
if (!stale && lysing.valkostur.length && valkostirDags.length < 2) {
show("valkostur");
set("valkostur", lysing.valkostur.join(" "));
}
if (lysing.oxl) {
show("oxl");
set("oxl", lysing.oxl);
}
set("date", dagsLangt(d.date));
set("week", d.week || "");
var sama = samaAefing(d);
if (d.workout_name && !stale) {
show("workout-card");
fyllaAefingu(aefingPlansins(d), null);
merkjaLokid(d, null);
synaValkosti(d);  // velur munað val dagsins, annars planið
}
var greiningDags = lesaGreiningu(d.greining);
var lestur = greiningDags && greiningDags.sidasta && typeof greiningDags.sidasta === "object"
&& greiningDags.sidasta.dags === d.last_activity_date
&& greiningDags.sidasta.nafn === d.last_activity_name ? greiningDags.sidasta : null;
if (d.last_activity_date) {
show("execution");
var isRecent = d.last_activity_date === today || d.last_activity_date === yesterday;
var badge = isRecent ? " · nýleg" : " · " + d.last_activity_date;
var actType = d.last_activity_type || "";
var isHike = actType === "Hike" || actType === "Walk" || actType === "Run" || actType === "TrailRun";
set("execution-meta", (d.last_activity_name || "Æfing") + badge);
synaTakn(taknTegundar(actType));
if (lestur && synaLestur(lestur, today, yesterday)) {
} else if (isHike) {
hide("ex-ride-stats");
show("ex-hike-stats");
set("ex-hike-duration", val(d.last_activity_duration_min, " mín"));
set("ex-elevation",     d.last_activity_elevation ? d.last_activity_elevation + " m" : "—");
set("ex-suffer",        d.last_activity_suffer || "—");
set("ex-hike-hr",       val(d.last_activity_avg_hr, " bpm"));
var teLabel = String(d.last_training_effect_label || "").replace(/\s+\d+$/, "");
var teVal   = d.last_training_effect ? tala1(d.last_training_effect) + (teLabel ? " · " + teLabel : "") : "—";
set("ex-te", teVal);
} else {
set("ex-duration",    val(d.last_activity_duration_min, " mín"));
set("ex-avg-watts",   val(d.last_activity_avg_watts, " W"));
set("ex-max-watts",   val(d.last_activity_max_watts, " W"));
set("ex-hr",          val(d.last_activity_avg_hr));
set("ex-max-hr",      val(d.last_activity_max_hr));
set("ex-kj",          val(d.last_activity_kj, " kJ"));
if (sama && !stale) {
set("ex-duration-target",  val(d.workout_duration, " mín"));
set("ex-watts-target",     d.workout_avg_w ? "~" + d.workout_avg_w + " W" : val(d.workout_watts, " W"));
set("ex-max-watts-target", val(d.workout_peak_watts || d.workout_watts, " W"));
set("ex-hr-target",        val(d.workout_hr));
set("ex-max-hr-target",    val(d.workout_hr));
} else {
hide("ex-aaetlun-haus");
var tafla = el("ex-ride-stats");
if (tafla && tafla.setAttribute) tafla.setAttribute("data-aaetlun", "nei");
}
}
}
if (synaVikuna(d.dagar)) hide("akefd-vika-hluti");
else synaAkefdVikunnar(greiningDags && greiningDags.akefd_vika);
if (d.strength_name && !stale) {
show("styrkur");
set("styrkur-name", d.strength_name);
setList("styrkur-list", d.strength_exercises);
set("styrkur-tip", d.strength_tip || "");
}
if (d.nutrition_title && !stale) {
show("nutrition");
set("nutrition-title", d.nutrition_title);
setList("nutrition-tips", d.nutrition_tips);
}
var grunnur = lesaGrunnlinu(d.baseline);
synaHring(d.training_readiness, grunnur ? grunnur.maelingar.training_readiness : null);
set("hrv-status", d.hrv_status ? "· " + (HRV_STODUR[String(d.hrv_status).toUpperCase()] || d.hrv_status) : "");
set("hrv-value",  val(d.hrv_value, " ms"));
set("battery",    val(d.body_battery));
set("rhr",        val(d.resting_hr));
set("sleep",      val(d.sleep_hours, " klst"));
set("wbpm",       val(d.w_per_bpm));
synaGrunnlinu(grunnur);
if (d.training_status) {
show("training-status-row");
set("training-status", d.training_status);
set("ts-acute",   val(d.acute_load));
set("ts-chronic", val(d.chronic_load));
var hlutfall = Number(d.load_ratio);
set("ts-ratio",   d.load_ratio !== "" && d.load_ratio !== null && Number.isFinite(hlutfall) ? tala1(hlutfall) : "—");
set("ts-vo2",     val(d.vo2max));
var ac = Number(d.acute_load), ch = Number(d.chronic_load);
var mest = Math.max(ac || 0, ch || 0) * 1.15;
if (mest > 0) {
var aBar = el("ts-acute-bar"), cBar = el("ts-chronic-bar");
if (aBar) aBar.style.width = Math.round((ac || 0) / mest * 100) + "%";
if (cBar) cBar.style.width = Math.round((ch || 0) / mest * 100) + "%";
}
var litir = STODULITIR[stadaLykill(d.training_status)];
var pilla = el("training-status");
if (pilla && litir) { pilla.style.background = litir[0]; pilla.style.color = litir[1]; }
}
hide("loading");
show("card");
if (!stale) synaThroun(greiningDags);
var weeks = d.trend && Array.isArray(d.trend.weeks) ? d.trend.weeks : [];
var vikur = d.trend && Array.isArray(d.trend.vikur) ? d.trend.vikur : [];
if (weeks.length) show("wbpm-kort");
if (weeks.length || vikur.length) {
show("throun");
hide("throun-tomt");
grof = { weeks: weeks, vikur: vikur };
var throunFlipi = el("pane-throun");
if (throunFlipi && !throunFlipi.hidden) teiknaGrof();
}
})
.catch(function(err) {
hide("loading");
console.error("Morgunplan:", err.message);
var errEl = el("error");
if (errEl) { errEl.hidden = false; errEl.textContent = "Villa: " + err.message; }
});
function offerToSaveRefreshKey(key) {
if (!window.PasswordCredential || typeof navigator === "undefined" ||
!navigator.credentials || !navigator.credentials.store) return;
try {
var credential = new window.PasswordCredential({
id: "Morgunplan", name: "Morgunplan", password: key
});
Promise.resolve(navigator.credentials.store(credential)).catch(function() {});
} catch (e) {
}
}
window.mpRefresh = function() {
var btn = el("refresh-btn");
var status = el("refresh-status");
var input = el("refresh-key");
if (btn.disabled) return;
if (!input || input.value.length < 32) {
status.textContent = "Sláðu inn uppfærslukóðann þinn (minnst 32 stafir).";
if (input) input.focus();
return;
}
var refreshKey = input.value;
var body = JSON.stringify({ action: "refresh", refresh_key: refreshKey });
var previousUpdate = lastUpdatedAt;
var requestedAt = Date.now();
btn.disabled = true;
status.textContent = "Kveiki á GitHub Action...";
fetch(API, {
method: "POST",
headers: { "Content-Type": "text/plain" },
body: body
})
.then(function(r) { return r.json(); })
.then(function(r) {
if (r.status === "ok") {
offerToSaveRefreshKey(refreshKey);
input.value = "";
status.textContent = "Keyrsla ræst. Bíð eftir nýjum gögnum...";
waitForUpdate(previousUpdate, requestedAt, Date.now() + 180000);
} else {
status.textContent = "Villa: " + (r.message || "óþekkt");
btn.disabled = false;
}
})
.catch(function() {
status.textContent = "Tenging mistókst.";
btn.disabled = false;
});
};
function waitForUpdate(previousUpdate, requestedAt, deadline) {
setTimeout(function() {
fetchData().then(function(d) {
var stamp = Date.parse(d.updated_at);
if (!d.error && Number.isFinite(stamp) && (previousUpdate
? stamp > Date.parse(previousUpdate) : stamp >= requestedAt)) {
window.location.reload();
return;
}
retry();
}).catch(retry);
}, 5000);
function retry() {
if (Date.now() >= deadline) {
set("refresh-status", "Ný gögn hafa ekki borist enn. Prófaðu að endurhlaða síðuna síðar.");
el("refresh-btn").disabled = false;
return;
}
waitForUpdate(previousUpdate, requestedAt, deadline);
}
}
})();
  }
})();
