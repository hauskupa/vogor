// Óli 50: allt efni sem getur breyst á síðunum, á einum stað.
//
// Aur-númerið, baukurinn og tengingin við Supabase eru ekki hér heldur í
// embed-inu í Webflow (data-aur, data-baukur, data-kennitala, data-url,
// data-lykill), því repo-ið er opið öllum.

export const KVOLDID = {
  dagur: "Laugardagur 30. janúar 2027",
  iso: "2027-01-30",
  stutt: "30.01.2027",
  stadur: "Tónabíó",
  // Ókomið. Línan birtist um leið og annað er fyllt út, t.d. "19:00"
  husidOpnar: "",
  byrjar: "",
  inngangur: "Hljómsveitirnar mínar síðustu 30 ár á einu kvöldi.",
  kynnir: "Kynnir er Sveppi",
};

export const DAGSKRA = [
  { nafn: "Fyrri hluti", atridi: ["Sullaveiki Bandormurinn", "JOHL IUJV", "Náttfari", "Blindfold / Ampop", "Haugar"] },
  { nafn: "Seinni hluti", atridi: ["Stafrænn Hákon", "Opandolfo", "Per:Segulsvið", "Allir á svið"] },
];

// Pakkarnir á gjafaborðinu. id fer í gagnagrunninn og má ekki breytast eftir að
// gestir byrja að senda, hitt má allt breytast. krafa: merkimiðinn má ekki vera
// auður og þetta er sagt ef hann er það. peningar: sýnir reikninginn og Aur.
// askja: það sem stendur á skjánum þegar pakkinn opnast. Nafn gefandans kemur
// sér, svo textinn passi hvort sem einn gefur eða fleiri
export const PAKKAR = [
  { id: "salur", nafn: "Upp í salinn", askja: "Smá biti af salnum", peningar: true, daemi: "Ég á þá þennan stól." },
  { id: "veitingar", nafn: "Upp í veitingarnar", askja: "Snittur á línuna", peningar: true, daemi: "Fáðu þér líka sjálfur." },
  { id: "bjor", nafn: "Bjór á böndin", askja: "Bjór á böndin", peningar: true, daemi: "Trommarinn fær fyrstur." },
  { id: "baukur", nafn: "Beint í baukinn", askja: "Klink í baukinn", peningar: true, daemi: "Til hamingju með afmælið!" },
  { id: "annad", nafn: "Öðruvísi pakki", askja: "Öðruvísi pakki", daemi: "Kaffibolli, fjallganga, lag sem þú verður að heyra…", krafa: "Skrifaðu hvað er í pakkanum." },
];

// Heitið á skjánum og í samþykktinni. Óþekkt id má ekki stöðva skjáinn
export function pakkaheiti(id) {
  const p = PAKKAR.find((x) => x.id === id);
  return p ? p.askja : "Pakki";
}

// Sömu mörk og í gagnagrunninum (vinnusvaedi/oli50/supabase.sql)
export const MORK = { nafn: 80, kvedja: 500 };
