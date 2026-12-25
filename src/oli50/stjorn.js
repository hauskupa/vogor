// /oli50-stjorn: innskráning og samþykkt kveðja. Gagnagrunnurinn ræður hvað
// hver og einn sér og má (supabase.sql), síðan sýnir bara það sem hann skilar.
import html from "./utlit/stjorn.html";
import { pakkaheiti } from "./gogn.js";
import { ny, takki, setjaUpp, geymt, geyma, klukka } from "./hjalp.js";
import { tengja } from "./tenging.js";

const SAEKJA = 6000;
const GEYMSLA = "oli50-stjorn";
const LEID = "/rest/v1/greetings?select=id,name,message,gift,share,status,created_at&order=created_at.desc&limit=1000";
const MAN = ["jan.", "feb.", "mars", "apríl", "maí", "júní", "júlí", "ágúst", "sept.", "okt.", "nóv.", "des."];

const lesaLotu = () => { try { return JSON.parse(geymt(GEYMSLA)); } catch (e) { return null; } };

export function stjorn(rot) {
  const $ = setjaUpp(rot, html);
  const tenging = tengja(rot);
  const titill = document.title;
  let lota = lesaLotu();
  let kvedjur = [];
  let synt = ""; // það sem er teiknað núna, svo listinn hreyfist ekki að óþörfu
  let breytingar = 0;
  let laestTil = 0;
  let timi;

  // ---------- Innskráning ----------

  function vista(svar) {
    lota = { a: svar.access_token, r: svar.refresh_token, til: Date.now() + svar.expires_in * 1000 };
    geyma(GEYMSLA, JSON.stringify(lota));
  }

  let endurnyjun = null;
  function endurnyja() {
    // Eitt kall í einu, því hver endurnýjunarlykill gildir bara einu sinni
    endurnyjun = endurnyjun || (async () => {
      const geymd = lesaLotu(); // annar flipi gæti verið búinn að endurnýja
      if (geymd && lota && geymd.a !== lota.a && geymd.til > Date.now() + 60000) { lota = geymd; return; }
      vista(await tenging.kall("/auth/v1/token?grant_type=refresh_token", { adferd: "POST", gogn: { refresh_token: lota.r } }));
    })().finally(() => { endurnyjun = null; });
    return endurnyjun;
  }

  async function kall(leid, kostir) {
    if (lota.til < Date.now() + 60000) await endurnyja();
    try {
      return await tenging.kall(leid, { ...kostir, token: lota.a });
    } catch (v) {
      if (v.kodi !== 401) throw v;
      await endurnyja();
      return tenging.kall(leid, { ...kostir, token: lota.a });
    }
  }

  // Lotan er útrunnin eða ógild (4xx). Netleysi og bilanir skrá engan út
  const erUti = (v) => v.kodi === 400 || v.kodi === 401 || v.kodi === 403;

  function synaInnskraningu(texti) {
    clearTimeout(timi);
    lota = null;
    geyma(GEYMSLA, "");
    kvedjur = [];
    synt = "";
    ["bidur", "samthykkt", "hafnad", "einka"].forEach((h) => $(h).replaceChildren());
    document.title = titill;
    $("stjorn").hidden = true;
    $("inn").hidden = false;
    $("inn-villa").textContent = texti || "";
    $("inn-villa").hidden = !texti;
  }

  async function opna() {
    const [eg] = await kall("/rest/v1/admins?select=name,sees_private");
    if (!eg) return synaInnskraningu("Þessi aðgangur er ekki á lista yfir stjórnendur.");
    $("hver").textContent = eg.name;
    $("einka-hluti").hidden = !eg.sees_private;
    $("inn").hidden = true;
    $("stjorn").hidden = false;
    await saekja();
  }

  $("inn-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const { email, password } = e.target.elements;
    const t = $("inn-takki");
    if (t.disabled) return;
    if (tenging.galli) return synaInnskraningu(tenging.galli);
    t.disabled = true;
    $("inn-villa").hidden = true;
    try {
      vista(await tenging.kall("/auth/v1/token?grant_type=password", {
        adferd: "POST", gogn: { email: email.value.trim(), password: password.value },
      }));
      password.value = "";
      await opna();
    } catch (v) {
      synaInnskraningu(v.kodi === 0 ? "Ekkert samband. Reyndu aftur."
        : v.kodi === 400 ? "Rangt netfang eða lykilorð."
        : v.kodi === 429 ? "Of margar tilraunir. Bíddu í smástund og reyndu aftur."
        : "Innskráning tókst ekki (villa " + v.kodi + ").");
    } finally {
      t.disabled = false;
    }
  });

  $("ut").addEventListener("click", () => {
    const token = lota && lota.a;
    synaInnskraningu();
    if (token) tenging.kall("/auth/v1/logout?scope=local", { adferd: "POST", token }).catch(() => {});
  });

  // ---------- Listinn ----------

  function samband(texti) {
    $("samband").textContent = texti || "";
    $("samband").hidden = !texti;
  }

  async function saekja() {
    clearTimeout(timi);
    if (!lota) return;
    const vid = breytingar;
    try {
      const svar = await kall(LEID);
      if (!lota) return; // skráði sig út á meðan
      // Svar sem lagði af stað áður en ýtt var á takka er orðið úrelt
      if (vid === breytingar) { kvedjur = svar.reverse(); teikna(); }
      samband("");
    } catch (v) {
      if (!lota) return;
      if (erUti(v)) return synaInnskraningu("Innskráningin rann út. Skráðu þig inn aftur.");
      samband(v.kodi === 0 ? "Ekkert samband, reyni aftur." : "Supabase svarar með villu " + v.kodi + ", reyni aftur.");
    }
    clearTimeout(timi); // tvö köll geta verið í gangi, bara eitt heldur áfram
    timi = setTimeout(saekja, SAEKJA);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && lota && !$("stjorn").hidden) saekja();
  });

  async function breyta(k, status, spjald) {
    // Listinn færist upp þegar kveðja fer. Tvísmellur má ekki lenda á þeirri næstu
    if (Date.now() < laestTil) return;
    const takkar = [...spjald.querySelectorAll("button")];
    takkar.forEach((t) => { t.disabled = true; });
    breytingar++;
    try {
      const svar = await kall(`/rest/v1/greetings?id=eq.${encodeURIComponent(k.id)}&select=id,status`, {
        adferd: "PATCH", gogn: { status }, prefer: "return=representation",
      });
      if (!svar || !svar.length) throw new Error("engu breytt");
      breytingar++;
      k.status = status;
      laestTil = Date.now() + 500;
      samband("");
      teikna();
    } catch (v) {
      if (erUti(v)) return synaInnskraningu("Innskráningin rann út. Skráðu þig inn aftur.");
      samband("Þetta fór ekki í gegn. Reyndu aftur.");
      takkar.forEach((t) => { t.disabled = false; });
    }
  }

  function spjald(k) {
    const s = ny("article", "o5-spjald");
    const d = new Date(k.created_at);
    const haus = ny("div", "o5-spjald-haus");
    haus.append(ny("h3", "", k.name), ny("time", "", `${d.getDate()}. ${MAN[d.getMonth()]} kl. ${klukka(d)}`));
    s.append(haus, ny("p", "", k.message));
    if (k.gift) haus.after(ny("strong", "o5-merki", "Pakki: " + pakkaheiti(k.gift)));
    if (!k.share) {
      // Einkakveðja fær aldrei takka
      s.classList.add("o5-einka");
      haus.after(ny("strong", "o5-merki", k.gift ? "Einkapakki, bara fyrir Óla" : "Einkakveðja, bara fyrir Óla"));
      return s;
    }
    const takkar = ny("div", "o5-takkar");
    const baeta = (cls, texti, status) => takkar.append(takki(cls, texti, () => breyta(k, status, s)));
    if (k.status === "approved") baeta("o5-takki o5-takki-litill", "Taka af skjánum", "rejected");
    else {
      baeta("o5-takki", "Samþykkja", "approved");
      if (k.status === "pending") baeta("o5-takki o5-takki-litill", "Hafna", "rejected");
    }
    s.append(takkar);
    return s;
  }

  function teikna() {
    const nuna = JSON.stringify(kvedjur);
    if (nuna === synt) return;
    synt = nuna;
    const opnar = kvedjur.filter((k) => k.share);
    // Þær sem bíða lengst efst, svo ný kveðja ýti ekki takka undan fingri.
    // Í hinum listunum er það nýjasta efst
    const hlutar = {
      bidur: opnar.filter((k) => k.status === "pending"),
      samthykkt: opnar.filter((k) => k.status === "approved").reverse(),
      hafnad: opnar.filter((k) => k.status === "rejected").reverse(),
      einka: kvedjur.filter((k) => !k.share).reverse(),
    };
    Object.entries(hlutar).forEach(([nafn, listi]) => {
      $(nafn).replaceChildren(...listi.map(spjald));
      $(nafn + "-fjoldi").textContent = listi.length;
    });
    $("tomt").hidden = hlutar.bidur.length > 0;
    document.title = (hlutar.bidur.length ? `(${hlutar.bidur.length}) ` : "") + titill;
  }

  if (tenging.galli) synaInnskraningu(tenging.galli);
  else if (lota && lota.r) {
    $("inn").hidden = true;
    (async function byrja() {
      try {
        await opna();
      } catch (v) {
        if (erUti(v)) return synaInnskraningu("Innskráningin rann út. Skráðu þig inn aftur.");
        $("raesir").hidden = false;
        timi = setTimeout(byrja, SAEKJA);
        return;
      }
      $("raesir").hidden = true;
    })();
  } else synaInnskraningu();
}
