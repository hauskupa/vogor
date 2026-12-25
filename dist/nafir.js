(()=>{var De=`/* Nafir-s\xED\xF0urnar: yfirlit bandsins (.vst) og birtingars\xED\xF0an (.vbt).
   Sprauta\xF0 inn af src/nafir/index.js. Grunnurinn (beige t\xE6ki\xF0, Dymo-mi\xF0ar,
   lj\xF3s, teljarar) heitir vst-* og er sameiginlegur. */
  /* Sami grunnur og /nafir: beige t\xE6ki\xF0, d\xF6kkir skj\xE1ir, Dymo-mi\xF0ar */
  body.nafir-beige { background-color: #d0c3aa; }

  .vst { color: var(--black-800, #2e2e2e); font-family: "Open Sans", sans-serif; font-size: 1rem; font-weight: 400; line-height: 1.5; padding: 0 1rem 5rem; display: grid; gap: 2rem; }
  .vst [hidden] { display: none !important; }
  .vst p, .vst ul { margin: 0; }
  .vst ul { list-style: none; padding: 0; }
  .vst-body { display: grid; grid-template-columns: minmax(0, 1fr); gap: 3rem; }
  .vst-small { font-size: .875rem; }

  .vst-head { display: flex; justify-content: space-between; align-items: center; gap: 1rem 2rem; flex-wrap: wrap; }
  /* Mi\xF0ar \xE1 k\xF6flum: \xFAtlit Dymo-l\xEDmbandsins me\xF0 venjulegu letri, \xFEv\xED Dymo-letri\xF0
     teiknar \xEDslenska stafi illa. Dymo m\xE1 bara nota sem skraut \xE1n \xEDslenskra stafa */
  .vst .vst-midi, .vbt .vst-midi { display: inline-block; width: fit-content; margin: 0 0 .75rem; padding: .3rem .65rem .25rem; font-family: "Open Sans", sans-serif; font-size: .875rem; font-weight: 700; line-height: 1.3; letter-spacing: .14em; text-transform: uppercase; color: #ece5d6; background: #2e2e2e; border-radius: .15rem; box-shadow: 0 1px 0 #00000040; }
  .vst-head .vst-midi, .vbt-head .vst-midi { margin-bottom: 0; }
  .vst .vst-midi--red, .vbt .vst-midi--red { background: var(--vogor-red, #75161c); color: #fff; font-size: 1.125rem; }

  /* Nafni\xF0 efst \xE1 yfirlitinu; gult \xE1 me\xF0an ekkert er vali\xF0 */
  .vst-eg-bar { display: grid; gap: .35rem; padding: .9rem 1rem; border-radius: .35rem; background: #ffffff40; border: 1px solid #2e2e2e30; }
  .vst-eg-bar .vst-eg { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem .75rem; margin: 0; font-weight: 700; font-size: 1rem; }
  .vst-eg-bar select { width: auto; min-width: 10rem; font-size: 1rem; padding: .35rem .5rem; }
  .vst-eg-bar--tomt { background: #f2b63259; border-color: #c48a12; }
  .vst-hopp { display: flex; flex-wrap: wrap; gap: .4rem .9rem; margin-top: -1.5rem; font-size: .875rem; }
  .vst-hopp a { color: inherit; text-decoration: underline; text-decoration-color: #2e2e2e60; text-underline-offset: .2em; }
  .vst-hopp a:hover { text-decoration-color: currentColor; }
  .vst section[id] { scroll-margin-top: 1rem; }
  .vst .vst-tomt { display: block; opacity: .75; }
  .vst-counts { display: flex; flex-wrap: wrap; gap: .75rem 1.5rem; }
  .vst-count { display: flex; align-items: center; gap: .6rem; text-transform: uppercase; font-size: .6875rem; font-weight: 700; letter-spacing: .12em; }
  .vst-counter { display: inline-flex; align-items: center; justify-content: center; min-width: 3rem; background: #3d3c3c; color: #fff; border-radius: 4px; padding: .25rem .6rem; font-weight: 800; font-size: 1rem; letter-spacing: .2em; text-indent: .2em; font-variant-numeric: tabular-nums; }

  .vst-status { display: flex; align-items: center; gap: .6rem; text-transform: uppercase; font-size: .75rem; font-weight: 700; letter-spacing: .12em; margin-bottom: .5rem; }
  .vst-led { flex: 0 0 auto; display: inline-block; width: .75rem; height: .75rem; border-radius: 50%; border: 1px solid #2e2e2e80; background: #8d877a; }
  .vst-led--done { background: var(--play-green, #18e91c); box-shadow: 0 0 6px var(--play-green, #18e91c); }
  .vst-led--work { background: #f2b632; box-shadow: 0 0 6px #f2b63299; }
  .vst-led--hold { background: var(--vogor-blue, #85a8ac); }
  .vst-led--late { background: var(--stopp-red, #fc0000); box-shadow: 0 0 6px #fc000080; }
  .vst-led--wait { background: #f2b632; animation: vst-blink 1s steps(2, start) infinite; }
  @keyframes vst-blink { to { visibility: hidden; } }
  @media (prefers-reduced-motion: reduce) { .vst-led--wait { animation: none; } }

  .vst-screen { background-color: #494747; background-image: linear-gradient(#ffffff14, #ffffff05 10%, #0000000a); border-radius: .5rem; padding: 1.25rem 1.5rem 1.5rem; color: #fff; display: grid; gap: .75rem; box-shadow: inset 0 1px #ffffff1f, 0 1px 2px #0003; }
  .vst-screen-row { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; }
  .vst-screen-label { text-transform: uppercase; font-size: .6875rem; font-weight: 700; letter-spacing: .15em; }
  .vst-screen-value { font-weight: 800; font-size: 1.25rem; letter-spacing: .08em; font-variant-numeric: tabular-nums; }
  .vst-meter { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 3px; height: 1.25rem; }
  .vst-meter span { background: #2b2824; border-radius: 1px; }
  .vst-meter span.on { background: var(--play-green, #18e91c); box-shadow: 0 0 5px #18e91c80; }

  .vst-list li, .vst-group li { display: grid; grid-template-columns: .75rem minmax(0, 1fr) auto 4.5rem; gap: .25rem .9rem; align-items: baseline; padding: .55rem 0; border-bottom: 1px solid #2e2e2e40; }
  .vst-list li > .vst-led, .vst-group li > .vst-led { align-self: center; }
  .vst-verk { font-weight: 600; }
  .vst-verk small { display: block; font-weight: 400; font-size: .8125rem; opacity: .85; }
  .vst-hver, .vst-frestur { font-family: "Courier Prime", Courier, monospace; font-size: .9375rem; }
  /* Sta\xF0a og eigandi verks: tveir fellilistar hli\xF0 vi\xF0 hli\xF0 */
  .vst-val { display: grid; grid-template-columns: 7.75rem 7rem; gap: .5rem; align-items: center; }
  .vst select { width: 100%; min-width: 0; padding: .2rem .25rem; font-family: "Courier Prime", Courier, monospace; font-size: .9375rem; color: inherit; background-color: transparent; border: 1px solid #2e2e2e40; border-radius: 3px; cursor: pointer; }
  .vst select:hover { border-color: #2e2e2e; background-color: #ffffff40; }
  .vst select:disabled { opacity: .5; cursor: default; }
  .vst-hint { margin-bottom: .5rem; }
  .vst-msg { color: #a30d0d; font-weight: 600; }
  .vst-msg:empty { display: none; }
  .vst-frestur { text-align: right; white-space: nowrap; }
  .vst-seint .vst-frestur { color: #a30d0d; font-weight: 700; }
  .vst-lokid .vst-verk { font-weight: 400; opacity: .6; text-decoration: line-through; text-decoration-thickness: 1px; }
  .vst-lokid .vst-val, .vst-lokid .vst-frestur { opacity: .6; }

  .vst-groups { display: grid; gap: .5rem; }
  .vst-group summary { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; cursor: pointer; list-style: none; padding: .6rem 0; border-bottom: 2px solid #2e2e2e; text-transform: uppercase; font-size: .8125rem; font-weight: 800; letter-spacing: .12em; }
  .vst-group summary::-webkit-details-marker { display: none; }
  .vst-group summary span:last-child { font-family: "Courier Prime", Courier, monospace; font-weight: 400; letter-spacing: 0; }
  .vst-group summary span:first-child::after { content: " +"; opacity: .55; }
  .vst-group[open] summary span:first-child::after { content: " \u2013"; }
  .vst-group ul { margin-bottom: 1rem; }

  .vst-scroll { overflow-x: auto; }
  .vst-table { border-collapse: collapse; width: 100%; margin-bottom: .75rem; }
  .vst-table th { text-align: left; text-transform: uppercase; font-size: .625rem; font-weight: 700; letter-spacing: .15em; padding: .4rem .75rem .4rem 0; border-bottom: 2px solid #2e2e2e; white-space: nowrap; }
  .vst-table td { padding: .5rem .75rem .5rem 0; border-bottom: 1px solid #2e2e2e40; font-family: "Courier Prime", Courier, monospace; font-size: .9375rem; white-space: nowrap; }
  .vst-table td:first-child { font-family: "Open Sans", sans-serif; font-weight: 600; }
  .vst-table tr.vst-flokkur th { padding-top: 1.25rem; border-bottom: 1px solid #2e2e2e; }
  /* Sta\xF0a p\xF3sts: gr\xE6nt sent, dekkra gr\xE6nt svara\xF0, rautt skoppa\xF0i, f\xF6lna\xF0 sleppt */
  .vst-table tr.vst-st-sent td { background: rgba(40, 160, 50, .16); }
  .vst-table tr.vst-st-svarad td { background: rgba(40, 160, 50, .34); }
  .vst-table tr.vst-st-skoppadi td { background: rgba(200, 30, 30, .14); }
  .vst-table tr.vst-st-sleppt td { opacity: .45; text-decoration: line-through; text-decoration-thickness: 1px; }
  .vst-table td:first-child { padding-left: .5rem; }
  .vst-table th:first-child { padding-left: .5rem; }

  /* Efni: einn b\xFAtur per kort, \xEDslenska og enska hli\xF0 vi\xF0 hli\xF0 */
  .vst-efni { display: grid; gap: 1rem; margin: .75rem 0 1.25rem; }
  .vst-but { border: 1px solid #2e2e2e40; border-radius: .375rem; padding: .9rem 1rem 1rem; background: #ffffff26; display: grid; gap: .6rem; }
  .vst-but-haus { display: flex; justify-content: space-between; align-items: baseline; gap: .5rem 1rem; flex-wrap: wrap; }
  .vst-but-heiti { font-weight: 700; }
  .vst-but-birta { font-family: "Courier Prime", Courier, monospace; font-size: .9375rem; white-space: nowrap; }
  .vst-but-birta.vst-idag { color: #a30d0d; font-weight: 700; }
  .vst-but-lidid { opacity: .6; }
  .vst-but-notur { font-size: .8125rem; opacity: .85; white-space: pre-wrap; }
  .vst-maltextar { display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); gap: .75rem; }
  .vst-maltexti { display: grid; gap: .4rem; align-content: start; }
  .vst-mal { text-transform: uppercase; font-size: .625rem; font-weight: 700; letter-spacing: .15em; }
  .vst-texti { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; font-family: inherit; font-size: .875rem; line-height: 1.55; background: #ffffff59; border-radius: .25rem; padding: .6rem .75rem; max-height: 16rem; overflow-y: auto; }
  .vst-slod { display: flex; align-items: center; gap: .5rem .75rem; flex-wrap: wrap; font-family: "Courier Prime", Courier, monospace; font-size: .9375rem; overflow-wrap: anywhere; }
  .vst-slod a { color: inherit; }
  .vst-mynd { display: block; max-width: 12rem; max-height: 8rem; border-radius: .25rem; box-shadow: 0 1px 3px #0004; }
  .vst .vst-afrita { justify-self: start; display: inline-block; padding: .3rem .8rem; background: #494848; color: #fff; border: 0; border-radius: .25rem; font-family: "Open Sans", sans-serif; font-size: .6875rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; text-decoration: none; cursor: pointer; }
  .vst .vst-afrita:hover { background: #3d3c3c; }
  .vst .vst-afrita.vst-afritad { background: #1f7a24; }

  /* F\xE6rslur: sta\xF0a, breyta og n\xFD f\xE6rsla */
  .vst-eg { display: flex; align-items: center; gap: .5rem; margin-bottom: .75rem; }
  .vst-eg select { width: auto; }
  .vst-but-hlid { display: flex; align-items: center; gap: .5rem .75rem; flex-wrap: wrap; }
  .vst-but-hlid select { width: auto; }
  .vst-but-postad { background: rgba(40, 160, 50, .16); }
  .vst-but-sleppa { opacity: .5; }
  .vst-but-seint { color: #a30d0d; font-weight: 700; }
  .vst-but-breytt { font-size: .75rem; opacity: .7; }
  .vst .vst-but-takki { background: transparent; color: inherit; border: 1px solid #2e2e2e80; }
  .vst .vst-but-takki:hover { background: #ffffff59; }
  .vst-form { display: grid; gap: .6rem; }
  .vst-form label { display: grid; gap: .2rem; font-size: .75rem; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; }
  .vst-form input, .vst-form textarea { font: inherit; font-size: .9375rem; text-transform: none; letter-spacing: 0; font-weight: 400; color: inherit; background: #ffffff8c; border: 1px solid #2e2e2e40; border-radius: .25rem; padding: .45rem .6rem; width: 100%; box-sizing: border-box; }
  .vst-form textarea { min-height: 9rem; resize: vertical; line-height: 1.5; }
  .vst-form textarea.vst-stutt { min-height: 3.5rem; }
  .vst-form-rod { display: grid; grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr)); gap: .6rem; }
  .vst-form-takkar { display: flex; gap: .5rem; flex-wrap: wrap; align-items: center; }
  .vst-form small { font-weight: 400; text-transform: none; letter-spacing: 0; opacity: .8; }
  .vst-meta-texti { max-width: 24rem; overflow: hidden; text-overflow: ellipsis; }
  .vst-meta-texti a { color: inherit; }
  .vst-table td.vst-tala { text-align: right; }
  .vst-but-meta { display: flex; flex-wrap: wrap; gap: .25rem 1rem; font-family: "Courier Prime", Courier, monospace; font-size: .875rem; }
  .vst-but-meta a { color: inherit; }

  .vst-foot { display: grid; gap: 1.25rem; }
  .vst-legend { display: flex; flex-wrap: wrap; gap: .5rem 1.5rem; font-size: .8125rem; }
  .vst-legend li { display: flex; align-items: center; gap: .5rem; }
  .vst-keys { display: flex; flex-wrap: wrap; gap: .75rem; }
  .vst .vst-key { display: inline-flex; align-items: center; justify-content: center; min-height: 3rem; padding: .5rem 1.5rem; background-color: #494848; color: #fff; border: 0; border-radius: .25rem; box-shadow: 2px 2px 11px #5f5f5fed; text-decoration: none; text-transform: uppercase; font-family: inherit; font-size: .8125rem; font-weight: 700; letter-spacing: .15em; cursor: pointer; }
  .vst .vst-key:hover { background-color: #3d3c3c; }
  .vst .vst-key:active { transform: translateY(1px); box-shadow: 1px 1px 5px #5f5f5fed; }
  .vst .vst-key:disabled { opacity: .6; cursor: default; }
  .vst a:focus-visible, .vst button:focus-visible, .vst summary:focus-visible { outline: 2px solid var(--vogor-red, #75161c); outline-offset: 2px; }

  @media (max-width: 767px) {
    .vst .vst-midi--red, .vbt .vst-midi--red { font-size: 1rem; }
    .vst-list li, .vst-group li { grid-template-columns: .75rem minmax(0, 1fr) auto; }
    .vst-val { grid-column: 2 / -1; grid-row: 2; grid-template-columns: repeat(2, minmax(0, 9rem)); margin-top: .15rem; }
    .vst-frestur { grid-column: 3; grid-row: 1; }
  }

  /* ---------- Birtingars\xED\xF0an ---------- */
  .vbt { color: #2e2e2e; font-family: "Open Sans", sans-serif; font-size: 1rem; line-height: 1.5; padding: 0 1rem 5rem; display: grid; gap: 2rem; }
  .vbt [hidden] { display: none !important; }
  .vbt p, .vbt ul { margin: 0; }
  .vbt ul { list-style: none; padding: 0; }
  .vbt a { color: inherit; }
  .vbt-app { display: grid; gap: 3rem; }
  .vbt-small { font-size: .875rem; }
  .vbt-hint { margin-bottom: 1rem; }
  .vbt-head { display: flex; justify-content: space-between; align-items: center; gap: 1rem 2rem; flex-wrap: wrap; }
  .vst-led--ok { background: #18e91c; box-shadow: 0 0 6px #18e91c; }
  .vst-led--bid { background: #f2b632; box-shadow: 0 0 6px #f2b63299; }
  .vst-led--villa { background: #fc0000; box-shadow: 0 0 6px #fc000080; }
  .vst-led--prufa { background: #85a8ac; }

  .vbt-gate { display: flex; flex-wrap: wrap; gap: .75rem; align-items: center; }
  .vbt-gate input { font: inherit; padding: .4rem .6rem; border: 1px solid #2e2e2e60; border-radius: .25rem; background: #ffffff8c; }
  .vbt-msg { color: #a30d0d; font-weight: 600; font-size: .875rem; }
  .vbt-msg:empty { display: none; }
  .vbt-msg--ok { color: #1f7a24; }
  .vbt .vbt-btn { display: inline-block; padding: .45rem 1rem; background: #494848; color: #fff; border: 0; border-radius: .25rem; font: inherit; font-size: .75rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; cursor: pointer; }
  .vbt .vbt-btn:hover { background: #3d3c3c; }
  .vbt .vbt-btn:disabled { opacity: .5; cursor: default; }
  .vbt .vbt-btn--ljos { background: transparent; color: inherit; border: 1px solid #2e2e2e80; }
  .vbt .vbt-btn--ljos:hover { background: #ffffff59; }
  .vbt-link { background: none; border: 0; padding: 0; font: inherit; color: inherit; text-decoration: underline; cursor: pointer; }

  .vbt-rod li { display: grid; grid-template-columns: .75rem 7.5rem 8rem minmax(0, 1fr) auto; gap: .25rem .9rem; align-items: center; padding: .55rem 0; border-bottom: 1px solid #2e2e2e40; }
  .vbt-rod .vbt-timi { font-family: "Courier Prime", Courier, monospace; font-size: .9375rem; }
  .vbt-rod .vbt-heiti { font-weight: 600; min-width: 0; }
  .vbt-rod .vbt-heiti small { display: block; font-weight: 400; font-size: .8125rem; overflow-wrap: anywhere; }
  .vbt-rod .vbt-buid { opacity: .65; }
  .vbt-rod li.vbt-tomt { display: block; }

  .vbt-listi { display: grid; gap: 1.5rem; }
  .vbt-kort { border: 1px solid #2e2e2e40; border-radius: .5rem; padding: 1rem; background: #ffffff26; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 1.25rem; }
  .vbt-kort--postad { background: rgba(40, 160, 50, .12); }
  .vbt-kort-haus { grid-column: 1 / -1; display: flex; justify-content: space-between; gap: .5rem 1rem; flex-wrap: wrap; align-items: baseline; }
  .vbt-kort-haus b { font-size: 1.0625rem; }
  .vbt-merki { font-family: "Courier Prime", Courier, monospace; font-size: .875rem; }
  .vbt-stjorn { display: grid; gap: .7rem; align-content: start; }
  .vbt-stjorn label, .vbt-stjorn .vbt-hopur { display: grid; gap: .2rem; font-size: .6875rem; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; }
  .vbt-stjorn input, .vbt-stjorn select, .vbt-stjorn textarea { font: inherit; font-size: .9375rem; text-transform: none; letter-spacing: 0; font-weight: 400; color: inherit; background: #ffffff8c; border: 1px solid #2e2e2e40; border-radius: .25rem; padding: .4rem .55rem; width: 100%; box-sizing: border-box; }
  .vbt-stjorn textarea { min-height: 10rem; resize: vertical; line-height: 1.5; }
  .vbt-tvo { display: grid; grid-template-columns: 1fr 1fr; gap: .6rem; }
  .vbt-klukka { display: flex; align-items: center; gap: .3rem; }
  .vbt-klukka select { flex: 1; }
  .vbt-midlar { display: flex; gap: 1.25rem; flex-wrap: wrap; font-size: .9375rem; }
  .vbt-midlar label { display: flex; flex-direction: row; align-items: center; gap: .4rem; font-size: .9375rem; text-transform: none; letter-spacing: 0; font-weight: 600; }
  .vbt-midlar input { width: auto; }
  .vbt-teljari { font-family: "Courier Prime", Courier, monospace; font-size: .8125rem; font-weight: 400; letter-spacing: 0; text-transform: none; opacity: .8; }
  .vbt-teljari.vbt-of { color: #a30d0d; font-weight: 700; opacity: 1; }
  .vbt-adv { font-size: .8125rem; color: #8a4b00; font-weight: 600; }
  .vbt-adv:empty { display: none; }
  .vbt-takkar { display: flex; gap: .5rem; flex-wrap: wrap; align-items: center; }
  .vbt-fyrri { display: grid; gap: .3rem; font-size: .8125rem; }
  .vbt-fyrri li { display: flex; gap: .5rem; align-items: center; flex-wrap: wrap; }
  .vbt-yfirferd { display: grid; gap: .5rem; padding: .75rem; border: 1px dashed #2e2e2e80; border-radius: .375rem; background: #ffffff40; }
  .vbt .vbt-btn--stadfesta { justify-self: start; background: #1f7a24; }
  .vbt .vbt-btn--stadfesta:hover { background: #18611c; }

  /* Forsko\xF0un: einfaldar eftirmyndir af f\xE6rslu \xE1 Instagram og Facebook */
  .vbt-boostform { margin-top: 1rem; max-width: 36rem; padding: 1rem; border: 1px solid #2e2e2e40; border-radius: .5rem; background: #ffffff26; }
  .vbt-boostform > b { font-size: 1.0625rem; }
  .vbt-forsk { display: grid; gap: .75rem; align-content: start; }
  .vbt-skipta { display: flex; gap: .4rem; }
  .vbt-skipta button { font: inherit; font-size: .6875rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; padding: .25rem .6rem; border: 1px solid #2e2e2e80; border-radius: 1rem; background: transparent; color: inherit; cursor: pointer; }
  .vbt-skipta button[aria-pressed="true"] { background: #2e2e2e; color: #fff; }
  .vbt-sima { background: #fff; color: #111; border-radius: .75rem; box-shadow: 0 2px 10px #0003; overflow: hidden; max-width: 22rem; font-family: -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; font-size: .8125rem; line-height: 1.35; }
  .vbt-sima-haus { display: flex; align-items: center; gap: .5rem; padding: .55rem .7rem; font-weight: 600; }
  .vbt-sima-haus i { width: 1.75rem; height: 1.75rem; border-radius: 50%; background: #75161c; flex: 0 0 auto; }
  .vbt-sima-haus small { display: block; font-weight: 400; color: #65676b; font-size: .6875rem; }
  .vbt-sima-mynd { background: #ddd; display: grid; place-items: center; color: #777; aspect-ratio: 4 / 5; overflow: hidden; }
  .vbt-sima-mynd img, .vbt-sima-mynd video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .vbt-sima--fb .vbt-sima-mynd { aspect-ratio: auto; min-height: 8rem; }
  .vbt-sima--fb .vbt-sima-mynd img, .vbt-sima--fb .vbt-sima-mynd video { height: auto; max-height: 26rem; object-fit: contain; }
  .vbt-sima-texti { padding: .55rem .7rem .7rem; white-space: pre-wrap; overflow-wrap: anywhere; }
  .vbt-sima-texti b { margin-right: .3rem; }
  .vbt-sima-texti span.vbt-meira { color: #737373; }
  .vbt-sima--story { position: relative; max-width: 15rem; background: #111; }
  .vbt-sima--story .vbt-sima-mynd { aspect-ratio: 9 / 16; background: #222; color: #aaa; }
  .vbt-sima--story .vbt-sima-haus { position: absolute; top: 0; left: 0; right: 0; color: #fff; background: linear-gradient(#0008, transparent); }
  .vbt-sima-takkar { padding: .45rem .7rem 0; font-size: 1.05rem; letter-spacing: .4rem; }

  @media (max-width: 767px) {
    .vbt-kort { grid-template-columns: 1fr; }
    .vbt-rod li { grid-template-columns: .75rem 1fr auto; }
    .vbt-rod .vbt-heiti { grid-column: 2 / -1; }
  }

  /* ---------- Pressus\xED\xF0an (.vpp) ---------- */
  /* Sami grunnur og /nafir: beige t\xE6ki\xF0, d\xF6kkir skj\xE1ir, Dymo-mi\xF0ar */

  .vpp { color: var(--black-800, #2e2e2e); font-family: "Open Sans", sans-serif; font-size: 1rem; font-weight: 400; line-height: 1.6; padding: 0 1rem 5rem; display: grid; gap: 3rem; }
  .vpp [hidden], [data-promo-state][hidden] { display: none !important; }
  /* Tv\xF6 m\xE1l: enska nema data-mal="is" s\xE9 \xE1 .vpp. Me\xF0an be\xF0i\xF0 er eftir m\xE1li
     vi\xF0takandans er textinn falinn svo enskan blikki ekki \xE1 undan \xEDslenskunni */
  .vpp:not([data-mal="is"]) [data-mal="is"], .vpp[data-mal="is"] [data-mal="en"] { display: none !important; }
  .vpp[data-mal-bidur] [data-mal] { visibility: hidden; }

  .vpp-head-right { display: flex; align-items: center; gap: .75rem; }
  .vpp-mal { display: flex; border-radius: 4px; overflow: hidden; border: 1px solid #3d3c3c; }
  .vpp-mal button { appearance: none; border: 0; margin: 0; background: transparent; color: #3d3c3c; font: inherit; font-size: .75rem; font-weight: 800; letter-spacing: .15em; text-indent: .15em; padding: .25rem .6rem; cursor: pointer; }
  .vpp-mal button[aria-pressed="true"] { background: #3d3c3c; color: #fff; }
  .vpp-mal button:focus-visible { outline: 2px solid var(--vogor-red, #75161c); outline-offset: 2px; }
  .vpp p, .vpp h1, .vpp ol, .vpp ul, .vpp dl, .vpp dd { margin: 0; }
  .vpp a { color: inherit; }

  .vpp-head { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; }
  .vpp-dymo { font-family: Dymo, Arial, sans-serif; font-size: 1.625rem; line-height: 1.4; font-weight: 400; color: var(--black-800, #2e2e2e); user-select: none; margin-bottom: .75rem; }
  .vpp-head .vpp-dymo { margin-bottom: 0; }
  .vpp-dymo--red { color: var(--vogor-red, #75161c); font-size: 2rem; }
  .vpp-counter { display: inline-flex; align-items: center; justify-content: center; background: #3d3c3c; color: #fff; border-radius: 4px; padding: .25rem .75rem; font-weight: 800; letter-spacing: .3em; text-indent: .3em; font-size: .875rem; }
  .vpp-counter--code { letter-spacing: .15em; text-indent: .15em; margin-left: .25rem; }

  .vpp-top { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 2.5rem; align-items: start; }
  .vpp-screen { background-color: #494747; background-image: linear-gradient(#ffffff14, #ffffff05 10%, #0000000a); border-radius: .5rem; padding: clamp(.75rem, 3vw, 1.75rem); box-shadow: inset 0 1px #ffffff1f, 0 1px 2px #0003; }
  .vpp-screen img { display: block; width: 100%; height: auto; border-radius: 2px; }

  .vpp-info { display: grid; gap: 1.25rem; }
  .vpp-artist { text-transform: uppercase; letter-spacing: .2em; font-weight: 700; font-size: .875rem; }
  .vpp-title { font-size: clamp(3rem, 8vw, 4.5rem); line-height: 1; font-weight: 800; letter-spacing: -.02em; margin-top: -.75rem; }

  .vpp-meta { display: grid; gap: .35rem; font-family: "Courier Prime", Courier, monospace; }
  .vpp-meta > div { display: flex; gap: 1rem; border-bottom: 1px solid #2e2e2e40; padding-bottom: .35rem; }
  .vpp-meta dt { flex: 0 0 6.5rem; font-family: "Open Sans", sans-serif; text-transform: uppercase; font-size: .625rem; font-weight: 700; letter-spacing: .15em; align-self: center; }

  .vpp-personal { display: grid; gap: .75rem; padding-top: .5rem; }
  .vpp-personal > div { display: grid; gap: .75rem; }
  .vpp-status { display: flex; align-items: center; gap: .6rem; text-transform: uppercase; font-size: .75rem; font-weight: 700; letter-spacing: .12em; }
  .vpp-led { flex: 0 0 auto; width: .75rem; height: .75rem; border-radius: 50%; border: 1px solid #2e2e2e80; background: #6b665c; }
  .vpp-led--ok { background: var(--play-green, #18e91c); box-shadow: 0 0 8px var(--play-green, #18e91c); }
  .vpp-led--stop { background: var(--stopp-red, #fc0000); box-shadow: 0 0 8px #fc000080; }
  .vpp-led--wait { background: #f2b632; animation: vpp-blink 1s steps(2, start) infinite; }
  @keyframes vpp-blink { to { visibility: hidden; } }
  @media (prefers-reduced-motion: reduce) { .vpp-led--wait { animation: none; } }

  .vpp-keys { display: flex; flex-wrap: wrap; gap: .75rem; }
  .vpp a.vpp-key { flex: 1 1 8rem; display: flex; align-items: center; justify-content: center; min-height: 3rem; padding: .5rem 1rem; background-color: #494848; color: #fff; border-radius: .25rem; box-shadow: 2px 2px 11px #5f5f5fed; text-decoration: none; text-transform: uppercase; font-size: .8125rem; font-weight: 700; letter-spacing: .15em; transition: transform .08s, box-shadow .08s; }
  .vpp a.vpp-key:hover { background-color: #3d3c3c; }
  .vpp a.vpp-key:active { transform: translateY(1px); box-shadow: 1px 1px 5px #5f5f5fed; }
  .vpp a:focus-visible { outline: 2px solid var(--vogor-red, #75161c); outline-offset: 2px; }
  .vpp-note, .vpp-small { font-size: .875rem; }

  .vpp-prose { display: grid; gap: 1rem; max-width: 42rem; }
  .vpp-quote { margin: 0; padding-left: 1rem; border-left: 2px solid #2e2e2e40; font-style: italic; }
  .vpp-quote footer { margin-top: .5rem; font-style: normal; font-family: "Courier Prime", Courier, monospace; font-size: .85em; }
  .vpp-quote footer::before { content: "\u2014 "; }
  .vpp-quote--kit { font-size: .9375rem; margin-bottom: 2rem; }
  .vpp-sides { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2.5rem; align-items: start; }
  .vpp-tracks, .vpp-credits, .vpp-links { list-style: none; padding: 0; font-family: "Courier Prime", Courier, monospace; }
  .vpp-tracks { counter-reset: vpp-track calc(var(--start, 1) - 1); }
  .vpp-tracks[start="5"] { --start: 5; }
  .vpp-tracks li { counter-increment: vpp-track; border-bottom: 1px solid #2e2e2e40; }
  /* Hvert lag er details-element: lagalistinn er l\xEDka textabla\xF0i\xF0 */
  .vpp-tracks summary { display: flex; justify-content: space-between; gap: 1rem; padding: .4rem 0; cursor: pointer; list-style: none; }
  .vpp-tracks summary::-webkit-details-marker { display: none; }
  .vpp-tracks summary span:first-child::before { content: counter(vpp-track) ". "; }
  .vpp-tracks summary span:first-child::after { content: " +"; opacity: .55; }
  .vpp-tracks details[open] summary span:first-child::after { content: " \u2013"; }
  .vpp summary:focus-visible { outline: 2px solid var(--vogor-red, #75161c); outline-offset: 2px; }
  .vpp-lyric { display: grid; gap: .75rem; padding: .25rem 0 1rem 1.75rem; font-family: "Open Sans", sans-serif; font-size: .875rem; }
  .vpp-hint { margin-top: -2rem; }
  .vpp-credits li, .vpp-links li { border-bottom: 1px solid #2e2e2e40; padding: .4rem 0; }
  .vpp-credits li > span, .vpp-links li > span { display: block; font-family: "Open Sans", sans-serif; font-size: .8125rem; opacity: .8; }
  .vpp-credits + .vpp-small { margin-top: 1rem; }
  .vpp-links { margin-bottom: 2rem; }
  .vpp-photo { display: block; width: 100%; height: auto; border-radius: 2px; margin-bottom: .75rem; }

  @media (max-width: 767px) {
    .vpp { gap: 2.25rem; }
    .vpp-top, .vpp-sides { grid-template-columns: minmax(0, 1fr); gap: 1.75rem; }
    .vpp-dymo--red { font-size: 1.5rem; }
  }

  /* ---------- Hlekkjas\xED\xF0an (.vhl, /nafir/links): bio-hlekkurinn \xE1 Instagram ---------- */
  /* Mj\xF3r d\xE1lkur fyrir s\xEDma; notar Dymo, teljara og skj\xE1 pressus\xED\xF0unnar */
  .vhl { color: var(--black-800, #2e2e2e); font-family: "Open Sans", sans-serif; font-size: 1rem; line-height: 1.5; max-width: 28rem; margin: 0 auto; padding: 1.5rem 1rem 4rem; display: grid; gap: 1.25rem; }
  .vhl p, .vhl h1 { margin: 0; }
  .vhl-head { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
  .vhl-head .vpp-dymo { margin-bottom: 0; }
  .vhl-top { display: grid; grid-template-columns: 8.5rem minmax(0, 1fr); gap: 1rem; align-items: center; }
  .vhl-screen { display: block; background-color: #494747; background-image: linear-gradient(#ffffff14, #ffffff05 10%, #0000000a); border-radius: .5rem; padding: .4rem; box-shadow: inset 0 1px #ffffff1f, 0 1px 2px #0003; }
  .vhl-screen img { display: block; width: 100%; height: auto; border-radius: 2px; }
  .vhl-titlar { display: grid; gap: .25rem; }
  .vhl-titlar .vpp-artist { font-size: .75rem; }
  .vhl-title { font-size: 2.75rem; line-height: 1; font-weight: 800; letter-spacing: -.02em; }
  .vhl-date { font-family: "Courier Prime", Courier, monospace; font-size: .875rem; line-height: 1.35; }

  .vhl-nytt-rauf { min-height: 5.25rem; }
  .vhl a.vhl-nytt { display: grid; gap: .15rem; padding: .85rem 1rem; background: var(--vogor-red, #75161c); color: #fff; border-radius: .25rem; box-shadow: 2px 2px 11px #5f5f5fed; text-decoration: none; transition: transform .08s, box-shadow .08s; }
  .vhl a.vhl-nytt:hover { background: #5e1116; }
  .vhl a.vhl-nytt:active { transform: translateY(1px); box-shadow: 1px 1px 5px #5f5f5fed; }
  .vhl-nytt-merki { font-family: Dymo, Arial, sans-serif; font-size: 1.125rem; line-height: 1.2; user-select: none; }
  .vhl-nytt-titill { font-weight: 700; font-size: 1.0625rem; line-height: 1.35; }
  .vhl-nytt-slod { font-family: "Courier Prime", Courier, monospace; font-size: .8125rem; opacity: .8; overflow-wrap: anywhere; }

  .vhl-listi { display: grid; gap: .75rem; }
  .vhl a.vhl-hlekkur { display: flex; align-items: center; justify-content: center; min-height: 3.25rem; padding: .5rem 1rem; background-color: #494848; color: #fff; border-radius: .25rem; box-shadow: 2px 2px 11px #5f5f5fed; text-decoration: none; text-align: center; text-transform: uppercase; font-size: .8125rem; font-weight: 700; letter-spacing: .15em; transition: transform .08s, box-shadow .08s; }
  .vhl a.vhl-hlekkur:hover { background-color: #3d3c3c; }
  .vhl a.vhl-hlekkur:active { transform: translateY(1px); box-shadow: 1px 1px 5px #5f5f5fed; }
  .vhl a:focus-visible { outline: 2px solid var(--vogor-red, #75161c); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { .vhl a { transition: none; } }

  /* ---------- Stj\xF3rns\xED\xF0an (.vp): \xFAtlit Webflow-s\xED\xF0unnar, enginn beige grunnur ---------- */
  .vp { max-width: 60rem; margin: 0 auto; display: grid; gap: 1rem; font: inherit; }
  .vp #vp-app { display: grid; gap: 1rem; }
  .vp [hidden] { display: none !important; }
  .vp-card { border: 1px solid rgba(128, 128, 128, .4); border-radius: 8px; padding: 1rem; display: grid; gap: .75rem; }
  .vp-row { display: flex; flex-wrap: wrap; gap: .75rem; align-items: end; }
  .vp-between { justify-content: space-between; align-items: center; }
  .vp label { display: grid; gap: .25rem; font-size: .85em; flex: 1 1 12rem; }
  .vp input, .vp select, .vp textarea { font: inherit; padding: .5rem; border: 1px solid rgba(128, 128, 128, .6); border-radius: 4px; width: 100%; box-sizing: border-box; background: transparent; color: inherit; }
  .vp textarea { font-family: ui-monospace, Consolas, monospace; font-size: .85em; }
  .vp button { font: inherit; padding: .5rem 1rem; border: 1px solid currentColor; border-radius: 4px; background: transparent; color: inherit; cursor: pointer; justify-self: start; }
  .vp button:disabled { opacity: .5; cursor: default; }
  .vp-scroll { overflow-x: auto; }
  .vp table { border-collapse: collapse; width: 100%; font-size: .85em; }
  .vp th, .vp td { text-align: left; padding: .4rem .6rem; border-bottom: 1px solid rgba(128, 128, 128, .3); white-space: nowrap; }
  .vp tbody tr { cursor: pointer; }
  .vp tbody tr:hover { background: rgba(128, 128, 128, .12); }
  /* Sta\xF0a l\xEDnu: h\xE1lfgagns\xE6ir litir svo \xFEeir virki \xE1 lj\xF3sum og d\xF6kkum bakgrunni */
  .vp tbody tr.vp-st-sent { background: rgba(40, 180, 60, .13); }
  .vp tbody tr.vp-st-svarad { background: rgba(40, 180, 60, .3); }
  .vp tbody tr.vp-st-skoppadi { background: rgba(220, 40, 40, .15); }
  .vp tbody tr.vp-st-sleppt { opacity: .45; }
  .vp tbody tr.vp-st-sent:hover, .vp tbody tr.vp-st-svarad:hover, .vp tbody tr.vp-st-skoppadi:hover { filter: brightness(1.1); }
  .vp tbody tr.vp-flokkur { cursor: default; }
  .vp tbody tr.vp-flokkur:hover { background: none; }
  .vp tr.vp-flokkur th { padding-top: 1rem; font-size: .8em; text-transform: uppercase; letter-spacing: .08em; border-bottom: 2px solid rgba(128, 128, 128, .6); }
  .vp-status { font-size: .85em; }
  .vp a { align-self: center; }
  /* Webflow feitletrar label, og reitirnir erfa \xFEa\xF0 me\xF0 font: inherit */
  .vp input, .vp select, .vp textarea { font-weight: 400; }
  #vp-post textarea#vp-p-meginmal { font-family: inherit; font-size: 1em; line-height: 1.5; }
  .vp details form { display: grid; gap: .75rem; }
  .vp summary { cursor: pointer; }
  /* Fimm fellilistar \xED einni r\xF6\xF0 \xED sta\xF0 \xFEess a\xF0 s\xE1 s\xED\xF0asti detti ni\xF0ur */
  #vp-post .vp-row label { flex-basis: 8rem; }

  /* ---------- Lei\xF0arstikan (sameiginlegt.js, leidir) ---------- */
  .vogor-leidir { display: flex; flex-wrap: wrap; gap: .5rem; margin: 0 0 1rem; }
  .vogor-leidir a { font-family: "Open Sans", sans-serif; font-size: .8125rem; font-weight: 700; line-height: 1.3; text-transform: uppercase; letter-spacing: .12em; padding: .35rem .65rem .3rem; border-radius: .2rem; background: #2e2e2e; color: #ece5d6; text-decoration: none; box-shadow: 0 1px 0 #00000040; }
  .vogor-leidir a:hover { background: #4a4a4a; }
  .vogor-leidir a[aria-current="page"] { background: var(--vogor-red, #75161c); color: #fff; }
  .vogor-leidir a:focus-visible { outline: 2px solid #e9b64c; outline-offset: 2px; }

  /* ---------- Dropbox-glugginn \xE1 birtingars\xED\xF0unni (dropboxVelja.js) ---------- */
  .vbt-dbx-takkar { margin-top: -.3rem; }
  .vbt-dbx { width: min(36rem, calc(100vw - 2rem)); max-height: 80vh; padding: 1rem; border: 1px solid #2e2e2e60; border-radius: .5rem; background: #e6dcc7; color: #2e2e2e; font-family: "Open Sans", sans-serif; font-size: .9375rem; }
  .vbt-dbx::backdrop { background: #0000004d; }
  .vbt-dbx .vbt-link { background: none; border: 0; padding: 0; font: inherit; color: inherit; text-decoration: underline; cursor: pointer; }
  .vbt-dbx .vbt-small { font-size: .8125rem; margin: .25rem 0 .5rem; }
  .vbt-dbx .vbt-msg { color: #a30d0d; font-weight: 600; }
  .vbt-dbx-haus { display: flex; gap: 1rem; align-items: baseline; }
  .vbt-dbx-haus b { flex: 1; overflow-wrap: anywhere; }
  .vbt-dbx-listi { list-style: none; margin: 0; padding: 0; display: grid; gap: .25rem; overflow-y: auto; max-height: calc(80vh - 6rem); }
  .vbt-dbx-listi button { display: flex; align-items: center; gap: .75rem; width: 100%; text-align: left; font: inherit; color: inherit; background: #ffffff8c; border: 1px solid #2e2e2e30; border-radius: .3rem; padding: .35rem .5rem; cursor: pointer; }
  .vbt-dbx-listi button:hover:not(:disabled) { background: #fff; }
  .vbt-dbx-listi button:disabled { opacity: .45; cursor: default; }
  .vbt-dbx-thumb { flex: 0 0 3rem; height: 3rem; border-radius: .2rem; background: #2e2e2e center / cover no-repeat; color: #ece5d6; font-size: .6875rem; font-weight: 700; display: grid; place-items: center; }
  .vbt-dbx-nafn { min-width: 0; overflow-wrap: anywhere; }
  .vbt-dbx-nafn small { display: block; opacity: .7; font-size: .75rem; }
`;var Oe="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAABK2lDQ1BJQ0MgUHJvZmlsZQAAeJyVkT9Lw0AYh5+LouKgFUQcHDKJgmKjDmZMq4ggWKtD2635Q5TSJFyuaj+Eo1sHF3c/gZOj4KD4CfwGilMHuUTI4FD6LPfcj5f37t4Do+zsVw6MEnQjJeuHFbPRbJnTr0wxQUbbSxOnVjvWHsVRwD9+PhB6fdvUvRiPWS+RChgC236QeiDKQOdaJQrEAFh0O5k/apfn9SqIZ2AuzP1du5v7p3bZaLZAfOv6MHNjJuuT+4p2Fdzoc6nGSV9ehhfKtGzbNh0/dgPzrJ+qoJuaR5EXyySWbRX4QH6/jIW8UE9szbLtvfUx3z0S/Q+5fZ1m8xVLL0VW4PXk1Z8KY2f0vugxWIaTB5gcFtnuLdxvwPxdka1aUNqCp8EvwMZP/XkTGdQAAAkJSURBVHjaBcHJjl3XdQDQffpz29dWR7JKRVEUZUmG4ViwJs7ACdL8RwIE/jUPMs3EgBHACALEUgDHUSRDJEWx+nrdfe92p9s7a7Hf/Ppzc3ppiqKWYtXsVfK7fXO12QOwhCg4JwYAwBA4ZwCMAI/zQkn+7eP+etcqxurCvr3f/dMvbTumr2/VyWIy+hFiaClnAFIGRyl0fecR0bu+P1CIR7kZU4op1LmdZrXW3AJiSpqDYrzxqfX4tDbzadm2/VTAvZKaw4uFnufAtItIGuj9wRmKMiVGKXYhAmLFotBMkAjOF4VhzHIQTQgUOSXctX2u2K/O50CEwGcoDTEvxfnE/LDrXj+4yymAFOh6YLBPWPA++CQlwHa9efLBJQClbte1EZHyzD728cNpnUvugZwLXUJB9Paxvd31XxwVp9OCoUgJtm0fa73I1e9+6DCOmKJk3BOLREjAEMWnH55hUQsi8GNdFIXUA7Kv39wJH54fzQDRO284t1pVWpxXph3df13vqsKeVsX9vu2GMWestPKzD6YxBOecVUJJIQTTgnEgCUyWWSa5SBET0dOLS7ndvdo0F4tpndlDcMt6BgRZpmLvb7f7nz01Rm3/8G6FICqjLuosEhJyjclKRghMMG00S4iIgCi+eH7GlJpNaptnhTUJOQVX5tl8MkEibWxRl0WuXcA8My5i46OVYje4ZnDLTAvBGheBgVRsd3Db1gkOjIsizzJjGBHXRjPO3dArBvsRc82dc1pKxtjAeDktOGFmVZ2bAeHseHE0qUyeX85qRnC173cuVpkmxro+WiEYYwTMu8gABjfGGCT5FBR2PLJ+yIpq045911d5po0sOVOMlBH7NhzXNhHc94EbM+UEwXNMd4OzCqTkglQYhplRCZErxYXgTAffMQbSt12f6PLiYzK02m2MkALYNNMQY8aBIwEwK1nTO2SggIQRY+Q203kviqiEYDGilIJrpaMnxjmDSck638YQhQAOiDMIYnfnu/FuvSsY5ZnmTOxbt9oPWsrcCj+MPCUew2kuJUAEMEpHhsgQmUoJKUTOBCPQnBiGfTOG/iBYohj5QAQhrHY324frQittdVUXXDKj2NQqI9hufRj7UTHGkIiLSmtLhCmWmXHOIwMlBY/JaDZfVL0LzRhaHwaPY4jtGGQboxZUlIUU/Lvrh3ldHktZl6pGdbdugcF90wcGV1ePg/fLujzKzejiEOIQqVDcu1HUed+PLMKrTxdfrs7afkSPPhERZpkUXz5b9EQnZf7y4vSrqxWkWGU2JQJgzTA6F5bL6X++vf63//6f1w/br3+4VQrO57O73v3H97fN6LXgk9w4Hy8mdrbMfvJ0NomkZZ1Zq4FOMsV9ojrLLOHpLPvF5dn72w0hCqVer/blZHLvEgL8+qcvPnn29Mkk74b++/td54IA6Pr+vtn/5X7rU5rmhgAyq99/d/PVm/19jFufmLY360H86vzY5ryQ1AK8fP7BH795r3J9Opvc7ppvbm6UtXOtS2sWi3kb8MmsfHUyn0p+uagT583ovEvPFpOjPOMMz0/st3++9dJsvXu33nYJreLy4mTKoPMxZT5ux8RyHZrd5jFfH4bTcvLydJkxGAZXc3i1LGfZ7Nhmj83hD29uq9xeTCc7E1xMxuon04x7TyHm0r6QHK3auL7Thkc2emmMzp7lcnh4OHly7FAcS5clfLduNvtxJN7HuNu3S62jw/0Qv7pe/+sfv1kduo9nhaG07rppJc6mWaaExLR6XFejm0hxapUjEn//aiGJoZDnp0utxKDyq95bhIvFZOXifdMRYKE4EK36vu36u3b439uHrhsWk4IH93p7+PKjk786n9097OZHlsf053fbA3BP6QC8CST+5ZefExcrx1gS8zp/tpAHZq+33UVVXJ4ulaIu4KKwjKDOsrO63IfU+TB6/+K4vG3Di+PZP3x+IZEMD1wRaH22KFquxkRdoqVioioyz+Jffwj9PnXZ4otP7O0BVwdcFkJpzYSYKFlnejkpHlvHBGcI8zK/PD0Z3GiN+psXk9McuhFynvKaA3JbmvO5+WBpXh5nr84y+ds/vfu7z5b/vMhERD1Zh1AttOdC5pOceZJMFLl6t2kMZwLxvl3dtWtM/OBViPjhkbEydlHe927OfRpEM6R9F9uQXIyAaXBRLjO1d9ljL/dBlC27en339kbtutBjNVXiqFTbXfuXm+35PM+pP2M//GLeEolIbNPnyqoLjtv16sf71Njq4U1732KuRW645mIMCPlERkqa871/clJ99/XDcQIYg5eMdp2rZ5MfN61M8dOPziohDh3JbrwECIL/qRWXFZ1pNxxuU6qeT8uth6Nc7WKyAkolJeOZsVTUEkAI6NClLSuVfHzfVG3qzqpiOwSIG2SCM+iH0TEVxvbn0nlPCmjq+LeBjwWvJNuQefQKMLQ+WiUkJA2YkHGtPBKPxDPqz+13//doH0eBnJo+vVs3Y4jrtofgAiSKYd/trZn8mGZvqHgvy1cnNpC+xlJVM0FpKQdDjoCFBI4pEDKlGP2AwYtpaeZ5FuXpqGeC6YCJcbY+jJnRLqZvfrzRnDfdcLPerfbdtatu4uJxZP/+yH9/KyaTkmWLx5HfHtL1AEakn+W7Mz1UtC9Yp+I2G++lYNQRvx3gZrud5ubIKM7gcpkTOWPFIZP3TSsBRh9zJTbtuKK0sfy6EwurTox+vQ1j4JzbEb3k8aPCbRyOETFSxhA5yhSJU/jby2rP5lf7bjwMFwLuUNz1o2sOJ7VeD8kIfpZVrQ9rSF0QRGmR8X/87Gml1fXNmjOmpFCSDyE54ol4wvi2oYdMVzJK4OSjCFH1h02duGZs45NMNOVi0GazdyPjbULGUQIeWWUxVDw+P84XpX3/eKi04QIjUm5MDYMAyICuMTZWcAQAI5EIgCQQS8Eww4EGxr7v+sgo5zwlJIyFkpXgixBLxE6kFEeZhEQqhDyqjaR0s2mU5B/PSpm2GfKksejZzT6aqZQIEBPGGDCGGJFzNuNwLmGTMCZaSPYuwBJwlujlT14U1hQ296Epp4Wy5aui3F5dNYcmZgZNVhUt7KmQchTwyOiTfPI+uv8HxIutAeRDZhQAAAAASUVORK5CYII=";function St(p){try{return localStorage.getItem(p)||""}catch{return""}}function ft(p,l){try{l?localStorage.setItem(p,l):localStorage.removeItem(p)}catch{}}function zt(p,l){let g=new URL(location.href),d=(g.searchParams.get(p)||"").trim();if(!d)return{lykill:St(l),nyr:!1};ft(l,d),g.searchParams.delete(p);try{history.replaceState(history.state,"",g.href)}catch{}return{lykill:d,nyr:!0}}var Re="Ekkert samband.";function ie(p,l){return fetch(p,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(l)}).then(g=>g.json().catch(()=>{throw new Error("Bakendinn svara\xF0i ekki eins og hann \xE1 a\xF0 gera.")}),()=>{throw new Error(Re)})}var ha="https://script.google.com/macros/s/AKfycbw_fE_lhJqAbaLME9HlFK0A5LG_VL502y0AeKwSyC6A_fmCnRonmV4fAMfD3Pllg-_b/exec",ba="https://script.google.com/macros/s/AKfycbyHTw5yNxSQ48jXRgyBaRf58Tfox5MirIsKOJS0VzXPeGCfsa3ceZ05FoUALRyaHD-W/exec",ce=new URLSearchParams(location.search).has("prufa")?ba:ha,Vt=["jan","feb","mar","apr","ma\xED","j\xFAn","j\xFAl","\xE1g\xFA","sep","okt","n\xF3v","des"],se="https://script.google.com/macros/s/AKfycbzhu2dxScQqe5HT7wZZpdpOntDxWffkgORO0n7YH9fLs0K39h9g6LVUUXICe6F93iI2/exec";function Pt(p,l){return ie(l||ce,p)}function t(p,l,g){var d=document.createElement(p);return l&&(d.className=l),g!=null&&(d.textContent=g),d}function Ht(p,l,g){var d=t("a",l,g);return d.href=p,d.target="_blank",d.rel="noopener",d}function Dt(p,l){l.hasAttribute("data-merki")||l.setAttribute("data-merki",l.textContent);function g(){l.textContent="Afrita\xF0",l.classList.add("vst-afritad"),setTimeout(function(){l.textContent=l.getAttribute("data-merki"),l.classList.remove("vst-afritad")},1500)}function d(){var L=t("textarea");L.value=p,L.setAttribute("readonly",""),L.style.position="fixed",L.style.opacity="0",document.body.appendChild(L),L.select();try{document.execCommand("copy")&&g()}catch{}document.body.removeChild(L)}navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(p).then(g,d):d()}function me(p,l){var g=t("button","vst-afrita",l||"Afrita");return g.type="button",g.setAttribute("data-merki",g.textContent),g.addEventListener("click",function(){Dt(p,g)}),g}function Ot(p){try{var l=new URL(p);return/(^|\.)dropbox\.com$/.test(l.hostname)?(l.searchParams.delete("dl"),l.searchParams.set("raw","1"),l.href):p}catch{return p}}function Ue(p){var l=/\.([a-z0-9]+)$/i.exec(String(p||"").split(/[?#]/)[0]),g=l?l[1].toLowerCase():"";return{e:g,t:/^(jpe?g|png|gif|webp)$/.test(g)?"mynd":/^(mp4|mov|m4v)$/.test(g)?"myndband":""}}function Ve(){Array.prototype.forEach.call(document.querySelectorAll('link[rel~="icon"]'),function(l){l.parentNode.removeChild(l)});var p=document.createElement("link");p.rel="icon",p.type="image/png",p.href=Oe,document.head.appendChild(p)}var Be={nafir:[["Yfirlit","/nafir/stada"],["Birta","/nafir/birta"],["Pl\xF6tus\xED\xF0a","/albums/nafir"]],per:[["Augl\xFDsingar","/per/auglysingar"],["Birta","/per/birta"],["\xC6fing","/per/jolamixer"]]};function Fe(p){var l=Be[p]||Be.nafir,g=location.pathname.replace(/\/$/,""),d=t("nav","vogor-leidir");return d.setAttribute("aria-label","S\xED\xF0ur verkefnisins"),l.forEach(function(L){var N=t("a","",L[0]);N.href=L[1],L[1]===g&&N.setAttribute("aria-current","page"),d.appendChild(N)}),d}var _e=`<div class="vst">
  <div class="vst-head">
    <h1 class="vst-midi vst-midi--red">Nafir yfirlit</h1>
    <div class="vst-counts">
      <div class="vst-count"><span class="vst-counter" data-st="dagar-preorder">--</span><span data-st="texti-preorder">dagar \xED pre-order</span></div>
      <div class="vst-count"><span class="vst-counter" data-st="dagar-utgafa">--</span><span data-st="texti-utgafa">dagar \xED \xFAtg\xE1fu</span></div>
    </div>
  </div>

  <p class="vst-status" data-st-state="loading"><span class="vst-led vst-led--wait"></span>S\xE6ki st\xF6\xF0una</p>

  <div data-st-state="invalid" hidden>
    <p class="vst-status"><span class="vst-led vst-led--late"></span>Hlekk vantar</p>
    <p>\xDEessi s\xED\xF0a opnast me\xF0 hlekknum sem \xD3li sendi \xE1 bandi\xF0. Biddu hann um hlekkinn ef \xFE\xFA finnur hann ekki.</p>
  </div>

  <div data-st-state="error" hidden>
    <p class="vst-status"><span class="vst-led vst-led--late"></span>N\xE1\xF0i ekki \xED st\xF6\xF0una</p>
    <p data-st="villa">Pr\xF3fa\xF0u a\xF0 endurhla\xF0a s\xED\xF0una.</p>
  </div>

  <div class="vst-body" data-st-state="ok" hidden>
    <section class="vst-eg-bar" data-st="eg-bar">
      <label class="vst-eg"><span>Hver ert \xFE\xFA?</span> <select data-st="eg"></select></label>
      <p class="vst-small" data-st="eg-texti">Veldu nafni\xF0 \xFEitt \xE1\xF0ur en \xFE\xFA breytir einhverju. \xDEa\xF0 er muna\xF0 \xED \xFEessum vafra.</p>
    </section>

    <nav class="vst-hopp" aria-label="Kaflar s\xED\xF0unnar">
      <a href="#nafir-dagskra">\xC1 dagskr\xE1</a>
      <a href="#nafir-min">\xDE\xEDn verk</a>
      <a href="#nafir-efni">Efni</a>
      <a href="#nafir-tolur">T\xF6lur</a>
      <a href="#nafir-pressa">Pressa</a>
      <a href="#nafir-oll">\xD6ll verk</a>
    </nav>

    <section class="vst-screen">
      <div class="vst-screen-row">
        <span class="vst-screen-label">Verk loki\xF0</span>
        <span class="vst-screen-value" data-st="hlutfall"></span>
      </div>
      <div class="vst-meter" data-st="maelir" role="img"></div>
    </section>

    <section id="nafir-dagskra">
      <h2 class="vst-midi">N\xE6st \xE1 dagskr\xE1</h2>
      <p class="vst-small vst-hint">Breyttu st\xF6\xF0u verks e\xF0a hver \xE1 \xFEa\xF0 me\xF0 fellilistunum. Breytingin vistast strax.</p>
      <p class="vst-small vst-msg" data-st="skilabod" role="status"></p>
      <ul class="vst-list" data-st="naest"></ul>
    </section>

    <section id="nafir-min">
      <h2 class="vst-midi">\xDE\xEDn verk</h2>
      <ul class="vst-list" data-st="min"></ul>
    </section>

    <section id="nafir-efni" data-st="efni-kafli" hidden>
      <h2 class="vst-midi">Efni til a\xF0 deila</h2>
      <p class="vst-small vst-hint">Textar, hlekkir og myndir til a\xF0 deila. Smelltu \xE1 hnapp til a\xF0 afrita. F\xE6rslur \xE1 samf\xE9lagsmi\xF0la m\xE1 laga h\xE9r og merkja \xFEegar \xFE\xE6r eru farnar \xFAt. Bio og lagatextar eru laga\xF0ir hj\xE1 \xD3la.</p>
      <div class="vst-groups" data-st="efni"></div>
    </section>

    <section id="nafir-tolur" data-st="meta-kafli" hidden>
      <h2 class="vst-midi">T\xF6lur: Facebook og Instagram</h2>
      <div class="vst-counts vst-hint" data-st="fylgjendur"></div>
      <div class="vst-scroll">
        <table class="vst-table">
          <thead><tr><th>Birt</th><th>Mi\xF0ill</th><th>Tegund</th><th>Texti</th><th>N\xE1</th><th>\xC1horf</th><th>Vi\xF0br\xF6g\xF0</th></tr></thead>
          <tbody data-st="meta"></tbody>
        </table>
      </div>
      <p class="vst-small">S\xF3tt af s\xED\xF0unni og Instagram \xE1 6 t\xEDma fresti, s\xED\xF0ast <span data-st="meta-sott"></span>. N\xE1 er hve margir s\xE1u f\xE6rsluna, vi\xF0br\xF6g\xF0 eru l\xEDkar, umm\xE6li, deilingar og vistanir. Stories lifa \xED s\xF3larhring og sj\xE1st h\xE9r ef \xFE\xE6r n\xE1\xF0ust.</p>
    </section>

    <section id="nafir-arangur" data-st="arangur-kafli" hidden>
      <h2 class="vst-midi">Spilun og umfj\xF6llun</h2>
      <div class="vst-scroll">
        <table class="vst-table">
          <thead><tr><th>Mi\xF0ill</th><th>Dagur</th><th>Tegund</th><th>L\xFDsing</th></tr></thead>
          <tbody data-st="arangur"></tbody>
        </table>
      </div>
      <p class="vst-small">Veistu um spilun e\xF0a d\xF3m sem vantar? L\xE1ttu \xD3la vita.</p>
    </section>

    <section id="nafir-pressa">
      <h2 class="vst-midi">Pressa</h2>
      <div class="vst-scroll">
        <table class="vst-table">
          <thead><tr><th>Mi\xF0ill</th><th>Sta\xF0a</th><th>Hver</th><th>Sent</th><th>Opna\xF0i s\xED\xF0una</th><th>Hlusta\xF0i</th><th>S\xF3tti</th></tr></thead>
          <tbody data-st="pressa"></tbody>
        </table>
      </div>
      <p class="vst-small">Markh\xF3purinn: mi\xF0lar sem vi\xF0 \xE6tlum a\xF0 senda \xE1 og \xFEeir sem hafa \xFEegar fengi\xF0 p\xF3st. Opnun, hlustun og ni\xF0urhal sj\xE1st hj\xE1 \xFEeim sem fengu pers\xF3nulegan hlekk \xE1 pressus\xED\xF0una.</p>
    </section>

    <section id="nafir-oll">
      <h2 class="vst-midi">\xD6ll verkefni</h2>
      <div class="vst-groups" data-st="hopar"></div>
    </section>

    <section class="vst-foot">
      <ul class="vst-legend">
        <li><span class="vst-led vst-led--done"></span>Loki\xF0</li>
        <li><span class="vst-led vst-led--work"></span>\xCD vinnslu</li>
        <li><span class="vst-led vst-led--hold"></span>B\xED\xF0ur</li>
        <li><span class="vst-led"></span>\xD3byrja\xF0</li>
        <li><span class="vst-led vst-led--late"></span>Komi\xF0 fram yfir frest</li>
      </ul>
      <div class="vst-keys">
        <a class="vst-key" data-st="stream" target="_blank" rel="noopener">Hlusta \xE1 pl\xF6tuna</a>
        <button class="vst-key" type="button" data-st="uppfaera">Uppf\xE6ra</button>
      </div>
      <p class="vst-small">S\xF3tt <span data-st="uppfaert"></span>. Frestum, heitum og n\xFDjum verkum er breytt \xED Sheet-inu hj\xE1 \xD3la.</p>
    </section>
  </div>
</div>
`;function Ke(p){p.innerHTML=_e;var l="vogor-band-key",g="vogor-band-nafn",d={Loki\u00F0:"done","\xCD vinnslu":"work",B\u00ED\u00F0ur:"hold"},L=["\xD3byrja\xF0","\xCD vinnslu","B\xED\xF0ur","Loki\xF0"],N={Sent:"sent",Svara\u00F0:"svarad",Skoppa\u00F0i:"skoppadi",Sleppt:"sleppt"};function x(a){return p.querySelector('[data-st="'+a+'"]')}function R(a){Array.prototype.forEach.call(p.querySelectorAll("[data-st-state]"),function(f){f.hidden=f.getAttribute("data-st-state")!==a})}var Z=zt("b",l).lykill;function G(a){var f=/^(\d{4})-(\d\d)-(\d\d)$/.exec(a||"");return f?new Date(Number(f[1]),Number(f[2])-1,Number(f[3])):null}function F(a){var f=G(a);return f?f.getDate()+". "+Vt[f.getMonth()]:a||""}var q=new Date;q.setHours(0,0,0,0);function P(a){var f=G(a);return f?Math.round((f-q)/864e5):null}function nt(a,f,S){var k=P(f);if(k!=null){if(k<0){x("dagar-"+a).textContent=-k,x("texti-"+a).textContent=(k===-1?"dagur fr\xE1 ":"dagar fr\xE1 ")+S;return}x("dagar-"+a).textContent=k>0?k:"0",x("texti-"+a).textContent=k>1?"dagar \xED "+S:k===1?"dagur \xED "+S:S+" \xED dag"}}function y(a){var f=a.stada==="Loki\xF0",S=P(a.frestur),k=!f&&S!=null&&S<0,C=t("li",f?"vst-lokid":k?"vst-seint":""),n=t("span","vst-led"+(k?" vst-led--late":d[a.stada]?" vst-led--"+d[a.stada]:""));n.title=k?a.stada+", komi\xF0 fram yfir frest":a.stada,C.appendChild(n);var r=t("span","vst-verk",a.verk);a.notur&&!f&&r.appendChild(t("small","",a.notur)),C.appendChild(r);var e=t("span","vst-val");return e.appendChild(H(a,"stada",L,"Sta\xF0a verksins: ")),e.appendChild(H(a,"hver",[""].concat(A.band||[]),"Hver \xE1 verki\xF0: ")),C.appendChild(e),C.appendChild(t("span","vst-frestur",F(a.frestur))),C}function H(a,f,S,k){var C=t("select");return C.setAttribute("aria-label",k+a.verk),S.indexOf(a[f])===-1&&(S=S.concat([a[f]])),S.forEach(function(n){var r=t("option","",n||"Enginn");r.value=n,C.appendChild(r)}),C.value=a[f],C.addEventListener("change",function(){w(a,f,C)}),C}function w(a,f,S){var k={action:"bandBreyta",b:Z,rod:a.rod,verk:a.verk};k[f]=S.value,S.disabled=!0,x("skilabod").textContent="",Pt(k).then(function(C){if(!C.ok)throw new Error(C.villa||"Hlekkurinn gildir ekki lengur.");a.hver=C.hver,a.stada=C.stada}).catch(function(C){x("skilabod").textContent="T\xF3kst ekki a\xF0 vista. "+C.message}).then(function(){X(A)})}var A={};function X(a){A=a,nt("preorder",a.preorder,"pre-order"),nt("utgafa",a.utgafa,"\xFAtg\xE1fu"),x("dagar-preorder").parentNode.hidden=P(a.utgafa)<0;var f=a.verkefni.length,S=a.verkefni.filter(function(u){return u.stada==="Loki\xF0"}).length;x("hlutfall").textContent=S+" / "+f;var k=x("maelir");k.textContent="",k.setAttribute("aria-label",S+" af "+f+" verkum loki\xF0");for(var C=0;C<f;C++)k.appendChild(t("span",C<S?"on":""));var n=x("naest");n.textContent="",a.verkefni.filter(function(u){return u.stada!=="Loki\xF0"&&G(u.frestur)}).sort(function(u,V){return G(u.frestur)-G(V.frestur)}).slice(0,7).forEach(function(u){n.appendChild(y(u))}),n.children.length||n.appendChild(t("li","","Ekkert \xE1 dagskr\xE1 me\xF0 fresti."));var r=x("hopar"),e={};Array.prototype.forEach.call(r.children,function(u){e[u.getAttribute("data-flokkur")]=u.open}),r.textContent="";var s=[],i={};a.verkefni.forEach(function(u){var V=u.flokkur||"Anna\xF0";i[V]||(i[V]=[],s.push(V)),i[V].push(u)}),s.forEach(function(u){var V=i[u],W=V.filter(function(kt){return kt.stada==="Loki\xF0"}).length,$=t("details","vst-group");$.setAttribute("data-flokkur",u),$.open=u in e?e[u]:W<V.length;var Q=t("summary");Q.appendChild(t("span","",u)),Q.appendChild(t("span","",W+"/"+V.length)),$.appendChild(Q);var vt=t("ul");V.forEach(function(kt){vt.appendChild(y(kt))}),$.appendChild(vt),r.appendChild($)});var o=x("pressa");o.textContent="";var m=null,b=a.pressa.some(function(u){return u.flokkur});if(a.pressa.forEach(function(u){if(b&&(u.flokkur||"")!==m){m=u.flokkur||"";var V=t("tr","vst-flokkur"),W=t("th","",m||"\xD3flokka\xF0");W.colSpan=7,V.appendChild(W),o.appendChild(V)}var $=t("tr",N[u.stada||"Sent"]?"vst-st-"+N[u.stada||"Sent"]:"");$.appendChild(t("td","",u.midill)),$.appendChild(t("td","",u.stada||"Sent")),$.appendChild(t("td","",u.hver||"\u2013")),$.appendChild(t("td","",F(u.sent)||"\u2013")),$.appendChild(t("td","",u.opnad?F(u.opnad)+(u.opnanir>1?" ("+u.opnanir+"\xD7)":""):"\u2013")),$.appendChild(t("td","",F(u.hlusta)||"\u2013")),$.appendChild(t("td","",F(u.saekja)||"\u2013")),o.appendChild($)}),!a.pressa.length){var I=t("td","","Enginn \xE1 markh\xF3pslistanum enn\xFE\xE1.");I.colSpan=7,o.appendChild(t("tr")).appendChild(I)}var O=x("arangur");O.textContent="",(a.arangur||[]).forEach(function(u){var V=t("tr"),W=t("td");W.appendChild(/^https?:\/\//i.test(u.slod)?Ht(u.slod,"",u.midill):t("span","",u.midill)),V.appendChild(W),V.appendChild(t("td","",F(u.dags))),V.appendChild(t("td","",u.tegund)),V.appendChild(t("td","",u.lysing||"\u2013")),O.appendChild(V)}),x("arangur-kafli").hidden=!O.children.length,xt(a.band||[]),Y(),gt(a.meta),Ct(a.efni||[]),a.stream?x("stream").href=a.stream:x("stream").hidden=!0,x("uppfaert").textContent=a.uppfaert}var st=/\.(jpe?g|png|gif|webp)$/i,c=/\.(mp4|mov|m4v|webm)$/i,h="Samf\xE9lagsmi\xF0lar",j=["Dr\xF6g","Sam\xFEykkt","P\xF3sta\xF0","Sleppa"],E={P\u00F3sta\u00F0:"postad",Sleppa:"sleppa"};function _(a){try{var f=new URL(a);return{nafn:decodeURIComponent(f.pathname.split("/").pop()||""),dropbox:/(^|\.)dropbox\.com$/.test(f.hostname),u:f}}catch{return{nafn:"",dropbox:!1,u:null}}}function T(a){var f=_(a.slod),S=t("div","vst-slod");if(st.test(f.nafn)){var k=t("img","vst-mynd");k.src=Ot(a.slod),k.alt=a.heiti||"",k.loading="lazy";var C=Ht(a.slod);C.appendChild(k),S.appendChild(C),S.appendChild(Ht(a.slod,"vst-afrita","Opna \xED fullri st\xE6r\xF0"))}else if(f.dropbox){var n=/\/fo\//.test(f.u.pathname)?"Mappa \xED Dropbox":(c.test(f.nafn)?"Myndband: ":"Dropbox: ")+f.nafn;S.appendChild(Ht(a.slod,"",n))}else S.appendChild(Ht(a.slod,"",a.slod.replace(/^https?:\/\/(www\.)?/,"")));return S.appendChild(me(a.slod,"Afrita hlekk")),S}function B(a,f){var S=t("button","vst-afrita"+(f?" "+f:""),a);return S.type="button",S}function z(a){return a.b=Z,Pt(a).catch(function(f){return{ok:!1,villa:f.message}})}function D(){return x("eg").value}function rt(a,f){for(var S=A.efni||[],k=0;k<S.length;k++)S[k].id===a.id&&(S[k]=a);var C=it(a);return f.parentNode.replaceChild(C,f),C}function it(a){var f=a.flokkur===h,S=!/^md-/.test(a.id),k=t("article","vst-but"+(f&&E[a.stada]?" vst-but-"+E[a.stada]:"")),C=t("div","vst-but-haus");C.appendChild(t("span","vst-but-heiti",a.heiti||"\xC1n heitis"));var n=t("span","vst-but-hlid");if(a.birta){var r=P(a.birta),e=a.stada==="P\xF3sta\xF0"||a.stada==="Sleppa",s=f&&!e&&r!=null&&r<0;n.appendChild(t("span","vst-but-birta"+(r===0?" vst-idag":"")+(s?" vst-but-seint":""),r===0?"\xCD dag":F(a.birta)+(s?", ekki p\xF3sta\xF0":""))),r!=null&&r<0&&(!f||e)&&k.classList.add("vst-but-lidid")}if(f&&S&&a.birta){var i=t("select");i.setAttribute("aria-label","Sta\xF0a f\xE6rslunnar "+(a.heiti||"")),j.forEach(function(u){var V=t("option","",u);V.value=u,i.appendChild(V)}),i.value=a.stada||j[0],i.addEventListener("change",function(){if(!D()){i.value=a.stada,pt(k,"Veldu nafni\xF0 \xFEitt efst \xE1 s\xED\xF0unni.");return}i.disabled=!0,z({action:"bandEfniVista",id:a.id,hver:D(),reitir:{stada:i.value}}).then(function(u){u.ok?rt(u.but,k):(i.disabled=!1,i.value=a.stada,pt(k,u.villa))})}),n.appendChild(i)}if(S){var o=B("Breyta","vst-but-takki");o.addEventListener("click",function(){mt(a,k)}),n.appendChild(o)}C.appendChild(n),k.appendChild(C);var m=A.meta?A.meta.faerslur.filter(function(u){return u.efni===a.id}):[];if(m.length){var b=t("p","vst-but-meta");m.forEach(function(u){b.appendChild(Ht(u.hlekkur,"",u.midill+": "+(u.na!=null?"n\xE1 "+u.na+", ":"")+u.vidbrogd+" vi\xF0br\xF6g\xF0"))}),k.appendChild(b)}a.slod&&k.appendChild(T(a));var I=[["is","\xCDslenska"],["en","English"]].filter(function(u){return a[u[0]]});if(I.length){var O=t("div","vst-maltextar");I.forEach(function(u){var V=t("div","vst-maltexti");I.length>1&&V.appendChild(t("span","vst-mal",u[1])),V.appendChild(t("pre","vst-texti",a[u[0]])),V.appendChild(me(a[u[0]])),O.appendChild(V)}),k.appendChild(O)}return a.notur&&k.appendChild(t("p","vst-but-notur",a.notur)),a.breyttAf&&a.breytt&&k.appendChild(t("p","vst-but-breytt","S\xED\xF0ast breytt af "+a.breyttAf+", "+F(a.breytt.slice(0,10))+" kl. "+a.breytt.slice(11,16))),k}function pt(a,f){var S=a.querySelector(".vst-msg")||a.appendChild(t("p","vst-small vst-msg"));S.textContent=f||""}function mt(a,f){var S=a.flokkur===h,k=a,C=t("form","vst-but vst-form vst-but-form");C.appendChild(t("span","vst-but-heiti","Breyta: "+(a.heiti||"\xC1n heitis")));function n(I,O,u,V,W,$){var Q=t("label","",I),vt=t(u,W||"");return u==="input"&&(vt.type=O==="birta"?"date":"text"),vt.name=O,vt.value=V||"",Q.appendChild(vt),$&&Q.appendChild(t("small","",$)),Q}C.appendChild(n("Heiti","heiti","input",a.heiti));var r=t("div","vst-form-rod");if(r.appendChild(n("Birta","birta","input",a.birta)),S){var e=t("label","","Sta\xF0a"),s=t("select");s.name="stada",j.forEach(function(I){var O=t("option","",I);O.value=I,s.appendChild(O)}),s.value=a.stada||j[0],e.appendChild(s),r.appendChild(e)}C.appendChild(r),C.appendChild(n("\xCDslenska","is","textarea",a.is)),C.appendChild(n("English","en","textarea",a.en)),C.appendChild(n("Mynd e\xF0a myndband","slod","input",a.slod,"","Dropbox-hlekkur \xE1 skr\xE1na e\xF0a m\xF6ppuna, e\xF0a sl\xF3\xF0 \xE1 mynd.")),C.appendChild(n("N\xF3tur","notur","textarea",a.notur,"vst-stutt","Hva\xF0a mynd fylgir, hvar \xE1 a\xF0 p\xF3sta, o.s.frv."));var i=t("div","vst-form-takkar"),o=B("Vista");o.type="submit";var m=B("H\xE6tta vi\xF0","vst-but-takki");i.appendChild(o),i.appendChild(m),C.appendChild(i);var b=C.appendChild(t("p","vst-small vst-msg"));m.addEventListener("click",function(){rt(k,C)}),C.addEventListener("submit",function(I){if(I.preventDefault(),b.textContent="",!D()){b.textContent="Veldu nafni\xF0 \xFEitt efst \xE1 s\xED\xF0unni.";return}var O={};["heiti","birta","stada","is","en","slod","notur"].forEach(function(u){C.elements[u]&&(O[u]=C.elements[u].value)}),o.disabled=!0,o.textContent="Vista...",z({action:"bandEfniVista",id:a.id,hver:D(),breytt:k.breytt,reitir:O}).then(function(u){if(o.disabled=!1,o.textContent="Vista",u.ok){rt(u.but,C);return}u.arekstur&&u.but&&(k=u.but),b.textContent=u.villa||"T\xF3kst ekki a\xF0 vista."})}),f.parentNode.replaceChild(C,f),C.elements.heiti.focus()}function at(a,f){return(a.birta?1:0)-(f.birta?1:0)||(a.birta<f.birta?-1:a.birta>f.birta?1:0)}var Et="vogor-efni-opid";function Ct(a){var f=x("efni");if(x("efni-kafli").hidden=!a.length,!!a.length&&!f.querySelector(".vst-but-form")){var S={};try{S=JSON.parse(localStorage.getItem(Et)||"{}")||{}}catch{}f.textContent="";var k=[],C={};a.forEach(function(n){var r=n.flokkur||"Anna\xF0";C[r]||(C[r]=[],k.push(r)),C[r].push(n)}),k.indexOf(h)>0&&(k.splice(k.indexOf(h),1),k.unshift(h)),k.forEach(function(n){var r=t("details","vst-group");r.open=!!S[n];var e=t("summary");e.appendChild(t("span","",n));var s=String(C[n].length);if(n===h){var i=C[n].filter(function(I){return I.birta&&I.stada!=="Sleppa"}),o=i.filter(function(I){return I.stada==="P\xF3sta\xF0"}).length;s=o+"/"+i.length+" p\xF3sta\xF0ar",C[n].sort(at)}e.appendChild(t("span","",s)),r.appendChild(e);var m=t("div","vst-efni");if(C[n].forEach(function(I){m.appendChild(it(I))}),n===h){var b=B("N\xFD f\xE6rsla","vst-but-takki");b.addEventListener("click",function(){if(!D()){b.textContent="Veldu fyrst hver \xFE\xFA ert";return}b.disabled=!0,z({action:"bandEfniNytt",hver:D(),flokkur:h}).then(function(I){if(b.disabled=!1,!I.ok){b.textContent=I.villa||"T\xF3kst ekki";return}A.efni.push(I.but);var O=it(I.but);m.insertBefore(O,b),mt(I.but,O)})}),m.appendChild(b)}r.appendChild(m),r.addEventListener("toggle",function(){S[n]=r.open;try{localStorage.setItem(Et,JSON.stringify(S))}catch{}}),f.appendChild(r)})}}function gt(a){if(x("meta-kafli").hidden=!a,!!a){var f=a.fylgjendur||{},S=x("fylgjendur");S.textContent="",[["fb","Facebook"],["ig","Instagram"]].forEach(function(r){if(f[r[0]]!=null){var e=t("div","vst-count");e.appendChild(t("span","vst-counter",String(f[r[0]])));var s=f[r[0]+"Breyting"];e.appendChild(t("span","","fylgjendur \xE1 "+r[1]+(s!=null?" ("+(s>=0?"+":"")+s+" fr\xE1 "+F(f.fra)+")":""))),S.appendChild(e)}});var k={};(A.efni||[]).forEach(function(r){k[r.id]=r.heiti});var C=x("meta");if(C.textContent="",a.faerslur.forEach(function(r){var e=t("tr");e.appendChild(t("td","",F(r.birt.slice(0,10))+" "+r.birt.slice(11,16))),e.appendChild(t("td","",r.midill)),e.appendChild(t("td","",r.tegund));var s=t("td","vst-meta-texti"),i=k[r.efni]?k[r.efni]:r.texti||r.tegund;s.appendChild(r.hlekkur?Ht(r.hlekkur,"",i):t("span","",i)),s.title=r.texti,e.appendChild(s),[r.na,r.ahorf,r.vidbrogd].forEach(function(o){e.appendChild(t("td","vst-tala",o==null?"\u2013":String(o)))}),C.appendChild(e)}),!a.faerslur.length){var n=t("td","","Engar f\xE6rslur fundust fr\xE1 1. okt\xF3ber.");n.colSpan=7,C.appendChild(t("tr")).appendChild(n)}x("meta-sott").textContent=a.sott||"aldrei"}}function xt(a){var f=x("eg"),S=f.value;S||(S=St(g)),f.textContent="",[""].concat(a.filter(function(k){return k!=="Allir"})).forEach(function(k){var C=t("option","",k||"Veldu nafn");C.value=k,f.appendChild(C)}),f.value=a.indexOf(S)!==-1?S:""}Array.prototype.forEach.call(p.querySelectorAll(".vst-hopp a"),function(a){var f=a.getAttribute("href").slice(1);a.href=location.pathname+location.search+"#"+f,a.addEventListener("click",function(S){var k=document.getElementById(f);k&&(S.preventDefault(),k.scrollIntoView({behavior:"smooth",block:"start"}),history.replaceState&&history.replaceState(null,"",a.href))})}),x("eg").addEventListener("change",function(){ft(g,this.value),Y()});function Y(){var a=D();x("eg-bar").classList.toggle("vst-eg-bar--tomt",!a),x("eg-texti").textContent=a?"H\xE6 "+a+". Verkin sem eru merkt \xFE\xE9r eru undir \u201E\xDE\xEDn verk\u201C, og breytingar \xED Efni eru skr\xE1\xF0ar \xE1 \xFEig.":"Veldu nafni\xF0 \xFEitt \xE1\xF0ur en \xFE\xFA breytir einhverju. \xDEa\xF0 er muna\xF0 \xED \xFEessum vafra.";var f=x("min");if(f.textContent="",!a){f.appendChild(t("li","vst-tomt","Veldu nafni\xF0 \xFEitt efst til a\xF0 sj\xE1 verkin \xFE\xEDn."));return}var S=(A.verkefni||[]).filter(function(k){return k.stada!=="Loki\xF0"&&(k.hver===a||k.hver==="Allir")}).sort(function(k,C){return(G(k.frestur)||864e13)-(G(C.frestur)||864e13)});S.forEach(function(k){f.appendChild(y(k))}),S.length||f.appendChild(t("li","vst-tomt","Ekkert opi\xF0 verk er merkt \xFE\xE9r."))}function K(){return Pt({action:"bandStada",b:Z}).then(function(a){if(a.rangurLykill){ft(l,""),R("invalid");return}if(!a.ok){x("villa").textContent=a.villa||"\xD3\xFEekkt villa.",R("error");return}X(a),R("ok")}).catch(function(a){x("villa").textContent=a.message+" Pr\xF3fa\xF0u a\xF0 endurhla\xF0a s\xED\xF0una.",R("error")})}if(x("uppfaera").addEventListener("click",function(){var a=this;a.disabled=!0,K().then(function(){a.disabled=!1})}),!Z){R("invalid");return}R("loading"),K()}var ya="rpghdz4ncwxr449";var ge=(p,l)=>{try{localStorage.setItem(p,l)}catch{}},oe=p=>{try{return localStorage.getItem(p)}catch{return null}},he=p=>{try{localStorage.removeItem(p)}catch{}};function Ge(){let p=new Uint8Array(32);return crypto.getRandomValues(p),Array.from(p,l=>l.toString(16).padStart(2,"0")).join("")}function xa(p){let l="";return new Uint8Array(p).forEach(g=>l+=String.fromCharCode(g)),btoa(l).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function wa(p){return JSON.stringify(p).replace(/[\u007f-￿]/g,l=>"\\u"+l.charCodeAt(0).toString(16).padStart(4,"0"))}function be(p,l){let g=p;try{g=JSON.parse(p).error_summary||p}catch{}let d=new Error(g);return d.status=l,d.vantarHeimild=/missing_scope/.test(g),d.utrunnid=l===401&&!d.vantarHeimild,d}function Je({appKey:p=ya,geymsla:l="rs"}={}){let g={refresh:l+"_refresh",verifier:l+"_verifier",state:l+"_state"},d=null,L=0,N=null,x=()=>location.origin+location.pathname;async function R(){let c=Ge(),h=Ge();ge(g.verifier,c),ge(g.state,h);let j=xa(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(c))),E="https://www.dropbox.com/oauth2/authorize?client_id="+encodeURIComponent(p)+"&response_type=code&token_access_type=offline&code_challenge="+j+"&code_challenge_method=S256&state="+h+"&redirect_uri="+encodeURIComponent(x());try{window.top.location.href=E}catch{location.href=E}}async function Z(c){let h=await fetch("https://api.dropboxapi.com/oauth2/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_id:p,...c}).toString()}),j=await h.json();if(!h.ok)throw new Error(j.error_description||j.error||"Dropbox-innskr\xE1ning mist\xF3kst");return d=j.access_token,L=Date.now()+Math.max(0,j.expires_in-60)*1e3,j}async function G(){let c=new URL(location.href),h=c.searchParams.get("code");if(!h)return!1;let j=c.searchParams.get("state"),E=oe(g.state);c.searchParams.delete("code"),c.searchParams.delete("state");try{history.replaceState(history.state,"",c.href)}catch{}if(E&&j!==E)throw new Error("Innskr\xE1ningin passa\xF0i ekki vi\xF0 \xFEessa s\xED\xF0u. Reyndu aftur.");let _=await Z({code:h,grant_type:"authorization_code",code_verifier:oe(g.verifier)||"",redirect_uri:x()});return he(g.verifier),he(g.state),_.refresh_token&&ge(g.refresh,_.refresh_token),!0}async function F(){if(d&&Date.now()<L)return d;let c=oe(g.refresh);if(!c)throw new Error("Ekki tengt vi\xF0 Dropbox");return await Z({grant_type:"refresh_token",refresh_token:c}),d}function q(){he(g.refresh),d=null,L=0,N=null}async function P(c){let h={Authorization:"Bearer "+await F()};return N&&c&&(h["Dropbox-API-Path-Root"]=N),h}async function nt(c,h){let j=await P(c.startsWith("files/"));j["Content-Type"]="application/json";let E=await fetch("https://api.dropboxapi.com/2/"+c,{method:"POST",headers:j,body:h===null?"null":JSON.stringify(h)});if(!E.ok)throw be(await E.text(),E.status);return E.json()}async function y(){let c=await nt("users/get_current_account",null),h=c.root_info;return h&&h.root_namespace_id&&h.home_namespace_id&&h.root_namespace_id!==h.home_namespace_id&&(N=JSON.stringify({".tag":"root",root:h.root_namespace_id})),c}async function H(c){let h=await nt("files/list_folder",{path:c,recursive:!1}),j=h.entries;for(;h.has_more;)h=await nt("files/list_folder/continue",{cursor:h.cursor}),j=j.concat(h.entries);return j}async function w(c,h,j,E){let _=await P(!0);return new Promise((T,B)=>{let z=new XMLHttpRequest;z.open("POST","https://content.dropboxapi.com/2/"+c),Object.entries(_).forEach(([D,rt])=>z.setRequestHeader(D,rt)),z.setRequestHeader("Content-Type","application/octet-stream"),z.setRequestHeader("Dropbox-API-Arg",wa(h)),E&&(z.upload.onprogress=D=>D.lengthComputable&&E(D.loaded)),z.onload=()=>z.status<300?T(z.responseText?JSON.parse(z.responseText):null):B(be(z.responseText,z.status)),z.onerror=()=>B(new Error("Ekkert samband vi\xF0 Dropbox.")),z.send(j)})}async function A(c,h,j=()=>{}){let _={path:h.replace(/\/$/,"")+"/"+c.name,mode:"add",autorename:!0,mute:!1};if(c.size<=157286400)return w("files/upload",_,c,D=>j(D/c.size));let T=0,B=await w("files/upload_session/start",{close:!1},c.slice(0,33554432),D=>j(D/c.size));for(T=Math.min(33554432,c.size);c.size-T>33554432;){let D=T;await w("files/upload_session/append_v2",{cursor:{session_id:B.session_id,offset:D},close:!1},c.slice(D,D+33554432),rt=>j((D+rt)/c.size)),T+=33554432}let z=T;return w("files/upload_session/finish",{cursor:{session_id:B.session_id,offset:z},commit:_},c.slice(z),D=>j((z+D)/c.size))}async function X(c){try{return(await nt("sharing/create_shared_link_with_settings",{path:c,settings:{requested_visibility:"public",audience:"public",access:"viewer"}})).url}catch(h){if(!/shared_link_already_exists/.test(h.message))throw h;let j=await nt("sharing/list_shared_links",{path:c,direct_only:!0}),E=j.links.find(_=>!_.link_permissions||_.link_permissions.resolved_visibility?.[".tag"]==="public")||j.links[0];if(!E)throw h;return E.url}}async function st(c){let h={};for(let j=0;j<c.length;j+=25){let E=c.slice(j,j+25),_=await P(!0);_["Content-Type"]="application/json";let T=await fetch("https://content.dropboxapi.com/2/files/get_thumbnail_batch",{method:"POST",headers:_,body:JSON.stringify({entries:E.map(B=>({path:B,format:"jpeg",size:"w128h128",mode:"fitone_bestfit"}))})});if(!T.ok)throw be(await T.text(),T.status);(await T.json()).entries.forEach((B,z)=>{B[".tag"]==="success"&&(h[E[z]]="data:image/jpeg;base64,"+B.thumbnail)})}return h}return{tengdur:()=>!!oe(g.refresh),innskra:R,ljukaInnskraningu:G,utskra:q,api:nt,reikningur:y,listi:H,hlada:A,hlekkur:X,smamyndir:st}}var qe=/\.(jpe?g|png|mp4)$/i,Ye=/\.(jpe?g|png)$/i;function Ca(p){return p>1048576?(p/1048576).toFixed(1)+" MB":Math.round(p/1024)+" kB"}function Ze({mappa:p}){let l=Je(),g=null,d=null,L=l.ljukaInnskraningu().catch(c=>(console.warn("dropbox:",c.message),!1));function N(){return d||(d=L.then(async()=>l.tengdur()?(g=await l.reikningur(),g):null).catch(c=>{throw d=null,(c.vantarHeimild||c.utrunnid)&&l.utskra(),c})),d}let x=t("dialog","vbt-dbx"),R=t("div","vbt-dbx-haus"),Z=t("b"),G=t("button","vbt-link","Upp");G.type="button";let F=t("button","vbt-link","Loka");F.type="button",R.append(G,Z,F);let q=t("p","vbt-small"),P=t("ul","vbt-dbx-listi");x.append(R,q,P),document.body.appendChild(x);let nt=p,y=null;F.addEventListener("click",()=>x.close()),x.addEventListener("close",()=>y&&y(null)),G.addEventListener("click",()=>{nt.split("/").length>2&&w(nt.replace(/\/[^/]+$/,""))});function H(){let c=t("button","vbt-link","Skr\xE1 \xFAt");return c.type="button",c.addEventListener("click",()=>{l.utskra(),g=null,d=null,x.close()}),c}async function w(c){nt=c,Z.textContent=c,G.hidden=c===p,P.textContent="",P.appendChild(t("li","vbt-small","S\xE6ki \u2026"));try{let h=await l.listi(c),j=h.filter(T=>T[".tag"]==="folder").sort((T,B)=>T.name.localeCompare(B.name)),E=h.filter(T=>T[".tag"]==="file").sort((T,B)=>B.server_modified.localeCompare(T.server_modified));P.textContent="",j.forEach(T=>{let B=t("li","vbt-dbx-mappa"),z=t("button","","\u{1F4C1} "+T.name);z.type="button",z.addEventListener("click",()=>w(T.path_display)),B.appendChild(z),P.appendChild(B)});let _=[];E.forEach(T=>{let B=qe.test(T.name),z=t("li",B?"":"vbt-dbx-bannad"),D=t("button");D.type="button",D.disabled=!B;let rt=t("span","vbt-dbx-thumb",Ye.test(T.name)?"":T.name.split(".").pop().toUpperCase());Ye.test(T.name)&&_.push([T.path_display,rt]);let it=t("span","vbt-dbx-nafn",T.name);it.appendChild(t("small","",Ca(T.size)+" \xB7 "+T.server_modified.slice(0,10))),D.append(rt,it),B&&D.addEventListener("click",()=>X(T.path_display,D)),z.appendChild(D),P.appendChild(z)}),h.length||P.appendChild(t("li","vbt-small","Mappan er t\xF3m.")),l.smamyndir(_.map(T=>T[0])).then(T=>{_.forEach(([B,z])=>{T[B]&&(z.style.backgroundImage=`url(${T[B]})`)})}).catch(()=>{})}catch(h){P.textContent="",P.appendChild(t("li","vbt-msg",h.message))}}function A(c){return c.vantarHeimild?(l.utskra(),g=null,d=null,x.open&&x.close(),confirm("Dropbox \xFEarf n\xFDja innskr\xE1ningu svo s\xED\xF0an megi hla\xF0a upp og b\xFAa til hlekki. Skr\xE1 inn n\xFAna?")&&l.innskra(),!0):!1}async function X(c,h){h.disabled=!0,q.textContent="B\xFD til hlekk \u2026";try{let j=await l.hlekkur(c),E=y;y=null,x.close(),E(j)}catch(j){if(A(j))return;q.textContent="T\xF3kst ekki a\xF0 b\xFAa til hlekk: "+j.message,h.disabled=!1}}async function st(){try{if(await N())return!0}catch(c){if(l.tengdur())throw c}return confirm("Tengja Dropbox? \xDE\xFA fer\xF0 til Dropbox og kemur svo aftur hinga\xF0. Textinn \xED reitunum heldur s\xE9r.")&&await l.innskra(),!1}return{async velja(){return await st()?(q.textContent="Tengt sem "+g.name.display_name+". ",q.appendChild(H()),x.showModal(),w(p),new Promise(c=>y=c)):null},async hlada(c,h){if(!qe.test(c.name))throw new Error("Bara .jpg, .png e\xF0a .mp4.");if(!await st())return null;try{let j=await l.hlada(c,p,E=>h("Hle\xF0 upp "+Math.round(E*100)+" %"));return h("B\xFD til hlekk \u2026"),await l.hlekkur(j.path_display)}catch(j){if(A(j))return null;throw j}}}}var Qe=`<div class="vbt">
  <div class="vbt-head">
    <h1 class="vst-midi vst-midi--red">Nafir birta</h1>
    <div class="vst-count"><span class="vst-counter" data-bt="naesta">--</span><span data-bt="naesta-texti">ekkert \xED bi\xF0r\xF6\xF0</span></div>
  </div>

  <form class="vbt-gate" data-bt="gate" hidden>
    <p>Lykilor\xF0 (e\xF0a opna\xF0u hlekkinn sem \xD3li sendi \xFE\xE9r):</p>
    <input type="password" data-bt="lykill" autocomplete="current-password">
    <button class="vbt-btn" type="submit">Opna</button>
    <p class="vbt-msg" data-bt="gate-villa"></p>
  </form>

  <p class="vst-status" data-bt="hledur"><span class="vst-led vst-led--wait"></span>S\xE6ki</p>

  <div class="vbt-app" data-bt="app" hidden>
    <section>
      <h2 class="vst-midi">Bi\xF0r\xF6\xF0</h2>
      <ul class="vbt-rod" data-bt="rod"></ul>
      <p class="vbt-small">Tv\xF6 skref: \u201ESenda inn\u201C l\xE6tur Facebook og Instagram yfirfara myndina og textann (ekkert er birt), og \u201ESta\xF0festa og t\xEDmasetja\u201C opnast \xFEegar yfirfer\xF0in hefur sta\xF0ist. F\xE6rslan fer \xFAt \xED s\xED\xF0asta lagi 5 m\xEDn\xFAtum eftir t\xEDmann og \xFEa\xF0 m\xE1 h\xE6tta vi\xF0 h\xE9r \xFEanga\xF0 til.</p>
    </section>

    <section data-bt="boost-hluti" hidden>
      <h2 class="vst-midi">Boost</h2>
      <p class="vbt-small vbt-hint">Augl\xFDsing \xE1 f\xE6rslu sem er komin \xFAt, fyrir fasta upph\xE6\xF0 og fastan dagafj\xF6lda. Boosti\xF0 er b\xFAi\xF0 til st\xF6\xF0va\xF0; ekkert kostar neitt fyrr en \xFEa\xF0 er sett af sta\xF0, og \xFEa\xF0 h\xE6ttir sj\xE1lft \xE1 lokadeginum. Mest <span data-bt="boost-hamark">5.000 kr.</span> \xE1 hvert boost, og augl\xFDsingav\xF6r\xF0urinn st\xF6\xF0var allt sem fer yfir \xFEa\xF0.</p>
      <ul class="vbt-rod vbt-boostlisti" data-bt="boost-listi"></ul>
      <form class="vbt-stjorn vbt-boostform" data-bt="boost-form" hidden></form>
      <p class="vbt-small"><a data-bt="boost-ads" href="https://adsmanager.facebook.com/" target="_blank" rel="noopener">Opna \xED Ads Manager</a> (\xFEarf ekki, en \xFEar s\xE9st allt n\xE1nar)</p>
    </section>

    <section>
      <h2 class="vst-midi">F\xE6rslur</h2>
      <p class="vbt-small vbt-hint">Textunum er breytt \xE1 <a data-bt="yfirlit" href="/nafir/stada" target="_blank" rel="noopener">yfirliti bandsins</a>. H\xE9r velur\xF0u hva\xF0a texti fer \xE1 hvorn mi\xF0il, og textann m\xE1 laga fyrir \xFEessa birtingu \xE1n \xFEess a\xF0 breyta f\xE6rslunni.</p>
      <div class="vbt-listi" data-bt="faerslur"></div>
    </section>

    <p class="vbt-small">S\xF3tt <span data-bt="sott"></span>. <button class="vbt-link" type="button" data-bt="uppfaera">Uppf\xE6ra</button> \xB7 <button class="vbt-link" type="button" data-bt="utskra">Skr\xE1 \xFAt</button></p>
  </div>
</div>
`;var Sa={"":"/AUGLYSINGAR/SHAKON",per:"/AUGLYSINGAR/PER"};function Xe(p){p.innerHTML=Qe;var l=p.getAttribute("data-verkefni")||"",g=l?"vogor-birta-"+l:"vogor-promo-key",d="vogor-birta-mal",L={Birt:"ok","Prufa \xED lagi":"ok",T\u00EDmasett:"bid",Prufa:"prufa","B\xED\xF0ur Instagram":"bid",Sendi:"bid",Villa:"villa",\u00D3v\u00EDst:"villa",\u00DAtrunni\u00F0:"villa"},N=["T\xEDmasett","Prufa","B\xED\xF0ur Instagram"],x={Prufa:"\xCD yfirfer\xF0","Prufa \xED lagi":"Yfirfer\xF0 \xED lagi"};function R(n){return n.prufa&&x[n.stada]||n.stada}var Z=["Facebook","Instagram","Instagram Story","Facebook Story"],G="Stafr\xE6nn H\xE1kon",F="stafraennhakon",q=["is","en"],P=[{nafn:"Maggi",ig:"maggi_freyr",inn:!0},{nafn:"\xC1rni \xDE\xF3r",ig:"johliujv",inn:!0},{nafn:"R\xF3bert",ig:"robertrunolfs"},{nafn:"L\xE1rus",ig:"larussigurdsson_brimhof"},{nafn:"\xD3li",ig:"olafurjosephsson"}];function nt(n){if(n){Z=n.midlar||Z,P=n.collab||P,G=n.sidaNafn||G,F=n.igNafn||F,q=n.tungumal||q;var r=p.querySelector(".vbt-head .vst-midi");r&&n.titill&&(r.textContent=n.titill+" birta");var e=y("yfirlit");e&&n.yfirlit&&(e.href=n.yfirlit,e.textContent="yfirlestrars\xED\xF0unni")}}function y(n){return p.querySelector('[data-bt="'+n+'"]')}var H=Ze({mappa:p.getAttribute("data-dropbox-mappa")||Sa[l]||"/AUGLYSINGAR"}),w=zt("l",g).lykill;function A(n,r){var e=Object.assign({action:n,key:w},r||{});return l&&(e.verkefni=l),Pt(e,l?se:null).then(function(s){return s.rangtLeyniord&&(w="",ft(g,""),X("gate")),s}).catch(function(s){return{ok:!1,villa:s.message}})}function X(n){y("gate").hidden=n!=="gate",y("hledur").hidden=n!=="hledur",y("app").hidden=n!=="app"}function st(n){return n?new Date(n.replace(" ","T")+":00Z"):null}function c(n){var r=st(n);return r?r.getUTCDate()+". "+Vt[r.getUTCMonth()]+" "+n.slice(11,16):""}function h(n){var r=Math.round((st(n)-Date.now())/6e4);if(r<=0)return"n\xFAna";if(r<60)return r+" m\xEDn";if(r<2880)return Math.floor(r/60)+" klst "+r%60+" m\xEDn";var e=Math.round(r/1440);return e+(e===1?" dag":" daga")}function j(n){var r=Math.round((st(n)-Date.now())/6e4);return r<60?Math.max(r,0)+" m\xEDn":r<2880?Math.round(r/60)+" klst":Math.round(r/1440)+" dagar"}var E={},_="vogor-birta-drog",T={};try{T=JSON.parse(sessionStorage.getItem(_)||"{}")||{}}catch{}function B(){try{sessionStorage.setItem(_,JSON.stringify(T))}catch{}}var z=[];function D(n){return A("birtingar").then(function(r){if(!r.ok){r.rangtLeyniord||(X("gate"),y("gate-villa").textContent=r.villa||"N\xE1\xF0i ekki \xED g\xF6gnin.");return}E=r,nt(r.verkefni),n===!0?f():(a(),Ct()),X("app")})}var rt=null,it={},pt={PAUSED:"st\xF6\xF0va\xF0 hj\xE1 Meta",IN_PROCESS:"\xED yfirfer\xF0 hj\xE1 Meta",PENDING_REVIEW:"\xED yfirfer\xF0 hj\xE1 Meta",DISAPPROVED:"Meta hafna\xF0i augl\xFDsingunni",WITH_ISSUES:"vandam\xE1l hj\xE1 Meta",ARCHIVED:"\xED geymslu hj\xE1 Meta",DELETED:"eytt hj\xE1 Meta"},mt={"\xCD gangi":"ok",St\u00F6\u00F0va\u00F0:"bid",Villa:"villa",\u00D3v\u00EDst:"villa"};function at(n){return String(Math.round(n||0)).replace(/\B(?=(\d{3})+(?!\d))/g,".")+" kr."}function Et(n){var r=st(n+" 00:00");return r?r.getUTCDate()+". "+Vt[r.getUTCMonth()]:n}function Ct(){return l?A("boostListi").then(function(n){rt=n&&n.ok?n:null,gt()}):Promise.resolve()}function gt(){var n=rt,r=y("boost-hluti");if(r.hidden=!n||!n.leyft&&!n.boost.length,!r.hidden){y("boost-hamark").textContent=at(n.hamark),y("boost-ads").href=n.adsManager;var e={};(E.faerslur||[]).forEach(function(i){e[i.id]=i.heiti}),n.faerslur.forEach(function(i){e[i.id]=i.heiti});var s=y("boost-listi");s.textContent="",n.boost.filter(function(i){return i.stada!=="Villa"||i===n.boost[0]}).forEach(function(i){s.appendChild(xt(i,e))}),s.children.length||s.appendChild(t("li","vbt-tomt","Ekkert boost enn\xFE\xE1.")),K()}}function xt(n,r){var e=n.stada==="\xCD gangi"&&n.endar&&st(n.endar)<Date.now(),s=e?"Loki\xF0":n.stada,i=t("li",s==="\xCD gangi"||s==="St\xF6\xF0va\xF0"?"":"vbt-buid");i.appendChild(t("span","vst-led vst-led--"+(mt[s]||""))),i.appendChild(t("span","vbt-timi",c(n.timi))),i.appendChild(t("span","",n.midill));var o=t("span","vbt-heiti",(r[n.efni]||n.efni)+" \xB7 "+n.hopurHeiti+" \xB7 "+at(n.upphaed)+" / "+n.dagar+(n.dagar===1?" dagur":" dagar")),m=[];s==="St\xF6\xF0va\xF0"?m.push(n.byrjar?"St\xF6\xF0va\xF0":"Tilb\xFAi\xF0, ekki komi\xF0 af sta\xF0"):s==="\xCD gangi"?m.push("\xCD gangi til "+c(n.endar)+(pt[n.meta]?" ("+pt[n.meta]+")":"")):s==="Loki\xF0"?m.push("Loki\xF0 "+c(n.endar)):m.push(s+(n.athugasemd?": "+n.athugasemd:"")),n.eytt!=null&&(n.eytt>0||s!=="St\xF6\xF0va\xF0")&&m.push("eytt "+at(n.eytt)+(n.na?", n\xE1\xF0i til "+n.na:"")+(n.smellir?", "+n.smellir+" smellir \xE1 hlekkinn":"")),n.hver&&n.hver!==E.eg&&m.push(n.hver),o.appendChild(t("small","",m.join(" \xB7 "))),i.appendChild(o);var b=t("span");return rt.leyft&&s==="St\xF6\xF0va\xF0"&&n.ad?b=Y("Setja af sta\xF0","",n,"boostKveikja","Setja boosti\xF0 af sta\xF0? \xDEa\xF0 ey\xF0ir allt a\xF0 "+at(n.upphaed)+" \xE1 "+n.dagar+(n.dagar===1?" degi":" d\xF6gum")+" ("+n.hopurHeiti+") og h\xE6ttir sj\xE1lft."):rt.leyft&&s==="\xCD gangi"&&(b=Y("St\xF6\xF0va","vbt-btn--ljos",n,"boostStodva","")),i.appendChild(b),i}function Y(n,r,e,s,i){var o=t("button","vbt-btn "+r,n);return o.type="button",o.addEventListener("click",function(){i&&!confirm(i)||(o.disabled=!0,A(s,{herferd:e.herferd}).then(function(m){if(!m.ok){o.disabled=!1,alert(m.villa||"T\xF3kst ekki.");return}Ct()}))}),o}function K(){var n=rt,r=y("boost-form");if(r.textContent="",r.hidden=!n.leyft,!n.leyft)return;if(r.appendChild(t("b","","N\xFDtt boost")),!n.faerslur.length){r.appendChild(t("p","vbt-small","Engin f\xE6rsla sem er komin \xFAt hefur fundist \xE1 Facebook e\xF0a Instagram enn\xFE\xE1. T\xF6lurnar eru s\xF3ttar \xE1 6 t\xEDma fresti."));return}var e=n.sjalfgefid||{},s=t("label","","F\xE6rsla"),i=t("select");n.faerslur.forEach(function(et){var ot=t("option","",et.heiti+" ("+Et(et.birta)+")");ot.value=et.id,i.appendChild(ot)}),i.value=n.faerslur.some(function(et){return et.id===it.efni})?it.efni:n.faerslur[0].id,s.appendChild(i),r.appendChild(s);var o=t("div","vbt-tvo"),m=t("label","","Mi\xF0ill"),b=t("select");m.appendChild(b);var I=t("label","","H\xF3pur"),O=t("select");n.hopar.forEach(function(et){var ot=t("option","",et.heiti);ot.value=et.id,O.appendChild(ot)}),O.value=it.hopur||e.hopur||(n.hopar[0]||{}).id,I.appendChild(O),o.appendChild(m),o.appendChild(I),r.appendChild(o);var u=t("div","vbt-tvo"),V=t("label","","Upph\xE6\xF0 (kr.)"),W=t("input");W.type="number",W.min=n.lagmark,W.max=n.hamark,W.step=500,W.value=it.upphaed||e.upphaed||3e3,V.appendChild(W);var $=t("label","","Dagar"),Q=t("input");Q.type="number",Q.min=1,Q.max=n.dagarMest,Q.step=1,Q.value=it.dagar||e.dagar||5,$.appendChild(Q),u.appendChild(V),u.appendChild($),r.appendChild(u);var vt=t("label","","Hlekkurinn \xED hnappnum"),kt=t("input");kt.placeholder="https://",vt.appendChild(kt),r.appendChild(vt);var dt=t("p","vbt-small");r.appendChild(dt);var Ft=t("div","vbt-takkar"),jt=t("button","vbt-btn","B\xFAa til boost");jt.type="submit",Ft.appendChild(jt),r.appendChild(Ft);var Rt=t("p","vbt-msg");r.appendChild(Rt);var Lt=!0,yt=it.midill||e.midill;function Qt(){return n.faerslur.filter(function(et){return et.id===i.value})[0]}function _t(){var et=Qt(),ot=yt;b.textContent="",et.midlar.forEach(function(ct){var ut=t("option","",ct);ut.value=ct,b.appendChild(ut)}),b.value=et.midlar.indexOf(ot)!==-1?ot:et.midlar[0]}function tt(){var et=Qt(),ot=!!n.thurfaHlekk[b.value];vt.hidden=!ot,ot&&Lt&&(kt.value=et.hlekkur||"");var ct=Math.round(Number(W.value))||0,ut=Math.round(Number(Q.value))||0,Tt=n.hopar.filter(function(Wt){return Wt.id===O.value})[0],Xt=b.value==="Instagram"?"Instagram-f\xE6rslan sj\xE1lf ver\xF0ur augl\xFDsingin, me\xF0 \u201EListen now\u201C-hnappi \xE1 hlekkinn.":n.facebook==="faersla"?"Facebook-f\xE6rslan sj\xE1lf er boostu\xF0, eins og h\xFAn er.":"N\xFD Facebook-augl\xFDsing \xFAr mynd og texta f\xE6rslunnar, me\xF0 \u201EListen now\u201C-hnappi \xE1 hlekkinn.";dt.textContent="Allt a\xF0 "+at(ct)+" \xE1 "+ut+(ut===1?" degi":" d\xF6gum")+(ut?" (um "+at(ct/ut)+" \xE1 dag)":"")+(Tt?", "+Tt.heiti:"")+". "+Xt+" B\xFAi\xF0 til st\xF6\xF0va\xF0; \xFE\xFA setur \xFEa\xF0 af sta\xF0 \xED listanum.",it={efni:i.value,midill:b.value,hopur:O.value,upphaed:W.value,dagar:Q.value}}i.addEventListener("change",function(){Lt=!0,_t(),tt()}),b.addEventListener("change",function(){yt=b.value}),[b,O,W,Q].forEach(function(et){et.addEventListener("input",tt),et.addEventListener("change",tt)}),kt.addEventListener("input",function(){Lt=!1}),_t(),tt(),r.onsubmit=function(et){et.preventDefault(),Rt.textContent="",jt.disabled=!0,A("boostBua",{efni:i.value,midill:b.value,hopur:O.value,upphaed:Number(W.value),dagar:Number(Q.value),hlekkur:n.thurfaHlekk[b.value]?kt.value.trim():""}).then(function(ot){if(jt.disabled=!1,!ot.ok){Rt.textContent=ot.villa||"T\xF3kst ekki.";return}Ct().then(function(){var ct=y("boost-form").querySelector(".vbt-msg");ct&&(ct.textContent="Boosti\xF0 er tilb\xFAi\xF0 og st\xF6\xF0va\xF0. Settu \xFEa\xF0 af sta\xF0 \xED listanum h\xE9r fyrir ofan.",ct.classList.add("vbt-msg--ok"))})})}}function a(){z=[],f();var n=y("faerslur");n.textContent="",E.faerslur.slice().sort(function(r,e){return r.birta.localeCompare(e.birta)}).forEach(function(r){n.appendChild(k(r))})}function f(){var n={};E.faerslur.forEach(function(o){n[o.id]=o.heiti});var r=E.birtingar.filter(function(o){return N.indexOf(o.stada)!==-1}).sort(function(o,m){return o.timi.localeCompare(m.timi)}),e=E.birtingar.filter(function(o){return N.indexOf(o.stada)===-1&&o.stada!=="H\xE6tt vi\xF0"}).sort(function(o,m){return m.timi.localeCompare(o.timi)}).slice(0,15),s=y("rod");s.textContent="",r.concat(e).forEach(function(o){var m=t("li",N.indexOf(o.stada)===-1?"vbt-buid":"");m.appendChild(t("span","vst-led vst-led--"+(L[o.stada]||""))),m.appendChild(t("span","vbt-timi",c(o.timi))),m.appendChild(t("span","",o.midill));var b=t("span","vbt-heiti",(o.prufa?"Yfirfer\xF0: ":"")+(n[o.efni]||o.efni)),I=t("small");if(o.stada==="Birt"&&o.nidurstada){var O=t("a","","Birt, opna f\xE6rsluna");O.href=o.nidurstada,O.target="_blank",O.rel="noopener",I.appendChild(O)}else I.textContent=(o.stada==="T\xEDmasett"?"Fer \xFAt eftir "+h(o.timi):R(o)+(o.nidurstada?": "+o.nidurstada:""))+(o.hver&&o.hver!==E.eg?" \xB7 "+o.hver:"");b.appendChild(I),m.appendChild(b),N.indexOf(o.stada)!==-1?m.appendChild(S(o)):m.appendChild(t("span")),s.appendChild(m)}),s.children.length||s.appendChild(t("li","vbt-tomt","Ekkert \xED bi\xF0r\xF6\xF0 enn\xFE\xE1."));var i=r.filter(function(o){return!o.prufa})[0];y("naesta").textContent=i?j(i.timi):"--",y("naesta-texti").textContent=i?"\xED n\xE6stu birtingu":"ekkert \xED bi\xF0r\xF6\xF0",y("sott").textContent=E.nu+(E.eg?", innskr\xE1\xF0(ur): "+E.eg:""),z.forEach(function(o){o()})}function S(n){var r=t("button","vbt-btn vbt-btn--ljos","H\xE6tta vi\xF0");return r.type="button",r.addEventListener("click",function(){r.disabled=!0,A("birtingHaetta",{id:n.id}).then(function(e){e.ok?(E.birtingar=e.birtingar,f()):(r.disabled=!1,alert(e.villa))})}),r}function k(n){var r=T[n.id]||(T[n.id]={}),e=n.stada==="P\xF3sta\xF0",s=t("article","vbt-kort"+(e?" vbt-kort--postad":"")),i=t("div","vbt-kort-haus");i.appendChild(t("b","",n.heiti));var o=st(n.birta+" 00:00");i.appendChild(t("span","vbt-merki",o.getUTCDate()+". "+Vt[o.getUTCMonth()]+" \xB7 "+n.stada)),s.appendChild(i);var m=t("div","vbt-forsk"),b=t("div","vbt-skipta"),I=Z.indexOf("Instagram")!==-1?"Instagram":"Facebook";["Instagram","Facebook","Story"].filter(function(v){return v!=="Instagram"||Z.indexOf("Instagram")!==-1}).forEach(function(v){var M=t("button","",v);M.type="button",M.addEventListener("click",function(){I=v,wt()}),b.appendChild(M)}),m.appendChild(b);var O=t("div");m.appendChild(O),s.appendChild(m);var u=t("form","vbt-stjorn"),V=t("div","vbt-midlar"),W={};Z.forEach(function(v){var M=t("label"),J=t("input");J.type="checkbox",J.checked=r[v]!==void 0?r[v]:!/ Story$/.test(v),W[v]=J,M.appendChild(J),M.appendChild(document.createTextNode(v)),V.appendChild(M),J.addEventListener("change",function(){r[v]=J.checked,wt()})}),u.appendChild(V);var $=t("label","","Texti"),Q=t("select");[["en","English"],["is","\xCDslenska"],["baedi","\xCDslenska og enska"]].forEach(function(v){var M=t("option","",v[1]);M.value=v[0],Q.appendChild(M)}),Q.value=q.length===1?q[0]:r.mal||St(d)||"en",$.hidden=q.length===1,$.appendChild(Q),u.appendChild($);var vt=t("label","","Textinn sem fer \xFAt "),kt=t("span","vbt-teljari");vt.appendChild(kt);var dt=t("textarea");vt.appendChild(dt),u.appendChild(vt);function Ft(){dt.value=Q.value==="is"?n.is:Q.value==="en"?n.en:[n.is,n.en].filter(Boolean).join(`

`),r.texti=dt.value,wt()}Q.addEventListener("change",function(){r.mal=Q.value,ft(d,Q.value),Ft()}),dt.addEventListener("input",function(){r.texti=dt.value,wt()});var jt=t("div","vbt-hopur","Collab \xE1 Instagram ");jt.appendChild(t("span","vbt-teljari","mest 3"));var Rt=t("div","vbt-midlar"),Lt={};P.forEach(function(v){var M=t("label"),J=t("input");J.type="checkbox",Lt[v.ig]=J,M.title="@"+v.ig,M.appendChild(J),M.appendChild(document.createTextNode(v.nafn)),Rt.appendChild(M),J.addEventListener("change",function(){var ht=Ut().filter(function(U){return U!==v.ig});J.checked&&ht.push(v.ig),yt.value=ht.join(", "),r.collab=yt.value,wt()})}),jt.appendChild(Rt);var yt=t("input");yt.value=r.collab!=null?r.collab:P.filter(function(v){return v.inn}).map(function(v){return v.ig}).join(", "),yt.placeholder="e\xF0a sl\xE1 inn n\xF6fn, a\xF0skilin me\xF0 kommu",yt.setAttribute("aria-label","Collab \xE1 Instagram"),jt.appendChild(yt),u.appendChild(jt),yt.addEventListener("input",function(){r.collab=yt.value,wt()});function Qt(){var v=Ut();Object.keys(Lt).forEach(function(M){Lt[M].checked=v.indexOf(M)!==-1,Lt[M].disabled=!Lt[M].checked&&v.length>=3})}var _t=t("label","","Mynd e\xF0a myndband"),tt=t("input");tt.value=r.mynd!=null?r.mynd:n.slod||"",tt.placeholder="Dropbox-hlekkur \xE1 .jpg e\xF0a .mp4",_t.appendChild(tt),u.appendChild(_t),tt.addEventListener("input",function(){r.mynd=tt.value}),tt.addEventListener("change",wt);var et=t("div","vbt-takkar vbt-dbx-takkar"),ot=t("button","vbt-btn vbt-btn--ljos","Velja \xFAr Dropbox");ot.type="button";var ct=t("button","vbt-btn vbt-btn--ljos","Hla\xF0a upp");ct.type="button";var ut=t("input");ut.type="file",ut.accept=".jpg,.jpeg,.png,.mp4,image/jpeg,image/png,video/mp4",ut.hidden=!0;var Tt=t("span","vbt-small");et.append(ot,ct,ut,Tt),u.appendChild(et);function Xt(v){v&&(tt.value=v,r.mynd=v,B(),wt())}function Wt(v){Tt.textContent="Dropbox: "+v.message}ot.addEventListener("click",function(){Tt.textContent="",H.velja().then(Xt,Wt)}),ct.addEventListener("click",function(){ut.click()}),ut.addEventListener("change",function(){var v=ut.files[0];ut.value="",v&&(ct.disabled=ot.disabled=!0,H.hlada(v,function(M){Tt.textContent=M}).then(function(M){Tt.textContent=M?v.name+" er komin \xE1 Dropbox":"",Xt(M)},Wt).then(function(){ct.disabled=ot.disabled=!1}))});var de=t("div","vbt-tvo"),xe=t("label","","Dagur"),At=t("input");At.type="date",At.value=r.dagur||n.birta,At.addEventListener("change",function(){r.dagur=At.value,wt()}),xe.appendChild(At);var we=t("label","","Klukkan"),$t=t("span","vbt-klukka"),te=String(r.klukka||"12:00").split(":"),ee=t("select"),ae=t("select");function Ce(v){return(v<10?"0":"")+v}function je(v,M,J){M.forEach(function(ht){var U=t("option","",ht);U.value=ht,v.appendChild(U)}),v.value=J}for(var ne=[],pe=0;pe<60;pe+=5)ne.push(Ce(pe));ne.indexOf(te[1])===-1&&ne.push(te[1]),je(ee,Array.apply(null,Array(24)).map(function(v,M){return Ce(M)}),te[0]),je(ae,ne.sort(),te[1]);var Kt={get value(){return ee.value+":"+ae.value}};[ee,ae].forEach(function(v){v.addEventListener("change",function(){r.klukka=Kt.value,wt()})}),$t.appendChild(ee),$t.appendChild(t("span","",":")),$t.appendChild(ae),we.appendChild($t),de.appendChild(xe),de.appendChild(we),u.appendChild(de);var Se=t("p","vbt-adv");u.appendChild(Se);var Ee=t("div","vbt-takkar"),Gt=t("button","vbt-btn","Senda inn");Gt.type="submit",Ee.appendChild(Gt),u.appendChild(Ee);var Jt=t("div","vbt-yfirferd"),ue=t("ul","vbt-fyrri"),Le=t("p","vbt-small"),Nt=t("button","vbt-btn vbt-btn--stadfesta","Sta\xF0festa");Nt.type="button",Jt.appendChild(ue),Jt.appendChild(Le),Jt.appendChild(Nt),u.appendChild(Jt);var Bt=t("p","vbt-msg"+(r.skilabod?" vbt-msg--ok":""),r.skilabod||"");r.skilabod="",u.appendChild(Bt);var Ae=E.birtingar.filter(function(v){return v.efni===n.id&&!v.prufa&&v.stada!=="H\xE6tt vi\xF0"});if(Ae.length){var Te=t("ul","vbt-fyrri");Ae.forEach(function(v){var M=t("li");M.appendChild(t("span","vst-led vst-led--"+(L[v.stada]||""))),M.appendChild(document.createTextNode(v.midill+": "+v.stada+(v.stada==="T\xEDmasett"?" "+c(v.timi):"")+(v.hver?" \xB7 "+v.hver:""))),Te.appendChild(M)}),u.appendChild(Te)}var ca=E.meta?E.meta.faerslur.filter(function(v){return v.efni===n.id}):[];ca.forEach(function(v){u.appendChild(t("p","vbt-teljari",v.midill+": "+(v.na!=null?"n\xE1 "+v.na+", ":"")+(v.ahorf!=null?"\xE1horf "+v.ahorf+", ":"")+v.vidbrogd+" vi\xF0br\xF6g\xF0"))}),s.appendChild(u);function Mt(v){return!!(W[v]&&W[v].checked)}function fe(){return Z.filter(function(v){return W[v].checked})}function wt(){Array.prototype.forEach.call(b.children,function(ze){ze.setAttribute("aria-pressed",String(ze.textContent===I))});var v=Ue(tt.value),M=Mt("Instagram");kt.textContent=dt.value.length+(M?" / 2200":"")+" stafir"+(M?", "+(dt.value.match(/#[^\s#]+/g)||[]).length+" / 30 myllumerki":""),kt.classList.toggle("vbt-of",M&&dt.value.length>2200);var J=[];fe().length||J.push("Veldu a\xF0 minnsta kosti einn mi\xF0il."),M&&!tt.value&&J.push("Instagram \xFEarf mynd e\xF0a myndband."),tt.value&&!v.t&&J.push("Sl\xF3\xF0in \xFEarf a\xF0 enda \xE1 .jpg, .png e\xF0a .mp4 (Dropbox-hlekkur \xE1 skr\xE1na sj\xE1lfa, ekki m\xF6ppu)."),M&&v.t==="mynd"&&!/^jpe?g$/.test(v.e)&&J.push("Instagram tekur bara JPG-myndir."),M&&/instagram\.com|ffm\.to|https?:\/\//.test(dt.value)&&J.push("Hlekkir virka ekki \xED texta \xE1 Instagram; skrifa\xF0u \u201Ehlekkur \xED bio\u201C."),jt.hidden=!M,Qt(),M&&Ut().length>3&&J.push("Instagram leyfir mest 3 \xED collab.");var ht=Mt("Instagram Story")||Mt("Facebook Story");if(ht&&!tt.value&&J.push("Story \xFEarf mynd e\xF0a myndband."),Mt("Instagram Story")&&v.t==="mynd"&&!/^jpe?g$/.test(v.e)&&J.push("Instagram Story tekur bara JPG-myndir."),ht&&J.push("Textinn fer ekki me\xF0 \xED Story; hann \xFEarf a\xF0 vera \xED myndinni sj\xE1lfri (9:16)."),Se.textContent=J.join(" "),B(),Pe(),O.textContent="",I==="Story"){O.appendChild(ma(v));return}var U=I==="Facebook",bt=t("div","vbt-sima"+(U?" vbt-sima--fb":"")),qt=t("div","vbt-sima-haus");qt.appendChild(t("i"));var He=!U&&M?Ut():[],Ie=t("span","",U?G:F+(He.length?" og "+He.join(", "):""));U&&Ie.appendChild(t("small","",c(At.value+" "+(Kt.value||"12:00")))),qt.appendChild(Ie),bt.appendChild(qt);var Yt=t("div","vbt-sima-texti"),Ne=U?dt.value:dt.value.split(`
`)[0].slice(0,125);U||Yt.appendChild(t("b","",F)),Yt.appendChild(document.createTextNode(Ne)),!U&&dt.value.length>Ne.length&&Yt.appendChild(t("span","vbt-meira","\u2026 meira")),U&&bt.appendChild(Yt);var re=t("div","vbt-sima-mynd");if(v.t==="mynd"){var ve=t("img");ve.src=Ot(tt.value),ve.alt="",re.appendChild(ve)}else if(v.t==="myndband"){var Zt=t("video");Zt.src=Ot(tt.value),Zt.muted=!0,Zt.controls=!0,Zt.preload="metadata",re.appendChild(Zt)}else re.textContent=tt.value?"Sl\xF3\xF0 sem er hvorki mynd n\xE9 myndband":"Engin mynd";(tt.value||!U)&&bt.appendChild(re),U||(bt.appendChild(t("div","vbt-sima-takkar","\u2661 \u25EF \u27A4")),bt.appendChild(Yt)),O.appendChild(bt)}function ma(v){var M=t("div","vbt-sima vbt-sima--story"),J=t("div","vbt-sima-mynd");if(v.t==="mynd"){var ht=t("img");ht.src=Ot(tt.value),ht.alt="",J.appendChild(ht)}else if(v.t==="myndband"){var U=t("video");U.src=Ot(tt.value),U.muted=!0,U.controls=!0,U.preload="metadata",J.appendChild(U)}else J.textContent="Engin mynd";M.appendChild(J);var bt=t("div","vbt-sima-haus");return bt.appendChild(t("i")),bt.appendChild(t("span","",Mt("Instagram Story")||!Mt("Facebook Story")?F:G)),M.appendChild(bt),M}function Ut(){return yt.value.split(/[\s,;]+/).map(function(v){return v.replace(/^@/,"").trim().toLowerCase()}).filter(Boolean)}function Me(){return JSON.stringify([fe(),dt.value,tt.value.trim(),Mt("Instagram")?Ut():[]])}function Pe(){var v=r.hopur?E.birtingar.filter(function(U){return U.id.indexOf(r.hopur+"-")===0}):[];if(Jt.hidden=!v.length,Gt.textContent=v.length?"Senda inn aftur":"Senda inn",!!v.length){ue.textContent="",v.forEach(function(U){var bt=t("li");bt.appendChild(t("span","vst-led vst-led--"+(L[U.stada]||"")));var qt=U.stada!=="Prufa"&&U.stada!=="B\xED\xF0ur Instagram";bt.appendChild(document.createTextNode(U.midill+": "+R(U)+(qt&&U.nidurstada?" ("+U.nidurstada+")":""))),ue.appendChild(bt)});var M=Me()!==r.snid,J=v.every(function(U){return U.stada==="Prufa \xED lagi"}),ht=v.some(function(U){return["Villa","\xD3v\xEDst","\xDAtrunni\xF0","H\xE6tt vi\xF0"].indexOf(U.stada)!==-1});Nt.hidden=!J||M,Nt.textContent="Sta\xF0festa og t\xEDmasetja "+c(At.value+" "+(Kt.value||"12:00")),Le.textContent=M?"\xDE\xFA breyttir f\xE6rslunni eftir a\xF0 h\xFAn var send inn. Sendu hana inn aftur svo breytingin ver\xF0i yfirfarin.":ht?"Yfirfer\xF0in st\xF3\xF0st ekki. Laga\xF0u \xFEa\xF0 sem er a\xF0 og sendu inn aftur.":J?"Allt \xED lagi. Sta\xF0festu til a\xF0 t\xEDmasetja; \xFEa\xF0 m\xE1 h\xE6tta vi\xF0 \xED bi\xF0r\xF6\xF0inni \xFEanga\xF0 til.":(v.some(function(U){return/^Instagram/.test(U.midill)})?v.some(function(U){return/^Facebook/.test(U.midill)})?"Facebook og Instagram eru":"Instagram er":"Facebook er")+" a\xF0 yfirfara. \xDEa\xF0 tekur allt a\xF0 5 m\xEDn\xFAtur, myndband stundum lengur. S\xED\xF0an uppf\xE6rist sj\xE1lf."}}return z.push(Pe),u.addEventListener("submit",function(v){v.preventDefault(),Bt.textContent="",Bt.classList.remove("vbt-msg--ok"),Gt.disabled=!0,A("birtingVista",{efni:n.id,midlar:fe(),timi:At.value+" "+Kt.value,texti:dt.value,mynd:tt.value.trim(),prufa:!0,collab:Mt("Instagram")?Ut().join(","):""}).then(function(M){if(Gt.disabled=!1,!M.ok){Bt.textContent=M.villa||"T\xF3kst ekki.";return}r.hopur=M.hopur,r.snid=Me(),B(),E.birtingar=M.birtingar,f()})}),Nt.addEventListener("click",function(){Bt.textContent="",Nt.disabled=!0,A("birtingStadfesta",{hopur:r.hopur,timi:At.value+" "+Kt.value}).then(function(v){if(Nt.disabled=!1,!v.ok){Bt.textContent=v.villa||"T\xF3kst ekki.";return}r.hopur=null,r.skilabod="T\xEDmasett. F\xE6rslan s\xE9st \xED bi\xF0r\xF6\xF0inni efst og m\xE1 h\xE6tta vi\xF0 \xFEar.",B(),E.birtingar=v.birtingar,a()})}),r.texti!=null?(dt.value=r.texti,wt()):Ft(),s}y("gate").addEventListener("submit",function(n){n.preventDefault(),w=y("lykill").value.trim(),ft(g,w),y("gate-villa").textContent="",X("hledur"),D()}),y("uppfaera").addEventListener("click",function(){D()}),y("utskra").addEventListener("click",function(){w="",ft(g,""),X("gate")});var C=0;setInterval(function(){if(!(!w||y("app").hidden||document.hidden)){C++;var n=E.birtingar&&E.birtingar.some(function(r){return r.prufa&&(r.stada==="Prufa"||r.stada==="B\xED\xF0ur Instagram")});(n||C%3===0)&&D(!0)}},2e4),w?(X("hledur"),D()):X("gate")}var We=`<div class="vp" id="vp-admin">
  <form class="vp-card" id="vp-gate" hidden>
    <label>Leynior\xF0
      <input type="password" id="vp-key" autocomplete="current-password" required>
    </label>
    <button type="submit">Opna</button>
  </form>

  <div id="vp-app" hidden>
    <!-- P\xF3star me\xF0 dagsetningu \xED \u201EN\xE6st\u201C, elsti dagurinn fyrst -->
    <div class="vp-card" id="vp-naest-kort" hidden>
      <strong>N\xE6st \xE1 dagskr\xE1</strong>
      <div class="vp-scroll">
        <table id="vp-naest">
          <thead><tr><th>Hven\xE6r</th><th>Mi\xF0ill</th><th>N\xE6sta skref</th><th>Sta\xF0a</th></tr></thead>
          <tbody></tbody>
        </table>
      </div>
    </div>

    <!-- P\xF3star: markh\xF3purinn og pitch-p\xF3starnir, \xFAr P\xF3star-flipanum \xED Sheet-inu -->
    <div class="vp-card">
      <div class="vp-row vp-between">
        <strong id="vp-postar-samtals">S\xE6ki p\xF3sta...</strong>
        <button type="button" id="vp-post-nyr">N\xFDr vi\xF0takandi</button>
      </div>
      <div class="vp-scroll">
        <table id="vp-postar">
          <thead>
            <tr>
              <th>Mi\xF0ill</th><th>Sta\xF0a</th><th>Hver</th><th>Lei\xF0</th><th>Sent</th>
              <th>Opna\xF0</th><th>Hlusta\xF0</th><th>S\xF3tt</th><th>N\xE6st</th>
            </tr>
          </thead>
          <tbody></tbody>
        </table>
      </div>
      <small>Smelltu \xE1 l\xEDnu til a\xF0 opna p\xF3stinn.</small>
    </div>

    <form class="vp-card" id="vp-post" hidden>
      <div class="vp-row vp-between">
        <strong id="vp-post-titill"></strong>
        <button type="button" id="vp-p-loka">Loka</button>
      </div>
      <div class="vp-row">
        <label>Mi\xF0ill
          <input type="text" id="vp-p-midill" required>
        </label>
        <label>Tengili\xF0ur
          <input type="text" id="vp-p-tengilidur">
        </label>
        <label>Netfang e\xF0a sl\xF3\xF0
          <input type="text" id="vp-p-netfang">
        </label>
        <label>Flokkur
          <select id="vp-p-flokkur"></select>
        </label>
      </div>
      <div class="vp-row">
        <label>Lei\xF0
          <select id="vp-p-leid">
            <option>P\xF3stur</option>
            <option>Facebook</option>
            <option>Ey\xF0ubla\xF0</option>
            <option>Anna\xF0</option>
          </select>
        </label>
        <label>Senda fr\xE1
          <select id="vp-p-fra">
            <option value="">\u2013</option>
            <option>vogorrecords@vogorrecords.com</option>
            <option>shakon@shakon.com</option>
            <option>Eigi\xF0 netfang</option>
          </select>
        </label>
        <label>Hver sendir
          <select id="vp-p-hver"></select>
        </label>
        <label>M\xE1l
          <select id="vp-p-mal">
            <option value="en">English</option>
            <option value="is">\xCDslenska</option>
          </select>
        </label>
        <label>Sta\xF0a
          <select id="vp-p-stada"></select>
        </label>
      </div>
      <label>Efni
        <input type="text" id="vp-p-efni">
      </label>
      <label>Meginm\xE1l
        <textarea id="vp-p-meginmal" rows="18"></textarea>
      </label>
      <small>[BLOKK] og [PRESSUHLEKKUR] v\xEDkja fyrir hlekkjum vi\xF0takandans um lei\xF0 og hann f\xE6r k\xF3\xF0a. \xDEa\xF0 sem stendur h\xE9r er \xFEa\xF0 sem fer \xFAt.</small>
      <label>N\xF3tur
        <textarea id="vp-p-notur" rows="2"></textarea>
      </label>
      <div class="vp-row">
        <label>N\xE6st, dagur
          <input type="date" id="vp-p-naest">
        </label>
        <label>N\xE6sta skref
          <input type="text" id="vp-p-skref" placeholder="Senda eftirfylgni">
        </label>
        <label>K\xF3\xF0i innleystur \xE1 Bandcamp
          <input type="date" id="vp-p-bandcamp">
        </label>
      </div>
      <div class="vp-row">
        <button type="submit" id="vp-p-vista">Vista</button>
        <button type="button" id="vp-p-gefa">Gefa k\xF3\xF0a</button>
        <button type="button" id="vp-p-opna">Opna \xED p\xF3stforriti</button>
        <button type="button" id="vp-p-eml">S\xE6kja sem dr\xF6g (.eml)</button>
        <button type="button" id="vp-p-afrita-efni">Afrita efni</button>
        <button type="button" id="vp-p-afrita-meginmal">Afrita meginm\xE1l</button>
        <button type="button" id="vp-p-sent">Merkja sent</button>
        <a id="vp-p-forskodun" target="_blank" rel="noopener">Forsko\xF0a s\xED\xF0una</a>
      </div>
      <span class="vp-status" id="vp-p-status" role="status"></span>
    </form>

    <div class="vp-card">
      <strong>\xC1rangur: spilanir, d\xF3mar og umfj\xF6llun</strong>
      <form id="vp-arangur">
        <div class="vp-row">
          <label>Dagur
            <input type="date" id="vp-a-dags" required>
          </label>
          <label>Mi\xF0ill
            <input type="text" id="vp-a-midill" required>
          </label>
          <label>Tegund
            <select id="vp-a-tegund"></select>
          </label>
        </div>
        <div class="vp-row">
          <label>L\xFDsing
            <input type="text" id="vp-a-lysing" placeholder="Spila\xF0i Dj\xE1knann">
          </label>
          <label>Sl\xF3\xF0 (valfrj\xE1lst)
            <input type="url" id="vp-a-slod" placeholder="https://">
          </label>
        </div>
        <button type="submit" id="vp-a-vista">Skr\xE1</button>
        <span class="vp-status" id="vp-a-status" role="status"></span>
      </form>
      <div class="vp-scroll">
        <table id="vp-arangur-tafla">
          <thead><tr><th>Dagur</th><th>Mi\xF0ill</th><th>Tegund</th><th>L\xFDsing</th></tr></thead>
          <tbody></tbody>
        </table>
      </div>
      <small>Bandi\xF0 s\xE9r \xFEennan lista \xE1 yfirlitinu. L\xEDnur eru laga\xF0ar \xED flipanum \xC1rangur \xED Sheet-inu.</small>
    </div>

    <!-- Eldri lei\xF0in: k\xF3\xF0i \xE1n p\xF3sts. P\xF3star f\xE1 k\xF3\xF0a \xED ritlinum h\xE9r fyrir ofan -->
    <details class="vp-card">
      <summary>Gefa k\xF3\xF0a \xE1n p\xF3sts</summary>
      <form id="vp-gefa">
        <div class="vp-row">
          <label>Vi\xF0takandi
            <input type="text" id="vp-nafn" placeholder="A Closer Listen" required>
          </label>
          <label>Netfang (valfrj\xE1lst)
            <input type="email" id="vp-netfang" placeholder="info@acloserlisten.com">
          </label>
          <label>M\xE1l
            <select id="vp-mal">
              <option value="en">English</option>
              <option value="is">\xCDslenska</option>
            </select>
          </label>
        </div>
        <button type="submit" id="vp-gefa-btn">Gefa k\xF3\xF0a</button>
        <span class="vp-status" id="vp-status" role="status"></span>
      </form>
    </details>

    <div class="vp-card" id="vp-nidurstada" hidden>
      <strong id="vp-titill"></strong>
      <textarea id="vp-blokk" rows="9" readonly></textarea>
      <div class="vp-row">
        <button type="button" id="vp-afrita-blokk">Afrita blokk</button>
        <button type="button" id="vp-afrita-hlekk">Afrita pressuhlekk</button>
        <a id="vp-forskodun" target="_blank" rel="noopener">Forsko\xF0a s\xED\xF0una</a>
      </div>
    </div>

    <div class="vp-card">
      <div class="vp-row vp-between">
        <strong id="vp-samtals">S\xE6ki st\xF6\xF0u...</strong>
        <button type="button" id="vp-uppfaera">Uppf\xE6ra</button>
      </div>
      <div class="vp-scroll">
        <table id="vp-tafla">
          <thead>
            <tr>
              <th>Vi\xF0takandi</th><th>K\xF3\xF0i</th><th>\xDAthluta\xF0</th><th>Opna\xF0 s\xED\xF0ast</th>
              <th>Opnanir</th><th>Hlusta</th><th>S\xE6kja</th>
            </tr>
          </thead>
          <tbody></tbody>
        </table>
      </div>
      <small>Smelltu \xE1 l\xEDnu til a\xF0 sj\xE1 blokkina aftur. \u201ES\xE6kja\u201C er smellur \xE1 ni\xF0urhalshnappinn \xE1 pressus\xED\xF0unni.</small>
    </div>

    <details class="vp-card">
      <summary>Flytja inn k\xF3\xF0a fr\xE1 Bandcamp</summary>
      <p>L\xEDmdu innihald export-skr\xE1rinnar (CSV) h\xE9r. K\xF3\xF0ar sem eru \xFEegar til eru ekki tv\xEDteknir.</p>
      <textarea id="vp-innflutningur" rows="6"></textarea>
      <button type="button" id="vp-flytja-btn">Flytja inn</button>
    </details>
  </div>
</div>
`;function $e(p){p.innerHTML=We;var l="vogor-promo-key",g={en:{pressa:`Your personal promo page (stream, download, press kit):
{pressa}

Direct links:
`,beint:`Listen (private stream): {stream}
Download: {download} (MP3, FLAC or WAV)`},is:{pressa:`\xDE\xEDn pers\xF3nulega promo-s\xED\xF0a (streymi, ni\xF0urhal, pressuefni):
{pressa}

Beinir hlekkir:
`,beint:`Hlusta (loka\xF0 streymi): {stream}
S\xE6kja: {download} (MP3, FLAC e\xF0a WAV)`}};function d(e){return document.getElementById(e)}var L={},N=null,x=St(l);function R(e,s){return Pt(Object.assign({action:e,key:x},s||{})).then(function(i){if(i.rangtLeyniord&&(x="",ft(l,""),Z(!1)),!i.ok)throw new Error(i.villa||"\xD3\xFEekkt villa");return i})}function Z(e){d("vp-gate").hidden=e,d("vp-app").hidden=!e}function G(e){return{pressa:L.press_page?L.press_page+"?k="+e:"",stream:L.private_stream||"",download:L.redeem?L.redeem+"?code="+e:""}}function F(e,s){return e.replace(/\{(\w+)\}/g,function(i,o){return s[o]})}function q(e,s){N=e;var i=G(e.kodi),o=g[d("vp-mal").value];d("vp-titill").textContent=e.vidtakandi+": "+e.kodi+(s?" ("+s+")":""),d("vp-blokk").value=(i.pressa?F(o.pressa,i):"")+F(o.beint,i),d("vp-afrita-hlekk").hidden=!i.pressa,d("vp-forskodun").hidden=!i.pressa,i.pressa&&(d("vp-forskodun").href=i.pressa+"&preview=1"),d("vp-nidurstada").hidden=!1}function P(e,s){var i=document.createElement("td");i.textContent=s||"-",e.appendChild(i)}function nt(e){L=e.stillingar||{},d("vp-samtals").textContent=e.linur.length+" \xFAthluta\xF0, "+e.lausir+" lausir af "+e.alls;var s=d("vp-tafla").tBodies[0];s.textContent="",e.linur.forEach(function(i){var o=document.createElement("tr");P(o,i.vidtakandi),P(o,i.kodi),P(o,i.uthlutad),P(o,i.opnadSidast),P(o,i.opnanir?String(i.opnanir):""),P(o,i.hlusta),P(o,i.saekja),o.addEventListener("click",function(){q(i)}),s.appendChild(o)})}function y(){return R("stada").then(nt).catch(function(e){d("vp-samtals").textContent="Villa: "+e.message})}var H=["midill","tengilidur","netfang","flokkur","leid","fra","hver","mal","stada","efni","meginmal","notur","naest","skref","bandcamp"],w={leid:"P\xF3stur",mal:"en",stada:"Dr\xF6g"},A={Sent:"sent",Svara\u00F0:"svarad",Skoppa\u00F0i:"skoppadi",Sleppt:"sleppt"},X=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,st=/\[(BLOKK|PRESSUHLEKKUR)\]/,c=null;function h(e){return d("vp-p-"+e)}function j(e){d("vp-p-status").textContent=e||""}function E(e){return e?e.slice(0,10):""}function _(e,s){e.options.length||s.forEach(function(i){var o=document.createElement("option");o.value=i,o.textContent=i||"\u2013",e.appendChild(o)})}function T(e,s){var i=Array.prototype.some.call(e.options,function(m){return m.value===s});if(!i){var o=document.createElement("option");o.value=s,o.textContent=s,e.appendChild(o)}e.value=s}function B(e){L=e.stillingar||L,_(h("stada"),e.stodur),_(h("hver"),[""].concat(e.band)),_(h("flokkur"),[""].concat(e.flokkar||[]));var s={};e.postar.forEach(function(b){s[b.stada]=(s[b.stada]||0)+1});var i=e.stodur.filter(function(b){return s[b]}).map(function(b){return s[b]+" "+b.toLowerCase()});d("vp-postar-samtals").textContent=e.postar.length?e.postar.length+" vi\xF0takendur: "+i.join(", "):"Enginn vi\xF0takandi skr\xE1\xF0ur enn";var o=d("vp-postar").tBodies[0];o.textContent="";var m=null;e.postar.forEach(function(b){if((b.flokkur||"")!==m){m=b.flokkur||"";var I=document.createElement("tr");I.className="vp-flokkur";var O=document.createElement("th");O.colSpan=9,O.textContent=m||"\xD3flokka\xF0",I.appendChild(O),o.appendChild(I)}var u=document.createElement("tr");A[b.stada]&&(u.className="vp-st-"+A[b.stada]),P(u,b.midill),P(u,b.stada),P(u,b.hver),P(u,b.leid),P(u,b.sent),P(u,b.opnad?E(b.opnad)+(b.opnanir>1?" ("+b.opnanir+"\xD7)":""):""),P(u,E(b.hlusta)),P(u,E(b.saekja)||b.bandcamp),P(u,b.naest),u.addEventListener("click",function(){Y(b)}),o.appendChild(u)}),D(e.postar),rt(e)}function z(){var e=new Date;return e.getFullYear()+"-"+("0"+(e.getMonth()+1)).slice(-2)+"-"+("0"+e.getDate()).slice(-2)}function D(e){var s=z(),i=e.filter(function(m){return m.naest&&m.stada!=="Sleppt"}).sort(function(m,b){return m.naest<b.naest?-1:m.naest>b.naest?1:0}),o=d("vp-naest").tBodies[0];o.textContent="",i.forEach(function(m){var b=document.createElement("tr");m.naest<s&&(b.className="vp-st-skoppadi"),P(b,m.naest+(m.naest<s?", li\xF0i\xF0":m.naest===s?", \xED dag":"")),P(b,m.midill),P(b,m.skref),P(b,m.stada),b.addEventListener("click",function(){Y(m)}),o.appendChild(b)}),d("vp-naest-kort").hidden=!i.length}function rt(e){e.tegundir&&_(d("vp-a-tegund"),e.tegundir);var s=d("vp-arangur-tafla").tBodies[0];s.textContent="",(e.arangur||[]).forEach(function(i){var o=document.createElement("tr");P(o,i.dags),P(o,i.midill),P(o,i.tegund),P(o,i.lysing),i.slod&&o.addEventListener("click",function(){window.open(i.slod,"_blank","noopener")}),s.appendChild(o)})}function it(){return R("postar").then(B).catch(function(e){d("vp-postar-samtals").textContent="Villa: "+e.message})}function pt(){var e=c||{};d("vp-post-titill").textContent=e.id?e.midill+(e.kodi?" \xB7 k\xF3\xF0i "+e.kodi:" \xB7 enginn k\xF3\xF0i"):"N\xFDr vi\xF0takandi",d("vp-p-gefa").hidden=!!e.kodi;var s=e.kodi?G(e.kodi).pressa:"";d("vp-p-forskodun").hidden=!s,s&&(d("vp-p-forskodun").href=s+"&preview=1");var i=h("leid").value==="P\xF3stur";d("vp-p-opna").textContent=i?"Opna \xED p\xF3stforriti":"Afrita og opna sl\xF3\xF0",d("vp-p-eml").hidden=!i}function mt(e){for(var s="",i=0;i<e.length;i++)s+=String.fromCharCode(e[i]);return btoa(s)}function at(e,s){if(/^[\x20-\x7e]*$/.test(s))return e+": "+s;var i=new TextEncoder,o=[],m=[];return Array.from(s).forEach(function(b){var I=Array.from(i.encode(b));m.length+I.length>39&&(o.push("=?UTF-8?B?"+mt(m)+"?="),m=[]),m=m.concat(I)}),m.length&&o.push("=?UTF-8?B?"+mt(m)+"?="),e+": "+o.join(`\r
 `)}function Et(e,s,i,o){var m=["To: "+e];X.test(s)&&m.push("From: "+s),m.push(at("Subject",i)),m.push("X-Unsent: 1","MIME-Version: 1.0","Content-Type: text/plain; charset=UTF-8","Content-Transfer-Encoding: base64");var b=mt(new TextEncoder().encode(o.replace(/\r?\n/g,`\r
`)));return m.join(`\r
`)+`\r
\r
`+b.replace(/(.{76})/g,`$1\r
`)+`\r
`}function Ct(e,s,i){var o=URL.createObjectURL(new Blob([s],{type:i})),m=document.createElement("a");m.href=o,m.download=e,document.body.appendChild(m),m.click(),m.remove(),setTimeout(function(){URL.revokeObjectURL(o)},1e3)}var gt={};function xt(e){H.forEach(function(s){var i=h(s),o=e[s]||w[s]||"";i.tagName==="SELECT"?T(i,o):i.value=o,gt[s]=i.value})}function Y(e){c=e,xt(e),j(S()?"Hlekkir vi\xF0takandans eru komnir inn \xED textann. \u201EVista\u201C geymir hann \xFEannig.":""),pt(),d("vp-post").hidden=!1,d("vp-post").scrollIntoView({block:"nearest"})}function K(){var e=!(c&&c.id),s={};return H.forEach(function(i){var o=h(i).value;(e||o!==gt[i])&&(s[i]=o)}),s}function a(){var e=K();return c&&c.id&&(e.id=c.id),j("Vista..."),R("postVista",{post:e}).then(function(s){return c=s.postar[0],xt(c),S(),pt(),j("Vista\xF0"),it().then(function(){return c})})}function f(){var e=h("meginmal").value;if(!st.test(e))return e;var s=c&&c.kodi;if(!s)return null;var i=G(s),o=g[h("mal").value]||g.en,m=(i.pressa?F(o.pressa,i):"")+F(o.beint,i);return e.split("[BLOKK]").join(m).split("[PRESSUHLEKKUR]").join(i.pressa)}function S(){var e=f();return e===null||e===h("meginmal").value?!1:(h("meginmal").value=e,!0)}function k(e){var s=f();if(s===null){j("Gef\xF0u k\xF3\xF0a fyrst: p\xF3sturinn notar [BLOKK] e\xF0a [PRESSUHLEKKUR].");return}e(s)}function C(e){j("Villa: "+e.message)}function n(e,s){e.disabled=!0,s().catch(C).then(function(){e.disabled=!1})}d("vp-post-nyr").addEventListener("click",function(){Y({})}),d("vp-p-loka").addEventListener("click",function(){c=null,d("vp-post").hidden=!0}),h("leid").addEventListener("change",pt),d("vp-post").addEventListener("submit",function(e){e.preventDefault(),n(d("vp-p-vista"),a)}),d("vp-p-gefa").addEventListener("click",function(){n(this,function(){return a().then(function(e){return R("postGefa",{id:e.id})}).then(function(e){L=e.stillingar||L,c=e.post,pt();var s=e.nyr?"N\xFDr k\xF3\xF0i: "+e.post.kodi:"Mi\xF0illinn \xE1tti k\xF3\xF0a fyrir: "+e.post.kodi,i=S();return(i?a():Promise.resolve()).then(function(){return j(s+(i?". Hlekkirnir eru komnir inn \xED textann.":"")),Promise.all([y(),it()])})})})}),d("vp-p-opna").addEventListener("click",function(){var e=this;k(function(s){var i=h("netfang").value.trim(),o=h("fra").value;if(h("leid").value!=="P\xF3stur"){Dt(s,e);var m=/^https?:\/\//i.test(i)?i:"";m&&window.open(m,"_blank","noopener"),j(m?"Meginm\xE1li\xF0 er afrita\xF0 og sl\xF3\xF0in opnu\xF0.":"Meginm\xE1li\xF0 er afrita\xF0. Engin sl\xF3\xF0 er skr\xE1\xF0.");return}if(!X.test(i)){j("Netfang vantar e\xF0a er ekki gilt.");return}var b="mailto:"+i+"?subject="+encodeURIComponent(h("efni").value)+"&body="+encodeURIComponent(s.replace(/\r?\n/g,`\r
`));j((o?"Sendu fr\xE1 "+o+". ":"")+(b.length>1900?"Langur p\xF3stur: ef meginm\xE1li\xF0 kemur klippt inn, nota\xF0u \u201ES\xE6kja sem dr\xF6g\u201C e\xF0a \u201EAfrita meginm\xE1l\u201C.":"")),location.href=b})}),d("vp-p-eml").addEventListener("click",function(){k(function(e){var s=h("netfang").value.trim();if(!X.test(s)){j("Netfang vantar e\xF0a er ekki gilt.");return}var i="Nafir - "+h("midill").value.trim().replace(/[\\/:*?"<>|]+/g," ")+".eml";Ct(i,Et(s,h("fra").value,h("efni").value,e),"message/rfc822"),j("Opna\xF0u skr\xE1na "+i+": h\xFAn \xE1 a\xF0 opnast sem \xF3sendur p\xF3stur \xED p\xF3stforritinu.")})}),d("vp-p-afrita-efni").addEventListener("click",function(){Dt(h("efni").value,this)}),d("vp-p-afrita-meginmal").addEventListener("click",function(){var e=this;k(function(s){Dt(s,e)})}),d("vp-p-sent").addEventListener("click",function(){n(this,function(){return a().then(function(e){return R("postStada",{id:e.id,stada:"Sent"})}).then(function(e){return c=e.post,xt(e.post),pt(),j("Merkt sent "+e.post.sent),it()})})}),d("vp-arangur").addEventListener("submit",function(e){e.preventDefault();var s=d("vp-a-vista"),i={};["dags","midill","tegund","lysing","slod"].forEach(function(o){i[o]=d("vp-a-"+o).value.trim()}),s.disabled=!0,R("arangurVista",{arangur:[i]}).then(function(o){rt(o),["midill","lysing","slod"].forEach(function(m){d("vp-a-"+m).value=""}),d("vp-a-status").textContent=o.nyir?"Skr\xE1\xF0":"Var \xFEegar \xE1 listanum"}).catch(function(o){d("vp-a-status").textContent="Villa: "+o.message}).then(function(){s.disabled=!1})});function r(){return Promise.all([y(),it()])}d("vp-gate").addEventListener("submit",function(e){e.preventDefault(),x=d("vp-key").value.trim(),ft(l,x),d("vp-key").value="",Z(!0),r()}),d("vp-gefa").addEventListener("submit",function(e){e.preventDefault();var s=d("vp-gefa-btn"),i=d("vp-status");s.disabled=!0,i.textContent="S\xE6ki k\xF3\xF0a...",R("gefa",{vidtakandi:d("vp-nafn").value,netfang:d("vp-netfang").value}).then(function(o){return L=o.stillingar||L,q(o.lina,o.nyr?"n\xFDr k\xF3\xF0i":"\xE1tti k\xF3\xF0a fyrir"),i.textContent="",d("vp-nafn").value="",d("vp-netfang").value="",y()}).catch(function(o){i.textContent="Villa: "+o.message}).then(function(){s.disabled=!1})}),d("vp-mal").addEventListener("change",function(){N&&q(N)}),d("vp-afrita-blokk").addEventListener("click",function(){Dt(d("vp-blokk").value,this)}),d("vp-afrita-hlekk").addEventListener("click",function(){Dt(G(N.kodi).pressa,this)}),d("vp-uppfaera").addEventListener("click",r),d("vp-flytja-btn").addEventListener("click",function(){var e=this;e.disabled=!0,R("flytjaInn",{texti:d("vp-innflutningur").value}).then(function(s){return d("vp-innflutningur").value="B\xE6tti vi\xF0 "+s.nyir+" k\xF3\xF0um (sett "+s.sett+"). Alls "+s.alls+".",y()}).catch(function(s){d("vp-innflutningur").value="Villa: "+s.message}).then(function(){e.disabled=!1})}),Z(!!x),x&&r()}var ta=`<div class="vpp" data-mal-bidur>
  <div class="vpp-head">
    <div class="vpp-dymo vpp-dymo--red">|NAFIR|PROMO|COPY|</div>
    <div class="vpp-head-right">
      <div class="vpp-mal" role="group" aria-label="Tungum\xE1l / Language">
        <button type="button" data-mal-val="is" lang="is" aria-pressed="false">\xCDS</button>
        <button type="button" data-mal-val="en" lang="en" aria-pressed="false">EN</button>
      </div>
      <div class="vpp-counter">VR046</div>
    </div>
  </div>

  <div class="vpp-top">
    <div class="vpp-screen">
      <img src="https://f4.bcbits.com/img/a3515151154_10.jpg" width="1200" height="1200"
           alt="Nafir cover: a sunlit workshop wall covered in painted portraits, with guitars and a drum kit in front of it"
           data-alt-en="Nafir cover: a sunlit workshop wall covered in painted portraits, with guitars and a drum kit in front of it"
           data-alt-is="Umslag Nafir: s\xF3lbjartur veggur \xED vinnustofu, \xFEakinn m\xE1lu\xF0um andlitsmyndum, og g\xEDtarar og trommusett fyrir framan">
    </div>

    <div class="vpp-info">
      <p class="vpp-artist">Stafr\xE6nn H\xE1kon</p>
      <h1 class="vpp-title">Nafir</h1>

      <dl class="vpp-meta">
        <div><dt><span data-mal="en">Label</span><span data-mal="is">\xDAtg\xE1fa</span></dt><dd>Vogor Records</dd></div>
        <div><dt><span data-mal="en">Release</span><span data-mal="is">Dagsetning</span></dt><dd><span data-mal="en">27 November 2026</span><span data-mal="is">27. n\xF3vember 2026</span></dd></div>
        <div><dt><span data-mal="en">Pre-order</span><span data-mal="is">Forsala</span></dt><dd><span data-mal="en">30 October 2026</span><span data-mal="is">30. okt\xF3ber 2026</span></dd></div>
        <div><dt><span data-mal="en">Length</span><span data-mal="is">Lengd</span></dt><dd><span data-mal="en">8 songs, 30 minutes</span><span data-mal="is">8 l\xF6g, 30 m\xEDn\xFAtur</span></dd></div>
      </dl>

      <div class="vpp-personal">
        <div data-promo-state="loading">
          <p class="vpp-status"><span class="vpp-led vpp-led--wait"></span><span data-mal="en">Loading your links</span><span data-mal="is">S\xE6ki hlekki..</span></p>
        </div>

        <div data-promo-state="ok" hidden>
          <p class="vpp-status"><span class="vpp-led vpp-led--ok"></span><span data-mal="en">Promo copy for</span><span data-mal="is">Kynningareintak fyrir</span><span data-promo="name"></span></p>
          <div class="vpp-keys">
            <a class="vpp-key" data-promo="listen" target="_blank" rel="noopener"><span data-mal="en">Listen</span><span data-mal="is">Hlusta</span></a>
            <a class="vpp-key" data-promo="download" target="_blank" rel="noopener"><span data-mal="en">Download</span><span data-mal="is">S\xE6kja</span></a>
          </div>
          <p class="vpp-note"><span data-mal="en">Download as MP3, FLAC or WAV. Your code is already filled in:</span><span data-mal="is">S\xE6kja sem MP3, FLAC e\xF0a WAV. K\xF3\xF0inn \xFEinn er \xFEegar fylltur inn:</span>
            <span class="vpp-counter vpp-counter--code" data-promo="code"></span></p>
          <p class="vpp-note"><span data-mal="en">Please don't share before 27 November 2026.</span><span data-mal="is">Vinsamlegast ekki deila fyrir 27. n\xF3vember 2026.</span></p>
        </div>

        <div data-promo-state="invalid" hidden>
          <p class="vpp-status"><span class="vpp-led vpp-led--stop"></span><span data-mal="en">Personal link needed</span><span data-mal="is">Hlekkinn \xFEinn vantar...</span></p>
          <p class="vpp-note" data-mal="en">The stream and download open with the personal link from the email you received. Reply to that email and we'll send you a new one.</p>
          <p class="vpp-note" data-mal="is">Streymi og ni\xF0urhal opnast me\xF0 \xFE\xEDnum hlekk sem \xFE\xFA f\xE9kkst sent \xED vefp\xF3sti. Svara\xF0u \xFEeim p\xF3sti og vi\xF0 sendum \xFE\xE9r n\xFDjan.</p>
        </div>

        <div data-promo-state="error" hidden>
          <p class="vpp-status"><span class="vpp-led vpp-led--stop"></span><span data-mal="en">Couldn't load your links</span><span data-mal="is">Ekki t\xF3kst a\xF0 s\xE6kja hlekkina</span></p>
          <p class="vpp-note" data-mal="en">Please reload the page, or reply to the email you received.</p>
          <p class="vpp-note" data-mal="is">Endurhla\xF0a s\xED\xF0una, e\xF0a svara\xF0u p\xF3stinum sem \xFE\xFA f\xE9kkst.</p>
        </div>
      </div>
    </div>
  </div>

  <section class="vpp-section">
    <div class="vpp-dymo">|ABOUT|</div>
    <div class="vpp-prose" data-mal="is" lang="is">
      <p><strong>Nafir</strong> \xE1 uppt\xF6k s\xEDn \xED heims\xF3kn til \xC1rna \xDE\xF3rs \xC1rnasonar \xED Sv\xED\xFEj\xF3\xF0. \xCD vinnustofu \xC1rna, B-h\xFAsinu, ur\xF0u lausleg dr\xF6g a\xF0 pl\xF6tunni a\xF0 veruleika. \xDEar skapa\xF0ist \xE1kve\xF0inn hlj\xF3\xF0grunnur sem var\xF0 svo a\xF0 rau\xF0ri l\xEDnu \xED gegnum pl\xF6tuna.</p>
      <p>Kassabassi og l\xE1gt str\xF6mma\xF0ur nylon-g\xEDtar ur\xF0u a\xF0 einskonar grunnt\xF3ni sem einkenndi l\xF6gin. Bassi \xC1rna \xDE\xF3rs og trommur R\xF3berts M\xE1s Run\xF3lfssonar fl\xE9ttast saman \xED hryggjars\xFAlu laganna, sem allt anna\xF0 hv\xEDlir \xE1. \xC1 l\xE1gstemmdan grunninn bygg\xF0i hlj\xF3msveitin l\xF6gin sm\xE1m saman og heildarsvipur t\xF3k a\xF0 myndast. \xDEegar hinn einkennandi fl\xE6\xF0andi g\xEDtarhlj\xF3mur, sem lengi hefur veri\xF0 st\xF3r hluti af hlj\xF3\xF0heimi Stafr\xE6ns H\xE1kons, var or\xF0inn hluti af l\xF6gunum t\xF3ku \xFEau \xE1 sig kunnuglegan brag. G\xEDtarl\xEDnur \xD3lafs og L\xE1rusar tala saman og vefjast hvor um a\xF0ra eins og lifandi skepnur sem mynda st\xF3ra heild.</p>
      <p>\xC1 <strong>Nafir</strong> st\xEDgur Magn\xFAs Freyr G\xEDslason fram sem texta- og lagah\xF6fundur sveitarinnar. Hr\xE1ar skissur hans voru unnar \xE1fram og fullm\xF3ta\xF0ar af sveitinni \xED sameiningu. R\xF6dd hans ver\xF0ur sem samofinn vefur sem lei\xF0ir pl\xF6tuna til enda. Magn\xFAs syngur alfari\xF0 \xE1 \xEDslensku og textarnir f\xE6rast \xE1 milli hversdagslegra sm\xE1atri\xF0a, h\xFAmors, n\xE1ndar og einhvers enn dularfyllra, en s\xF6ngurinn helst ofinn inn \xED t\xF3nlistina frekar en a\xF0 sitja ofan \xE1 henni. <strong>Nafir</strong> er fyrsta plata Stafr\xE6ns H\xE1kons me\xF0 s\xF6ng fr\xE1 upphafi til enda.</p>
      <blockquote class="vpp-quote"><p>\u201EL\xF6gin \xE1 Nafir eru samin \xE1 t\xEDmabili sem einkenndist af \xF3kyrr\xF0, efa og h\xF6fnun, en l\xEDka \xFEeirri uppg\xF6tvun a\xF0 f\xE1tt skiptir n\xF3gu miklu m\xE1li til a\xF0 l\xE1ta s\xE9r l\xED\xF0a illa yfir \xFEv\xED. \xDEa\xF0 sem amar a\xF0 er oft sj\xE1lfskapa\xF0 og minna m\xE1l en \xFEa\xF0 vir\xF0ist \xED augnablikinu. \xDEa\xF0 er hvort sem er enginn a\xF0 sp\xE1 svo miki\xF0 \xED manni, allir eru uppteknir af \xFEv\xED hva\xF0 \xF6\xF0rum finnst um \xFE\xE1. Nafir eru \xFEessar ystu nafir sem ma\xF0ur getur sta\xF0i\xF0 \xE1 alveg a\xF0 \xE1st\xE6\xF0ulausu. En \xFEa\xF0 er allavega gott \xFAts\xFDni \xFEa\xF0an.\u201C</p><footer>Magn\xFAs Freyr G\xEDslason</footer></blockquote>
      <p>Platan var tekin upp \xED Vogor Studios, fyrir utan bassann sem \xC1rni \xDE\xF3r t\xF3k upp \xED vinnustofu sinni \xED Sv\xED\xFEj\xF3\xF0. \xD3lafur Josephsson hlj\xF3\xF0blanda\xF0i pl\xF6tuna h\xE6gt og r\xF3lega, me\xF0 hl\xE9um yfir r\xFAmt \xE1r, og leyf\xF0i l\xF6gunum a\xF0 finna sitt eigi\xF0 jafnv\xE6gi milli l\xE1gstemmdrar n\xE1lgunar og \xFEunga.</p>
      <p>\xC1tta l\xF6g \xE1 r\xFAmum h\xE1lft\xEDma. <strong>Nafir</strong> er hl\xFD, n\xE1l\xE6g og l\xE1gstemmd \xED grunninn, me\xF0 st\xE6rri, andr\xFAmsloftskenndum hlj\xF3\xF0heimi Stafr\xE6ns H\xE1kons sem opnast sm\xE1m saman utan um hana.</p>
    </div>
    <div class="vpp-prose" data-mal="en" lang="en">
      <p><strong>Nafir</strong> began during a visit to \xC1rni \xDE\xF3r \xC1rnason\u2019s workshop in Sweden. A weekend of demoing ideas turned into a sound that became the foundation for the record.</p>
      <p>Acoustic bass replaced electric bass, while a gently strummed acoustic guitar became a bed beneath the drums. \xC1rni \xDE\xF3r\u2019s bass and R\xF3bert M\xE1r Run\xF3lfsson\u2019s drums lock together into the backbone of the songs, the part everything else rests on. Around that quieter, understated foundation, Stafr\xE6nn H\xE1kon gradually built the songs outward, bringing in the atmospheric guitar sound that has long been part of the band\u2019s identity. \xD3lafur\u2019s and L\xE1rus\u2019s guitar lines talk to each other and wind around one another like organic beings, becoming part of a wider texture.</p>
      <p>On <strong>Nafir</strong>, Magn\xFAs Freyr G\xEDslason steps forward as the band\u2019s lyricist and songwriter. His rough sketches were developed further and shaped by the band together. His voice becomes a constant thread through the record from beginning to end. Sung entirely in Icelandic, the lyrics shift between everyday detail, humour, intimacy, something darker and even mysterious, while the singing stays woven into the music rather than sitting above it. It is the first Stafr\xE6nn H\xE1kon record with vocals from start to finish.</p>
      <blockquote class="vpp-quote"><p>\u201CThe songs on Nafir were written during a period of unrest, doubt and rejection, but also with the realisation that very little is worth making yourself miserable over. The things that bother us are often of our own making, and less of a big deal than they seem at the time. Nobody\u2019s thinking about you that much anyway, everyone\u2019s busy wondering what other people think of them. Nafir refers to those edges we sometimes find ourselves standing on for no good reason. At least the view is good.\u201D</p><footer>Magn\xFAs Freyr G\xEDslason</footer></blockquote>
      <p>The album was recorded largely at Vogor Studios, with \xC1rni \xDE\xF3r recording his bass parts in Sweden. \xD3lafur Josephsson mixed the record slowly, on and off, over the course of a year, letting the songs find their own balance between restraint and weight.</p>
      <p>Eight songs and just over half an hour, <strong>Nafir</strong> is warm, close and understated at its core, with the wider atmospheric sound of Stafr\xE6nn H\xE1kon gradually opening around it.</p>
    </div>
  </section>

  <section class="vpp-section vpp-sides">
    <div>
      <div class="vpp-dymo">|SIDE|A|</div>
      <ol class="vpp-tracks">
        <li><details>
          <summary><span>Nafir</span><span>3:25</span></summary>
          <div class="vpp-lyric" lang="is">
            <p>H\xFAn l\xE6tur renna \xED ba\xF0<br>h\xFAn veit a\xF0 \xFEa\xF0 er eitthva\xF0 a\xF0<br>\xC9g fylgist grunlaus me\xF0,<br>me\xF0 b\xE1\xF0ar hendurnar<br>H\xFAn lei\xF0ir mig \xE1 betri sta\xF0<br>\xFEv\xED \xE9g \xFEurfti \xFEa\xF0</p>
            <p>H\xFAn kyndir kuldann burt<br>h\xFAn finnur \xFEegar er napurt<br>\xC9g fylgist \xFE\xF6gull me\xF0,<br>me\xF0 b\xE1\xF0ar f\xE6turnar<br>H\xFAn l\xE6tur mig hlaupa af sta\xF0<br>N\xFA er allt upphita\xF0</p>
            <p>H\xFAn leysir vandam\xE1l<br>Me\xF0 taugar eins og st\xE1l<br>H\xFAn leysir vandam\xE1l<br>H\xFAn r\xE6ktar stundum k\xE1l<br>H\xFAn leysir vandam\xE1l<br>Tendrar fallegt b\xE1l</p>
          </div>
        </details></li>
        <li><details>
          <summary><span>\xD3minni</span><span>4:24</span></summary>
          <div class="vpp-lyric" lang="is">
            <p>Veit, \xE9g \xE1 allt<br>\xE9g fann \xFEa\xF0 \xED dag.<br>Veit, hva\xF0 er a\xF0<br>\xC9g skapa\xF0i \xFEa\xF0.</p>
            <p>\xC9g mun deyfa, tilfinningarnar.<br>Myndi deyja, til a\xF0 finna \xFE\xE6r.</p>
            <p>Hey, \xFEa\xF0 er kalt<br>\xE9g fann \xFEa\xF0 \xED dag.<br>Hey, hva\xF0 me\xF0 \xFEa\xF0<br>orsaka\xF0i \xFEa\xF0.</p>
            <p>\xC9g vil teygja<br>eiga stundina<br>\xC9g finn eitthva\xF0<br>Tre\xF0 \xFEv\xED svo \xED kaf</p>
            <p>\xC9g \xE1 n\xFDja sk\xF3, n\xFDja sk\xF3<br>En \xE9g hef gengi\xF0 n\xF3g, gengi\xF0 n\xF3g<br>\xDE\xF3 a\xF0 dyrnar, dyrnar<br>Standi galopnar, galopnar</p>
          </div>
        </details></li>
        <li><details>
          <summary><span>Dj\xE1kninn</span><span>3:31</span></summary>
          <div class="vpp-lyric" lang="is">
            <p>H\xFAn veipar \xED innisk\xF3m<br>og leitar a\xF0 n\xFDjum t\xF3n<br>\xC9g reika inn\xED sk\xF3g<br>\xE9g raula \xFAt \xED t\xF3m</p>
            <p>Heilir, h\xE1lfir, sleipir, sm\xE1ir, veikir, h\xE1\xF0ir, steypir, s\xE1ir<br>Hugmyndir, fr\xE1veita, innisk\xF3r, hj\xE1veita.<br>Kveikir, b\xE1li\xF0, steikir, s\xE1lir, leysir, m\xE1li\xF0, kveikir, b\xE1li\xF0<br>Heildarmynd, steypiba\xF0, nor\xF0anvind, heyri \xFEa\xF0</p>
            <p>\xDEa\xF0 heyrist h\xE1tt \xED vindinum<br>\xDEa\xF0 leynist f\xE1tt i huganum</p>
          </div>
        </details></li>
        <li><details>
          <summary><span>F\xEDn</span><span>3:24</span></summary>
          <div class="vpp-lyric" lang="is">
            <p>Dj\xF6full er h\xFAn g\xF3\xF0<br>Dj\xF6full er h\xFAn f\xEDn<br>H\xFAn er st\xFAlkan m\xEDn<br>Semur stundum lj\xF3\xF0<br>Drekkur stundum v\xEDn<br>H\xFAn er st\xFAlkan m\xEDn</p>
          </div>
        </details></li>
      </ol>
    </div>
    <div>
      <div class="vpp-dymo">|SIDE|B|</div>
      <ol class="vpp-tracks" start="5">
        <li><details>
          <summary><span>Jafnari</span><span>3:14</span></summary>
          <div class="vpp-lyric" lang="is">
            <p>Holdi\xF0 hla\xF0i\xF0<br>svona l\xED\xF0ur m\xE9r oft \xED lendunum<br>Foldin falin<br>\xFEetta lifandi loft \xED lungunum</p>
            <p>\xC9g glefsa oft \xED ney\xF0<br>Hugsa allt of seint<br>Gli\xF0nar lei\xF0in grei\xF0<br>Ekki vera rei\xF0</p>
            <p>Holdi\xF0 hla\xF0i\xF0<br>svona l\xED\xF0ur m\xE9r oft \xED lendunum<br>Foldin falin<br>\xFEetta lifandi loft \xED lungunum</p>
          </div>
        </details></li>
        <li><details>
          <summary><span>L\xEDnurnar</span><span>4:38</span></summary>
          <div class="vpp-lyric" lang="is">
            <p>\xC9g teikna, reyni a\xF0 r\xE1\xF0a \xED l\xEDnurnar<br>\xC9g reikna, er a\xF0 m\xE6la g\xF6turnar<br>Vi\xF0 dyrnar, stend og b\xED\xF0 en ekkert svar<br>\xDEa\xF0 kviknar, lj\xF3s en engin b\xED\xF0ur \xFEar</p>
            <p>En eitt, l\xEDti\xF0 svar<br>\xDEa\xF0 leysir \xFErautina<br>\xCD eitt, andartak<br>\xC9g g\xE6ti fundi\xF0 \xFEa\xF0</p>
            <p>\xC9g reika, er a\xF0 horfa \xE1 stj\xF6rnurnar<br>\xC9g ry\xF0a, er a\xF0 gefa upp \xF6ndina<br>\xC9g hrasa, er a\xF0 missa f\xE6turnar<br>\xDE\xFA svarar, r\xE9ttir m\xE9r svo h\xF6ndina</p>
            <p>En eitt, l\xEDti\xF0 svar<br>\xDEa\xF0 leysir \xFErautina<br>\xCD eitt, andartak<br>\xC9g g\xE6ti fundi\xF0 \xFEa\xF0</p>
          </div>
        </details></li>
        <li><details>
          <summary><span>K\xFAbein</span><span>3:18</span></summary>
          <div class="vpp-lyric" lang="is">
            <p>\xC9g veit ekki hva\xF0<br>\xE9g er \xF3skrifa\xF0 bla\xF0<br>Legg af sta\xF0 engin veit, enginn veit<br>\xC9g veit ekki hva\xF0<br>\xE9g l\xE6t renna \xED ba\xF0<br>Legg af sta\xF0<br>engin veit, enginn veit</p>
            <p>\xCD dimman dal, m\xE1 \xE9g lei\xF0a \xFEig heim<br>\xCD dimman dal, og \xE9g rata \xFEessa lei\xF0<br>\xCD dimman dal, komdu heim komdu heim<br>\xCD dimman dal, komdu heim</p>
            <p>\xC9g s\xE1 \xFEig \xED dag<br>en skildi ekki hva\xF0<br>Hva\xF0 er a\xF0<br>engin veit, enginn veit<br>\xC9g veit ekki hva\xF0<br>en l\xE6t reyna \xE1 \xFEa\xF0<br>Legg af sta\xF0<br>engin veit, enginn veit</p>
            <p>\xCD dimman dal, viltu lei\xF0a mig heim<br>\xCD dimman dal, og \xE9g rata ekki heim<br>\xCD dimman dal, f\xF6rum heim f\xF6rum heim<br>\xCD dimman dal, f\xF6rum heim</p>
          </div>
        </details></li>
        <li><details>
          <summary><span>Mask\xEDna</span><span>4:22</span></summary>
          <div class="vpp-lyric" lang="is">
            <p>H\xFAn tifar eins og l\xEDtil mask\xEDna<br>Og hreyfir alla st\xF3ru v\xEDsana<br>Eins og j\xF6r\xF0in sn\xFDst \xED kringum \xFE\xFAfuna<br>H\xFAn vefur m\xE9r um fingur s\xE9r eins og s\xEDrena</p>
            <p>H\xFAn teymir heilan her<br>Me\xF0 t\xE1r \xE1 vanga s\xE9r<br>H\xFAn syrgir heilan her<br>H\xFAn er ei lengur h\xE9r<br>Me\xF0 himinskautum fer</p>
            <p>Eins og nor\xF0urstjarna v\xEDsar lei\xF0ina<br>H\xFAn er var\xF0an yfir dimma hei\xF0ina<br>Jar\xF0\xFDta \xE1 gr\xFDtta lei\xF0ina<br>H\xFAn heldur m\xE9r \xED \xF6rmum s\xE9r eins og hafalda</p>
            <p>H\xFAn teymir heilan her<br>Me\xF0 t\xE1r \xE1 vanga s\xE9r<br>H\xFAn syrgir heilan her<br>H\xFAn er ei lengur h\xE9r<br>Me\xF0 himinskautum fer</p>
          </div>
        </details></li>
      </ol>
    </div>
  </section>

  <p class="vpp-small vpp-hint"><span data-mal="en">Select a song to read its lyrics. All lyrics are in Icelandic.</span><span data-mal="is">Veldu lag til a\xF0 lesa textann.</span></p>

  <section class="vpp-section vpp-sides">
    <div>
      <div class="vpp-dymo">|CREDITS|</div>
      <ul class="vpp-credits">
        <li>\xC1rni \xDE\xF3r \xC1rnason<span data-mal="en">acoustic bass</span><span data-mal="is">kassabassi</span></li>
        <li>L\xE1rus Sigur\xF0sson<span data-mal="en">electric guitar</span><span data-mal="is">rafg\xEDtar</span></li>
        <li>Magn\xFAs Freyr G\xEDslason<span data-mal="en">vocals</span><span data-mal="is">s\xF6ngur</span></li>
        <li>\xD3lafur Josephsson<span data-mal="en">guitar, nylon-string guitar, piano, organ, percussion, drums on \xD3minni</span><span data-mal="is">g\xEDtar, kassag\xEDtar, p\xEDan\xF3, orgel, slagverk, trommur \xED laginu \xD3minni</span></li>
        <li>R\xF3bert M\xE1r Run\xF3lfsson<span data-mal="en">drums</span><span data-mal="is">trommur</span></li>
        <li>N\xF3i Steinn Einarsson<span data-mal="en">drums on L\xEDnurnar and Mask\xEDna</span><span data-mal="is">trommur \xED l\xF6gunum L\xEDnurnar og Mask\xEDna</span></li>
        <li>Fjalar Sigur\xF0sson<span data-mal="en">tuba on Mask\xEDna</span><span data-mal="is">t\xFAba \xED laginu Mask\xEDna</span></li>
      </ul>
      <p class="vpp-small" data-mal="en">Demos recorded at B-h\xFAsi\xF0, Sweden. Recorded at Vogor Studios; bass recorded by \xC1rni \xDE\xF3r in Sweden. Mixed by \xD3lafur Josephsson. Mastered by Justin Pizzoferrato at Sonelab. Artwork by \xC1rni \xDE\xF3r \xC1rnason.</p>
      <p class="vpp-small" data-mal="is">Prufuuppt\xF6kur \xED B-h\xFAsinu \xED Sv\xED\xFEj\xF3\xF0. Teki\xF0 upp \xED Vogor Studios; \xC1rni \xDE\xF3r t\xF3k bassann upp \xED Sv\xED\xFEj\xF3\xF0. Hlj\xF3\xF0bl\xF6ndun: \xD3lafur Josephsson. Hlj\xF3mj\xF6fnun: Justin Pizzoferrato \xED Sonelab. Umslag: \xC1rni \xDE\xF3r \xC1rnason.</p>
    </div>
    <div>
      <div class="vpp-dymo">|PRESS|KIT|</div>
      <a href="https://cdn.prod.website-files.com/598cdb87c327c10001ec59c2/6acd5866a4e56a4ade30b085_shakon-live-tjornarp-press.jpg" target="_blank" rel="noopener"><img class="vpp-photo" src="https://cdn.prod.website-files.com/598cdb87c327c10001ec59c2/6acd5864a44f525f940c8f37_shakon-live-tjornarp-web.jpg" width="2000" height="1110" loading="lazy"
           alt="Stafr\xE6nn H\xE1kon on a small stage in Sweden: five musicians in front of a star map backdrop, the singer in the light at the centre"
           data-alt-en="Stafr\xE6nn H\xE1kon on a small stage in Sweden: five musicians in front of a star map backdrop, the singer in the light at the centre"
           data-alt-is="Stafr\xE6nn H\xE1kon \xE1 litlu svi\xF0i \xED Sv\xED\xFEj\xF3\xF0: fimm t\xF3nlistarmenn fyrir framan stj\xF6rnukort, s\xF6ngvarinn \xED lj\xF3sinu fyrir mi\xF0ju"></a>
      <ul class="vpp-links">
        <li><a href="https://f4.bcbits.com/img/a3515151154_0.jpg" target="_blank" rel="noopener"><span data-mal="en">Cover art</span><span data-mal="is">Umslag</span>, 3000 \xD7 3000 (JPG, 5 MB)</a></li>
        <li><a href="https://f4.bcbits.com/img/a3515151154_10.jpg" target="_blank" rel="noopener"><span data-mal="en">Cover art</span><span data-mal="is">Umslag</span>, 1200 \xD7 1200 (JPG)</a></li>
        <li><a href="https://cdn.prod.website-files.com/598cdb87c327c10001ec59c2/6acd5866a4e56a4ade30b085_shakon-live-tjornarp-press.jpg" target="_blank" rel="noopener"><span data-mal="en">Band photo</span><span data-mal="is">Hlj\xF3msveitarmynd</span>, 3119 \xD7 1731 (JPG, 1 MB)</a></li>
        <li><a href="https://cdn.prod.website-files.com/598cdb87c327c10001ec59c2/6acd5864a44f525f940c8f37_shakon-live-tjornarp-web.jpg" target="_blank" rel="noopener"><span data-mal="en">Band photo</span><span data-mal="is">Hlj\xF3msveitarmynd</span>, 2000 \xD7 1110 (JPG)</a>
          <span data-mal="en">Stafr\xE6nn H\xE1kon live in Sweden, 11 April 2025. Photo: Hj\xF6rleifur J\xF3nsson.</span>
          <span data-mal="is">Stafr\xE6nn H\xE1kon \xE1 t\xF3nleikum \xED Sv\xED\xFEj\xF3\xF0, 11. apr\xEDl 2025. Lj\xF3smynd: Hj\xF6rleifur J\xF3nsson.</span></li>
      </ul>
      <div class="vpp-dymo">|ARTWORK|</div>
      <!-- \xCDslenska \xFAtg\xE1fan er br\xE1\xF0abirg\xF0a\xFE\xFD\xF0ing (18. okt) \xFEar til \xC1rni \xDE\xF3r sam\xFEykkir e\xF0a lei\xF0r\xE9ttir.
           Sami texti er \xED nafir/docs/bio.md. -->
      <blockquote class="vpp-quote vpp-quote--kit" data-mal="is" lang="is"><p>\u201EPl\xF6tuumslagi\xF0 fyrir Nafir vann \xE9g \xED vinnustofunni minni, B-h\xFAsinu, \xFEar sem fyrstu lagahugmyndir pl\xF6tunnar kviknu\xF0u. Platan var \xFE\xE1 fullunnin, textarnir komnir og pl\xF6tuheiti\xF0 l\xEDka, og \xE9g vann verkin \xED spunafl\xE6\xF0i me\xF0 hana a\xF0 lei\xF0arlj\xF3si og leyf\xF0i einst\xF6kum myndum a\xF0 skarast og mynda st\xE6rri heild. \xC9g vildi a\xF0 lj\xF3smyndin fanga\xF0i andr\xFAmslofti\xF0 \xED B-h\xFAsinu, kyrr\xF0ina og hl\xFDjuna, eins og langri og eftirminnilegri uppt\xF6kulotu v\xE6ri n\xFDloki\xF0.\u201C</p><footer>\xC1rni \xDE\xF3r \xC1rnason</footer></blockquote>
      <blockquote class="vpp-quote vpp-quote--kit" data-mal="en" lang="en"><p>\u201CI created the cover artwork for Nafir in my workshop, B-h\xFAsi\xF0, where the first ideas for the album originally took shape. Inspired by the finished music, lyrics and album title, I worked spontaneously, letting the individual pieces overlap and form a larger whole. I wanted the photograph to capture the atmosphere of the space, with a sense of warmth and stillness, as if a long and memorable session had just come to an end.\u201D</p><footer>\xC1rni \xDE\xF3r \xC1rnason</footer></blockquote>
      <div class="vpp-dymo">|CONTACT|</div>
      <p class="vpp-small">\xD3lafur Josephsson, Vogor Records<br>
        <a href="mailto:vogorrecords@vogorrecords.com">vogorrecords@vogorrecords.com</a></p>
    </div>
  </section>
</div>
`;function ea(x){x.innerHTML=ta;var l=new URLSearchParams(location.search),g=(l.get("k")||"").trim().toLowerCase(),d=l.has("preview");function L(w){return Array.prototype.slice.call(document.querySelectorAll(w))}var N="nafir-press-mal",x=document.querySelector(".vpp");function R(w){return w==="is"||w==="en"?w:""}function Z(){try{return R(localStorage.getItem(N))}catch{return""}}var G=R(l.get("mal"))||Z();function F(w){x.setAttribute("data-mal",w),x.setAttribute("lang",w),x.removeAttribute("data-mal-bidur"),L("[data-mal-val]").forEach(function(A){A.setAttribute("aria-pressed",String(A.getAttribute("data-mal-val")===w))}),L("[data-alt-"+w+"]").forEach(function(A){A.alt=A.getAttribute("data-alt-"+w)})}L("[data-mal-val]").forEach(function(w){w.addEventListener("click",function(){G=w.getAttribute("data-mal-val");try{localStorage.setItem(N,G)}catch{}F(G)})});function q(){return/^is\b/i.test(navigator.language||"")?"is":"en"}G&&F(G),setTimeout(function(){x.hasAttribute("data-mal-bidur")&&F(q())},4e3);function P(w){L("[data-promo-state]").forEach(function(A){A.hidden=A.getAttribute("data-promo-state")!==w})}function nt(w,A){return fetch(ce,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(w),keepalive:!!A})}function y(w,A,X){L('[data-promo="'+w+'"]').forEach(function(st){st.href=A,!d&&st.addEventListener("click",function(){nt({action:"smellur",k:g,hvad:X},!0).catch(function(){})})})}function H(w,A){x.hasAttribute("data-mal-bidur")&&F(R(A)||q()),P(w)}if(!/^[a-z0-9]{4}-[a-z0-9]{4}$/.test(g)){H("invalid");return}P("loading"),nt({action:"pressa",k:g,forskodun:d}).then(function(w){return w.json()}).then(function(w){if(!w.ok){H(w.villa?"error":"invalid");return}L('[data-promo="name"]').forEach(function(A){A.textContent=w.vidtakandi}),L('[data-promo="code"]').forEach(function(A){A.textContent=w.kodi}),y("listen",w.stream,"hlusta"),y("download",w.download,"saekja"),H("ok",w.mal||"en")}).catch(function(){H("error")})}var aa=`<div class="vhl">
  <div class="vhl-head">
    <div class="vpp-dymo vpp-dymo--red">|NAFIR|</div>
    <div class="vpp-counter">VR046</div>
  </div>

  <div class="vhl-top">
  <a class="vhl-screen" href="https://www.vogorrecords.com/albums/nafir">
    <img src="https://f4.bcbits.com/img/a3515151154_10.jpg" width="1200" height="1200"
         alt="Nafir cover: a sunlit workshop wall covered in painted portraits, with guitars and a drum kit in front of it">
  </a>

  <div class="vhl-titlar">
    <p class="vpp-artist">Stafr\xE6nn H\xE1kon</p>
    <h1 class="vhl-title">Nafir</h1>
    <p class="vhl-date" data-til="2026-11-27">Out 27 November 2026 on Vogor Records</p>
    <p class="vhl-date" data-fra="2026-11-27">Out now on Vogor Records</p>
  </div>
  </div>

  <!-- N\xFDjasta f\xE6rslan kemur hinga\xF0 \xFAr Vogor v\xE9l. Raufin heldur pl\xE1ssinu \xE1 me\xF0an
       svo hnapparnir fyrir ne\xF0an hoppi ekki undan fingrinum -->
  <div class="vhl-nytt-rauf" data-vhl="nytt" aria-live="polite"></div>

  <nav class="vhl-listi" aria-label="Links">
    <a class="vhl-hlekkur" href="https://ffm.to/nafir" data-til="2026-11-27">Pre-save the album</a>
    <a class="vhl-hlekkur" href="https://ffm.to/nafir" data-fra="2026-11-27">Listen to the album</a>
    <a class="vhl-hlekkur" href="https://elasticstage.com/shakon/releases/nafir-album">Vinyl and CD</a>
    <a class="vhl-hlekkur" href="https://shakon.bandcamp.com/album/nafir" data-til="2026-11-27">Pre-order on Bandcamp</a>
    <a class="vhl-hlekkur" href="https://shakon.bandcamp.com/album/nafir" data-fra="2026-11-27">Bandcamp</a>
    <a class="vhl-hlekkur" href="https://www.vogorrecords.com/albums/nafir">Lyrics, credits and the mixer</a>
  </nav>
</div>
`;function ke(p){return String(p).replace(/^https?:\/\/(www\.)?/i,"").replace(/\/$/,"")}function na(p){p.innerHTML=aa;var l=new Date().toLocaleDateString("sv-SE",{timeZone:"Atlantic/Reykjavik"});Array.prototype.forEach.call(p.querySelectorAll("[data-fra], [data-til]"),function(N){var x=N.getAttribute("data-fra"),R=N.getAttribute("data-til");(x&&l<x||R&&l>=R)&&N.remove()});var g=p.querySelector('[data-vhl="nytt"]'),d=p.getAttribute("data-verkefni")||"nafir";function L(){g.remove()}fetch(se+"?hlekkir="+encodeURIComponent(d)).then(function(N){return N.ok?N.json():Promise.reject(N.status)}).then(function(N){var x=N&&N.ok&&N.nyjast;if(!x||!/^https:\/\//.test(x.slod))return L();Array.prototype.forEach.call(p.querySelectorAll(".vhl-hlekkur"),function(Z){ke(Z.href)===ke(x.slod)&&Z.remove()});var R=t("a","vhl-nytt");R.href=x.slod,R.appendChild(t("span","vhl-nytt-merki","|NEW|")),R.appendChild(t("span","vhl-nytt-titill",x.titill||"Latest")),R.appendChild(t("span","vhl-nytt-slod",ke(x.slod))),g.appendChild(R),g.classList.add("vhl-nytt-rauf--komin")}).catch(L)}var ra="T\xF3nab\xED\xF3 \xB7 laugardaginn 12.&nbsp;desember kl.&nbsp;20";function It(p){return String(p??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ye(p){return It(p).replace(/(kl\.|\b\d+\.) (?=[a-záðéíóúýþæö\d])/g,"$1&nbsp;")}function Ta(p){let l=/[.?!] /.exec(p);return l?"<b>"+ye(p.slice(0,l.index+1))+"</b> "+ye(p.slice(l.index+2)):ye(p)}function ia(p,{saga:l=!1,plakat:g=""}={}){let d=String(p.meginmal||"").trim(),L=String(p.undirskrift||"").trim(),N=String(p.heimild||"").trim(),x=l&&g?` style="--plakat: url('${It(g)}')"`:"";return`<div class="spj${l?" spj--saga":""}"${x}><div class="urklippa"><div class="haus">Sm\xE1augl\xFDsingar <small>A\xF0venta 2026</small></div><div class="flokkur">${It(p.flokkur)}</div><div class="rammi"><p class="meginmal${d.length>=260?" meginmal--langt":""}">${Ta(d)}</p>`+(L?`<p class="undirskrift">${It(L)}</p>`:"")+"</div>"+(N?`<p class="heimild">${It(N)}</p>`:"")+`<div class="hvar-saga">${ra}</div></div><div class="merki"><div class="per">Per: Segulsvi\xF0</div><div class="stund">A\xF0ventustund</div><div class="hvar">${ra}</div></div></div>`}var sa=`<div class="yl">
  <div class="yl-innri">
    <header class="yl-haus">
      <h1>Sm\xE1augl\xFDsingar Per</h1>
      <p class="yl-undir">Yfirlestur fyrir A\xF0ventustundina 2026</p>
      <p class="yl-inngangur">\xDEetta eru augl\xFDsingarnar sem fara \xE1 s\xED\xF0u Per:Segulsvi\xF0s fram a\xF0 12. desember, \xED \xFEeirri r\xF6\xF0 sem \xFE\xE6r birtast. Laga\xF0u textann eins og \xFE\xE9r s\xFDnist; spjaldi\xF0 breytist um lei\xF0. \xDDttu \xE1 Vista \xFEegar \xFE\xFA ert s\xE1ttur. Allar breytingar eru skr\xE1\xF0ar, svo \xFEa\xF0 er \xF3h\xE6tt a\xF0 pr\xF3fa sig \xE1fram.</p>
      <div class="yl-hver" data-yl="hver" hidden><span>Hver ert \xFE\xFA?</span></div>
    </header>
    <p class="yl-stada" data-yl="stada">S\xE6ki augl\xFDsingarnar \u2026</p>
    <div data-yl="listi"></div>
  </div>
</div>
`;var oa=`/* \xDAtlit sm\xE1augl\xFDsingaspjaldsins hj\xE1 Per. Sama skr\xE1 teiknar spjaldi\xF0 \xE1
   yfirlestrars\xED\xF0unni (yfirlestur.js) og PNG-in (per-jolatonleikar/spjold/
   smaauglysingar.py, gegnum dist/per-spjald.js), svo breyting h\xE9r gildir \xE1
   b\xE1\xF0um st\xF6\xF0um. Allt er undir .spj svo st\xEDlar Webflow n\xE1i ekki inn.
   Spjaldi\xF0 er 1080 punktar \xE1 breidd; .spj--saga er Stories-\xFAtg\xE1fan (9:16). */
.spj {
  --graent: #9ab89c; --doppur: #4f8d60; --rautt: #a8183a; --gult: #e9b64c;
  --pappir: #f2ead8; --blek: #1d1a17;
  position: relative; box-sizing: border-box; width: 1080px; height: 1350px; overflow: hidden;
  background-color: var(--graent);
  background-image: radial-gradient(circle, var(--doppur) 1.5px, transparent 2.1px);
  background-size: 10px 10px;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 44px; padding: 70px 0;
  font-family: 'Roboto Condensed', sans-serif; font-size: 30px; line-height: 1.3;
  color: var(--blek); text-align: left;
}
.spj * { margin: 0; box-sizing: border-box; }
.spj .urklippa {
  position: relative;
  width: 860px; background: var(--pappir); padding: 34px 40px 30px;
  transform: rotate(-1.4deg);
  box-shadow: 0 2px 0 rgba(0,0,0,.08), 10px 14px 0 rgba(40,60,45,.35);
}
.spj .urklippa::before, .spj .urklippa::after {
  content: ""; position: absolute; top: -22px; width: 150px; height: 46px;
  background: rgba(236,226,196,.78); box-shadow: 0 1px 2px rgba(0,0,0,.12);
}
.spj .urklippa::before { left: -30px; transform: rotate(-24deg); }
.spj .urklippa::after { right: -30px; transform: rotate(21deg); }
.spj .haus {
  background: var(--rautt); color: var(--pappir);
  font: 700 46px/1 'Oswald', sans-serif; letter-spacing: .06em; text-transform: uppercase;
  padding: 14px 20px 16px; display: flex; justify-content: space-between; align-items: baseline;
}
.spj .haus small { font-size: 24px; font-weight: 500; letter-spacing: .04em; }
.spj .flokkur {
  font: 700 34px/1 'Oswald', sans-serif; text-transform: uppercase; letter-spacing: .05em;
  border-bottom: 3px solid var(--blek); padding: 22px 0 10px; margin-bottom: 18px;
}
.spj .rammi { border: 2px solid var(--blek); padding: 24px 28px 22px; }
.spj .meginmal { font-size: 40px; line-height: 1.32; hyphens: auto; white-space: pre-line; }
.spj .meginmal--langt { font-size: 36px; }
.spj .meginmal b { font-weight: 700; }
.spj .undirskrift { font-weight: 700; font-size: 30px; text-align: right; margin-top: 16px; }
.spj .heimild { font-style: italic; font-size: 24px; margin-top: 14px; opacity: .8; }
.spj .merki { text-align: center; line-height: 1; }
.spj .merki .per { font: 700 50px/1 'Oswald', sans-serif; letter-spacing: .01em; }
.spj .merki .stund {
  font: 400 150px/1.05 'Yellowtail', cursive; color: var(--rautt);
  text-shadow: 5px 5px 0 var(--gult); margin-top: -4px;
}
.spj .merki .hvar { font: 500 34px/1.2 'Oswald', sans-serif; letter-spacing: .04em; margin-top: 10px; }
.spj .hvar-saga { display: none; }

/* Stories: \xFArklippan l\xEDmd ne\xF0st \xE1 plakati\xF0, merki\xF0 er \xE1 plakatinu sj\xE1lfu.
   Sl\xF3\xF0 plakatsins kemur \xED --plakat \xE1 spjaldinu. Ne\xF0stu ~200 punktarnir eru
   undir svarreit og link-sticker \xED Story, svo \xFArklippan stendur ofar. */
.spj--saga {
  height: 1920px; justify-content: flex-start; padding: 0;
  /* Plakati\xF0 hli\xF0ra\xF0 upp svo merki\xF0 standi ofan vi\xF0 \xFArklippuna, og st\xE6kka\xF0
     um 130 punkta svo \xFEa\xF0 n\xE1i samt alla lei\xF0 ni\xF0ur */
  background: var(--plakat) center -130px / 1154px auto no-repeat var(--graent);
}
.spj--saga .merki { display: none; }
.spj--saga .urklippa {
  position: absolute; left: 50%; bottom: 210px;
  transform: translateX(-50%) rotate(1.6deg) scale(.8); transform-origin: bottom center;
}
.spj--saga .hvar-saga {
  display: block; margin-top: 18px; text-align: center;
  background: var(--rautt); color: var(--pappir); padding: 10px 20px 12px;
  font: 500 36px/1.2 'Oswald', sans-serif; letter-spacing: .04em;
}
`;var la=`/* Yfirlestrars\xED\xF0an \xE1 /per/auglysingar (yfirlestur.js). Spjaldi\xF0 sj\xE1lft er \xED spjald.css. */
.yl {
  --graent: #9ab89c; --doppur: #4f8d60; --rautt: #a8183a; --gult: #e9b64c;
  --pappir: #f2ead8; --blek: #1d1a17; --dauft: #6b645a; --lina: #cfc4ab;
  font-family: 'Roboto Condensed', sans-serif; font-size: 18px; line-height: 1.45; color: var(--blek);
  background-color: var(--graent);
  background-image: radial-gradient(circle, var(--doppur) 1.2px, transparent 1.7px);
  background-size: 9px 9px;
  min-height: 100vh; padding: 32px 16px 80px; box-sizing: border-box;
}
.yl *, .yl *::before, .yl *::after { box-sizing: border-box; }
.yl p, .yl h1, .yl h2 { margin: 0; }
.yl-innri { max-width: 1100px; margin: 0 auto; }
.yl-haus { background: var(--pappir); padding: 28px 28px 24px; margin-bottom: 28px; box-shadow: 8px 10px 0 rgba(40,60,45,.35); }
.yl-haus h1 { font: 700 40px/1.05 'Oswald', sans-serif; text-transform: uppercase; letter-spacing: .04em; color: var(--rautt); }
.yl-haus .yl-undir { font: 500 20px/1.3 'Oswald', sans-serif; letter-spacing: .03em; margin-top: 6px; }
.yl-haus p.yl-inngangur { margin-top: 16px; max-width: 70ch; }
.yl-hver { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 18px; }
.yl-hver span { font-weight: 700; }
.yl button { font: inherit; cursor: pointer; }
.yl-hnappur {
  border: 2px solid var(--blek); background: transparent; color: var(--blek);
  padding: 6px 16px; font-family: 'Oswald', sans-serif !important; font-weight: 500; letter-spacing: .04em;
}
.yl-hnappur[aria-pressed="true"], .yl-hnappur--adal { background: var(--rautt); border-color: var(--rautt); color: var(--pappir); }
.yl-hnappur:disabled { opacity: .4; cursor: default; }
.yl-hnappur:focus-visible, .yl input:focus-visible, .yl textarea:focus-visible, .yl select:focus-visible { outline: 3px solid var(--gult); outline-offset: 2px; }
.yl-stada { background: var(--pappir); padding: 18px 22px; }
.yl-villa { color: var(--rautt); font-weight: 700; }

.yl-augl { background: var(--pappir); margin-bottom: 28px; box-shadow: 8px 10px 0 rgba(40,60,45,.35); }
.yl-augl-haus {
  display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 14px;
  padding: 14px 22px; border-bottom: 2px solid var(--blek);
}
.yl-augl-haus h2 { font: 700 24px/1.2 'Oswald', sans-serif; text-transform: uppercase; letter-spacing: .04em; }
.yl-dags { color: var(--dauft); font-weight: 700; }
.yl-merki { margin-left: auto; font: 500 15px/1 'Oswald', sans-serif; letter-spacing: .05em; text-transform: uppercase; padding: 5px 10px; background: #ddd3bd; }
.yl-merki[data-stada="Sam\xFEykkt"] { background: #3f7d4f; color: #fff; }
.yl-merki[data-stada="P\xF3sta\xF0"] { background: var(--blek); color: var(--pappir); }
.yl-merki[data-stada="Sleppa"] { background: transparent; text-decoration: line-through; }
.yl-augl-efni { display: grid; grid-template-columns: minmax(0, 440px) minmax(0, 1fr); gap: 28px; padding: 22px; }
.yl-forskodun { position: relative; width: 100%; overflow: hidden; }
.yl-forskodun .spj { position: absolute; top: 0; left: 0; transform-origin: top left; }
/* Flokkurinn P\xF3stur: p\xF3stur \xE1n spjalds, bara textinn eins og hann fer \xFAt */
.yl-posttexti { white-space: pre-wrap; overflow-wrap: anywhere; background: #fff; color: #1c1e21; border-radius: 8px; padding: 16px 18px; font: 16px/1.5 -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; box-shadow: 0 1px 4px rgba(0,0,0,.25); }
.yl-posttexti small { display: block; margin-bottom: 8px; font-size: 13px; color: #65676b; }
.yl-form { display: grid; gap: 14px; align-content: start; }
.yl-form label { display: grid; gap: 4px; font-weight: 700; font-size: 16px; }
.yl-form label small { font-weight: 400; color: var(--dauft); }
.yl-tvennt { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.yl input, .yl textarea, .yl select {
  font: 18px/1.4 'Roboto Condensed', sans-serif; color: var(--blek); width: 100%;
  background: #fffaf0; border: 2px solid var(--lina); border-radius: 0; padding: 8px 10px; margin: 0;
}
.yl textarea { resize: vertical; }
.yl-adgerdir { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.yl-adgerdir p { color: var(--dauft); font-size: 16px; }
.yl-adgerdir p.yl-obreytt { color: var(--rautt); font-weight: 700; }

@media (max-width: 760px) {
  .yl { padding: 16px 16px 60px; }
  .yl-haus h1 { font-size: 30px; }
  .yl-augl-efni { grid-template-columns: minmax(0, 1fr); padding: 16px; }
  .yl-tvennt { grid-template-columns: minmax(0, 1fr); }
}
`;var Ia="https://script.google.com/macros/s/AKfycbzQ-oaSyVQpcWQO2UkB0BkZToo-RlIdZR2Ap3iYBsb7BnAH4wkpNlWotDb_b9rdFHnG/exec",da="per-yfirlestur-lykill",pa="per-yfirlestur-hver",Na="https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Roboto+Condensed:ital,wght@0,400;0,700;1,400&family=Yellowtail&display=swap",za=["sun","m\xE1n","\xFEri","mi\xF0","fim","f\xF6s","lau"],ua=["jan","feb","mar","apr","ma\xED","j\xFAn","j\xFAl","\xE1g\xFA","sep","okt","n\xF3v","des"],le=["flokkur","meginmal","undirskrift","heimild","postur","birta","stada","athugasemd"];function Da(){if(document.getElementById("per-yfirlestur-css"))return;let p=document.createElement("link");p.rel="stylesheet",p.href=Na,document.head.appendChild(p);let l=document.createElement("style");l.id="per-yfirlestur-css",l.textContent=oa+`
`+la,document.head.appendChild(l)}function lt(p,l,g){let d=document.createElement(p);return l&&(d.className=l),g!=null&&(d.textContent=g),d}function Oa(p){let l=/^(\d{4})-(\d\d)-(\d\d)$/.exec(p||"");if(!l)return"";let g=new Date(Number(l[1]),Number(l[2])-1,Number(l[3]));return za[g.getDay()]+" "+g.getDate()+". "+ua[g.getMonth()]}function Ra(p){let l=/^(\d{4})-(\d\d)-(\d\d) (\d\d:\d\d)/.exec(p||"");return l?Number(l[3])+". "+ua[Number(l[2])-1]+" kl. "+l[4]:""}function fa(p){Da(),p.innerHTML=sa;let l=y=>p.querySelector('[data-yl="'+y+'"]'),{lykill:g}=zt("k",da),d=St(pa),L={auglysingar:[],stodur:[],nofn:[]},N={};function x(y,H){let w=l("stada");w.hidden=!y,w.textContent=y||"",w.classList.toggle("yl-villa",!!H)}function R(y){return ie(Ia,{...y,k:g}).then(H=>(H.rangurLykill&&ft(da,""),H))}function Z(y){let H=y.querySelector(".spj");if(!H){y.style.height="";return}let w=y.clientWidth/1080;y.style.height=Math.round(1350*w)+"px",H.style.transform="scale("+w+")"}let G=typeof ResizeObserver=="function"?new ResizeObserver(y=>y.forEach(H=>Z(H.target))):null;function F(){let y=l("hver");for(y.hidden=!1;y.children.length>1;)y.removeChild(y.lastChild);L.nofn.forEach(H=>{let w=lt("button","yl-hnappur",H);w.type="button",w.setAttribute("aria-pressed",String(H===d)),w.addEventListener("click",()=>{d=H,ft(pa,H),F()}),y.appendChild(w)})}function q(y,H,w){let A=lt("label");return A.appendChild(document.createTextNode(y)),w&&A.appendChild(lt("small","",w)),A.appendChild(H),A}function P(y){let H=y,w=lt("article","yl-augl"),A=lt("div","yl-augl-haus"),X=lt("h2"),st=lt("span","yl-dags"),c=lt("span","yl-merki");A.append(st,X,c),w.appendChild(A);let h=lt("div","yl-augl-efni"),j=lt("div","yl-forskodun");j.setAttribute("aria-label","Forsko\xF0un spjaldsins"),h.appendChild(j);let E=lt("form","yl-form"),_={};function T(Y,K,a){let f=lt(K);return a&&(f.type=a),K==="textarea"&&(f.rows=Y==="meginmal"?7:Y==="postur"?5:2),_[Y]=f,f}E.appendChild(q("Flokkur",T("flokkur","input","text")));let B=q("Augl\xFDsingin",T("meginmal","textarea"),"Fyrsta setningin ver\xF0ur feitletru\xF0");E.appendChild(B);let z=lt("div","yl-tvennt");z.appendChild(q("Undirskrift",T("undirskrift","input","text"),"Ne\xF0st til h\xE6gri, m\xE1 vera t\xF3m")),z.appendChild(q("Sm\xE1tt letur undir",T("heimild","input","text"),"M\xE1 vera t\xF3mt")),E.appendChild(z),E.appendChild(q("Texti me\xF0 p\xF3stinum",T("postur","textarea"),"Fer \xE1 Facebook og Instagram me\xF0 myndinni"));let D=lt("div","yl-tvennt");D.appendChild(q("Fer \xED lofti\xF0",T("birta","input","date")));let rt=T("stada","select");L.stodur.forEach(Y=>{let K=lt("option","",Y);K.value=Y,rt.appendChild(K)}),D.appendChild(q("Sta\xF0a",rt)),E.appendChild(D),E.appendChild(q("Athugasemd",T("athugasemd","textarea"),"Til \xD3la, fer ekki \xE1 spjaldi\xF0"));let it=lt("div","yl-adgerdir"),pt=lt("button","yl-hnappur yl-hnappur--adal","Vista");pt.type="submit";let mt=lt("button","yl-hnappur","Afturkalla");mt.type="button";let at=lt("p");at.setAttribute("aria-live","polite"),it.append(pt,mt,at),E.appendChild(it),h.appendChild(E),w.appendChild(h);function Et(){let Y={};return le.forEach(K=>Y[K]=_[K].value),Y}function Ct(){let Y=Et();return le.filter(K=>Y[K]!==(H[K]||""))}function gt(Y){let K=Et();X.textContent=K.flokkur||H.nafn,st.textContent=Oa(K.birta)||"Engin dagsetning",c.textContent=K.stada,c.setAttribute("data-stada",K.stada);let a=K.flokkur.trim()==="P\xF3stur";B.hidden=z.hidden=a,j.innerHTML=a?'<div class="yl-posttexti"><small>P\xF3stur \xE1n spjalds'+(K.athugasemd.trim()?". "+It(K.athugasemd.trim()):"")+"</small>"+It(K.postur)+"</div>":ia(K),Z(j);let f=Ct();N[H.nafn]=f.length>0,pt.disabled=mt.disabled=!f.length,Y?(at.textContent=Y,at.className=""):f.length?(at.textContent="\xD3vista\xF0ar breytingar",at.className="yl-obreytt"):(at.textContent=H.breytt&&H.breyttAf?"S\xED\xF0ast vista\xF0 "+Ra(H.breytt)+" af "+H.breyttAf:"",at.className="")}function xt(Y){le.forEach(K=>_[K].value=Y[K]||"")}return xt(y),le.forEach(Y=>{_[Y].addEventListener(Y==="stada"||Y==="birta"?"change":"input",()=>gt())}),mt.addEventListener("click",()=>{xt(H),gt()}),E.addEventListener("submit",Y=>{if(Y.preventDefault(),!d){gt("Veldu fyrst hver \xFE\xFA ert, efst \xE1 s\xED\xF0unni."),at.className="yl-obreytt",l("hver").scrollIntoView({behavior:"smooth",block:"center"});return}let K={};Ct().forEach(a=>K[a]=_[a].value),pt.disabled=mt.disabled=!0,at.textContent="Vista \u2026",R({action:"vista",nafn:H.nafn,hver:d,breytt:H.breytt,reitir:K}).then(a=>{if(a.arekstur){H=a.auglysing,gt(a.villa),at.className="yl-obreytt";return}if(!a.ok)throw new Error(a.rangurLykill?"Hlekkurinn gildir ekki lengur.":a.villa);H=a.auglysing,xt(H),gt()}).catch(a=>{gt("T\xF3kst ekki a\xF0 vista. "+a.message),at.className="yl-obreytt"})}),G&&G.observe(j),setTimeout(gt,0),w}function nt(){let y=l("listi");y.innerHTML="";let H=A=>A.birta||"9999",w=L.auglysingar.slice().sort((A,X)=>H(A)<H(X)?-1:H(A)>H(X)?1:0);w.forEach(A=>y.appendChild(P(A))),x(w.length?"":"Engar augl\xFDsingar komnar inn enn\xFE\xE1.")}if(window.addEventListener("beforeunload",y=>{Object.values(N).some(Boolean)&&(y.preventDefault(),y.returnValue="")}),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>p.querySelectorAll(".yl-forskodun").forEach(Z)),!g){x("\xDEessi s\xED\xF0a opnast me\xF0 hlekknum sem \xD3li sendi. Biddu hann um hlekkinn.",!0);return}R({action:"lesa"}).then(y=>{if(!y.ok){x(y.rangurLykill?"Hlekkurinn gildir ekki. Biddu \xD3la um n\xFDjan.":"Villa: "+y.villa,!0);return}L=y,L.nofn.indexOf(d)===-1&&(d=""),F(),nt()}).catch(y=>x(y.message+" Reyndu a\xF0 endurhla\xF0a s\xED\xF0una.",!0))}var Ba={stada:Ke,birta:Xe,stjorn:$e,pressa:ea,hlekkir:na,yfirlestur:fa},Ua={stada:!0,birta:!0,stjorn:!0,yfirlestur:!0},Va={stada:!0,birta:!0,pressa:!0,hlekkir:!0};function va(){let p=document.querySelectorAll("[data-nafir]");if(p.length){if(!document.getElementById("nafir-css")){let l=document.createElement("style");l.id="nafir-css",l.textContent=De,document.head.appendChild(l)}document.querySelector('[data-verkefni]:not([data-verkefni="nafir"])')||Ve(),p.forEach(function(l){let g=l.getAttribute("data-nafir"),d=Ba[g];if(!(!d||l.hasAttribute("data-nafir-raest"))&&(l.setAttribute("data-nafir-raest",""),Va[g]&&document.body.classList.add("nafir-beige"),d(l),Ua[g])){let L=l.getAttribute("data-verkefni")==="per"?"per":"nafir";(l.querySelector(".yl-innri")||l.firstElementChild||l).prepend(Fe(L))}})}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",va):va();})();
//# sourceMappingURL=nafir.js.map
