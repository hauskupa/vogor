// /oli50: boðskortið, dagskráin, kveðjuformið og gjafaborðið.
import html from "./utlit/gestir.html";
import mynd from "./utlit/hljodnemi.webp";
import { KVOLDID, DAGSKRA, PAKKAR, MORK } from "./gogn.js";
import { ny, takki, setjaUpp, afrita } from "./hjalp.js";
import { fyllaTeikningar } from "./utlit/teikn.js";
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

// Kveðjan og pakkinn eru sama formið með sínu forskeyti á data-o og name.
// athuga(gogn) skilar villutexta ef merkimiðann vantar, auka() reitum sem bætast
// við sendinguna og takkTexti(gogn) staðfestingunni.
function sendiform($, f, tenging, { heiti, kafli, athuga, auka = () => ({}), takkTexti, hreinsa = () => {} }) {
  const form = $(f + "form");
  const reitur = (n) => form.elements[f + n];
  const nafn = reitur("nafn");
  const skilabod = reitur("skilabod");
  const birta = reitur("birta");
  const vefsida = reitur("vefsida");
  const senda = $(f + "senda");
  const merki = $(f + "senda-merki");
  const merkiUpphaf = merki.textContent;
  const villa = $(f + "villa");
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
    $(f + "teljari").textContent = eftir <= 100 ? eftir + " stafir eftir" : "";
  }

  form.addEventListener("input", () => { segja(""); telja(); });

  // Sama kveðja heldur sama kenni þótt reynt sé aftur. Hafi hún komist til
  // skila en svarið týnst á leiðinni verður hún því ekki tvöföld.
  let sidast = { efni: "", id: "" };
  let iGangi = false;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (iGangi) return;
    const gogn = { name: nafn.value.trim(), message: skilabod.value.trim(), share: birta.checked, ...auka() };
    if (!gogn.name) return segja("Skrifaðu nafnið þitt.", nafn);
    const vantar = !gogn.message && athuga(gogn);
    if (vantar) return segja(vantar, skilabod);
    if (lengd(gogn.name) > MORK.nafn) return segja(`Nafnið má mest vera ${MORK.nafn} stafir.`, nafn);
    if (lengd(gogn.message) > MORK.kvedja) return segja(`Textinn má mest vera ${MORK.kvedja} stafir.`, skilabod);
    if (tenging.galli) return segja("Ekki er hægt að senda alveg strax. Prófaðu aftur seinna.");
    // Falinn reitur sem bara ruslpóstur fyllir út. Hafi vafrinn fyllt hann út
    // fyrir gest kemst kveðjan í næstu tilraun, því reiturinn er tæmdur.
    if (vefsida.value) {
      vefsida.value = "";
      return segja(`${heiti} fór ekki. Ýttu aftur á „${merkiUpphaf}“.`);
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
        ? `Ekkert samband. ${heiti} er enn hér, reyndu aftur.`
        : `${heiti} fór ekki. Textinn er enn hér, reyndu aftur eftir smástund.`);
    } finally {
      iGangi = false;
      senda.removeAttribute("aria-busy");
      merki.textContent = merkiUpphaf;
    }
  });

  function takk(gogn) {
    $(f + "takk-texti").textContent = takkTexti(gogn);
    form.hidden = true;
    $(f + "takk").hidden = false;
    $(f + "takk").focus({ preventScroll: true });
    kafli.scrollIntoView({ block: "start" });
  }

  $(f + "adra").addEventListener("click", () => {
    skilabod.value = ""; // nafnið heldur sér
    birta.checked = false;
    telja();
    $(f + "takk").hidden = true;
    form.hidden = false;
    hreinsa();
    if (skilabod.offsetParent) skilabod.focus();
  });
}

// Ein lína í bauknum: heiti, númer og takki sem afritar það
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

function gjafabord($, rot, tenging) {
  const gildi = (n) => (rot.dataset[n] || "").trim();
  const numer = [
    ["Reikningur", gildi("baukur")],
    ["Kennitala", gildi("baukur") && gildi("kennitala")],
    ["Aur", gildi("aur")],
  ].filter(([, n]) => n);
  ["numer", "takk-numer"].forEach((l) => $(l).append(...numer.map(([h, n]) => numeralina(h, n))));

  // Engin peningagjöf án númers
  const pakkar = PAKKAR.filter((p) => !p.peningar || numer.length);
  const skilabod = $("pakki-form").elements["pakki-skilabod"];
  let valinn = null;
  $("pakkar").append(...pakkar.map((p) => {
    const val = ny("label", "o5-val");
    const r = ny("input");
    r.type = "radio";
    r.name = "pakki";
    r.value = p.id;
    r.addEventListener("change", () => {
      valinn = p;
      $("pakki-midi").hidden = false;
      $("baukur").hidden = $("takk-baukur").hidden = !p.peningar;
      skilabod.placeholder = p.daemi;
    });
    const mynd = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    mynd.dataset.teikn = p.id;
    val.append(r, mynd, ny("span", "", p.nafn));
    return val;
  }));
  fyllaTeikningar($("pakkar"));

  sendiform($, "pakki-", tenging, {
    heiti: "Pakkinn",
    kafli: $("pakki-kafli"),
    athuga: () => valinn.krafa,
    auka: () => ({ gift: valinn.id }),
    takkTexti: (g) => (g.share
      ? "Pakkinn er kominn á gjafaborðið. Hann getur opnast á skjánum í salnum þegar búið er að fara yfir hann."
      : "Pakkinn er kominn á gjafaborðið. Hann birtist ekki á skjánum, hann er bara fyrir Óla."),
    hreinsa() {
      valinn = null;
      $("pakkar").querySelectorAll("input").forEach((r) => { r.checked = false; });
      $("pakki-midi").hidden = true;
      $("pakki-kafli").scrollIntoView({ block: "start" });
    },
  });
}

export function gestir(rot) {
  const $ = setjaUpp(rot, html);
  bodskort($);

  // Ekki #hlekkur: Webflow setur <base> á síðuna, svo hann færi á forsíðuna
  [["nidur", "kvedja"], ["nidur-pakki", "pakki-kafli"]].forEach(([t, kafli]) => {
    $(t).addEventListener("click", () => {
      const rolegt = matchMedia("(prefers-reduced-motion: reduce)").matches;
      $(kafli).scrollIntoView({ behavior: rolegt ? "auto" : "smooth" });
    });
  });

  const tenging = tengja(rot);
  sendiform($, "", tenging, {
    heiti: "Kveðjan",
    kafli: $("kvedja"),
    athuga: () => "Skrifaðu kveðju eða minningu.",
    takkTexti: (g) => (g.share
      ? "Ég geymi þetta með hinum demóunum. Kveðjan getur birst á skjánum í salnum þegar búið er að fara yfir hana."
      : "Ég geymi þetta með hinum demóunum. Kveðjan birtist ekki á skjánum, hún er bara fyrir Óla."),
  });
  gjafabord($, rot, tenging);
}
