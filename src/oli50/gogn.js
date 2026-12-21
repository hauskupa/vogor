// Óli 50: allt efni sem getur breyst á síðunum, á einum stað.
//
// Aur-númerið og tengingin við Supabase eru ekki hér heldur í embed-inu í
// Webflow (data-aur, data-url, data-lykill), því repo-ið er opið öllum.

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

// Sömu mörk og í gagnagrunninum (vinnusvaedi/oli50/supabase.sql)
export const MORK = { nafn: 80, kvedja: 500 };
