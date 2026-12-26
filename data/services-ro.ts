import type { ServiceData, ServiceSlug } from "./services";

type ServiceText = Pick<
  ServiceData,
  | "title"
  | "shortTitle"
  | "subtitle"
  | "metaTitle"
  | "metaDescription"
  | "category"
  | "heroAlt"
  | "sections"
>;

export const servicesRo: Record<ServiceSlug, ServiceText> = {
  "back-pain": {
    title: "Reabilitare pentru dureri de spate și gât",
    shortTitle: "Spate și gât",
    subtitle:
      "Evaluarea mișcării și un program individual pentru reducerea treptată a limitărilor și revenirea la activitățile obișnuite.",
    metaTitle: "Reabilitare pentru dureri de spate în Chișinău | Kineto One",
    metaDescription:
      "Reabilitare fizică pentru dureri și rigiditate la spate și gât în Chișinău. Evaluarea stării și program individual de exerciții.",
    category: "Durere și limitări",
    heroAlt:
      "Imagine ilustrativă: palmele susțin spatele unei persoane în timpul unui exercițiu pe saltea",
    sections: [
      {
        heading: "Când să apelați la reabilitare",
        paragraphs: [
          "Durerea, rigiditatea și limitarea mișcării la spate sau gât pot afecta munca, odihna și activitatea fizică obișnuită. Cauzele și efortul permis diferă, de aceea totul începe cu evaluarea stării actuale.",
          "Dacă durerea a apărut brusc, se intensifică sau este însoțită de amorțeală, slăbiciune, febră ori alte simptome alarmante, adresați-vă mai întâi unui medic.",
        ],
      },
      {
        heading: "Cum se construiește programul",
        paragraphs: [
          "La prima vizită, specialistul discută istoricul simptomelor, evaluează amplitudinea de mișcare disponibilă și vorbește cu dumneavoastră despre obiective. Apoi se alege succesiunea de exerciții și tehnici manuale, în limitele competenței profesionale a studioului.",
        ],
        items: [
          "recuperarea treptată a mobilității",
          "exerciții pentru controlul și rezistența musculară",
          "recomandări pentru exerciții de sine stătătoare",
          "evaluarea regulată a reacției la efort",
        ],
      },
      {
        heading: "La ce să vă așteptați",
        paragraphs: [
          "Ritmul depinde de cauza limitărilor, de durata simptomelor, de starea generală și de regularitatea ședințelor. Programul se ajustează în funcție de observațiile dumneavoastră și nu înlocuiește diagnosticul sau tratamentul medical, atunci când acestea sunt necesare.",
        ],
      },
    ],
  },
  "sports-rehab": {
    title: "Reabilitare sportivă",
    shortTitle: "Sport",
    subtitle:
      "Recuperarea treptată a forței, coordonării și toleranței la efort după un traumatism, o operație sau o pauză.",
    metaTitle: "Reabilitare sportivă în Chișinău | Kineto One",
    metaDescription:
      "Recuperare individuală după traumatisme sportive și operații: mișcare, forță, coordonare și revenire treptată la antrenamente.",
    category: "Revenire la activitate",
    heroAlt:
      "Imagine ilustrativă: un bărbat face exerciții de întindere așezat pe o terasă",
    sections: [
      {
        heading: "Revenirea la efort fără grabă",
        paragraphs: [
          "După un traumatism este important să recuperați nu doar confortul în repaus, ci și capacitatea de a executa mișcările specifice sportului dumneavoastră. Durata depinde de tipul leziunii, de etapa de vindecare și de recomandările medicului curant.",
        ],
      },
      {
        heading: "Ce include programul",
        paragraphs: [
          "Programul pornește de la mișcări de bază și ajunge la exerciții sportive mai complexe. Efortul crește doar după evaluarea reacției la etapa anterioară.",
        ],
        items: [
          "recuperarea amplitudinii de mișcare disponibile",
          "dezvoltarea forței și a rezistenței musculare",
          "antrenarea echilibrului și a coordonării",
          "revenirea treptată la alergare, sărituri și schimbări de direcție",
        ],
      },
      {
        heading: "Colaborare",
        paragraphs: [
          "După o operație sau un traumatism serios, programul ține cont de restricțiile medicale și de protocolul de recuperare. La nevoie, studioul vă cere să coordonați efortul cu medicul sau cu alt specialist de profil.",
        ],
      },
    ],
  },
  "post-op": {
    title: "Reabilitare după operații",
    shortTitle: "După operații",
    subtitle:
      "Efort fizic dozat, ținând cont de etapa de vindecare, de recomandările medicului și de activitățile dumneavoastră zilnice.",
    metaTitle: "Reabilitare după operații în Chișinău | Kineto One",
    metaDescription:
      "Reabilitare fizică după operații ortopedice în Chișinău. Recuperarea treptată a mișcării, forței și activităților zilnice.",
    category: "După tratament",
    heroAlt:
      "Imagine ilustrativă: pe gamba unei persoane se fixează o orteză de susținere",
    sections: [
      {
        heading: "Când începe recuperarea",
        paragraphs: [
          "Momentul începerii și volumul reabilitării depind de tipul operației, de starea țesuturilor și de recomandările chirurgului. Înainte de prima vizită, pregătiți extrasul medical și restricțiile de efort, dacă vi le-au prescris.",
        ],
      },
      {
        heading: "Etapele programului",
        paragraphs: [
          "Programul începe cu exerciții accesibile la etapa actuală și devine treptat mai complex. Specialistul urmărește toleranța la efort și ajustează exercițiile.",
        ],
        items: [
          "mișcare zilnică în siguranță, în limitele restricțiilor prescrise",
          "recuperarea treptată a amplitudinii",
          "întărirea musculaturii și dezvoltarea rezistenței",
          "revenirea la muncă, plimbări și activitatea aleasă",
        ],
      },
      {
        heading: "Colaborarea cu medicul",
        paragraphs: [
          "Reabilitarea fizică completează supravegherea medicală și nu o înlocuiește. Dacă apar schimbări ale simptomelor sau îndoieli privind efortul permis, este necesară consultația medicului curant.",
        ],
      },
    ],
  },
  neurology: {
    title: "Reabilitare neurologică",
    shortTitle: "Neurologie",
    subtitle:
      "Program individual pentru mișcare, echilibru și autonomie în viața de zi cu zi, ținând cont de posibilitățile actuale.",
    metaTitle: "Reabilitare neurologică în Chișinău | Kineto One",
    metaDescription:
      "Reabilitare neurologică fizică în Chișinău: mișcare, echilibru, coordonare și abilități zilnice, după un program individual.",
    category: "Afecțiuni neurologice",
    heroAlt:
      "Imagine ilustrativă: o persoană desculță stă pe o saltea și îi rulează marginea",
    sections: [
      {
        heading: "Obiectivele reabilitării neurologice",
        paragraphs: [
          "După un accident vascular cerebral, un traumatism cranio-cerebral sau în alte afecțiuni neurologice, posibilitățile și ritmul de recuperare diferă. Programul se construiește în jurul funcțiilor concrete care contează pentru persoană în viața de zi cu zi.",
        ],
      },
      {
        heading: "La ce se poate lucra",
        paragraphs: [
          "Exercițiile se aleg după evaluare și se revizuiesc pe măsură ce apar schimbări. Prioritare rămân siguranța și utilitatea practică a mișcărilor.",
        ],
        items: [
          "controlul poziției corpului și transferul greutății",
          "echilibrul în poziție șezândă și în picioare",
          "elemente de mers și deplasare",
          "coordonare și activități funcționale zilnice",
        ],
      },
      {
        heading: "Implicarea apropiaților și a echipei medicale",
        paragraphs: [
          "Cu acordul persoanei, în proces pot fi implicați apropiații. Programul ține cont de recomandările medicului și ale altor specialiști, mai ales când se schimbă starea sau tratamentul medicamentos.",
        ],
      },
    ],
  },
  joints: {
    title: "Reabilitarea articulațiilor",
    shortTitle: "Articulații",
    subtitle:
      "Exerciții pentru mobilitatea, forța și stabilitatea articulațiilor după traumatisme, operații sau o perioadă lungă de activitate redusă.",
    metaTitle: "Reabilitarea articulațiilor în Chișinău | Kineto One",
    metaDescription:
      "Reabilitare individuală a umărului, genunchiului, șoldului și gleznei: mișcare, forță și controlul efortului.",
    category: "Durere și limitări",
    heroAlt:
      "Imagine ilustrativă: verificarea mișcării genunchiului unei persoane întinse pe o masă de tratament",
    sections: [
      {
        heading: "Ce urmărește programul",
        paragraphs: [
          "Limitarea mișcării, senzația de instabilitate și scăderea forței pot apărea după un traumatism, o operație sau o perioadă de activitate redusă. Înainte de efort este important să înțelegem starea actuală și restricțiile medicale.",
        ],
      },
      {
        heading: "De la mobilitate la funcție",
        paragraphs: [
          "Programul avansează treptat și este legat de acțiunile pe care doriți să le recuperați: mers, urcatul scărilor, folosirea brațelor sau mișcări sportive.",
        ],
        items: [
          "amplitudine disponibilă și controlată",
          "forța mușchilor din jurul articulației",
          "coordonare și echilibru",
          "toleranța la efortul zilnic sau sportiv",
        ],
      },
      {
        heading: "Urmărirea reacției",
        paragraphs: [
          "Intensitatea se schimbă în funcție de cum vă simțiți și de semnele obiective din timpul execuției. Durerea puternică, umflarea sau înrăutățirea funcției impun revizuirea efortului și, la nevoie, consultația medicului.",
        ],
      },
    ],
  },
  kinesiotherapy: {
    title: "Kinetoterapie",
    shortTitle: "Kinetoterapie",
    subtitle:
      "Exerciții alese individual pentru dezvoltarea mișcării, forței, coordonării și încrederii în activitățile zilnice.",
    metaTitle: "Kinetoterapie în Chișinău | Kineto One",
    metaDescription:
      "Ședințe individuale de kinetoterapie în Chișinău: evaluarea mișcării, efort dozat și dezvoltarea treptată a funcțiilor corpului.",
    category: "Mișcare și prevenție",
    heroAlt:
      "Imagine ilustrativă: exercițiu cu bandă elastică sub supraveghere",
    sections: [
      {
        heading: "Ce este kinetoterapia",
        paragraphs: [
          "Kinetoterapia folosește mișcarea și efortul fizic dozat ca parte a procesului de reabilitare. Exercițiile se aleg în funcție de posibilitățile actuale, de obiectivele și limitările persoanei.",
        ],
      },
      {
        heading: "Cum decurge ședința",
        paragraphs: [
          "Mai întâi, specialistul evaluează mișcările de bază și discută obiectivele. În ședință se exersează un număr mic de exerciții, cu criterii clare de execuție.",
        ],
        items: [
          "exerciții cu greutatea propriului corp",
          "exerciții cu benzi elastice și rezistență mică",
          "exerciții de coordonare și echilibru",
          "exerciții acasă, în volumul convenit",
        ],
      },
      {
        heading: "Cum se schimbă programul",
        paragraphs: [
          "Efortul crește treptat, atunci când mișcarea este executată cu siguranță și fără reacții nedorite. În cazul restricțiilor medicale, programul se coordonează cu recomandările medicului de profil.",
        ],
      },
    ],
  },
  massage: {
    title: "Masaj terapeutic",
    shortTitle: "Masaj",
    subtitle:
      "Tehnici manuale pentru tensiunea musculară, ca serviciu separat sau ca parte a unui program de recuperare activă.",
    metaTitle: "Masaj terapeutic în Chișinău | Kineto One",
    metaDescription:
      "Masaj terapeutic pentru tensiunea musculară, în Chișinău. Tehnicile se aleg individual, după stare și obiective.",
    category: "Recuperare și relaxare",
    heroAlt:
      "Imagine ilustrativă: mâini care masează mușchii din partea superioară a spatelui",
    sections: [
      {
        heading: "Când poate fi potrivit masajul",
        paragraphs: [
          "Masajul poate fi folosit în caz de tensiune musculară, senzație de oboseală sau ca parte a unei reabilitări complexe. Înainte de ședință, specialistul întreabă despre starea dumneavoastră și posibilele contraindicații.",
        ],
      },
      {
        heading: "Cum se aleg tehnicile",
        paragraphs: [
          "Intensitatea și zona tratată depind de scop, de sensibilitatea țesuturilor și de reacția persoanei. Ședința nu trebuie să vă oblige să suportați dureri puternice.",
        ],
        items: [
          "tehnici pentru tensiunea musculară locală",
          "tehnici miofasciale blânde",
          "pregătire pentru exerciții active",
          "ședință de recuperare sau de relaxare",
        ],
      },
      {
        heading: "Masajul și recuperarea activă",
        paragraphs: [
          "Dacă limitările nu țin doar de tensiune, masajul poate fi completat cu exerciții. Specialistul vă va explica când este suficientă terapia pasivă și când merită adăugate exercițiile active.",
        ],
      },
    ],
  },
  "manual-therapy": {
    title: "Terapie manuală",
    shortTitle: "Tehnici manuale",
    subtitle:
      "Tehnici manuale blânde pentru mobilitate și confort în mișcare, în cadrul unui program individual.",
    metaTitle: "Terapie manuală în Chișinău | Kineto One",
    metaDescription:
      "Tehnici manuale blânde în Chișinău pentru mobilitatea articulațiilor și confortul mișcării, într-un program individual.",
    category: "Durere și limitări",
    heroAlt:
      "Imagine ilustrativă: o palmă sprijinită pe spate în timpul terapiei țesuturilor moi",
    sections: [
      {
        heading: "Rolul tehnicilor manuale",
        paragraphs: [
          "Tehnicile manuale pot fi folosite pentru a îmbunătăți temporar confortul și mișcarea disponibilă. Necesitatea lor se stabilește după evaluare și discutarea obiectivelor.",
        ],
      },
      {
        heading: "Cum decurge ședința de terapie manuală",
        paragraphs: [
          "Specialistul alege o tehnică blândă și urmărește reacția în timpul ședinței. Abordarea nu se bazează pe manipulări bruște și nu înlocuiește examinarea medicală în caz de simptome alarmante.",
        ],
        items: [
          "mobilizare blândă a articulațiilor",
          "tehnici pentru țesuturile moi din jur",
          "mișcare în amplitudine confortabilă",
          "verificarea schimbărilor după tehnică",
        ],
      },
      {
        heading: "Consolidarea rezultatului",
        paragraphs: [
          "Atunci când este cazul, tehnicile manuale se completează cu exerciții. Practica activă ajută la folosirea mișcării disponibile în activitățile zilnice și la creșterea treptată a efortului.",
        ],
      },
    ],
  },
};
