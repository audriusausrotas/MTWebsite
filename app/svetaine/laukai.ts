// Visam tinklapiui bendri laukai ir jų numatytosios reikšmės. Skaitoma per useContent(): text("company.phone").
import type { Field } from "./tipai";

// look – Platformoje „Išvaizda ir meniu“, kitos skiltys – „Įmonės duomenys“
export const groups = [
  { id: "isvaizda", title: "Spalva", path: "/", look: true },
  { id: "meniu", title: "Meniu", path: "/", look: true },
  { id: "imone", title: "Kontaktai ir rekvizitai", path: "/kontaktai" },
  { id: "bendri", title: "Skelbimas ir dalijimasis", path: "/" },
  { id: "straipsniai", title: "Straipsnių puslapiai", path: "/straipsniai/tvoros-kaina-kiek-kainuoja-tvora" },
  { id: "slapukai", title: "Slapukų juosta", path: "/" },
];

const link = (title: string, title_en: string, link: string) => ({ title, title_en, link });
const linkFields: Field[] = [
  { key: "title", label: "Pavadinimas", type: "text", required: true },
  { key: "link", label: "Nuoroda", type: "link", required: true },
];

export const fields: Field[] = [
  {
    key: "theme.color",
    group: "isvaizda",
    label: "Pagrindinė spalva",
    type: "color",
    default: "#df0914",
    hint: "Mygtukai, nuorodos, juostos",
  },
  {
    key: "menu",
    group: "meniu",
    label: "Meniu punktai",
    type: "group",
    max: 9,
    hint: "Akis paslepia patį puslapį visur, šiukšliadėžė – tik išima iš meniu. Nepaskelbtas ar neišverstas puslapis lankytojams nerodomas",
    default: [
      link("Tvoros", "Fences", "/tvoros"),
      link("Kiemo vartai", "Gates", "/kiemo-vartai"),
      link("Lauko žaliuzės", "Blinds", "/lauko-zaliuzes"),
      link("Skaičiuoklė", "Calculator", "/tvoru-skaiciuokle"),
      // LAIKINA: nauja skaičiuoklė su 3D, kol pakeis senąją
      link("Skaičiuoklė plus", "Calculator plus", "/skaiciuokle-plus"),
      link("Galerija", "Gallery", "/galerija"),
      link("Straipsniai", "Articles", "/straipsniai"),
      link("Apie mus", "About us", "/apie-mus"),
      link("Kontaktai", "Contacts", "/kontaktai"),
    ],
    fields: linkFields,
  },
  {
    key: "footer.links",
    group: "meniu",
    label: "Nuorodos puslapio apačioje",
    type: "group",
    max: 10,
    default: [
      link("Taisyklės", "Rules", "/taisykles"),
      link("Pristatymas ir grąžinimas", "Shipping and return", "/pristatymas-ir-grazinimas"),
      link("Privatumo politika", "Privacy policy", "/privatumo-politika"),
      link("Finansuojamas projektas", "Funded project", "/finansuojamas-projektas"),
    ],
    fields: linkFields,
  },

  { key: "company.phone", group: "imone", label: "Telefonas", type: "text", default: "+370 663 47011", required: true, shared: true },
  {
    key: "company.email",
    group: "imone",
    label: "El. paštas",
    type: "text",
    default: "info@modernitvora.lt",
    format: "email",
    required: true,
    shared: true,
  },
  { key: "office1.city", group: "imone", label: "Pirmas biuras: miestas", type: "text", default: "Marijampolė" },
  {
    key: "office1.address",
    group: "imone",
    label: "Pirmas biuras: adresas",
    type: "text",
    default: "Lauko g. 1, Trakiškių k., Marijampolės sav.",
    required: true,
    shared: true,
  },
  { key: "office2.city", group: "imone", label: "Antras biuras: miestas", type: "text", default: "Kaunas" },
  {
    key: "office2.address",
    group: "imone",
    label: "Antras biuras: adresas",
    type: "text",
    default: "Chemijos g. 4D, Kaunas",
    shared: true,
    hint: "Tuščias – antro biuro nėra",
  },
  { key: "company.code", group: "imone", label: "Įmonės kodas", type: "text", default: "305174431", shared: true },
  { key: "company.vat", group: "imone", label: "PVM mokėtojo kodas", type: "text", default: "LT100013165913", shared: true },
  { key: "company.bank", group: "imone", label: "Bankas", type: "text", default: "Swedbank AB", shared: true },
  { key: "company.iban", group: "imone", label: "Banko sąskaita", type: "text", default: "LT247300010158952845", shared: true },
  {
    key: "company.facebook",
    group: "imone",
    label: "Facebook nuoroda",
    type: "text",
    default: "https://www.facebook.com/ModerniTvora",
    format: "url",
    shared: true,
  },

  {
    key: "notice.text",
    group: "bendri",
    label: "Skelbimas tinklapio viršuje",
    type: "textarea",
    hint: "Pvz. „Gruodžio 24–26 d. nedirbame“. Tuščias – nerodomas",
  },
  {
    key: "images.og",
    group: "bendri",
    label: "Nuotrauka dalijantis nuoroda („Facebook“, „Messenger“)",
    type: "images",
    max: 1,
    default: [{ src: "/images/og-default.jpg" }],
    hint: "Geriausia 1200 × 630",
  },

  {
    key: "cookies.show",
    group: "slapukai",
    label: "Rodyti slapukų juostą",
    type: "bool",
    default: false,
    hint: "Įjunkite, kai tinklapyje atsiras „Google Analytics“, reklama ar kiti slapukai. Dabar tinklapis veikia ir be jos",
  },
  {
    key: "cookies.text",
    group: "slapukai",
    label: "Juostos tekstas",
    type: "textarea",
    default: "Būtini dalykai įkeliami visada, o kitų įmonių slapukai, pvz. „Google“ žemėlapio, – tik jums sutikus.",
    defaultIn: {
      en: "Essential parts always load. Cookies from other companies, such as the Google map, are used only if you accept.",
    },
    required: true,
  },

  {
    key: "article.hero",
    group: "straipsniai",
    label: "Viršaus nuotrauka",
    type: "images",
    max: 1,
    default: [{ src: "/images/tvoros/eglėplus.jpg" }],
  },
  {
    key: "article.title",
    group: "straipsniai",
    label: "Kvietimas po straipsniu: antraštė",
    type: "text",
    default: "Planuojate tvoros statybą?",
    defaultIn: { en: "Planning fence construction?" },
  },
  {
    key: "article.text",
    group: "straipsniai",
    label: "Kvietimas: tekstas",
    type: "textarea",
    default:
      "Nežinote, kokią tvorą pasirinkti? Turite kitų klausimų? Susisiekite su Moderni Tvora tvorų specialistais, kurie išklausę jūsų poreikius pasiūlys individualizuotą sprendimą bei atliks visus darbus. Viskas vienoje vietoje nuo A iki Z.",
    defaultIn: {
      en: "Don't know which fence to choose? Have other questions? Contact Moderni Tvora fence specialists who, having listened to your needs, will offer an individualized solution and perform all work. Everything in one place from A to Z.",
    },
  },
  {
    key: "article.button",
    group: "straipsniai",
    label: "Kvietimas: mygtukas į „Kontaktus“",
    type: "text",
    default: "Susisiekti",
    defaultIn: { en: "Contact" },
    hint: "Tuščias – mygtuko nėra",
  },
  {
    key: "article.image",
    group: "straipsniai",
    label: "Kvietimas: nuotrauka",
    type: "images",
    max: 1,
    default: [{ src: "/images/tvoros/tvora5.jpg" }],
  },
];
