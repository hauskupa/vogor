// /oli50-skjar: ein kveðja í einu á tjaldinu.
//
// Listinn er sóttur í heild á 5 sekúndna fresti. Þannig hverfur líka kveðja sem
// er tekin af skjánum (Realtime segir óinnskráðum ekki frá henni, því þá má hann
// ekki lengur lesa hana). Síðasti listi er geymdur í vafranum og rúllar áfram
// þótt netið detti út, líka eftir endurhleðslu.
import html from "./utlit/skjar.html";
import { KVOLDID, pakkaheiti } from "./gogn.js";
import { setjaUpp, geymt, geyma, klukka } from "./hjalp.js";
import { tengja } from "./tenging.js";

const SAEKJA = 5000;
const LAGMARK = 7000; // hver kveðja er minnst svona lengi uppi
const OPNUN = 2000; // pakki er tvær sekúndur að opnast
const A_STAF = 45; // langar kveðjur fá lengri tíma, 500 stafir um 22 sekúndur
const GEYMSLA = "oli50-skjar";
const LEID = "/rest/v1/greetings?select=id,name,message,gift&share=eq.true&status=eq.approved&order=created_at.desc&limit=1000";

function lesaGeymslu() {
  try {
    const l = JSON.parse(geymt(GEYMSLA));
    return Array.isArray(l) ? l : [];
  } catch (e) {
    return [];
  }
}

export function skjar(rot) {
  const $ = setjaUpp(rot, html);
  $("stadur").textContent = KVOLDID.stadur;
  $("dagur").textContent = KVOLDID.stutt;
  document.documentElement.classList.add("o5-kyrr");

  const tenging = tengja(rot);
  let rod = lesaGeymslu(); // í þeirri röð sem þær rúlla
  let nuna = 0;
  let hle = false;
  let synd = 0; // hvenær kveðjan á skjánum birtist
  let timi;

  // ---------- Sýna ----------

  // Stærsta letur sem kemst fyrir. Mælt á kveðjunni sjálfri, svo tjákn, löng
  // orð og 80 stafa nöfn teljast með
  function passa() {
    const kassi = $("kassi");
    const plass = $("plass").clientHeight;
    let lagt = 10;
    let hatt = 64;
    for (let i = 0; i < 8; i++) {
      const mid = (lagt + hatt) / 2;
      kassi.style.setProperty("--staerd", mid / 10 + "cqw");
      if (kassi.offsetHeight <= plass) lagt = mid;
      else hatt = mid;
    }
    kassi.style.setProperty("--staerd", lagt / 10 + "cqw");
  }

  function syna() {
    const k = rod[nuna];
    const kassi = $("kassi");
    kassi.classList.remove("o5-inn");
    const texti = k ? k.message.replace(/\s+/g, " ").trim() : "";
    const pakki = !!(k && k.gift);
    kassi.classList.toggle("o5-pakkinn", pakki);
    // svg hefur ekki .hidden í öllum vöfrum
    $("askja").toggleAttribute("hidden", !pakki);
    $("pakkaheiti").hidden = !pakki;
    // Sé merkimiðinn auður er pakkinn sjálfur stóri textinn
    $("pakkaheiti").textContent = !pakki ? "" : texti ? pakkaheiti(k.gift) : "Pakki til Óla";
    $("texti").textContent = !k ? "Hver sendir fyrstu kveðjuna?" : texti ? "„" + texti + "“" : pakkaheiti(k.gift);
    $("nafn").textContent = k ? "— " + k.name.replace(/\s+/g, " ").trim() : "";
    $("nafn").hidden = !k;
    passa();
    kassi.classList.add("o5-inn");
    synd = Date.now();
    $("teljari").textContent = (rod.length ? nuna + 1 : 0) + " / " + rod.length;
    clearTimeout(timi);
    if (!hle && rod.length > 1) timi = setTimeout(() => faera(1), Math.max(LAGMARK, k.message.length * A_STAF) + (k.gift ? OPNUN : 0));
  }

  function faera(skref) {
    if (rod.length) nuna = (nuna + skref + rod.length) % rod.length;
    syna();
  }

  // ---------- Sækja ----------

  function uppfaera(nyr) {
    const tomt = !rod.length;
    const a_skjanum = rod[nuna];
    const til = new Map(nyr.map((k) => [k.id, k]));
    const gamlar = new Set(rod.map((k) => k.id));
    const nyjar = nyr.filter((k) => !gamlar.has(k.id));
    if (!nyjar.length && rod.every((k) => til.has(k.id))) return;

    const undan = rod.slice(0, nuna).filter((k) => til.has(k.id)).length;
    const heldur = a_skjanum && til.has(a_skjanum.id);
    rod = rod.filter((k) => til.has(k.id));
    // Nýsamþykkt kveðja er næst í röðinni, svo gesturinn bíði ekki heila umferð
    rod.splice(heldur ? undan + 1 : undan, 0, ...nyjar);
    nuna = undan < rod.length ? undan : 0;
    geyma(GEYMSLA, JSON.stringify(rod));

    // Kveðjan á skjánum klárar tímann sinn nema hún hafi verið tekin af honum
    if (tomt || !heldur) syna();
    else if (!hle && gamlar.size === 1) {
      // Stök kveðja er ekki með neinn tíma í gangi
      clearTimeout(timi);
      timi = setTimeout(() => faera(1), Math.max(0, LAGMARK - (Date.now() - synd)));
    }
    $("teljari").textContent = (rod.length ? nuna + 1 : 0) + " / " + rod.length;
  }

  function stada(texti, vandi) {
    $("stada").textContent = texti;
    $("stada").classList.toggle("o5-vandi", !!vandi);
  }

  let sidast = null;
  async function saekja() {
    try {
      const svar = await tenging.kall(LEID, { bid: 8000 });
      if (!Array.isArray(svar)) throw new Error("ekki listi");
      uppfaera(svar.reverse());
      sidast = new Date();
      stada("Samband í lagi, sótt kl. " + klukka(sidast));
    } catch (v) {
      stada((v.kodi ? `Supabase svarar með villu ${v.kodi}` : "Ekkert samband") +
        (sidast ? " síðan kl. " + klukka(sidast) : "") + ". Geymdar kveðjur rúlla áfram.", true);
    }
    setTimeout(saekja, SAEKJA);
  }

  // ---------- Stýring ----------
  // Takkarnir sjást bara þegar músin hreyfist, líka á fullum skjá

  let felaTimi;
  function synaTakka() {
    rot.classList.add("o5-vakandi");
    clearTimeout(felaTimi);
    felaTimi = setTimeout(() => rot.classList.remove("o5-vakandi"), 2500);
  }
  ["pointermove", "pointerdown", "keydown"].forEach((a) => document.addEventListener(a, synaTakka));

  function gera(hleNuna) {
    hle = hleNuna;
    $("hle").hidden = hle;
    $("spila").hidden = !hle;
    syna();
  }
  function fylla() {
    if (document.fullscreenElement) document.exitFullscreen();
    else rot.requestFullscreen().catch(() => stada("Vafrinn leyfði ekki fullan skjá, prófaðu F11", true));
  }
  $("fyrri").addEventListener("click", () => faera(-1));
  $("naesta").addEventListener("click", () => faera(1));
  $("hle").addEventListener("click", () => gera(true));
  $("spila").addEventListener("click", () => gera(false));
  $("fylla").addEventListener("click", fylla);
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "ArrowRight") faera(1);
    else if (e.key === "ArrowLeft") faera(-1);
    else if (e.key === "f" || e.key === "F") fylla();
    else if (e.key === " " && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); gera(!hle); }
  });

  // Tölvan má ekki sofna á miðjum tónleikum. Vafrinn sleppir lásnum þegar
  // flipinn fer í bakgrunn, svo hann er tekinn aftur
  function vaka() {
    if (navigator.wakeLock && document.visibilityState === "visible") navigator.wakeLock.request("screen").catch(() => {});
  }
  document.addEventListener("visibilitychange", vaka);
  vaka();

  new ResizeObserver(passa).observe($("svid"));
  document.fonts.ready.then(passa);
  synaTakka();
  syna();
  if (tenging.galli) stada(tenging.galli, true);
  else saekja();
}
