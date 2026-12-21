// Letur, litir og CSS. Letrið og myndin eru í sjálfri JS-skránni, svo síðan
// sækir bara eina skrá og skjárinn þarf ekkert af netinu eftir að hann opnast.
// Letrið (DM Sans, DM Mono, Oswald) er undir SIL Open Font License, sjá LETUR.md.
import dm400 from "./dm-400.woff2";
import dm700 from "./dm-700.woff2";
import mono400 from "./mono-400.woff2";
import oswald700 from "./oswald-700.woff2";
import grunnur from "./grunnur.css";
import gestir from "./gestir.css";
import skjar from "./skjar.css";
import stjorn from "./stjorn.css";

const letur = [["O5 DM", 400, dm400], ["O5 DM", 700, dm700], ["O5 Mono", 400, mono400], ["O5 Oswald", 700, oswald700]]
  .map(([nafn, thyngd, skra]) => `@font-face{font-family:"${nafn}";font-weight:${thyngd};font-display:swap;src:url(${skra}) format("woff2")}`)
  .join("");

// thema: "dokkt", "ljost" eða ekkert (fylgir stillingu tækisins)
export function setjaUtlit(rot, thema) {
  const s = document.createElement("style");
  s.textContent = letur + grunnur + gestir + skjar + stjorn;
  document.head.appendChild(s);
  rot.classList.add("o5", "o5-" + rot.dataset.oli50);

  const html = document.documentElement;
  const dimmt = matchMedia("(prefers-color-scheme: dark)");
  let litur = document.querySelector('meta[name="theme-color"]');
  if (!litur) {
    litur = document.createElement("meta");
    litur.name = "theme-color";
    document.head.appendChild(litur);
  }
  function velja() {
    html.classList.toggle("o5-dokkt", thema === "dokkt" || (thema !== "ljost" && dimmt.matches));
    litur.content = getComputedStyle(html).getPropertyValue("--o5-blad").trim();
  }
  html.classList.add("o5-sida");
  velja();
  if (dimmt.addEventListener) dimmt.addEventListener("change", velja);
}
