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
  // Línan sést ekki ef hvort tveggja er tómt
  husidOpnar: "19:00",
  byrjar: "20:00",
  inngangur: "Ég ætlaði nú bara að halda upp á fimmtugsafmælið mitt. Svo fór ég að telja upp tónlistarverkefnin sem ég hef bardúsað við í gegnum tíðina og þá fór hugmyndin aðeins að vinda upp á sig.\n\nMig langar því að bjóða þér í Tónabíó til að fagna með mér! Við byrjum á léttum veitingum áður en við færum okkur inn í salinn, þar sem ég ætla aðeins að rifja upp árin. Tónleikarnir verða ekki langir, um einn og hálfur tími, og að þeim loknum tekur við almennilegt afmælispartý.",
  lengd: "Hvert atriði er 2 til 3 lög.",
  kynnir: "Sverrir Þór heldur utan um að allt gangi vel fyrir sig, og aldrei að vita nema hann taki lagið.",
};

export const DAGSKRA = [
  { nafn: "Fyrri hluti", atridi: ["Sullaveiki Bandormurinn", "JOHL IUJV", "Náttfari", "Blindfold / Ampop", "Haugar"] },
  { nafn: "Seinni hluti", atridi: ["Stafrænn Hákon", "Opandolfo", "Per:Segulsvið", "Allir á svið"] },
];

// Skjárinn og samþykktin geta sýnt kveðju sem pakka (dálkurinn gift). Gestasíðan
// býður það ekki lengur, svo þetta er bara í notkun ef pakki er til í grunninum.
const PAKKAR = {
  salur: "Smá biti af salnum",
  veitingar: "Snittur á línuna",
  bjor: "Bjór á böndin",
  baukur: "Klink í baukinn",
  annad: "Öðruvísi pakki",
};

// Óþekkt id má ekki stöðva skjáinn
export function pakkaheiti(id) {
  return Object.hasOwn(PAKKAR, id) ? PAKKAR[id] : "Pakki";
}

// Sömu mörk og í gagnagrunninum (vinnusvaedi/oli50/supabase.sql)
export const MORK = { nafn: 80, kvedja: 500 };
