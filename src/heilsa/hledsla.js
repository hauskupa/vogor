// Hleðsla heilsusíðunnar (vogorrecords.com/olafur/heilsa2): sækir dist/heilsa.js
// FESTA á nýjasta commit á main, eins og src/nafir/hledsla.js.
//
// dist/heilsa.js er ekki byggð hér: hún kemur úr garmin-dashboard
// (webflow-embed.html → vogor_utgafa.cjs), þar sem frumritið og prófin eru.
// Embed-ið í Webflow, sem á aldrei að þurfa að breytast:
//   <div data-heilsa data-api="<slóð Apps Script>"></div>
//   <script src="https://cdn.jsdelivr.net/gh/hauskupa/vogor@<sha>/dist/heilsa-hledsla.js"></script>
// Slóðin á gögnin er bara í Webflow, ekki í þessu opna repo-i.
//
// ?heilsa=<sha> aftan á slóðinni hleður ákveðna útgáfu, t.d. til að prófa eða
// fara til baka. Ef GitHub svarar ekki er @main notað.
(function () {
  if (window.__heilsaHledsla) return;
  window.__heilsaHledsla = true;

  var CDN = "https://cdn.jsdelivr.net/gh/hauskupa/vogor@";
  var GEYMSLA = "heilsa-sha";
  var MINUTUR = 2;   // GitHub leyfir 60 fyrirspurnir á klst. frá hverri IP-tölu

  function hlada(ref) {
    var s = document.createElement("script");
    s.src = CDN + ref + "/dist/heilsa.js";
    document.head.appendChild(s);
  }

  var valin = new URLSearchParams(location.search).get("heilsa");
  if (valin && /^[0-9a-f]{7,40}$|^main$/.test(valin)) return hlada(valin);

  try {
    var g = JSON.parse(sessionStorage.getItem(GEYMSLA) || "null");
    if (g && Date.now() - g.t < MINUTUR * 60000) return hlada(g.sha);
  } catch (e) {}

  fetch("https://api.github.com/repos/hauskupa/vogor/commits/main", { headers: { Accept: "application/vnd.github.sha" } })
    .then(function (r) { return r.ok ? r.text() : Promise.reject(r.status); })
    .then(function (sha) {
      sha = sha.trim();
      if (!/^[0-9a-f]{40}$/.test(sha)) throw sha;
      try { sessionStorage.setItem(GEYMSLA, JSON.stringify({ sha: sha, t: Date.now() })); } catch (e) {}
      hlada(sha);
    })
    .catch(function () { hlada("main"); });
})();
