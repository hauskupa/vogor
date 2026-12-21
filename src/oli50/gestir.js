// /oli50: boðskortið, dagskráin og kveðjuformið.
import html from "./utlit/gestir.html";
import mynd from "./utlit/hljodnemi.webp";
import { KVOLDID, DAGSKRA, MORK } from "./gogn.js";
import { ny, setjaUpp, afrita } from "./hjalp.js";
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
  $("kynnir").textContent = KVOLDID.kynnir;
  const timar = [
    KVOLDID.husidOpnar && "Húsið opnar kl. " + KVOLDID.husidOpnar,
    KVOLDID.byrjar && "Tónleikarnir byrja kl. " + KVOLDID.byrjar,
  ].filter(Boolean);
  $("timi").textContent = timar.join(". ");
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

function gjafir($, aur) {
  $("pukk").hidden = $("aur-rod").hidden = !aur;
  $("aur").textContent = aur;
  const takki = $("afrita");
  const merki = $("afrita-merki");
  const upphaf = merki.textContent;
  let timi;
  takki.addEventListener("click", async () => {
    const tokst = await afrita(aur);
    merki.textContent = tokst ? "Afritað" : "Tókst ekki";
    clearTimeout(timi);
    timi = setTimeout(() => { merki.textContent = upphaf; }, 2000);
  });
}

export function gestir(rot) {
  const $ = setjaUpp(rot, html);
  bodskort($);
  gjafir($, (rot.dataset.aur || "").trim());

  // Ekki #hlekkur: Webflow setur <base> á síðuna, svo hann færi á forsíðuna
  $("nidur").addEventListener("click", () => {
    const rolegt = matchMedia("(prefers-reduced-motion: reduce)").matches;
    $("kvedja").scrollIntoView({ behavior: rolegt ? "auto" : "smooth" });
  });

  const tenging = tengja(rot);
  const form = $("form");
  const { nafn, skilabod, birta, vefsida } = form.elements;
  const senda = $("senda");
  const villa = $("villa");
  nafn.maxLength = MORK.nafn;
  skilabod.maxLength = MORK.kvedja;

  function segja(texti, reitur) {
    villa.textContent = texti;
    villa.hidden = !texti;
    [nafn, skilabod].forEach((r) => r.setAttribute("aria-invalid", String(r === reitur)));
    if (reitur) reitur.focus();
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
    if (lengd(gogn.message) > MORK.kvedja) return segja(`Kveðjan má mest vera ${MORK.kvedja} stafir.`, skilabod);
    if (tenging.galli) return segja("Ekki er hægt að senda kveðjur alveg strax. Prófaðu aftur seinna.");
    // Falinn reitur sem bara ruslpóstur fyllir út. Hafi vafrinn fyllt hann út
    // fyrir gest kemst kveðjan í næstu tilraun, því reiturinn er tæmdur.
    if (vefsida.value) {
      vefsida.value = "";
      return segja("Kveðjan fór ekki. Ýttu aftur á „Senda kveðju“.");
    }

    const efni = JSON.stringify(gogn);
    if (efni !== sidast.efni) sidast = { efni, id: kenni() };
    iGangi = true;
    senda.setAttribute("aria-busy", "true");
    $("senda-merki").textContent = "Sendi…";
    segja("");
    try {
      await tenging.kall("/rest/v1/greetings", { adferd: "POST", gogn: { id: sidast.id, ...gogn }, prefer: "return=minimal" });
      takk(gogn.share);
    } catch (v) {
      if (v.kodi === 409) takk(gogn.share); // komin áður, sjá sidast
      else segja(v.kodi === 0
        ? "Ekkert samband. Kveðjan er enn hér, reyndu aftur."
        : "Kveðjan fór ekki. Textinn er enn hér, reyndu aftur eftir smástund.");
    } finally {
      iGangi = false;
      senda.removeAttribute("aria-busy");
      $("senda-merki").textContent = "Senda kveðju";
    }
  });

  function takk(birtist) {
    $("takk-texti").textContent = birtist
      ? "Kveðjan er komin til skila. Hún getur birst á skjánum í salnum þegar búið er að fara yfir hana."
      : "Kveðjan er komin til skila. Hún birtist ekki á skjánum, hún er bara fyrir Óla.";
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
