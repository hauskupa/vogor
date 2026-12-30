# Æfingasíðan (permixer með köflum)

Lagalisti, kaflar með hljómum og texta, og mixer fyrir stemin á einni síðu.
Gerð fyrir æfingar fyrir jólatónleikana 12.12.2026. Kóðinn er
`src/permixer.js` (viðmót) og `src/stemEngine.js` (spilun og samstilling, sú
sama og gamla /permixer notar).

## Uppsetning í Webflow

Notar strúktúr-safnið (það sem /per-songstructure sýnir). Síðan þarf bara
CMS-listann; JS felur hann og teiknar viðmótið sjálft, svo ekkert þarf að
stíla í Designer.

1. **Tveir reitir í safninu**
   - **Rásir**: Plain text, multi-line. Ein rás á línu: `heiti: slóð`
     ```
     drums: https://dl.dropboxusercontent.com/…/DRUMS.mp3?rlkey=…&raw=1
     bass: https://…
     vocals: https://…
     ```
     Heitið má vera hvað sem er. Það ræður hópnum í mixernum (sjá neðar) og
     birtist sem `Guitar 1` fyrir `guitar1`.
   - **Kaflatímar**: Plain text. Byrjun hvers kafla í sömu röð og kaflarnir,
     `m:ss` aðskilið með kommu: `0:00, 0:40, 1:20, 2:00`. Valfrjálst; án þeirra
     virkar allt nema hopp á kafla, kaflalúppa og merking á núverandi kafla.
     Brot úr sekúndu eru leyfð (`0:13.45`) og þarf til að lúppan haldi takti:
     heil sekúnda skeikar allt að einu slagi. **Kafli án hljóma og texta sést
     ekki og fær engan tíma** (t.d. trommuintro), annars hliðrast allir hinir.

2. **Embed í collection-atriðinu** (hvar sem er inni í atriðinu). Hvert `[…]`
   er sett inn með **+ Add Field**:
   ```html
   <div hidden data-pm-song="[Slug]" data-pm-title="[Name]" data-pm-stems="[Rásir]" data-pm-times="[Kaflatímar]"></div>
   ```

   **Stemin í öðru safni (LiveParts):** í stað Rása-reitsins má setja
   Reference-reit í kaflasafnið sem vísar á lagið í LiveParts, og eitt
   `data-stem-<heiti>` á hverja rás, sett inn með + Add Field úr referenced
   item. Tómar rásir eru hunsaðar; heitið á eftir `data-stem-` ræður hópnum.
   ```html
   <div hidden data-pm-song="[Slug]" data-pm-title="[Name]" data-pm-times="[Kaflatímar]"
     data-stem-drums="[LivePart: Drums]"
     data-stem-perc="[LivePart: Perc]"
     data-stem-bass="[LivePart: Bass]"
     …></div>
   ```

3. **Kaflahólfin** sem fyrir eru í atriðinu eru lesin óbreytt. Hólf er
   foreldri `[data-chords]`-elementsins og í því eru:
   - fyrirsögn: fyrsta `h1`–`h4`
   - hljómar: `data-chords` (eða texti elementsins)
   - texti: `.w-richtext`
   - endurtekningar: síðasta barn `.kafli-repeat`, ef það er tala

   Hólf án hljóma og texta eru hunsuð.

4. **Staðsetning (valfrjálst)**: tómt `<div data-pm-app></div>` þar sem
   viðmótið á að koma. Annars fer það beint á undan CMS-listanum.

Lag án Rása sýnir bara kafla og hljóma. Slóð á lag: `/síðan#slug`.

## Hópar í mixernum

Fyrsta regla sem passar við heiti rásar (lágstafir) ræður:

| Hópur | Heiti sem passa |
|---|---|
| Taktur | drum, kick, snare, perc, bass |
| Kassagítarar | acoustic, akust, kassa |
| Rafgítarar | guit, gítar, gtr |
| Hljómborð | piano, keys, organ, synth, rhodes |
| Söngur | vocal, vox, voice, söng, rödd, kór, backing |
| Blástur | trombone, trumpet, sax, horn, brass |
| Annað | allt annað |

Hver hópur á sinn lit í mixernum (`COLORS` í `src/permixer.js`); bassinn er með eigin lit.

## Tónleikaröð, kynningar og nótur

Með lykli í slóðinni (`/per/jolamixer?k=…`) sækir síðan lagalista bandsins úr
Google Sheet (`src/permixerSetlist.js`; bakendinn og Sheet-ið eru í private
hub-repo-inu). Lykillinn er sá sami og á `/per/auglysingar` og vafrinn man hann,
svo hver sem hefur opnað annan hlekkinn fær hinn líka.

- Vinstri dálkurinn sýnir lögin í tónleikaröð, fjölda og heildarlengd, og
  „Utan lagalista“ fyrir CMS-lög sem eru ekki á listanum.
- Lög á listanum sem eru ekki komin í CMS birtast með kynningu og nótum en án
  mixers. Tengingin er slóð lagsins (`data-pm-song`), svo lag sem er sett í CMS
  með sömu slóð fær mixerinn sjálfkrafa.
- Við hvert lag: kynning (sagan á undan laginu), nótur frá æfingum og lengd.
  Vistað undir nafninu sem er valið í „Ég er“.
- „Breyta röð“: lög eru dregin til á punktunum vinstra megin (mús eða fingur),
  líka niður í „Utan lagalista“ og þaðan upp á listann. ↑ ↓ færa lag, × tekur
  það af listanum, + setur það á. „Vista röð“ vistar fyrir alla og er
  alltaf sýnilegt neðst í dálkinum; nafnið er valið þar ef það vantar.
- Örvatakkar ← → fara á fyrra og næsta lag í röðinni.
- Allt skráist í Log-flipann í Sheet-inu, með gamla og nýja gildinu.
- Röð sem er vistuð á öðru tæki birtist án endurhleðslu: síðan spyr Sheet-ið
  á 30 sekúndna fresti og um leið og hún kemur aftur í forgrunn. Lagið sem er
  opið helst opið. Ekkert er sótt á meðan röðinni er breytt, og lag með
  óvistuðum reitum heldur línunni sem var breytt (svo árekstrarvörnin grípi).
  „Röðin sótt kl. …“ efst segir hvenær síðast tókst að sækja.

Án lykils virkar síðan eins og áður, í röð CMS-listans, en efst stendur að
þetta sé ekki tónleikaröðin og þar má líma hlekk bandsins. Það þarf á
heimaskjá iPads: sú útgáfa hefur sína eigin geymslu og lykillinn er farinn úr
slóðinni. Webflow-röðunin á listanum skiptir þá bara máli.

**Aðrar síður en Jólamixer** (t.d. `/mixer`): setja `data-pm-setlist="off"` á
embed-ið við hlið `data-pm-song` (eða á `[data-pm-app]`). Þá er Sheet-ið aldrei
sótt, þótt vafrinn sé með lykilinn, og röð CMS-listans gildir. ← → og
„Næst:“ virka eftir þeirri röð.

### Hljómsveitir, stilling og nótur

Valfrjálst, notað á `/mixer`. Artist, TUNING og Structure eru reitir sem eru
þegar til (Artist í kaflasafninu, hinir í LiveParts gegnum Stem):

```html
<div hidden data-pm-setlist="off" data-pm-song="[Slug]" data-pm-title="[Name]"
  data-pm-band="[Artist: Name]" data-pm-tuning="[Stem: TUNING]"
  data-stem-drums="…" …></div>
```

- `data-pm-band`: listinn skiptist undir heiti hljómsveitanna (bara með
  `data-pm-setlist="off"`). Lög sömu sveitar safnast saman og sveitirnar koma í
  röð dagskrárinnar á `/oli50` (`src/oli50/gogn.js`), svo Artist í CMS þarf að
  heita það sama og þar. Aðrar sveitir koma á eftir. Innan sveitar gildir röð
  CMS-listans. Smellur á heitið opnar
  `/mixer?band=stafraenn-hakon`, sem sýnir bara þeirra lög: hlekkurinn til að
  senda bandinu.
- `data-pm-tuning`: gítarstillingin, undir titlinum og efst í sviðsham.
- `data-pm-notes`: nótur um uppbyggingu. Custom attribute (gildi t.d. `on`) á
  Rich Text elementi í atriðinu, tengdu við Structure úr Stem. Webflow býður
  ekki Rich text reiti í embed-i. Í sviðsham birtast nóturnar ef lagið er ekki
  með neina kafla.
- Reitur sem er skrifaður sem `[Heiti]` í stað + Add Field er hunsaður.

## Á síðunni

- Bilslá: play/pause
- Lúppa: A setur byrjun og B enda þar sem lagið er statt, L kveikir og slekkur
  (takkar eða lyklaborð). Hraði 50, 75, 85 og 100% með sömu tónhæð. Hvort
  tveggja geymist í tækinu, per lag.
- Smellt á kafla (stikan eða fyrirsögn kaflans): hoppar þangað og spilar
- ↻ við kafla lúppar hann, frá byrjun hans að byrjun næsta kafla. Aftur á ↻
  slekkur og lagið heldur áfram.
- Rás sem hlóðst ekki er yfirstrikuð, telst ekki með og sóló á henni þaggar
  ekki hinar.
- Transpose breytir hljómaheitunum, ekki hljóðinu. Tækið man tóninn per lag.
- Mix (styrkur, pan, mute, solo) geymist á meðan síðan er opin, per lag

## Sviðshamur (iPad á statífi á tónleikunum)

Takkinn „Sviðshamur“ efst til hægri. Bara hljómar og texti yfir allan
skjáinn; letrið er stillt svo allt lagið passi án skruns (1–3 dálkar eftir
lengd og hvort tækið snýr langsum eða upp á rönd). Sýnin (Bæði/Hljómar/Texti)
úr venjulega hamnum gildir líka þar.

- Transpose: − og + við tóntegundina efst. Sami tónn og í venjulega hamnum,
  geymdur í tækinu per lag, svo hann heldur sér eftir endurhleðslu.

- Næsta/fyrra lag: ýta á hægri/vinstri brún, strjúka, örvatakkar eða
  PageUp/PageDown (Bluetooth-fótstig). Esc eða × lokar.
- Skjárinn slokknar ekki á meðan (Wake Lock, iPadOS 16.4+). Safari veitir það
  bara í kjölfar snertingar og `requestFullscreen` eyðir henni, svo `keepAwake`
  verður að vera á undan. Takist það ekki birtist viðvörun neðst á skjánum.
  Til öryggis: stilla Auto-Lock á iPadinum á „Never“ fyrir tónleikana og
  slökkva á Low Power Mode.
- Tækið man haminn: endurhlaðin síða opnast beint í honum.
- „Til baka“-strok Safari lokar honum ekki (hann á eigin færslu í sögunni).
- Síðasta tónleikaröð er geymd í tækinu og birtist strax, á undan svari
  Sheet-sins. Ekki er hægt að breyta röð eða nótum fyrr en svarið er komið
  (annars færi vistun fram hjá árekstrarvörninni). Náist Sheet-ið ekki stendur
  geymda röðin, með athugasemd, og síðan reynir aftur sjálf. Síðan sjálf þarf
  samt net til að hlaðast, svo best er að opna hana áður en komið er á staðinn
  og endurhlaða ekki.
- Ný röð af öðru tæki uppfærir númerið og „Næst:“ án þess að skipta um lag.
  Sé lagið sem er opið tekið af listanum fer hægri brúnin á lagið sem tók
  sætið. Án lykils stendur „ekki tónleikaröðin“ við númerið.

## Deploy

`main.js` er sett inn site-wide í Site settings → Custom code, læst á commit.
Eftir push: `npm run webflow` prentar línurnar sem á að líma inn. Sjá
WEBFLOW_ALBUM_MIXER.md, „Að setja nýja útgáfu í loftið“.
