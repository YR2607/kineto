import { siteConfig } from "@/config/site";
import type { Dictionary } from "./ru";

export const ro: Dictionary = {
  meta: {
    ogLocale: "ro_MD",
    title: "Kineto One | Reabilitare fizică în Chișinău",
    description:
      `Reabilitare fizică în Chișinău pentru dureri de spate și de articulații, după traumatisme sau operații. Programări la Kineto One la ${siteConfig.phoneDisplay}.`,
    notFoundTitle: "Pagina nu a fost găsită",
    areaServed: "Chișinău",
  },
  common: {
    skipLink: "Treceți la conținutul principal",
    book: "Programare",
    bookAssessment: "Programați evaluarea inițială",
    call: "Sunați",
    quickContact: "Contact rapid",
    home: "Acasă",
    directions: "Servicii",
    homeLabel: "pagina principală",
    language: "Limba site-ului",
  },
  nav: {
    main: "Navigare principală",
    mobile: "Navigare mobilă",
    dialog: "Navigare",
    open: "Deschideți meniul",
    close: "Închideți meniul",
    directions: "Servicii",
    firstVisit: "Prima vizită",
    questions: "Preț și întrebări",
    contact: "Contact",
  },
  dialog: {
    title: "Programare la evaluarea inițială",
    close: "Închideți fereastra de contact",
    price: "Aflați prețul",
    booking: "Bună ziua! Aș dori o programare pentru evaluarea inițială. Cât costă și când aș putea veni?",
    pricing: "Bună ziua! Cât costă evaluarea inițială și ce include?",
    question: "Bună ziua! Mă puteți ajuta să aleg serviciul de reabilitare potrivit?",
    copy: "Copiați textul",
    copied: "Text copiat",
    manual: "Selectați și copiați textul de mai sus",
    description: "Alegeți cum preferați să ne contactați. Puteți începe cu acest mesaj.",
    telegram: "Scrieți pe Telegram",
    whatsapp: "Scrieți pe WhatsApp",
    viber: "Scrieți pe Viber",
  },
  footer: {
    about: "Studio de reabilitare fizică în Chișinău.",
    services: "Servicii",
    sections: "Secțiunile site-ului",
    disclaimer:
      "Fotografiile de pe site au caracter ilustrativ: persoanele din imagini nu sunt angajați sau pacienți ai studioului.",
  },
  hero: {
    studio: "Studio în Chișinău",
    title: "Reabilitare",
    accent: "fizică",
    lead: "Vă ajutăm în caz de dureri de spate sau articulare, după traumatisme și operații. Evaluăm mobilitatea și alegem împreună exerciții potrivite pentru dumneavoastră.",
    find: "Găsiți serviciul potrivit",
    alt: "Un specialist susține brațul unei femei în timpul evaluării mobilității umărului",
  },
  directions: {
    title: "Ce vă supără?",
    note: "Dacă nu știți de unde să începeți, spuneți-ne ce vă limitează mișcarea.",
    situations: {
      "back-pain": {
        need: "Dureri sau rigiditate la spate ori gât",
        detail: "Durere și rigiditate la întoarcere sau după mult timp pe scaun.",
      },
      joints: {
        need: "Mobilitate limitată la genunchi, umăr sau altă articulație",
        detail: "Vă lipsește amplitudinea, forța sau stabilitatea.",
      },
      "sports-rehab": {
        need: "Traumatism și revenire la sport",
        detail: "Reluarea treptată a alergării, săriturilor și schimbărilor de direcție.",
      },
      "post-op": {
        need: "Recuperare după operație",
        detail: "Recuperarea mobilității conform recomandărilor chirurgului.",
      },
      neurology: {
        need: "Accident vascular cerebral sau altă afecțiune neurologică",
        detail: "Echilibru, mers și activități de zi cu zi.",
      },
    },
    formats: "Tipuri de ședințe",
    notFound: "Nu v-ați regăsit situația?",
    ask: "Adresați o întrebare",
  },
  firstVisit: {
    intro: "La prima vizită",
    title: "Cum decurge prima vizită",
    steps: [
      {
        title: "Discuția",
        text: "Ne povestiți ce s-a întâmplat, cum au evoluat simptomele și ce vă doriți să puteți face din nou.",
      },
      {
        title: "Evaluarea mișcării",
        text: "Specialistul verifică amplitudinea disponibilă, forța și reacția la efort.",
      },
      {
        title: "Planul",
        text: "Discutați succesiunea exercițiilor și a tehnicilor manuale, precum și planul orientativ al ședințelor.",
      },
    ],
    bringTitle: "Ce să luați cu dumneavoastră",
    bring: [
      "haine comode, în care vă puteți mișca liber",
      "extrase medicale și rezultatele investigațiilor, dacă există",
      "recomandările medicului și restricțiile de efort",
    ],
    doctorTitle: "Când mergeți întâi la medic",
    doctor:
      "Dacă durerea a apărut brusc, se intensifică sau este însoțită de amorțeală, slăbiciune, febră ori alte simptome alarmante, adresați-vă mai întâi unui medic.",
  },
  approach: {
    progress: "Cum ajustăm efortul",
    title: "Cum lucrăm",
    alt: "Imagine ilustrativă: mingi, cercuri și gantere pentru exerciții, fixate pe un perete de lemn",
    principles: [
      {
        title: "Efortul crește treptat",
        text: "Pasul următor se adaugă după ce evaluăm cum ați tolerat pasul anterior.",
      },
      {
        title: "Programul se schimbă odată cu dumneavoastră",
        text: "Exercițiile se ajustează în funcție de starea dumneavoastră, de execuție și de observațiile pe care le faceți.",
      },
      {
        title: "Nu trebuie să suportați dureri puternice",
        text: "Reacția la tehnici și exerciții este urmărită pe parcursul ședinței.",
      },
      {
        title: "Nu înlocuim medicul",
        text: "Reabilitarea completează supravegherea medicală. Nu promitem dinainte o anumită durată sau un anumit rezultat.",
      },
    ],
  },
  pricing: {
    sectionLabel: "Preț și întrebări frecvente",
    title: "Preț",
    text: "Depinde de serviciu și de tipul ședinței. Aflați prețul evaluării inițiale înainte de vizită, prin telefon sau mesagerie.",
    cta: "Aflați prețul",
  },
  faq: {
    title: "Întrebări frecvente",
    items: [
      {
        q: "Se pot face exerciții după o operație?",
        a: "Da, reabilitarea fizică este adesea o parte importantă a recuperării după operații. Durata și programul depind de tipul intervenției și de etapa de recuperare. Înainte de a începe, este important să coordonați planul cu medicul dumneavoastră.",
      },
      {
        q: "Se pot face exerciții după un traumatism?",
        a: "Da. Programul se alege ținând cont de tipul traumatismului, de timpul scurs și de starea actuală. Efortul crește treptat, pentru a evita o nouă accidentare.",
      },
      {
        q: "Când se poate reveni la sport?",
        a: "Revenirea la sport trebuie să fie treptată. Este important să recuperați nu doar mișcarea, ci și forța, coordonarea, stabilitatea și capacitatea de a tolera efortul necesar. Durata diferă de la o persoană la alta.",
      },
      {
        q: "De câte ședințe este nevoie de obicei?",
        a: "Numărul ședințelor este individual. Depinde de problemă, de obiective, de starea persoanei și de evoluția recuperării. Planul orientativ se discută după evaluarea inițială.",
      },
      {
        q: "Este nevoie de trimitere de la medic?",
        a: "Nu întotdeauna. Dacă aveți însă documente medicale, rezultate ale investigațiilor sau recomandări ale medicului, anunțați-ne neapărat. În unele cazuri vă vom recomanda să consultați mai întâi un medic.",
      },
      {
        q: "Ce să iau la prima ședință?",
        a: "Haine comode, în care vă puteți mișca liber. Dacă aveți documente medicale, rezultate ale investigațiilor sau extrase, luați-le cu dumneavoastră.",
      },
      {
        q: "Este potrivită reabilitarea dacă nu se cunoaște încă cauza durerii?",
        a: "Dacă nu se cunoaște cauza durerii, vă recomandăm mai întâi să consultați un medic pentru diagnostic. După aceea, reabilitarea va fi mai bine orientată și mai sigură. Nu stabilim diagnostice și nu înlocuim examinarea medicală.",
      },
      {
        q: "Cum decurge evaluarea inițială?",
        a: "La prima vizită, specialistul discută istoricul simptomelor, evaluează amplitudinea disponibilă, forța și reacția la efort și vă întreabă despre obiective. Pe această bază se întocmește un plan individual.",
      },
    ],
  },
  contact: {
    title: "Să stabilim prima vizită",
    text: "Sunați sau scrieți-ne, cum vă este mai convenabil. Descrieți pe scurt ce vă supără, iar detaliile le discutăm la vizită.",
    route: "Vedeți traseul",
  },
  service: {
    breadcrumbs: "Fir de navigare",
    orCall: "sau sunați la",
    onThisPage: "Pe această pagină",
    disclaimer:
      "Reabilitarea nu înlocuiește diagnosticul și tratamentul medical. În caz de simptome alarmante sau de schimbare a stării, adresați-vă mai întâi unui medic.",
    prepareTitle: "Ce să luați la prima vizită",
    prepare:
      "Haine comode, în care vă puteți mișca liber. Dacă aveți extrase medicale, rezultate ale investigațiilor, recomandări ale medicului sau restricții de efort, luați-le cu dumneavoastră.",
    arrange: "Stabiliți prima vizită",
    related: "Servicii înrudite",
  },
  notFound: {
    title: "Această pagină nu există",
    text: "Adresa s-a schimbat sau conține o greșeală. Reveniți la pagina principală sau alegeți un serviciu.",
    home: "Pagina principală",
    all: "Toate serviciile",
  },
};
