// /oli50: boðskortið, dagskráin, kveðjuformið og gjöfin.
import html from "./utlit/gestir.html";
import mynd from "./utlit/tre.webp";
import { KVOLDID, DAGSKRA, MORK } from "./gogn.js";
import { ny, takki, setjaUpp, afrita } from "./hjalp.js";
import { tengja } from "./tenging.js";

// Gesturinn og gagnagrunnurinn telja stafi eins: tjákn er einn stafur, ekki tveir
const lengd = (texti) => [...texti].length;

function kenni() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16)); // Safari fyrir 15.4
  b[6] = (b[6] & 15) | 64;
  b[8] = (b[8] & 63) | 128;
  const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
  return [h.slice(0, 8), h.slice(8, 12), h.slice(12, 16), h.slice(16, 20), h.slice(20)].join("-");
}

function bodskort($) {
  $("mynd").src = mynd;
  $("dagur").textContent = KVOLDID.dagur;
  $("dagur").dateTime = KVOLDID.iso;
  $("stadur").textContent = KVOLDID.stadur;
  $("inngangur").textContent = KVOLDID.inngangur;
  $("lengd").textContent = KVOLDID.lengd;
  $("kynnir").textContent = KVOLDID.kynnir;
  const timar = [
    KVOLDID.husidOpnar && "Húsið opnar " + KVOLDID.husidOpnar,
    KVOLDID.byrjar && "tónlist " + KVOLDID.byrjar,
  ].filter(Boolean);
  $("timi").textContent = timar.join(", ");
  $("timi").hidden = !timar.length;

  // Númerin halda áfram yfir hlé
  let numer = 1;
  DAGSKRA.forEach((hluti, i) => {
    const el = $("hluti" + (i + 1));
    el.querySelector("[data-nafn]").textContent = hluti.nafn;
    const listi = el.querySelector("ol");
    listi.start = numer;
    hluti.atridi.forEach((a) => {
      const li = ny("li", "", a);
      li.dataset.numer = String(numer++).padStart(2, "0");
      listi.appendChild(li);
    });
  });
}

function kvedjuform($, tenging) {
  const form = $("form");
  const { nafn, skilabod, birta, vefsida } = form.elements;
  const senda = $("senda");
  const merki = $("senda-merki");
  const merkiUpphaf = merki.textContent;
  const villa = $("villa");
  nafn.maxLength = MORK.nafn;
  skilabod.maxLength = MORK.kvedja;

  function segja(texti, r) {
    villa.textContent = texti;
    villa.hidden = !texti;
    [nafn, skilabod].forEach((x) => x.setAttribute("aria-invalid", String(x === r)));
    if (r) r.focus();
  }

  function telja() {
    const eftir = MORK.kvedja - lengd(skilabod.value);
    $("teljari").textContent = eftir <= 100 ? eftir + " stafir eftir" : "";
  }

  form.addEventListener("input", () => { segja(""); telja(); });

  // Sama kveðja heldur sama kenni þótt reynt sé aftur. Hafi hún komist til
  // skila en svarið týnst á leiðinni verður hún því ekki tvöföld.
  let sidast = { efni: "", id: "" };
  let iGangi = false;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (iGangi) return;
    const gogn = { name: nafn.value.trim(), message: skilabod.value.trim(), share: birta.checked };
    if (!gogn.name) return segja("Skrifaðu nafnið þitt.", nafn);
    if (!gogn.message) return segja("Skrifaðu kveðju eða minningu.", skilabod);
    if (lengd(gogn.name) > MORK.nafn) return segja(`Nafnið má mest vera ${MORK.nafn} stafir.`, nafn);
    if (lengd(gogn.message) > MORK.kvedja) return segja(`Textinn má mest vera ${MORK.kvedja} stafir.`, skilabod);
    if (tenging.galli) return segja("Ekki er hægt að senda alveg strax. Prófaðu aftur seinna.");
    // Falinn reitur sem bara ruslpóstur fyllir út. Hafi vafrinn fyllt hann út
    // fyrir gest kemst kveðjan í næstu tilraun, því reiturinn er tæmdur.
    if (vefsida.value) {
      vefsida.value = "";
      return segja(`Kveðjan fór ekki. Ýttu aftur á „${merkiUpphaf}“.`);
    }

    const efni = JSON.stringify(gogn);
    if (efni !== sidast.efni) sidast = { efni, id: kenni() };
    iGangi = true;
    senda.setAttribute("aria-busy", "true");
    merki.textContent = "Sendi…";
    segja("");
    try {
      await tenging.kall("/rest/v1/greetings", { adferd: "POST", gogn: { id: sidast.id, ...gogn }, prefer: "return=minimal" });
      takk(gogn);
    } catch (v) {
      if (v.kodi === 409) takk(gogn); // komin áður, sjá sidast
      else segja(v.kodi === 0
        ? "Ekkert samband. Kveðjan er enn hér, reyndu aftur."
        : "Kveðjan fór ekki. Textinn er enn hér, reyndu aftur eftir smástund.");
    } finally {
      iGangi = false;
      senda.removeAttribute("aria-busy");
      merki.textContent = merkiUpphaf;
    }
  });

  function takk(gogn) {
    $("takk-texti").textContent = "Ég geymi þetta með hinum demóunum. " + (gogn.share
      ? "Kveðjan getur birst á skjánum í salnum þegar búið er að fara yfir hana."
      : "Kveðjan birtist ekki á skjánum, hún er bara fyrir Óla.");
    form.hidden = true;
    $("takk").hidden = false;
    $("takk").focus({ preventScroll: true });
    $("kvedja").scrollIntoView({ block: "start" });
  }

  $("adra").addEventListener("click", () => {
    skilabod.value = ""; // nafnið heldur sér
    birta.checked = false;
    telja();
    $("takk").hidden = true;
    form.hidden = false;
    skilabod.focus();
  });
}

// Ein lína undir „Gefa gjöf“: heiti, númer og takki sem afritar það
function numeralina(heiti, numer) {
  const lina = ny("div");
  const upphaf = "Afrita";
  let timi;
  const t = takki("", upphaf, async () => {
    const tokst = await afrita(numer);
    t.textContent = tokst ? "Afritað" : "Tókst ekki";
    clearTimeout(timi);
    timi = setTimeout(() => { t.textContent = upphaf; }, 2000);
  });
  t.setAttribute("aria-label", `Afrita: ${heiti}`);
  lina.append(ny("dt", "", heiti), ny("dd", "", numer), t);
  return lina;
}

function gjof($, rot) {
  const gildi = (n) => (rot.dataset[n] || "").trim();
  const numer = [
    ["Reikningur", gildi("baukur")],
    ["Kennitala", gildi("baukur") && gildi("kennitala")],
    ["Aur", gildi("aur")],
  ].filter(([, n]) => n);
  $("numer").append(...numer.map(([h, n]) => numeralina(h, n)));
  $("gjof").hidden = !numer.length;
  $("gefa").addEventListener("click", () => {
    $("numer").hidden = !$("numer").hidden;
    $("gefa").setAttribute("aria-expanded", String(!$("numer").hidden));
  });
}

export function gestir(rot) {
  const $ = setjaUpp(rot, html);
  bodskort($);

  // Ekki #hlekkur: Webflow setur <base> á síðuna, svo hann færi á forsíðuna
  $("nidur").addEventListener("click", () => {
    const rolegt = matchMedia("(prefers-reduced-motion: reduce)").matches;
    $("kvedja").scrollIntoView({ behavior: rolegt ? "auto" : "smooth" });
  });

  kvedjuform($, tengja(rot));
  gjof($, rot);
}
