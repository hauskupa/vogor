// Óli 50: afmælissíðurnar þrjár. Byggt í dist/oli50.js (npm run build).
//
// Embed í Webflow, FEST Á COMMIT (@<sha>), því hleðsla sem spyr GitHub um nýjasta
// commit nær bara 60 fyrirspurnum á klukkutíma frá sama neti og gestirnir eru 270:
//   <div data-oli50="gestir" data-url="…" data-lykill="…" data-aur="…"
//     data-baukur="…" data-kennitala="…"></div>
//   <script src="https://cdn.jsdelivr.net/gh/hauskupa/vogor@<sha>/dist/oli50.js"></script>
//
// Síður: gestir (/oli50), skjar (/oli50-skjar), stjorn (/oli50-stjorn).
// data-thema="dokkt" eða "ljost" festir þemað. Embed-in, gagnagrunnurinn og
// prófin eru í vinnusvaedi/oli50.
//
// Virknin er í þessari möppu og útlitið allt í utlit/. Þar má skipta öllu út
// svo lengi sem data-o="…" merkin í HTML-skránum halda sér.
import { setjaUtlit } from "./utlit/utlit.js";
import { gestir } from "./gestir.js";
import { skjar } from "./skjar.js";
import { stjorn } from "./stjorn.js";

// Salurinn er dimmur, svo skjárinn er dökkur. Hinar fylgja stillingu símans
const SIDUR = {
  gestir: { sida: gestir },
  skjar: { sida: skjar, thema: "dokkt" },
  stjorn: { sida: stjorn },
};

function raesa() {
  const rot = document.querySelector("[data-oli50]:not([data-oli50-raest])");
  const val = rot && SIDUR[rot.dataset.oli50];
  if (!val) return;
  rot.setAttribute("data-oli50-raest", "");
  setjaUtlit(rot, rot.dataset.thema || val.thema);
  val.sida(rot);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", raesa);
else raesa();
