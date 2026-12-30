// Svetainės nuotraukos ir atsiliepimai, kol jie nepakeisti Platformoje („Tinklapis“). Pakeitus čia – atnaujinti ir Platformos
// clients/mtsoft/website.json (raktai images.<raktas> ir reviews).
export interface WebsiteImage {
  src: string;
  // nuotraukos aprašymas (alt)
  alt?: string;
}

export const WEBSITE_IMAGES = {
  "home.hero": [{ src: "/video/MTLOOP3-poster.jpg" }],
  "card.skardines-tvoros": [{ src: "/images/tvoros/daimond6090.jpg" }],
  "card.tvoralentes": [{ src: "/images/tvoros/dilė.jpg" }],
  "card.segmentines-tvoros": [{ src: "/images/tvoros/tvora22.jpg" }],
  "card.kiemo-vartai": [{ src: "/images/tvoros/tvora14.jpg" }],
  "card.lauko-zaliuzes": [{ src: "/images/zaliuzes/blinds.jpg" }],
  "home.calculator": [{ src: "/images/tvoros/tvora5.jpg" }],
  "home.projects": [
    { src: "/images/tvoros/daimond6090.jpg", alt: "Daimond 60/90" },
    { src: "/images/tvoros/daimond40105.jpg", alt: "Daimond 40/105" },
    { src: "/images/tvoros/daimond60140.jpg", alt: "Daimond 60/140" },
    { src: "/images/tvoros/daimondvertical.jpg", alt: "Daimond Vertical" },
    { src: "/images/tvoros/dilė.jpg", alt: "Dilė" },
    { src: "/images/tvoros/eglė.jpg", alt: "Eglė" },
    { src: "/images/tvoros/plank.jpg", alt: "Plank" },
    { src: "/images/tvoros/žaliuzi.jpg", alt: "Žaliuzi" },
    { src: "/images/zaliuzes/blinds.jpg", alt: "Lauko žaliuzės" },
    { src: "/images/zaliuzes/blinds2.jpg", alt: "Lauko žaliuzės" },
  ],
  "hero.kita": [{ src: "/images/hero1.jpg" }],
  "hero.kiemo-vartai": [{ src: "/images/vartai/varstomi-vartai-kieme.jpg" }],
  "hero.lauko-zaliuzes": [{ src: "/images/zaliuzes/blinds2.jpg" }],
  "hero.galerija": [{ src: "/images/tvoros/tvora12.jpg" }],
  "hero.straipsniai": [{ src: "/images/tvoros/eglėplus.jpg" }],
  "hero.apie-mus": [{ src: "/images/tvoros/tvora11.jpg" }],
  "hero.kontaktai": [{ src: "/images/tvoros/tvora20.jpg" }],
  "fences.intro": [{ src: "/images/tvoros/tvora11.jpg" }],
  "blinds.intro": [{ src: "/images/zaliuzes/blinds.jpg" }],
  "blinds.model": [{ src: "/images/zaliuzes/blinds2.jpg" }],
  "articles.cta": [{ src: "/images/tvoros/tvora5.jpg" }],
  "about.awards": [{ src: "/images/sertifikatai/stipriausi.jpg" }],
  "about.box1": [{ src: "/images/tvoros/modernitvora-4688-1.jpg" }],
  "about.box2": [{ src: "/images/tvoros/tvora4.jpg" }],
  "about.box3": [{ src: "/images/tvoros/modernitvora-4372-1.jpg" }],
  "about.card1": [{ src: "/images/tvoros/modernitvora-4372-1.jpg" }],
  "about.card2": [{ src: "/images/tvoros/modernitvora-5139-1.jpg" }],
  "about.card3": [{ src: "/images/tvoros/tvora4.jpg" }],
  "about.card4": [{ src: "/images/tvoros/tvora5.jpg" }],
  "og": [{ src: "/images/og-default.jpg" }],
} satisfies Record<string, WebsiteImage[]>;

export type WebsiteImageKey = keyof typeof WEBSITE_IMAGES;

export const REVIEWS: { title: string; text: string }[] = [
  {
    title: "Rita",
    text: "Džiaugiuosi, kad kreipiausi būtent į šią įmonę. Visi numatyti darbai buvo atlikti laiku, pagal sąmatą ir labai kokybiškai. Montuotojai puikiai išmano savo darbą. Šiaip esu labai smulkmeniška, bet šiuo atveju nebuvo prie ko prikibti :). Dabar kiekvieną dieną žiūriu į savo tvorą ir džiaugiuosi, kokia ji graži. Ypatingas ačiū vadybininkui Hariui už kantrybę, mandagų bendravimą ir profesionalumą. Puikus kolektyvas ir puikus darbas. Jeigu ateityje reikės - kreipsiuosi tik į šią įmonę. Labai atsakingai rekomenduoju.",
  },
  {
    title: "Arvydas",
    text: "Puiki įmonė. Viską atliko kaip pažadėta ir dar anksčiau. Labai kruopštūs ir tvarkingi montuotojai. Gražus darbas. Rekomenduoju.",
  },
  {
    title: "Paulius",
    text: "Visų pirma tai labai norime padėkoti visai MODERNI TVORA KOMANDAI ! Esame naujakūriai, matėme nemažai brigadų, bet kaip savo darba atliko MODERNI TVORA - likome sužavėti. Nuo pačio projekto sudarimo, stulpų įrengimų, iki apdailos, ir pačios tvoros apšvietimo - likome patenkinti 100 % ! Papildomas ačiū Audriui ! Ačiū įmonės vadovui Andriui ! ačiū vyrukams kurie montavo stulpus, ačiū vyrukams kurie įrengė apdaila, ačiū vyrukui kuris puikiai įstatė ir pajungė vartus, ir dar vienas specialus ačiū vyrukams kurie įrengė puikų apšvietimą ! Jūsų visa komanda pateisino įmonės pavadinima MODERNI TVORA",
  },
  {
    title: "Justinas",
    text: "90% rekomendacijos. Laiku ir greitai atliktas darbas, aukšta aptarnavimo kokybė, puikus personalas (tiek vadovai tiek montuotojai). Darbas atliktas nepriekaištingai, nuo užsakymo iki tvoros montavimo. Sėkmės darbuose",
  },
  {
    title: "Mantas",
    text: "Esame dėkingi, Moderni tvora už puikią tvorą. Paskaičiavimai buvo atlikti labai tiksliai, montuojant nieko netrūko. Dėkojame vadybininkui Hariui už sklandžią komunikaciją, taip pat montuotojams. Užsakymas nevėlavo- rezultatas kuo puikiausias, buvo verta kiekvieno išleisto Euro. Rekomenduojame šią įmonę ir linkime jai sėkmės",
  },
  { title: "Sigita", text: "Tvora superine, vyrukai šaunūs, aciu" },
  {
    title: "Saulius",
    text: "Puiki įmonė. Darbas atliktas puikiai, sulaukėme darbo pabaigos po 3savaičių, tai yra greičiau, nei per sutartą laikotarpį. Konkretumas ir pagalba iš vadybininkų, dėl kilusių klausimų. Ačiū, už atliktą darbą. Rekomenduoju!!!",
  },
];
