// Blokai, iš kurių dedami puslapiai. Vienas blokas – įrašas čia (kokius laukus klientas redaguoja) ir <type>.vue šalia (kaip jis atrodo;
// laukai ateina kaip props, jau puslapio kalba). Naujas blokas: pridėti abu ir įkelti – Platforma jį pamatys pati.
import { DARK_BACKGROUND, GREY_BACKGROUND } from "../utils/spalvos";
import type { BlockDef, Field } from "../svetaine/tipai";

const title: Field = { key: "title", label: "Antraštė", type: "text" };
const text: Field = { key: "text", label: "Tekstas", type: "textarea" };
const richText: Field = { key: "text", label: "Tekstas", type: "rich" };
const image: Field = { key: "image", label: "Nuotrauka", type: "images", max: 1 };
const button: Field = { key: "button", label: "Mygtuko užrašas", type: "text", hint: "Tuščias – mygtuko nėra" };
const link: Field = { key: "link", label: "Mygtuko nuoroda", type: "link" };
const secondButton: Field[] = [
  { ...button, key: "secondButton", label: "Antras mygtukas" },
  { ...link, key: "secondLink", label: "Antro mygtuko nuoroda" },
];
const points: Field = { key: "points", label: "Privalumai", type: "textarea", hint: "Kiekvienas – naujoje eilutėje" };
const itemTitle: Field = { key: "title", label: "Pavadinimas", type: "text", required: true };
const items = (label: string, fields: Field[], max = 24): Field => ({ key: "items", label, type: "group", max, fields });
const rows: Field = {
  key: "rows",
  label: "Eilutės",
  type: "group",
  max: 40,
  fields: [
    { key: "label", label: "Pavadinimas", type: "text", required: true },
    { key: "value", label: "Reikšmė", type: "text", required: true },
  ],
};
const background: Field = {
  key: "background",
  label: "Fonas",
  type: "select",
  custom: true,
  options: [
    { id: "white", label: "Baltas", color: "#ffffff" },
    { id: "mist", label: "Pilkas", color: GREY_BACKGROUND },
    { id: "tint", label: "Švelnus", color: "tint" },
    { id: "accent", label: "Įmonės", color: "accent" },
    { id: "dark", label: "Tamsus", color: DARK_BACKGROUND },
  ],
};
/** Bloko stilius: [id, pavadinimas, schema]; pirmasis – numatytasis */
const look = (...options: [string, string, string[]][]): Field => ({
  key: "look",
  label: "Stilius",
  type: "select",
  options: options.map(([id, label, sketch]) => ({ id, label, sketch })),
});
// MTSoft tvorų kategorijos
const categories = [
  { id: "Tvora", label: "Skardinės tvoros" },
  { id: "Tvoralentė", label: "Tvoralentės" },
  { id: "Segmentas", label: "Segmentinės tvoros" },
];

export const blocks: BlockDef[] = [
  { type: "virsus", title: "Puslapio viršus", sketch: ["ddd", "hh x"], hint: "Nuotrauka su puslapio antrašte", fields: [{ ...title, required: true }, image] },
  {
    type: "didysis-vaizdas",
    title: "Didysis vaizdas",
    sketch: ["ddd", "ddd", "b b x"],
    hint: "Per visą ekraną: antraštė, sakinys ir mygtukai",
    fields: [
      { ...title, required: true },
      { ...text, label: "Sakinys po antrašte" },
      { ...image, hint: "Paliekant pradinę, kompiuteryje rodomas vaizdo įrašas" },
      button,
      link,
      ...secondButton,
    ],
  },
  {
    type: "tekstas",
    title: "Tekstas",
    sketch: ["h x", "tt x", "b x"],
    hint: "Antraštė, tekstas ir nuoroda",
    fields: [
      title,
      richText,
      {
        key: "look",
        label: "Vieta",
        type: "select",
        options: [
          { id: "left", label: "Kairėje", sketch: ["h x", "tt x"] },
          { id: "center", label: "Per vidurį", sketch: ["x hh x", "x tt x"] },
        ],
      },
      button,
      link,
      ...secondButton,
      background,
    ],
  },
  {
    type: "ilgas-tekstas",
    title: "Ilgas tekstas",
    sketch: ["h", "t", "t"],
    hint: "Straipsnio ar taisyklių tekstas su paantraštėmis ir sąrašais",
    fields: [richText],
  },
  {
    type: "tekstas-foto",
    title: "Tekstas su nuotrauka",
    sketch: ["t i"],
    hint: "Tekstas vienoje pusėje, nuotrauka kitoje",
    fields: [
      {
        ...look(["split", "Greta", ["t i"]], ["panel", "Ant nuotraukos", ["c ii"]], ["wide", "Per visą plotį", ["i", "h tt"]]),
        key: "variant",
      },
      title,
      richText,
      image,
      {
        key: "side",
        label: "Nuotrauka",
        type: "select",
        options: [
          { id: "right", label: "Dešinėje" },
          { id: "left", label: "Kairėje" },
        ],
      },
      {
        key: "look",
        label: "Tekstas (kai greta)",
        type: "select",
        options: [
          { id: "top", label: "Nuo viršaus" },
          { id: "middle", label: "Per vidurį" },
        ],
      },
      button,
      link,
      background,
    ],
  },
  {
    type: "produktai",
    title: "Produktai",
    sketch: ["i i", "i i"],
    hint: "Didelės nuotraukos su pavadinimais ir nuorodomis",
    fields: [title, items("Produktai", [itemTitle, image, { ...link, label: "Nuoroda", required: true }], 12)],
  },
  {
    type: "tvoru-tipai",
    title: "Tvorų tipai",
    sketch: ["h", "p p p"],
    hint: "Kortelės su nuotrauka, aprašymu ir modelių sąrašu",
    fields: [
      title,
      items("Kortelės", [
        itemTitle,
        text,
        image,
        { ...link, label: "Nuoroda", required: true },
        { key: "models", label: "Modelių pavadinimai iš MTSoft", type: "select", options: [{ id: "", label: "Nerodyti" }, ...categories] },
      ]),
    ],
  },
  {
    type: "korteles",
    title: "Kortelės",
    sketch: ["h", "p p p p"],
    hint: "Nuotrauka, pavadinimas spalvotoje juostoje ir tekstas",
    fields: [
      look(
        ["label", "Su juosta", ["i i i", "t t t"]],
        ["overlay", "Ant nuotraukos", ["d d d", "d d d"]],
        ["rows", "Eilutės", ["i tt", "i tt"]],
        ["numbers", "Sunumeruota", ["n n n", "t t t"]],
      ),
      title,
      background,
      items("Kortelės", [itemTitle, text, image]),
    ],
  },
  {
    type: "mazos-korteles",
    title: "Mažos kortelės",
    sketch: ["i i i i", "t t t t"],
    hint: "Kvadratinės nuotraukos su nuorodomis",
    fields: [title, text, items("Kortelės", [itemTitle, image, { ...link, label: "Nuoroda", required: true }])],
  },
  {
    type: "gaminiai",
    title: "Gaminių aprašymai",
    sketch: ["i tt", "i tt"],
    hint: "Gaminio vaizdas, tekstas ir privalumai",
    fields: [title, items("Gaminiai", [itemTitle, text, points, image])],
  },
  {
    type: "gaminys",
    title: "Gaminys su matmenimis",
    sketch: ["i l", "i l"],
    hint: "Nuotrauka, matmenų lentelė ir savybės",
    fields: [title, text, image, rows, { ...points, label: "Savybės" }],
  },
  { type: "lentele", title: "Lentelė", sketch: ["h", "l", "l", "l"], hint: "Pavadinimas ir reikšmė", fields: [title, text, rows] },
  {
    type: "automatika",
    title: "Vartų automatika",
    sketch: ["h", "tt i i", "tt i i"],
    hint: "Gamintojai, jų komplektai ir savybės",
    fields: [
      title,
      text,
      items(
        "Gamintojai",
        [
          { key: "name", label: "Gamintojas", type: "text", required: true, shared: true },
          text,
          {
            key: "kits",
            label: "Komplektai",
            type: "group",
            max: 6,
            fields: [{ ...itemTitle, label: "Kam skirtas" }, { key: "models", label: "Modeliai", type: "text", shared: true }, image],
          },
        ],
        8,
      ),
      { ...points, label: "Savybės" },
    ],
  },
  {
    type: "faktai",
    title: "Faktai",
    sketch: ["n n n", "t t t"],
    hint: "Trumpi teiginiai didelėmis raidėmis",
    fields: [title, items("Faktai", [itemTitle, { ...text, type: "text" }], 12)],
  },
  { type: "privalumai", title: "Privalumai", sketch: ["h", "o tt o tt", "o tt o tt"], hint: "Punktai su paaiškinimais", fields: [title, background, items("Privalumai", [itemTitle, text])] },
  { type: "eiga", title: "Darbų eiga", sketch: ["n tt", "n tt", "n tt"], hint: "Sunumeruoti žingsniai", fields: [title, items("Žingsniai", [itemTitle, text], 12)] },
  {
    type: "duk",
    title: "Dažni klausimai",
    sketch: ["h", "l", "l", "l"],
    hint: "Klausimai, kurių atsakymai atsiskleidžia",
    fields: [
      title,
      background,
      items(
        "Klausimai",
        [
          { key: "question", label: "Klausimas", type: "text", required: true },
          { key: "answer", label: "Atsakymas", type: "rich" },
        ],
        30,
      ),
    ],
  },
  {
    type: "nuorodos",
    title: "Nuorodos",
    sketch: ["h", "l", "l"],
    hint: "Nuorodų sąrašas, pvz. straipsniai šia tema",
    fields: [title, items("Nuorodos", [itemTitle, { ...link, label: "Nuoroda", required: true }])],
  },
  {
    type: "juosta",
    title: "Kvietimo juosta",
    sketch: ["x", "dd", "x"],
    hint: "Raginimas susisiekti su mygtuku ir telefonu",
    fields: [
      { ...title, required: true },
      text,
      button,
      link,
      { key: "phone", label: "Rodyti telefoną", type: "bool" },
      {
        key: "look",
        label: "Fonas",
        type: "select",
        options: [
          { id: "red", label: "Spalvotas" },
          { id: "grey", label: "Pilkas" },
        ],
      },
    ],
  },
  {
    type: "skaiciuokles-juosta",
    title: "Skaičiuoklės juosta",
    sketch: ["i dd"],
    hint: "Nuotrauka ir spalvotas kvietimas skaičiuoti kainą",
    fields: [{ ...title, required: true }, text, button, link, image],
  },
  {
    type: "karusele",
    title: "Nuotraukų karuselė",
    sketch: ["ii ii i", "b"],
    hint: "Slenkančios nuotraukos ir mygtukas",
    fields: [title, { key: "images", label: "Nuotraukos", type: "images", max: 30 }, button, link],
  },
  {
    type: "nuotraukos",
    title: "Nuotraukos",
    sketch: ["i ii i", "ii i i"],
    hint: "Nuotraukų tinklelis, paspaudus – per visą ekraną",
    fields: [
      look(
        ["grid", "Didelės", ["i ii i", "ii i i"]],
        ["small", "Mažos su užrašais", ["i i i i", "t t t t"]],
        ["masonry", "Natūralios", ["i ii", "ii i"]],
        ["strip", "Slenkama juosta", ["ii ii i", "b"]],
      ),
      title,
      { key: "images", label: "Nuotraukos", type: "images", max: 100 },
      background,
    ],
  },
  {
    type: "spalvos",
    title: "Spalvos",
    sketch: ["c c c c", "c c c c"],
    hint: "Spalvų pavyzdžiai su kodais",
    fields: [
      title,
      { key: "images", label: "Spalvos", type: "images", max: 40, hint: "Po pavyzdžiu rodomas nuotraukos aprašymas, pvz. „RAL 7016“" },
      { ...text, label: "Pastaba po spalvomis" },
    ],
  },
  {
    type: "atsiliepimai",
    title: "Atsiliepimai",
    sketch: ["h", "q q q"],
    hint: "Ką sako klientai",
    fields: [
      look(
        ["strip", "Slenkama juosta", ["qq qq q", "b"]],
        ["cards", "Kortelės", ["q q q", "q q q"]],
        ["quotes", "Didelės citatos", ["h", "t", "h"]],
        ["rows", "Eilutės", ["h ttt", "h ttt"]],
      ),
      title,
      background,
      items(
        "Atsiliepimai",
        [
          { key: "name", label: "Vardas", type: "text", shared: true },
          { key: "text", label: "Atsiliepimas", type: "textarea", required: true },
        ],
        60,
      ),
    ],
  },
  {
    type: "straipsniai",
    title: "Straipsniai",
    sketch: ["h", "p p p"],
    hint: "Visi straipsniai arba keli pasirinkti",
    fields: [
      title,
      {
        key: "show",
        label: "Rodyti",
        type: "select",
        options: [
          { id: "picked", label: "Pasirinktus" },
          { id: "all", label: "Visus" },
        ],
      },
      {
        ...items("Pasirinkti straipsniai", [{ ...link, label: "Straipsnio nuoroda", required: true }], 9),
        hint: "Nepasirinkus – trys naujausi",
      },
      button,
      link,
    ],
  },
  {
    type: "video",
    title: "Vaizdo įrašas",
    sketch: ["i"],
    hint: "Juosta su fono vaizdo įrašu arba nuotrauka",
    fields: [{ ...image, hint: "Paliekant pradinę, kompiuteryje rodomas vaizdo įrašas" }],
  },
  {
    type: "kontaktai",
    title: "Kontaktai",
    sketch: ["h", "o o o"],
    hint: "Telefonas, adresai ir el. paštas iš „Įmonės duomenys“",
    fields: [title, text, { ...button, hint: "Atidaro naują laišką įmonės el. paštu. Tuščias – mygtuko nėra" }],
  },
  {
    type: "komanda",
    title: "Komanda",
    sketch: ["h", "c c c"],
    hint: "Darbuotojų kontaktai",
    fields: [
      title,
      items("Darbuotojai", [
        { key: "role", label: "Pareigos", type: "text" },
        { key: "name", label: "Vardas", type: "text", required: true, shared: true },
        { key: "phone", label: "Telefonas", type: "text", shared: true },
        { key: "email", label: "El. paštas", type: "text", format: "email", shared: true },
      ]),
    ],
  },
  {
    type: "zemelapis",
    title: "Žemėlapis",
    sketch: ["m"],
    hint: "Biurai „Google“ žemėlapyje pagal adresus iš „Įmonės duomenys“",
    fields: [{ key: "wide", label: "Per visą ekrano plotį", type: "bool" }],
  },

  // Suprogramuotos dalys: tvoros, nuotraukos ir kainos – iš MTSoft
  {
    type: "tvoru-modeliai",
    title: "Tvorų modeliai",
    hint: "Modeliai, jų nuotraukos ir aprašymai – iš MTSoft",
    fixed: true,
    fields: [title, text, { key: "category", label: "Kokias tvoras rodyti", type: "select", options: categories }],
  },
  {
    type: "vartu-galerija",
    title: "Vartų nuotraukos",
    hint: "Nuotraukos – iš MTSoft „Tinklapio nustatymai“. Kol jų nėra, skiltis nerodoma",
    fixed: true,
    fields: [title],
  },
  { type: "galerija", title: "Galerija", hint: "Nuotraukos – iš MTSoft „Tinklapio nustatymai“", fixed: true, fields: [] },
  {
    type: "finansuojamas",
    title: "Finansuojamo projekto plakatai",
    hint: "Plakatai – iš MTSoft „Tinklapio nustatymai“",
    fixed: true,
    fields: [],
  },
  { type: "skaiciuokle", title: "Tvorų skaičiuoklė", hint: "Kainos – iš MTSoft", fixed: true, fields: [] },
  { type: "skaiciuokle-plus", title: "Skaičiuoklė su 3D vaizdu", hint: "Kainos – iš MTSoft", fixed: true, fields: [] },
];
