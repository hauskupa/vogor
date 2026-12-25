// Teikningarnar úr frumgerðinni. Fara beint inn í hvert <svg data-teikn="…">,
// ekki með <use href="#…">: Webflow setur <base> á síðuna og þá leita sumir
// vafrar að #… á forsíðunni.

const OLI = '<g fill="currentColor" fill-rule="evenodd"><path d="M101 77Q201 77 201 178V287Q201 388 101 388Q1 388 1 287V178Q1 77 101 77ZM101 141Q77 141 77 172V293Q77 324 101 324Q125 324 125 293V172Q125 141 101 141Z"/><path d="M66 63L104 0H183L128 63Z M215 82H291V316H363V383H215ZM376 82H452V383H376Z"/></g>';
const FIMMTIU = '<path fill="var(--o5-litur)" fill-rule="evenodd" d="M10 5H191V70H74L71 118Q89 99 125 99Q198 99 198 183V218Q198 311 98 311Q0 311 0 222V204H73V227Q73 251 98 251Q122 251 122 223V182Q122 155 99 155Q78 155 72 178H4Z M315 0Q417 0 417 103V208Q417 311 315 311Q213 311 213 208V103Q213 0 315 0ZM315 63Q289 63 289 95V216Q289 248 315 248Q341 248 341 216V95Q341 63 315 63Z"/>';

// QR-kóði á https://vogorrecords.com/oli50, útgáfa 3, villuleiðrétting Q, með
// fjögurra eininga hvítum ramma. Fastur hér því slóðin má ekki breytast.
// Búinn til með npm-pakkanum qrcode og lesinn aftur í prófunum (oli50/prof).
const QR = "M4 4h7v1h-7zM15 4h2v1h-2zM22 4h1v1h-1zM26 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM13 5h1v1h-1zM15 5h1v1h-1zM18 5h4v1h-4zM23 5h2v1h-2zM26 5h1v1h-1zM32 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM12 6h3v1h-3zM18 6h1v1h-1zM21 6h2v1h-2zM24 6h1v1h-1zM26 6h1v1h-1zM28 6h3v1h-3zM32 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM15 7h1v1h-1zM17 7h3v1h-3zM22 7h2v1h-2zM26 7h1v1h-1zM28 7h3v1h-3zM32 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM12 8h3v1h-3zM17 8h1v1h-1zM19 8h4v1h-4zM26 8h1v1h-1zM28 8h3v1h-3zM32 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM14 9h2v1h-2zM17 9h1v1h-1zM22 9h2v1h-2zM26 9h1v1h-1zM32 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h7v1h-7zM13 11h1v1h-1zM15 11h2v1h-2zM18 11h7v1h-7zM5 12h1v1h-1zM8 12h1v1h-1zM10 12h1v1h-1zM12 12h6v1h-6zM20 12h3v1h-3zM24 12h2v1h-2zM27 12h2v1h-2zM30 12h1v1h-1zM4 13h1v1h-1zM6 13h4v1h-4zM12 13h2v1h-2zM16 13h2v1h-2zM19 13h3v1h-3zM26 13h7v1h-7zM5 14h1v1h-1zM7 14h1v1h-1zM9 14h2v1h-2zM12 14h1v1h-1zM14 14h3v1h-3zM20 14h1v1h-1zM22 14h1v1h-1zM24 14h2v1h-2zM28 14h1v1h-1zM30 14h1v1h-1zM32 14h1v1h-1zM5 15h3v1h-3zM11 15h2v1h-2zM14 15h2v1h-2zM19 15h1v1h-1zM21 15h5v1h-5zM27 15h1v1h-1zM29 15h1v1h-1zM31 15h2v1h-2zM4 16h1v1h-1zM8 16h1v1h-1zM10 16h1v1h-1zM14 16h1v1h-1zM21 16h1v1h-1zM24 16h1v1h-1zM27 16h1v1h-1zM29 16h1v1h-1zM32 16h1v1h-1zM4 17h4v1h-4zM11 17h3v1h-3zM18 17h1v1h-1zM20 17h1v1h-1zM26 17h1v1h-1zM28 17h1v1h-1zM30 17h3v1h-3zM7 18h1v1h-1zM9 18h2v1h-2zM14 18h2v1h-2zM17 18h2v1h-2zM20 18h3v1h-3zM28 18h1v1h-1zM32 18h1v1h-1zM8 19h2v1h-2zM11 19h1v1h-1zM13 19h2v1h-2zM16 19h1v1h-1zM18 19h1v1h-1zM21 19h4v1h-4zM27 19h1v1h-1zM29 19h1v1h-1zM6 20h1v1h-1zM8 20h3v1h-3zM12 20h3v1h-3zM16 20h3v1h-3zM20 20h6v1h-6zM31 20h2v1h-2zM4 21h1v1h-1zM6 21h1v1h-1zM14 21h2v1h-2zM18 21h1v1h-1zM26 21h3v1h-3zM30 21h1v1h-1zM32 21h1v1h-1zM7 22h1v1h-1zM10 22h1v1h-1zM13 22h2v1h-2zM16 22h4v1h-4zM24 22h1v1h-1zM27 22h2v1h-2zM32 22h1v1h-1zM7 23h3v1h-3zM11 23h1v1h-1zM19 23h3v1h-3zM23 23h2v1h-2zM28 23h2v1h-2zM31 23h1v1h-1zM4 24h4v1h-4zM9 24h4v1h-4zM14 24h2v1h-2zM21 24h1v1h-1zM24 24h5v1h-5zM31 24h2v1h-2zM12 25h1v1h-1zM14 25h4v1h-4zM19 25h2v1h-2zM24 25h1v1h-1zM28 25h1v1h-1zM30 25h1v1h-1zM32 25h1v1h-1zM4 26h7v1h-7zM13 26h2v1h-2zM17 26h3v1h-3zM21 26h1v1h-1zM23 26h2v1h-2zM26 26h1v1h-1zM28 26h1v1h-1zM32 26h1v1h-1zM4 27h1v1h-1zM10 27h1v1h-1zM14 27h1v1h-1zM16 27h4v1h-4zM21 27h1v1h-1zM23 27h2v1h-2zM28 27h2v1h-2zM4 28h1v1h-1zM6 28h3v1h-3zM10 28h1v1h-1zM12 28h1v1h-1zM14 28h1v1h-1zM17 28h1v1h-1zM22 28h7v1h-7zM4 29h1v1h-1zM6 29h3v1h-3zM10 29h1v1h-1zM15 29h2v1h-2zM20 29h1v1h-1zM22 29h1v1h-1zM27 29h1v1h-1zM29 29h3v1h-3zM4 30h1v1h-1zM6 30h3v1h-3zM10 30h1v1h-1zM14 30h1v1h-1zM18 30h1v1h-1zM20 30h1v1h-1zM23 30h3v1h-3zM29 30h4v1h-4zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h2v1h-2zM15 31h2v1h-2zM18 31h1v1h-1zM21 31h1v1h-1zM24 31h1v1h-1zM27 31h1v1h-1zM31 31h2v1h-2zM4 32h7v1h-7zM13 32h1v1h-1zM15 32h5v1h-5zM21 32h1v1h-1zM23 32h3v1h-3zM28 32h2v1h-2zM31 32h1v1h-1z";

const linur = (d) => ["0 0 24 24", `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</g>`];

const TEIKN = {
  oli50: ["0 0 923 388", `${OLI}<g transform="translate(503 77)">${FIMMTIU}</g>`],
  oli50stafli: ["0 0 456 746", `${OLI}<g transform="translate(0 408) scale(1.0857)">${FIMMTIU}</g>`],
  stjarna: ["0 0 60 60", '<path d="M30 0V60M0 30H60M15 4L45 56M4 15L56 45M45 4L15 56M56 15L4 45" fill="none" stroke="currentColor" stroke-width="7.5"/>'],
  hrop: ["0 0 70 80", '<path fill="currentColor" d="M59 37 35 4 48 0 66 35ZM47 55 3 38 12 25 51 48ZM42 71 2 80 0 66 41 65Z"/>'],
  qr: ["0 0 37 37", `<path fill="#fff" d="M0 0h37v37H0z"/><path fill="#111" shape-rendering="crispEdges" d="${QR}"/>`],
  dagatal: linur('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7.5 3v4m9-4v4M3 10.5h18"/>'),
  stadur: linur('<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>'),
  nidur: linur('<path d="M12 3v17m-7-7 7 7 7-7"/>'),
  senda: linur('<path d="m3 10 18-7-7 18-3.5-7.5zM21 3 10.5 13.5"/>'),
  afrita: linur('<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/>'),
  // Pakkarnir, sama heiti og id í gogn.js
  salur: linur('<path d="M3 21h18M5 21V9l7-5 7 5v12M10 21v-6h4v6M10 10.500h4"/>'),
  veitingar: linur('<path d="M3.500 7C9 3.500 15 3.500 20.500 7L12 21ZM5 9.500c4.500-2.500 9.500-2.500 14 0"/><circle cx="10" cy="12" r="1"/><circle cx="13.500" cy="14" r="1"/>'),
  bjor: linur('<path d="M5 9v10a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V9M16 11h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2M9 12.500v5M12.500 12.500v5M5 9a2.500 2.500 0 0 1 .5-5 3.500 3.500 0 0 1 6-1A3 3 0 0 1 16 9Z"/>'),
  baukur: linur('<path d="M5 11h14v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2ZM4 8h16v3H4ZM10 8"/><circle cx="12" cy="4" r="2"/><path d="M10 15h4"/>'),
  annad: linur('<path d="M4 12h16v9H4ZM3 8h18v4H3ZM12 8v13M12 8C9 8 6.500 6.500 7.500 4.500S11.500 4 12 8c.5-4 3.500-5.500 4.500-3.500S15 8 12 8Z"/>'),
  // Stóri pakkinn á tjaldinu. Lokið er sér hópur svo það geti lyfst (skjar.css)
  pakki: ["0 0 200 200", '<path fill="var(--o5-litur)" d="M24 92h152v100H24z"/><path fill="var(--o5-blek)" d="M88 92h24v100H88z"/><g class="o5-lok"><path fill="var(--o5-litur)" d="M14 60h172v30H14z"/><path fill="var(--o5-blek)" d="M88 60h24v30H88zM14 87h172v5H14z"/><path fill="none" stroke="var(--o5-blek)" stroke-width="11" stroke-linejoin="round" d="M100 58C70 58 44 44 52 24s42-12 48 34c6-46 40-54 48-34s-18 34-48 34Z"/></g>'],
  hle: linur('<path d="M8 5v14m8-14v14"/>'),
  spila: linur('<path d="M6 4v16l14-8Z"/>'),
  fylla: linur('<path d="M3 8V3h5m8 0h5v5m0 8v5h-5M8 21H3v-5"/>'),
  fyrri: linur('<path d="m15 5-7 7 7 7"/>'),
  naesta: linur('<path d="m9 5 7 7-7 7"/>'),
};

export function fyllaTeikningar(rot) {
  rot.querySelectorAll("svg[data-teikn]").forEach((svg) => {
    const [rammi, innihald] = TEIKN[svg.dataset.teikn];
    svg.setAttribute("viewBox", rammi);
    if (!svg.hasAttribute("role")) svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = innihald;
  });
}
