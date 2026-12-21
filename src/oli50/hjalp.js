// Smáhlutir sem allar þrjár síðurnar nota.
import { fyllaTeikningar } from "./utlit/teikn.js";

export { geymt, geyma } from "../adgangur.js";

// Texti fer alltaf inn sem textContent, aldrei sem HTML
export function ny(tag, cls, texti) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (texti != null) n.textContent = texti;
  return n;
}

export function takki(cls, texti, adgerd) {
  const t = ny("button", cls, texti);
  t.type = "button";
  t.addEventListener("click", adgerd);
  return t;
}

// Setur sniðmát (utlit/*.html) inn og skilar leit að hlutunum í því. Virknin
// þekkir bara data-o="…", svo útlitinu má skipta út án þess að snerta hana.
export function setjaUpp(rot, html) {
  rot.innerHTML = html;
  fyllaTeikningar(rot);
  return (nafn) => rot.querySelector(`[data-o="${nafn}"]`);
}

export function klukka(d) {
  return [d.getHours(), d.getMinutes()].map((t) => String(t).padStart(2, "0")).join(":");
}

export async function afrita(texti) {
  try {
    await navigator.clipboard.writeText(texti);
    return true;
  } catch (e) {
    // Vafri sem leyfir ekki clipboard, t.d. innbyggði vafrinn í sumum öppum
    const t = ny("textarea");
    t.value = texti;
    t.readOnly = true;
    t.style.cssText = "position:fixed;top:0;opacity:0;font-size:16px";
    document.body.appendChild(t);
    t.select();
    let tokst = false;
    try { tokst = document.execCommand("copy"); } catch (e2) { /* tokst er áfram false */ }
    t.remove();
    return tokst;
  }
}
