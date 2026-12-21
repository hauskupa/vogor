// Köllin á Supabase. Bara fetch, því síðurnar nota svo lítinn hluta af
// Supabase-safninu. Öryggið er allt í gagnagrunninum (supabase.sql í
// vinnusvaedi/oli50), ekkert hér ver kveðjurnar.

export class Villa extends Error {
  constructor(kodi, svar) {
    super((svar && (svar.message || svar.msg)) || "Villa " + kodi);
    this.kodi = kodi; // 0 = ekkert samband
    this.svar = svar || {};
  }
}

// Leynilykill (service_role eða sb_secret_) opnar allt og má aldrei fara á
// síðuna. Slæðist hann í embed-ið er betra að síðan neiti að keyra.
function erLeynilykill(lykill) {
  if (lykill.startsWith("sb_secret_")) return true;
  try {
    return JSON.parse(atob(lykill.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).role === "service_role";
  } catch (e) {
    return false;
  }
}

export function tengja(rot) {
  const slod = (rot.dataset.url || "").trim().replace(/[/]+$/, "");
  const lykill = (rot.dataset.lykill || "").trim();
  if (erLeynilykill(lykill)) {
    return { galli: "Leynilykill er í embed-inu. Taktu hann strax úr Webflow, gerðu hann óvirkan í Supabase og settu publishable-lykilinn í staðinn." };
  }
  if (!/^https?:[/][/]./.test(slod) || !lykill) {
    return { galli: "Vantar tenginguna við Supabase í embed-ið (data-url og data-lykill)." };
  }

  // Skilar svarinu, eða kastar Villu. Án token er kallið óinnskráð (anon)
  async function kall(leid, { adferd = "GET", gogn, token, prefer, bid = 12000 } = {}) {
    const haus = { apikey: lykill };
    if (token) haus.Authorization = "Bearer " + token;
    if (gogn) haus["Content-Type"] = "application/json";
    if (prefer) haus.Prefer = prefer;
    const stopp = new AbortController();
    const timi = setTimeout(() => stopp.abort(), bid);
    let kodi = 0;
    let svar = null;
    try {
      const r = await fetch(slod + leid, {
        method: adferd, headers: haus, body: gogn && JSON.stringify(gogn),
        cache: "no-store", signal: stopp.signal,
      });
      const texti = await r.text();
      try { svar = texti ? JSON.parse(texti) : null; } catch (e) { /* ekki JSON, kóðinn dugar */ }
      kodi = r.status;
      if (r.ok) return svar;
    } catch (e) {
      throw new Villa(0);
    } finally {
      clearTimeout(timi);
    }
    throw new Villa(kodi, svar);
  }

  return { kall };
}
