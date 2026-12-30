// Tinklapio puslapiai ir jų pradinis turinys. Klientui pakeitus puslapį Platformoje, rodomas jo variantas, o šis – kol nekeistas.
// id nekeisti: pagal juos randami kliento pakeitimai. Tekstai anglų kalba – tas pats raktas su „_en“; jo nėra – rodomas lietuviškas.
import articles from "./straipsniai.json";
import legal from "./taisykles.json";
import type { SitePage } from "./tipai";

const sitePages: SitePage[] = [
  {
    id: "pradinis",
    path: "/",
    title: "Pradžia",
    seo: {
      title: "Tvoros, kiemo vartai ir jų montavimas",
      description:
        "Moderni Tvora – skardinės ir segmentinės tvoros, tvoralentės, kiemo vartai ir lauko žaliuzės. Gamyba, 3D matavimas ir montavimas – viskas vienoje vietoje.",
    },
    langs: {
      en: {
        title: "Home",
        path: "/en",
        seoTitle: "Fences, yard gates and installation",
        description:
          "Moderni Tvora – sheet metal and segment fences, fence boards, yard gates and outdoor blinds. Production, 3D measuring and installation – all in one place.",
      },
    },
    blocks: [
      {
        id: "virsus",
        type: "didysis-vaizdas",
        data: {
          title: "Šiuolaikiški tvorų sprendimai Jūsų namų privatumui",
          title_en: "Contemporary fence solutions for your home privacy",
          text: "Tvorų, kiemo vartų ir vartelių gamyba bei montavimas – viskas vienoje vietoje.",
          text_en: "Production and installation of fences, yard gates and wickets – all in one place.",
          image: [{ src: "/video/MTLOOP3-poster.jpg" }],
          button: "Gauti pasiūlymą",
          button_en: "Get an offer",
          link: "/kontaktai",
          secondButton: "Peržiūrėti tvoras",
          secondButton_en: "View fences",
          secondLink: "/tvoros",
        },
      },
      {
        id: "produktai",
        type: "produktai",
        data: {
          title: "Produktai",
          title_en: "Products",
          items: [
            {
              title: "Skardinės tvoros",
              title_en: "Sheet metal fence",
              image: [{ src: "/images/tvoros/daimond6090.jpg" }],
              link: "/tvoros/skardines-tvoros",
            },
            { title: "Tvoralentės", title_en: "Fence boards", image: [{ src: "/images/tvoros/dilė.jpg" }], link: "/tvoros/tvoralentes" },
            {
              title: "Segmentinės tvoros",
              title_en: "Segment fence",
              image: [{ src: "/images/tvoros/tvora22.jpg" }],
              link: "/tvoros/segmentines-tvoros",
            },
            { title: "Kiemo vartai", title_en: "Gates", image: [{ src: "/images/tvoros/tvora14.jpg" }], link: "/kiemo-vartai" },
            { title: "Lauko žaliuzės", title_en: "Blinds", image: [{ src: "/images/zaliuzes/blinds.jpg" }], link: "/lauko-zaliuzes" },
          ],
        },
      },
      {
        id: "skaiciuokle",
        type: "skaiciuokles-juosta",
        data: {
          title: "Skaičiuoklė",
          title_en: "Fence calculator",
          text: "Gaukite kainos pasiūlymą dabar!",
          text_en: "Get a price quote now!",
          button: "Skaičiuoti",
          button_en: "Calculate",
          link: "/tvoru-skaiciuokle",
          image: [{ src: "/images/tvoros/tvora5.jpg" }],
        },
      },
      {
        id: "projektai",
        type: "karusele",
        data: {
          title: "Projektai",
          title_en: "Projects",
          button: "Pamatyti daugiau",
          button_en: "See more",
          link: "/galerija",
          images: [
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
        },
      },
      {
        id: "apie",
        type: "tekstas-foto",
        data: {
          title: "Apie mus",
          title_en: "About us",
          text: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "„Moderni Tvora“ – šiuolaikiškus tvorų sprendimus siūlanti įmonė. Ilgametę patirtį turinti profesionalų komanda padeda išsirinkti geriausią tvoros, vartų ir vartelių variantą jūsų įmonės ar privačiam sklypui bei atlieka visus montavimo darbus.",
                  },
                ],
              ],
            },
          ],
          text_en: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "„Moderni Tvora“ is a company offering contemporary fencing solutions. Our professional team, with many years of experience, helps you choose the best fence, gate, and wicket options for your company or private plot, and carries out all installation work.",
                  },
                ],
              ],
            },
          ],
          image: [{ src: "/images/tvoros/modernitvora-4688-1.jpg" }],
          button: "Daugiau",
          button_en: "More",
          link: "/apie-mus",
        },
      },
      {
        id: "privalumai",
        type: "korteles",
        data: {
          items: [
            {
              title: "Nestandartiniai projektai",
              title_en: "Custom Projects",
              text: "Nestandartiniams sklypams paruošiame individualius planus, atsižvelgiant į unikalų teritorijos reljefą, taip užtikrindami tobulą tvoros pritaikymą jūsų valdoms.",
              text_en:
                "For non-standard plots, we prepare individual plans, taking into account the unique terrain of the area, ensuring a perfect fence fit for your property.",
              image: [{ src: "/images/tvoros/modernitvora-4372-1.jpg" }],
            },
            {
              title: "Greitis",
              title_en: "Speed",
              text: "Kokybiškas ir greitas projektų įgyvendinimas nuo plano sudarymo iki tvoros sumontavimo – bene sparčiausiai Lietuvos rinkoje.",
              text_en:
                "High-quality and fast project implementation from planning to fence installation – one of the fastest in the Lithuanian market.",
              image: [{ src: "/images/tvoros/modernitvora-5139-1.jpg" }],
            },
            {
              title: "Modernus matavimas",
              title_en: "Modern Measurements",
              text: "Naudodami inovatyviausią įrangą, sudarome tikslius 3D formato teritorijos planus, kurie atspindi specifinį jūsų sklypo reljefą.",
              text_en:
                "Using the most innovative equipment, we create precise 3D plans of the area, reflecting the specific terrain of your plot.",
              image: [{ src: "/images/tvoros/tvora4.jpg" }],
            },
            {
              title: "Pilnas projekto įgyvendinimas",
              title_en: "Full Project Implementation",
              text: "Ilgametę patirtį turinčios brigados pasirūpins sklandžiu procesu, nuo pirmo pamatavimo iki galutinio tvoros, vartų ir vartelių sumontavimo.",
              text_en:
                "Our experienced teams ensure a smooth process, from the initial measurement to the final installation of fences, gates, and wickets.",
              image: [{ src: "/images/tvoros/tvora5.jpg" }],
            },
          ],
        },
      },
      {
        id: "atsiliepimai",
        type: "atsiliepimai",
        data: {
          title: "Atsiliepimai",
          title_en: "Reviews",
          items: [
            {
              name: "Rita",
              text: "Džiaugiuosi, kad kreipiausi būtent į šią įmonę. Visi numatyti darbai buvo atlikti laiku, pagal sąmatą ir labai kokybiškai. Montuotojai puikiai išmano savo darbą. Šiaip esu labai smulkmeniška, bet šiuo atveju nebuvo prie ko prikibti :). Dabar kiekvieną dieną žiūriu į savo tvorą ir džiaugiuosi, kokia ji graži. Ypatingas ačiū vadybininkui Hariui už kantrybę, mandagų bendravimą ir profesionalumą. Puikus kolektyvas ir puikus darbas. Jeigu ateityje reikės - kreipsiuosi tik į šią įmonę. Labai atsakingai rekomenduoju.",
            },
            {
              name: "Arvydas",
              text: "Puiki įmonė. Viską atliko kaip pažadėta ir dar anksčiau. Labai kruopštūs ir tvarkingi montuotojai. Gražus darbas. Rekomenduoju.",
            },
            {
              name: "Paulius",
              text: "Visų pirma tai labai norime padėkoti visai MODERNI TVORA KOMANDAI ! Esame naujakūriai, matėme nemažai brigadų, bet kaip savo darba atliko MODERNI TVORA - likome sužavėti. Nuo pačio projekto sudarimo, stulpų įrengimų, iki apdailos, ir pačios tvoros apšvietimo - likome patenkinti 100 % ! Papildomas ačiū Audriui ! Ačiū įmonės vadovui Andriui ! ačiū vyrukams kurie montavo stulpus, ačiū vyrukams kurie įrengė apdaila, ačiū vyrukui kuris puikiai įstatė ir pajungė vartus, ir dar vienas specialus ačiū vyrukams kurie įrengė puikų apšvietimą ! Jūsų visa komanda pateisino įmonės pavadinima MODERNI TVORA",
            },
            {
              name: "Justinas",
              text: "90% rekomendacijos. Laiku ir greitai atliktas darbas, aukšta aptarnavimo kokybė, puikus personalas (tiek vadovai tiek montuotojai). Darbas atliktas nepriekaištingai, nuo užsakymo iki tvoros montavimo. Sėkmės darbuose",
            },
            {
              name: "Mantas",
              text: "Esame dėkingi, Moderni tvora už puikią tvorą. Paskaičiavimai buvo atlikti labai tiksliai, montuojant nieko netrūko. Dėkojame vadybininkui Hariui už sklandžią komunikaciją, taip pat montuotojams. Užsakymas nevėlavo- rezultatas kuo puikiausias, buvo verta kiekvieno išleisto Euro. Rekomenduojame šią įmonę ir linkime jai sėkmės",
            },
            { name: "Sigita", text: "Tvora superine, vyrukai šaunūs, aciu" },
            {
              name: "Saulius",
              text: "Puiki įmonė. Darbas atliktas puikiai, sulaukėme darbo pabaigos po 3savaičių, tai yra greičiau, nei per sutartą laikotarpį. Konkretumas ir pagalba iš vadybininkų, dėl kilusių klausimų. Ačiū, už atliktą darbą. Rekomenduoju!!!",
            },
          ],
        },
      },
      {
        id: "straipsniai",
        type: "straipsniai",
        data: {
          title: "Straipsniai",
          title_en: "Articles",
          button: "Pamatyti daugiau",
          button_en: "See more",
          link: "/straipsniai",
          show: "picked",
          items: [
            { link: "/straipsniai/tvoros-kaina-kiek-kainuoja-tvora" },
            { link: "/straipsniai/skardines-tvoros-tvoru-tipai-jusu-sklypui" },
            { link: "/straipsniai/kaip-issirinkti-idealia-tvora-pagal-jusu-sklypo-reljefa" },
          ],
        },
      },
      {
        id: "kontaktai",
        type: "kontaktai",
        data: {
          title: "Susisiekite su mumis!",
          title_en: "Contact us!",
          text: "Mūsų profesionalų komanda atsakys į visus jums rūpimus klausimus, pakonsultuos ir pateiks individualų pasiūlymą, atitinkantį jūsų poreikius.",
          text_en:
            "Our team of professionals will answer all your questions, advise you and prepare an individual offer that meets your needs.",
          button: "Siųsti užklausą",
          button_en: "Send an inquiry",
        },
      },
      { id: "zemelapis", type: "zemelapis", data: { wide: true } },
    ],
  },
  {
    id: "tvoros",
    path: "/tvoros",
    title: "Tvoros",
    seo: {
      title: "Tvoros – skardinės, segmentinės, tvoralentės",
      description:
        "Išsirinkite tvorą savo sklypui: skardinės tvoros, tvoralentės ir segmentinės tvoros. Gamyba ir montavimas – Moderni Tvora.",
      image: [{ src: "/images/tvoros/tvora11.jpg" }],
    },
    langs: {
      en: {
        title: "Fences",
        path: "/en/fences",
        seoTitle: "Fences – sheet metal, segment, fence boards",
        description:
          "Choose a fence for your plot: sheet metal fences, fence boards and segment fences. Production and installation by Moderni Tvora.",
      },
    },
    blocks: [
      { id: "virsus", type: "virsus", data: { title: "Tvoros", title_en: "Fences", image: [{ src: "/images/hero1.jpg" }] } },
      {
        id: "izanga",
        type: "tekstas-foto",
        data: {
          title: "Tvoros jūsų namams ir verslui",
          title_en: "Fences for your home and business",
          text: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "Gaminame ir montuojame skardines tvoras, tvoralentes ir segmentines tvoras – privatiems kiemams ir įmonių teritorijoms. Padedame išsirinkti modelį ir spalvą, sklypą išmatuojame 3D įranga ir pasirūpiname visais darbais – nuo pirmo matavimo iki sumontuotos tvoros.",
                  },
                ],
              ],
            },
          ],
          text_en: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "We manufacture and install sheet metal fences, fence boards and segment fences – for private yards and business premises. We help you choose the model and colour, measure the plot with 3D equipment and take care of all the work – from the first measurement to the installed fence.",
                  },
                ],
              ],
            },
          ],
          image: [{ src: "/images/tvoros/tvora11.jpg", alt: "Skardinė tvora ir varteliai prie šiuolaikinio namo" }],
          button: "Gauti pasiūlymą",
          button_en: "Get an offer",
          link: "/kontaktai",
        },
      },
      {
        id: "tipai",
        type: "tvoru-tipai",
        data: {
          title: "Tvorų tipai",
          title_en: "Fence types",
          items: [
            {
              title: "Skardinės tvoros",
              title_en: "Sheet metal fence",
              image: [{ src: "/images/tvoros/daimond6090.jpg" }],
              link: "/tvoros/skardines-tvoros",
              text: "Plieno profilių tvoros – aklinos ir pramatomos, įvairių RAL spalvų. Šiuolaikiškas sprendimas tiems, kam svarbus privatumas.",
              text_en:
                "Steel profile fences – solid or see-through, in various RAL colours. A modern solution for those who value privacy.",
              models: "Tvora",
            },
            {
              title: "Tvoralentės",
              title_en: "Fence boards",
              image: [{ src: "/images/tvoros/dilė.jpg" }],
              link: "/tvoros/tvoralentes",
              text: "Metalinės tvoralentės – lentų tvoros vaizdas be dažymo ir priežiūros rūpesčių. Montuojamos vienpusiai arba dvipusiai.",
              text_en: "Metal fence boards – the look of a board fence without painting or maintenance. Installed one-sided or two-sided.",
              models: "Tvoralentė",
            },
            {
              title: "Segmentinės tvoros",
              title_en: "Segment fence",
              image: [{ src: "/images/tvoros/tvora22.jpg" }],
              link: "/tvoros/segmentines-tvoros",
              text: "Suvirinto tinklo segmentai – ekonomiškas ir lengvai sumontuojamas aptvėrimas sklypams ir įmonių teritorijoms.",
              text_en: "Welded mesh panels – a cost-effective, easily installed enclosure for plots and business premises.",
              models: "Segmentas",
            },
          ],
        },
      },
      {
        id: "kodel",
        type: "privalumai",
        data: {
          title: "Kodėl „Moderni Tvora“",
          title_en: "Why Moderni Tvora",
          items: [
            {
              title: "Viskas vienoje vietoje",
              title_en: "Everything in one place",
              text: "Gamyba, matavimas ir montavimas – vienose rankose, todėl jums nereikia derinti kelių rangovų darbų.",
              text_en:
                "Production, measuring and installation are handled by one team, so you do not have to coordinate several contractors.",
            },
            {
              title: "Tikslus 3D matavimas",
              title_en: "Precise 3D measuring",
              text: "Naudodami modernią įrangą sudarome tikslų 3D sklypo planą, atspindintį jo reljefą.",
              text_en: "Using modern equipment, we create a precise 3D plan of your plot that reflects its terrain.",
            },
            {
              title: "Ilgaamžės medžiagos",
              title_en: "Long-lasting materials",
              text: "Tvoras gaminame iš cinkuoto ir milteliniu būdu dažyto plieno, atsparaus korozijai ir UV spinduliams.",
              text_en: "We make fences from galvanized and powder-coated steel that resists corrosion and UV rays.",
            },
            {
              title: "Nestandartiniai sklypai",
              title_en: "Non-standard plots",
              text: "Nelygaus reljefo ar netaisyklingos formos sklypams paruošiame individualų tvoros planą.",
              text_en: "For plots with uneven terrain or an irregular shape, we prepare an individual fence plan.",
            },
          ],
        },
      },
      {
        id: "eiga",
        type: "eiga",
        data: {
          title: "Kaip vyksta darbai",
          title_en: "How it works",
          items: [
            {
              title: "Konsultacija ir matavimas",
              title_en: "Consultation and measuring",
              text: "Aptariame jūsų poreikius, išmatuojame sklypą ir patariame, kuri tvora jam tinka geriausiai.",
              text_en: "We discuss your needs, measure the plot and advise which fence suits it best.",
            },
            {
              title: "Pasiūlymas",
              title_en: "Offer",
              text: "Parengiame pasiūlymą su tvoros modeliu, aukščiu, spalva, vartais ir varteliais.",
              text_en: "We prepare an offer with the fence model, height, colour, gates and wickets.",
            },
            {
              title: "Gamyba",
              title_en: "Production",
              text: "Tvora pagaminama pagal tikslius jūsų sklypo matmenis.",
              text_en: "The fence is made to the exact measurements of your plot.",
            },
            {
              title: "Montavimas",
              title_en: "Installation",
              text: "Įrengiame pamatus ir stulpus, sumontuojame tvorą, vartus ir vartelius.",
              text_en: "We build the foundations and posts, and install the fence, gates and wickets.",
            },
          ],
        },
      },
      {
        id: "duk",
        type: "duk",
        data: {
          title: "Dažniausi klausimai",
          title_en: "Frequently asked questions",
          items: [
            {
              question: "Kiek kainuoja tvora?",
              question_en: "How much does a fence cost?",
              answer: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "Kaina priklauso nuo tvoros modelio, aukščio ir ilgio, sklypo reljefo bei pasirinktų vartų ir vartelių. Tikslų pasiūlymą parengiame išmatavę sklypą – susisiekite ir pakonsultuosime.",
                      },
                    ],
                  ],
                },
              ],
              answer_en: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "The price depends on the fence model, height and length, the terrain of the plot and the gates and wickets you choose. We prepare an exact offer after measuring the plot – get in touch and we will advise you.",
                      },
                    ],
                  ],
                },
              ],
            },
            {
              question: "Kurią tvorą rinktis?",
              question_en: "Which fence should I choose?",
              answer: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "Jei svarbiausia privatumas – rinkitės skardinę tvorą arba tvoralentes. Jei reikia ekonomiško teritorijos aptvėrimo – segmentinę tvorą. Atvykę pamatuoti patarsime, kas geriausiai tinka jūsų sklypui ir namo architektūrai.",
                      },
                    ],
                  ],
                },
              ],
              answer_en: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "If privacy matters most, choose a sheet metal fence or fence boards. If you need a cost-effective enclosure, choose a segment fence. When we come to measure, we will advise what suits your plot and the architecture of your house best.",
                      },
                    ],
                  ],
                },
              ],
            },
            {
              question: "Ar prie tvoros galima užsakyti vartus ir vartelius?",
              question_en: "Can I order gates and wickets together with the fence?",
              answer: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "Taip. Gaminame stumdomus ir varstomus kiemo vartus bei vartelius, užpildytus tuo pačiu profiliu ir ta pačia spalva kaip tvora, todėl visas aptvėrimas atrodo vientisas.",
                      },
                    ],
                  ],
                },
              ],
              answer_en: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "Yes. We make sliding and swing yard gates and wickets filled with the same profile and in the same colour as the fence, so the whole enclosure looks consistent.",
                      },
                    ],
                  ],
                },
              ],
            },
            {
              question: "Kokia garantija suteikiama?",
              question_en: "What warranty do you provide?",
              answer: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "Atliktiems darbams suteikiame 2 metų garantiją, tvoralentėms taikoma 5–10 metų garantija, o mūsų naudojamoms skardoms – net 45 metų garantija.",
                      },
                    ],
                  ],
                },
              ],
              answer_en: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "We provide a 2-year warranty for the work carried out, fence boards come with a 5–10 year warranty, and the sheet metal we use is covered by a warranty of as much as 45 years.",
                      },
                    ],
                  ],
                },
              ],
            },
          ],
        },
      },
      {
        id: "straipsniai",
        type: "nuorodos",
        data: {
          title: "Plačiau apie tvoras",
          title_en: "More about fences",
          items: [
            {
              title: "Tvoros kaina – kiek kainuoja tvora?",
              title_en: "Fence price – how much does a fence cost?",
              link: "/straipsniai/tvoros-kaina-kiek-kainuoja-tvora",
            },
            {
              title: "Skardinės tvoros – tvorų tipai jūsų sklypui",
              title_en: "Steel fences – fence types for your plot",
              link: "/straipsniai/skardines-tvoros-tvoru-tipai-jusu-sklypui",
            },
            {
              title: "Kaip išsirinkti idealią tvorą pagal jūsų sklypo reljefą?",
              title_en: "How to choose the perfect fence according to your plot terrain?",
              link: "/straipsniai/kaip-issirinkti-idealia-tvora-pagal-jusu-sklypo-reljefa",
            },
          ],
        },
      },
      {
        id: "juosta",
        type: "juosta",
        data: {
          title: "Planuojate tvoros statybą?",
          title_en: "Planning to build a fence?",
          text: "Parašykite arba paskambinkite – pakonsultuosime, atvyksime pamatuoti ir parengsime pasiūlymą.",
          text_en: "Write or call us – we will advise you, come to measure and prepare an offer.",
          button: "Gauti pasiūlymą",
          button_en: "Get an offer",
          link: "/kontaktai",
          phone: true,
          look: "red",
        },
      },
    ],
  },
  {
    id: "skardines-tvoros",
    path: "/tvoros/skardines-tvoros",
    title: "Skardinės tvoros",
    seo: {
      title: "Skardinės tvoros",
      description:
        "Skardinės tvoros Daimond, Plank, Eglė, Žaliuzi ir kiti profiliai – aklinos ir pramatomos, įvairių RAL spalvų, su montavimu.",
      image: [{ src: "/images/tvoros/daimond6090.jpg" }],
    },
    langs: {
      en: {
        title: "Sheet metal fence",
        path: "/en/fences/sheet-metal-fence",
        seoTitle: "Sheet metal fences",
        description:
          "Sheet metal fences Daimond, Plank, Eglė, Žaliuzi and other profiles – solid or see-through, in various RAL colours, with installation.",
      },
    },
    blocks: [
      {
        id: "virsus",
        type: "virsus",
        data: { title: "Skardinės tvoros", title_en: "Sheet metal fence", image: [{ src: "/images/hero1.jpg" }] },
      },
      {
        id: "modeliai",
        type: "tvoru-modeliai",
        data: {
          title: "Skardinės tvoros – privatumas ir šiuolaikiškas vaizdas",
          title_en: "Sheet metal fences – privacy and a modern look",
          text: "Skardinės tvoros surenkamos iš cinkuoto ir milteliniu būdu dažyto plieno profilių, todėl yra atsparios korozijai ir nereikalauja sudėtingos priežiūros. Profiliai skiriasi forma ir pralaidumu – nuo rombo formos Daimond iki langų žaliuzes primenančios Žaliuzi tvoros, tad galite rinktis, kiek privatumo ir šviesos norite savo kieme.",
          text_en:
            "Sheet metal fences are assembled from galvanized and powder-coated steel profiles, so they resist corrosion and need no complicated maintenance. The profiles differ in shape and openness – from the diamond-shaped Daimond to the Žaliuzi fence that resembles window louvres – so you can choose how much privacy and light you want in your yard.",
          category: "Tvora",
        },
      },
      {
        id: "kitos",
        type: "tvoru-tipai",
        data: {
          title: "Kitos tvoros",
          title_en: "Other fences",
          items: [
            { title: "Tvoralentės", title_en: "Fence boards", image: [{ src: "/images/tvoros/dilė.jpg" }], link: "/tvoros/tvoralentes" },
            {
              title: "Segmentinės tvoros",
              title_en: "Segment fence",
              image: [{ src: "/images/tvoros/tvora22.jpg" }],
              link: "/tvoros/segmentines-tvoros",
            },
          ],
        },
      },
      {
        id: "juosta",
        type: "juosta",
        data: {
          title: "Planuojate tvoros statybą?",
          title_en: "Planning to build a fence?",
          text: "Parašykite arba paskambinkite – pakonsultuosime, atvyksime pamatuoti ir parengsime pasiūlymą.",
          text_en: "Write or call us – we will advise you, come to measure and prepare an offer.",
          button: "Gauti pasiūlymą",
          button_en: "Get an offer",
          link: "/kontaktai",
          phone: true,
          look: "red",
        },
      },
    ],
  },
  {
    id: "tvoralentes",
    path: "/tvoros/tvoralentes",
    title: "Tvoralentės",
    seo: {
      title: "Tvoralentės",
      description:
        "Metalinės tvoralentės Dilė, Alba ir kitos – vienpusis ar dvipusis montavimas, ilgaamžė danga ir profesionalus montavimas.",
      image: [{ src: "/images/tvoros/dilė.jpg" }],
    },
    langs: {
      en: {
        title: "Fence boards",
        path: "/en/fences/fenceboards",
        seoTitle: "Fence boards",
        description:
          "Metal fence boards Dilė, Alba and others – one-sided or two-sided installation, long-lasting coating and professional installation.",
      },
    },
    blocks: [
      { id: "virsus", type: "virsus", data: { title: "Tvoralentės", title_en: "Fence boards", image: [{ src: "/images/hero1.jpg" }] } },
      {
        id: "modeliai",
        type: "tvoru-modeliai",
        data: {
          title: "Tvoralentės – lentų tvoros vaizdas be priežiūros rūpesčių",
          title_en: "Fence boards – the look of a board fence without the upkeep",
          text: "Tvoralentės gaminamos iš cinkuoto ir dažyto metalo, todėl nerūdija, neblunka ir nereikalauja priežiūros. Jos montuojamos vienpusiai arba dvipusiai – taip pasirenkate, kiek tvora bus pralaidi žvilgsniams ir vėjui.",
          text_en:
            "Fence boards are made of galvanized and painted metal, so they do not rust, fade or need maintenance. They are installed one-sided or two-sided – this is how you choose how open the fence is to views and wind.",
          category: "Tvoralentė",
        },
      },
      {
        id: "kitos",
        type: "tvoru-tipai",
        data: {
          title: "Kitos tvoros",
          title_en: "Other fences",
          items: [
            {
              title: "Skardinės tvoros",
              title_en: "Sheet metal fence",
              image: [{ src: "/images/tvoros/daimond6090.jpg" }],
              link: "/tvoros/skardines-tvoros",
            },
            {
              title: "Segmentinės tvoros",
              title_en: "Segment fence",
              image: [{ src: "/images/tvoros/tvora22.jpg" }],
              link: "/tvoros/segmentines-tvoros",
            },
          ],
        },
      },
      {
        id: "juosta",
        type: "juosta",
        data: {
          title: "Planuojate tvoros statybą?",
          title_en: "Planning to build a fence?",
          text: "Parašykite arba paskambinkite – pakonsultuosime, atvyksime pamatuoti ir parengsime pasiūlymą.",
          text_en: "Write or call us – we will advise you, come to measure and prepare an offer.",
          button: "Gauti pasiūlymą",
          button_en: "Get an offer",
          link: "/kontaktai",
          phone: true,
          look: "red",
        },
      },
    ],
  },
  {
    id: "segmentines-tvoros",
    path: "/tvoros/segmentines-tvoros",
    title: "Segmentinės tvoros",
    seo: {
      title: "Segmentinės tvoros",
      description: "Segmentinės tvoros privatiems sklypams ir įmonių teritorijoms – įvairūs aukščiai, cinkuotos ir dažytos, su montavimu.",
      image: [{ src: "/images/tvoros/tvora22.jpg" }],
    },
    langs: {
      en: {
        title: "Segment fence",
        path: "/en/fences/segment-fence",
        seoTitle: "Segment fences",
        description: "Segment fences for private plots and business premises – various heights, galvanized and painted, with installation.",
      },
    },
    blocks: [
      {
        id: "virsus",
        type: "virsus",
        data: { title: "Segmentinės tvoros", title_en: "Segment fence", image: [{ src: "/images/hero1.jpg" }] },
      },
      {
        id: "modeliai",
        type: "tvoru-modeliai",
        data: {
          title: "Segmentinės tvoros – patikimas ir ekonomiškas aptvėrimas",
          title_en: "Segment fences – a reliable and cost-effective enclosure",
          text: "Segmentinė tvora surenkama iš suvirinto tinklo segmentų, padengtų cinku ir milteliniais dažais. Tai ekonomiškas ir lengvai sumontuojamas sprendimas privatiems sklypams, įmonių teritorijoms ar aikštelėms – segmentus siūlome kelių aukščių.",
          text_en:
            "A segment fence is assembled from welded mesh panels with a galvanized and powder-coated finish. It is a cost-effective and easily installed solution for private plots, business premises or car parks – the panels are available in several heights.",
          category: "Segmentas",
        },
      },
      {
        id: "kitos",
        type: "tvoru-tipai",
        data: {
          title: "Kitos tvoros",
          title_en: "Other fences",
          items: [
            {
              title: "Skardinės tvoros",
              title_en: "Sheet metal fence",
              image: [{ src: "/images/tvoros/daimond6090.jpg" }],
              link: "/tvoros/skardines-tvoros",
            },
            { title: "Tvoralentės", title_en: "Fence boards", image: [{ src: "/images/tvoros/dilė.jpg" }], link: "/tvoros/tvoralentes" },
          ],
        },
      },
      {
        id: "juosta",
        type: "juosta",
        data: {
          title: "Planuojate tvoros statybą?",
          title_en: "Planning to build a fence?",
          text: "Parašykite arba paskambinkite – pakonsultuosime, atvyksime pamatuoti ir parengsime pasiūlymą.",
          text_en: "Write or call us – we will advise you, come to measure and prepare an offer.",
          button: "Gauti pasiūlymą",
          button_en: "Get an offer",
          link: "/kontaktai",
          phone: true,
          look: "red",
        },
      },
    ],
  },
  {
    id: "kiemo-vartai",
    path: "/kiemo-vartai",
    title: "Kiemo vartai",
    seo: {
      title: "Kiemo vartai",
      description:
        "Stumdomi ir varstomi kiemo vartai, varteliai ir vartų automatika – pagal individualius matmenis, su tvora derančiu užpildu ir montavimu.",
      image: [{ src: "/images/tvoros/tvora14.jpg" }],
    },
    langs: {
      en: {
        title: "Gates",
        path: "/en/yard-gates",
        seoTitle: "Yard gates",
        description:
          "Sliding and swing yard gates, wickets and gate automation – made to measure, with infill matching your fence, and installed.",
      },
    },
    blocks: [
      {
        id: "virsus",
        type: "virsus",
        data: { title: "Kiemo vartai", title_en: "Gates", image: [{ src: "/images/vartai/varstomi-vartai-kieme.jpg" }] },
      },
      {
        id: "izanga",
        type: "tekstas-foto",
        data: {
          title: "Kiemo vartai ir varteliai, derantys prie jūsų tvoros",
          title_en: "Yard gates and wickets that match your fence",
          text: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "Vartai – pirmas dalykas, kurį mato grįžtantys namo ir atvykstantys svečiai. Siūlome stumdomus ir varstomus kiemo vartus bei vartelius, pagamintus pagal individualius matmenis ir užpildytus tuo pačiu profiliu kaip jūsų tvora. Pasirūpiname viskuo – nuo matavimo ir pamatų iki montavimo bei automatikos paleidimo.",
                  },
                ],
              ],
            },
          ],
          text_en: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "The gate is the first thing you see when you come home and the first thing your guests notice. We offer sliding and swing yard gates and wickets, made to your measurements and filled with the same profile as your fence. We take care of everything – from measuring and foundations to installation and setting up the automation.",
                  },
                ],
              ],
            },
          ],
          image: [{ src: "/images/tvoros/tvora14.jpg", alt: "Stumdomi kiemo vartai ir varteliai su vertikaliu užpildu" }],
          button: "Gauti pasiūlymą",
          button_en: "Get an offer",
          link: "/kontaktai",
        },
      },
      {
        id: "tipai",
        type: "gaminiai",
        data: {
          title: "Vartų tipai",
          title_en: "Gate types",
          items: [
            {
              title: "Stumdomi vartai",
              title_en: "Sliding gates",
              text: "Stumdomi vartai atsidaro slinkdami išilgai tvoros, todėl neužima vietos nei kieme, nei gatvėje. Tai populiariausias pasirinkimas, kai įvažiavimas trumpas, kyla į kalną ar automobilis statomas prie pat vartų.",
              text_en:
                "A sliding gate opens by moving along the fence, so it takes no space in the yard or on the street. It is the most popular choice when the driveway is short, slopes upwards or the car is parked right behind the gate.",
              points:
                "Nereikia vietos varčioms atsidaryti – patogu žiemą, kai prie vartų susikaupia sniegas\nVartai juda ant pamato sumontuotais ratukais, be bėgio važiuojamojoje dalyje\nLengvai automatizuojami ir valdomi pulteliu ar telefonu",
              points_en:
                "No room needed for the leaves to swing – convenient in winter when snow builds up at the gate\nThe gate runs on rollers fixed to a foundation, with no rail across the driveway\nEasy to automate and control with a remote or a phone",
              image: [{ src: "/images/vartai/stumdomi-vartai.png", alt: "Stumdomi kiemo vartai" }],
            },
            {
              title: "Varstomi vartai",
              title_en: "Swing gates",
              text: "Varstomi (atveriami) vartai – klasikinis dviejų varčių sprendimas. Jie tinka ten, kur išilgai tvoros nėra vietos stumdomų vartų sąvarai nuvažiuoti, o kieme pakanka erdvės varčioms atsidaryti.",
              text_en:
                "A swing gate is the classic two-leaf solution. It suits places where there is no room along the fence for a sliding gate to travel, while the yard has enough space for the leaves to open.",
              points:
                "Paprasta ir patikima konstrukcija\nNereikia laisvos vietos išilgai tvoros\nGalima automatizuoti iš karto arba vėliau",
              points_en: "Simple and reliable construction\nNo free space needed along the fence\nCan be automated right away or later",
              image: [{ src: "/images/vartai/varstomi-vartai.png", alt: "Varstomi dviejų varčių kiemo vartai" }],
            },
            {
              title: "Varteliai",
              title_en: "Wickets",
              text: "Varteliai gaminami to paties stiliaus kaip vartai ir tvora, todėl įėjimas į kiemą atrodo vientisas. Juos galima montuoti šalia vartų arba atskiroje tvoros vietoje.",
              text_en:
                "Wickets are made in the same style as the gate and the fence, so the entrance to your yard looks consistent. They can be installed next to the gate or anywhere else in the fence line.",
              points:
                "Mechaninė arba elektrinė spyna\nGalimybė prijungti telefonspynę ar kodinę klaviatūrą\nPlotis ir aukštis parenkami pagal jūsų įėjimą",
              points_en:
                "Mechanical or electric lock\nCan be connected to an intercom or a keypad\nWidth and height chosen to fit your entrance",
              image: [{ src: "/images/vartai/varteliai.png", alt: "Kiemo varteliai su spyna" }],
            },
          ],
        },
      },
      {
        id: "uzpildas",
        type: "mazos-korteles",
        data: {
          title: "Užpildas – toks pat kaip tvoros",
          title_en: "The same infill as your fence",
          text: "Vartų ir vartelių rėmas užpildomas tuo pačiu profiliu ir ta pačia spalva kaip tvora, todėl visas aptvėrimas atrodo kaip vienas gaminys. Rinktis galite iš viso mūsų tvorų asortimento.",
          text_en:
            "The gate and wicket frames are filled with the same profile and in the same colour as the fence, so the whole enclosure looks like one product. You can choose from our entire fence range.",
          items: [
            { title: "Daimond", image: [{ src: "/images/tvoros/daimond6090.jpg" }], link: "/tvoros/skardines-tvoros" },
            { title: "Plank", image: [{ src: "/images/tvoros/plank.jpg" }], link: "/tvoros/skardines-tvoros" },
            { title: "Eglė", image: [{ src: "/images/tvoros/eglė.jpg" }], link: "/tvoros/skardines-tvoros" },
            { title: "Žaliuzi", image: [{ src: "/images/tvoros/žaliuzi.jpg" }], link: "/tvoros/skardines-tvoros" },
            { title: "Tvoralentės", title_en: "Fence boards", image: [{ src: "/images/tvoros/dilė.jpg" }], link: "/tvoros/tvoralentes" },
            { title: "Segmentas", title_en: "Segment", image: [{ src: "/images/tvoros/tvora22.jpg" }], link: "/tvoros/segmentines-tvoros" },
          ],
        },
      },
      {
        id: "automatika",
        type: "automatika",
        data: {
          title: "Vartų automatika",
          title_en: "Gate automation",
          text: "Vartus komplektuojame su patikimų Italijos gamintojų ROGER Technology ir CAME automatika. Pavarą parenkame pagal vartų tipą, svorį ir naudojimo intensyvumą, ją sumontuojame, suprogramuojame ir parodome, kaip naudotis.",
          text_en:
            "We supply gates with automation from the trusted Italian manufacturers ROGER Technology and CAME. We choose the operator according to the gate type, weight and how often it is used, then install it, program it and show you how to use it.",
          items: [
            {
              name: "ROGER Technology",
              text: "Tylios, sklandžiai veikiančios pavaros kasdieniam naudojimui – tiek stumdomiems, tiek varstomiems vartams.",
              text_en: "Quiet, smooth operators for everyday use – for both sliding and swing gates.",
              kits: [
                {
                  title: "Stumdomiems vartams",
                  title_en: "For sliding gates",
                  models: "H30, R30, BG30",
                  image: [
                    {
                      src: "/images/vartai/roger-stumdomu-vartu-automatika.webp",
                      alt: "ROGER Technology stumdomų vartų automatikos komplektas",
                    },
                  ],
                },
                {
                  title: "Varstomiems vartams",
                  title_en: "For swing gates",
                  models: "BE20",
                  image: [
                    {
                      src: "/images/vartai/roger-varstomu-vartu-automatika.webp",
                      alt: "ROGER Technology varstomų vartų automatikos komplektas",
                    },
                  ],
                },
              ],
            },
            {
              name: "CAME",
              text: "Vienas žinomiausių vartų automatikos gamintojų pasaulyje – platus pavarų pasirinkimas įvairaus dydžio ir svorio vartams.",
              text_en:
                "One of the best-known gate automation manufacturers in the world, with a wide choice of operators for gates of different sizes and weights.",
              kits: [
                {
                  title: "Stumdomiems vartams",
                  title_en: "For sliding gates",
                  models: "BX, BK, BKV",
                  image: [{ src: "/images/vartai/came-stumdomu-vartu-automatika.jpg", alt: "CAME stumdomų vartų automatikos komplektas" }],
                },
                {
                  title: "Varstomiems vartams",
                  title_en: "For swing gates",
                  models: "KRONO, ATS",
                  image: [{ src: "/images/vartai/came-varstomu-vartu-automatika.png", alt: "CAME varstomų vartų automatikos komplektas" }],
                },
              ],
            },
          ],
          points:
            "Valdymas pulteliu, o pasirinkus papildomą modulį – ir telefonu\nSaugos fotoelementai ir signalinė lempa\nSklandus pajudėjimas ir sustojimas\nRankinis atrakinimas dingus elektrai",
          points_en:
            "Remote control, and phone control with an optional module\nSafety photocells and a warning light\nSoft start and stop\nManual release during a power cut",
        },
      },
      {
        id: "eiga",
        type: "eiga",
        data: {
          title: "Kaip vyksta darbai",
          title_en: "How it works",
          items: [
            {
              title: "Konsultacija ir matavimas",
              title_en: "Consultation and measuring",
              text: "Aptariame jūsų poreikius, išmatuojame įvažiavimą ir patariame, kurio tipo vartai tinka geriausiai.",
              text_en: "We discuss your needs, measure the driveway and advise which gate type suits it best.",
            },
            {
              title: "Pasiūlymas",
              title_en: "Offer",
              text: "Parengiame pasiūlymą su vartų matmenimis, užpildu, spalva ir automatika.",
              text_en: "We prepare an offer with the gate dimensions, infill, colour and automation.",
            },
            {
              title: "Gamyba",
              title_en: "Production",
              text: "Vartai pagaminami pagal tikslius jūsų įvažiavimo matmenis.",
              text_en: "The gate is made to the exact measurements of your driveway.",
            },
            {
              title: "Montavimas ir paleidimas",
              title_en: "Installation and start-up",
              text: "Įrengiame pamatą, sumontuojame vartus, prijungiame ir suprogramuojame automatiką.",
              text_en: "We build the foundation, install the gate, and connect and program the automation.",
            },
          ],
        },
      },
      { id: "nuotraukos", type: "vartu-galerija", data: { title: "Mūsų sumontuoti vartai", title_en: "Gates we have installed" } },
      {
        id: "duk",
        type: "duk",
        data: {
          title: "Dažniausi klausimai",
          title_en: "Frequently asked questions",
          items: [
            {
              question: "Ką rinktis – stumdomus ar varstomus vartus?",
              question_en: "Sliding or swing gate – which should I choose?",
              answer: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "Stumdomi vartai patogesni kasdien ir neužima vietos kieme, bet jiems reikia laisvos vietos išilgai tvoros – šiek tiek daugiau nei įvažiavimo plotis. Varstomiems vartams tokios vietos nereikia, tačiau turi likti erdvės varčioms atsidaryti. Atvykę pamatuoti patarsime, kas geriau tinka jūsų sklypui.",
                      },
                    ],
                  ],
                },
              ],
              answer_en: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "A sliding gate is more convenient day to day and takes no space in the yard, but it needs free space along the fence – a little more than the width of the driveway. A swing gate does not need that space, but there must be room for the leaves to open. When we come to measure, we will advise what suits your plot best.",
                      },
                    ],
                  ],
                },
              ],
            },
            {
              question: "Ar vartai derės prie mano tvoros?",
              question_en: "Will the gate match my fence?",
              answer: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "Taip. Vartai ir varteliai užpildomi tuo pačiu profiliu ir ta pačia spalva kaip tvora, todėl atrodo kaip vientisas aptvėrimas.",
                      },
                    ],
                  ],
                },
              ],
              answer_en: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "Yes. Gates and wickets are filled with the same profile and in the same colour as the fence, so the enclosure looks consistent.",
                      },
                    ],
                  ],
                },
              ],
            },
            {
              question: "Ar automatiką galima sumontuoti vėliau?",
              question_en: "Can automation be installed later?",
              answer: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "Galima, tačiau patogiau tai numatyti iš karto – montuojant vartus atvedami elektros kabeliai ir paruošiamos tvirtinimo vietos, todėl vėliau nereikia ardyti dangos.",
                      },
                    ],
                  ],
                },
              ],
              answer_en: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "Yes, but it is easier to plan for it from the start – the power cables are laid and the fixing points prepared when the gate is installed, so the paving does not have to be lifted later.",
                      },
                    ],
                  ],
                },
              ],
            },
            {
              question: "Ar galima užsakyti tik vartus, be tvoros?",
              question_en: "Can I order just a gate, without a fence?",
              answer: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "Taip, vartus ir vartelius galima užsakyti ir atskirai – užpildą bei spalvą priderinsime prie jau esamos tvoros.",
                      },
                    ],
                  ],
                },
              ],
              answer_en: [
                {
                  kind: "p",
                  lines: [
                    [
                      {
                        text: "Yes, gates and wickets can be ordered separately – we will match the infill and colour to your existing fence.",
                      },
                    ],
                  ],
                },
              ],
            },
          ],
        },
      },
      {
        id: "straipsniai",
        type: "nuorodos",
        data: {
          title: "Plačiau apie vartus",
          title_en: "More about gates",
          items: [
            {
              title: "Stumdomi ar atveriami kiemo vartai – kurie tinkami man?",
              title_en: "Sliding or swing yard gates – which are suitable for me?",
              link: "/straipsniai/stumdomi-kiemo-vartai-ar-atveriami-kiemo-vartai-kurie-tinkami-man",
            },
            {
              title: "Tvoros vartai, varteliai ir vartų automatika – ką reikia žinoti",
              title_en: "Fence gates, wickets and gate automation – what you need to know",
              link: "/straipsniai/tvoros-vartai-varteliai-ir-vartu-automatika-ka-reikia-zinoti",
            },
          ],
        },
      },
      {
        id: "juosta",
        type: "juosta",
        data: {
          title: "Norite vartų savo kiemui?",
          title_en: "Would you like a gate for your yard?",
          text: "Parašykite arba paskambinkite – pakonsultuosime, atvyksime pamatuoti ir parengsime pasiūlymą.",
          text_en: "Write or call us – we will advise you, come to measure and prepare an offer.",
          button: "Gauti pasiūlymą",
          button_en: "Get an offer",
          link: "/kontaktai",
          phone: true,
          look: "red",
        },
      },
    ],
  },
  {
    id: "lauko-zaliuzes",
    path: "/lauko-zaliuzes",
    title: "Lauko žaliuzės",
    seo: {
      title: "Lauko žaliuzės",
      description:
        "Skardinės lauko žaliuzės terasoms, pavėsinėms ir fasadams – gaminamos pagal jūsų ilgius per 1–2 savaites, pristatomos visoje Lietuvoje.",
      image: [{ src: "/images/zaliuzes/blinds.jpg" }],
    },
    langs: {
      en: {
        title: "Blinds",
        path: "/en/outdoor-blinds",
        seoTitle: "Outdoor blinds",
        description:
          "Sheet metal outdoor blinds for terraces, pergolas and facades – made to your lengths in 1–2 weeks and delivered all over Lithuania.",
      },
    },
    blocks: [
      {
        id: "virsus",
        type: "virsus",
        data: { title: "Lauko žaliuzės", title_en: "Blinds", image: [{ src: "/images/zaliuzes/blinds2.jpg" }] },
      },
      {
        id: "izanga",
        type: "tekstas-foto",
        data: {
          title: "Lauko žaliuzės terasoms, pavėsinėms ir fasadams",
          title_en: "Outdoor blinds for terraces, pergolas and facades",
          text: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "Lauko žaliuzės – skardinės mentės, iš kurių surenkamos terasų ir pavėsinių sienelės, stogeliai bei fasadų uždangos. Jos saugo nuo saulės, vėjo ir pašalinių žvilgsnių, o atvėrus mentes praleidžia šviesą ir orą. Žaliuzes gaminame iš „Arcelor Ultramatt“ skardos pagal jūsų nurodytus ilgius, todėl jas lengva pritaikyti konkrečiai angai ir priderinti prie tvoros ar namo fasado.",
                  },
                ],
              ],
            },
          ],
          text_en: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "Outdoor blinds are sheet metal blades used to build walls and roofs for terraces and pergolas, and screens for facades. They protect from the sun, the wind and prying eyes, and let light and air through when the blades are opened. We make the blinds from Arcelor Ultramatt steel to the lengths you specify, so they are easy to fit to a particular opening and to match with your fence or the facade of your house.",
                  },
                ],
              ],
            },
          ],
          image: [{ src: "/images/zaliuzes/blinds.jpg", alt: "Terasos pavėsinė su lauko žaliuzėmis" }],
          button: "Gauti pasiūlymą",
          button_en: "Get an offer",
          link: "/kontaktai",
        },
      },
      {
        id: "informacija",
        type: "faktai",
        data: {
          title: "Bendra informacija",
          title_en: "General information",
          items: [
            { title: "1–2 savaitės", title_en: "1–2 weeks", text: "Žaliuzių gamybos terminas", text_en: "Production time for blinds" },
            {
              title: "Pagal jūsų ilgius",
              title_en: "Made to your lengths",
              text: "Žaliuzės gaminamos pagal užsakovo nurodytus ilgius",
              text_en: "Blinds are made to the lengths specified by the customer",
            },
            {
              title: "Visoje Lietuvoje",
              title_en: "All over Lithuania",
              text: "Pristatome į bet kurią Lietuvos vietą",
              text_en: "We deliver anywhere in Lithuania",
            },
          ],
        },
      },
      {
        id: "gaminys",
        type: "gaminys",
        data: {
          title: "Lauko žaliuzė 19x100",
          title_en: "Outdoor blind 19x100",
          text: "Gaminame vieno standarto skardines lauko žaliuzes – 19x100 mm. Jos saugo nuo saulės, vėjo ir pašalinių žvilgsnių, montuojamos horizontaliai arba vertikaliai.",
          text_en:
            "We make sheet metal outdoor blinds in one standard size – 19x100 mm. They protect from sun, wind and prying eyes and are installed horizontally or vertically.",
          image: [{ src: "/images/zaliuzes/blinds2.jpg", alt: "Terasos stogelis ir sienelė iš lauko žaliuzių" }],
          rows: [
            { label: "Storis", label_en: "Thickness", value: "19 mm" },
            { label: "Plotis", label_en: "Width", value: "100 mm" },
            {
              label: "Ilgis montuojant horizontaliai",
              label_en: "Length when installed horizontally",
              value: "iki 1500 mm",
              value_en: "up to 1500 mm",
            },
            {
              label: "Ilgis montuojant vertikaliai",
              label_en: "Length when installed vertically",
              value: "iki 2500 mm",
              value_en: "up to 2500 mm",
            },
          ],
          points:
            "Mentės su grioveliais, kuriais lietaus vanduo nuteka į galus\nDvisluoksne technologija dažyta skarda, atspari UV spinduliams\nRinkinyje – žaliuzės, varžtai ir fiksavimo skląsčiai\nLaikikliai – aliuminiai",
          points_en:
            "Blades with grooves that drain rainwater to the ends\nSteel painted with a two-layer technology, UV resistant\nThe set includes blinds, screws and locking latches\nAluminium brackets",
        },
      },
      {
        id: "skarda",
        type: "lentele",
        data: {
          title: "Skardos informacija",
          title_en: "Steel information",
          text: "Žaliuzėms naudojame tik „Premium“ klasės skardą – tą pačią, iš kurios gaminame skardines tvoras.",
          text_en: "For blinds we use only Premium grade steel – the same steel our sheet metal fences are made of.",
          rows: [
            { label: "Skardos tipas", label_en: "Steel type", value: "Premium" },
            { label: "Gamintojas", label_en: "Manufacturer", value: "Arcelor Ultramatt" },
            { label: "Gamintojo šalis", label_en: "Country of manufacture", value: "Belgija", value_en: "Belgium" },
            { label: "Techninė garantija", label_en: "Technical warranty", value: "45 metai", value_en: "45 years" },
            { label: "Spalvos garantija", label_en: "Colour warranty", value: "20 metų", value_en: "20 years" },
            { label: "Skardos storis", label_en: "Steel thickness", value: "0,5 mm" },
            { label: "Identiško atspalvio garantija", label_en: "Identical shade warranty", value: "Taip", value_en: "Yes" },
            { label: "Rekomenduojamas elemento ilgis", label_en: "Recommended element length", value: "1500 mm" },
            { label: "Metalinės dangos masė", label_en: "Metal coating mass", value: "Zn 275 g/m²" },
            { label: "Padengimas", label_en: "Coating", value: "min. 35 mikronai", value_en: "min. 35 microns" },
          ],
        },
      },
      {
        id: "spalvos",
        type: "spalvos",
        data: {
          title: "Standartinės spalvos",
          title_en: "Standard colours",
          images: [
            { src: "/images/colors/7016.png", alt: "RAL 7016" },
            { src: "/images/colors/7024.png", alt: "RAL 7024" },
            { src: "/images/colors/8019.png", alt: "RAL 8019" },
            { src: "/images/colors/8017.png", alt: "RAL 8017" },
            { src: "/images/colors/6020.png", alt: "RAL 6020" },
            { src: "/images/colors/9005.png", alt: "RAL 9005" },
            { src: "/images/colors/8004.png", alt: "RAL 8004" },
            { src: "/images/colors/3009.png", alt: "RAL 3009" },
          ],
          text: "Nestandartinės spalvos ir dangos – teiraukitės.",
          text_en: "Non-standard colours and coatings are available on request.",
        },
      },
      {
        id: "juosta",
        type: "juosta",
        data: {
          title: "Reikia lauko žaliuzių?",
          title_en: "Need outdoor blinds?",
          text: "Parašykite arba paskambinkite – pakonsultuosime, padėsime apskaičiuoti kiekį ir parengsime pasiūlymą.",
          text_en: "Write or call us – we will advise you, help you work out the quantity and prepare an offer.",
          button: "Gauti pasiūlymą",
          button_en: "Get an offer",
          link: "/kontaktai",
          phone: true,
          look: "grey",
        },
      },
    ],
  },
  {
    id: "tvoru-skaiciuokle",
    path: "/tvoru-skaiciuokle",
    title: "Skaičiuoklė",
    seo: {
      title: "Tvorų skaičiuoklė – tvoros kaina iškart",
      description:
        "Pasirinkite tvoros modelį, aukštį, ilgį, vartus ir iškart pamatykite preliminarią kainą su montavimu. Be registracijos ir kontaktų.",
    },
    langs: {
      en: {
        title: "Calculator",
        path: "/en/fence-calculator",
        seoTitle: "Fence calculator – instant fence price",
        description:
          "Choose the fence model, height, length and gates and see a preliminary price with installation right away. No registration or contact details.",
      },
    },
    blocks: [
      {
        id: "virsus",
        type: "virsus",
        data: { title: "Tvorų skaičiuoklė", title_en: "Fence calculator", image: [{ src: "/images/hero1.jpg" }] },
      },
      { id: "skaiciuokle", type: "skaiciuokle", data: {} },
      {
        id: "apie",
        type: "tekstas",
        data: {
          title: "Kaip skaičiuojama tvoros kaina",
          title_en: "How the fence price is calculated",
          text: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "Tvoros kaina priklauso nuo pasirinkto modelio, skardos, aukščio ir bendro ilgio, taip pat nuo to, ar reikia vartų, vartelių, stulpų su pamatėliais ir montavimo. Skaičiuoklė visa tai susumuoja ir iškart parodo preliminarią kainą su PVM.",
                  },
                ],
              ],
            },
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "Kaina yra orientacinė: tiksli sąmata sudaroma pamatavus sklypą, nes ją keičia sklypo reljefas ir kitos vietos sąlygos. Savo pasirinkimus galite perduoti vadybininkui – susisieksime ir atsakysime į klausimus.",
                  },
                ],
              ],
            },
          ],
          text_en: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "The price of a fence depends on the model, steel, height and total length you choose, and on whether you need gates, wickets, posts with base panels and installation. The calculator adds it all up and shows a preliminary price including VAT right away.",
                  },
                ],
              ],
            },
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "The price is indicative: an exact estimate is prepared after measuring the plot, because the terrain and other site conditions change it. You can send your choices to a manager – we will get in touch and answer your questions.",
                  },
                ],
              ],
            },
          ],
          button: "Plačiau: nuo ko priklauso tvoros kaina",
          button_en: "More: what the fence price depends on",
          link: "/straipsniai/tvoros-kaina-kiek-kainuoja-tvora",
        },
      },
    ],
  },
  {
    id: "skaiciuokle-plus",
    path: "/skaiciuokle-plus",
    title: "Skaičiuoklė plus",
    seo: {
      title: "Skaičiuoklė plus – tvora 3D vaizde",
      description:
        "Nubraižykite sklypą, pasirinkite tvorą kiekvienai kraštinei, pamatykite ją 3D vaizde ir iškart sužinokite preliminarią kainą.",
    },
    langs: {
      en: {
        title: "Calculator plus",
        path: "/en/calculator-plus",
        seoTitle: "Calculator plus – your fence in 3D",
        description: "Draw your plot, choose a fence for each side, see it in 3D and get an instant preliminary price.",
      },
    },
    blocks: [
      {
        id: "virsus",
        type: "virsus",
        data: { title: "Skaičiuoklė plus", title_en: "Calculator plus", image: [{ src: "/images/hero1.jpg" }] },
      },
      { id: "skaiciuokle", type: "skaiciuokle-plus", data: {} },
    ],
  },
  {
    id: "galerija",
    path: "/galerija",
    title: "Galerija",
    seo: {
      title: "Galerija – įgyvendinti projektai",
      description: "Moderni Tvora sumontuotų tvorų, vartų ir tvoralenčių nuotraukos. Pasisemkite idėjų savo sklypui.",
      image: [{ src: "/images/tvoros/tvora12.jpg" }],
    },
    langs: {
      en: {
        title: "Gallery",
        path: "/en/gallery",
        seoTitle: "Gallery – completed projects",
        description: "Photos of fences, gates and fence boards installed by Moderni Tvora. Get ideas for your plot.",
      },
    },
    blocks: [
      {
        id: "virsus",
        type: "virsus",
        data: {
          title: "Įgyvendintų projektų galerija",
          title_en: "Gallery of completed projects",
          image: [{ src: "/images/tvoros/tvora12.jpg" }],
        },
      },
      { id: "galerija", type: "galerija", data: {} },
    ],
  },
  {
    id: "straipsniai",
    path: "/straipsniai",
    title: "Straipsniai",
    seo: { title: "Straipsniai apie tvoras", description: "Patarimai apie tvoros pasirinkimą, pamatus, montavimą, priežiūrą ir kainą." },
    langs: {
      en: {
        title: "Articles",
        path: "/en/articles",
        seoTitle: "Articles about fences",
        description: "Advice on choosing a fence, foundations, installation, maintenance and price.",
      },
    },
    blocks: [
      {
        id: "virsus",
        type: "virsus",
        data: { title: "Straipsniai apie tvoras", title_en: "Articles about fences", image: [{ src: "/images/tvoros/eglėplus.jpg" }] },
      },
      { id: "straipsniai", type: "straipsniai", data: { show: "all" } },
    ],
  },
  {
    id: "apie-mus",
    path: "/apie-mus",
    title: "Apie mus",
    seo: {
      title: "Apie mus",
      description: "Moderni Tvora – tvorų gamybos ir montavimo įmonė. 3D matavimas, kokybiškos medžiagos ir patyrusios montavimo brigados.",
    },
    langs: {
      en: {
        title: "About us",
        path: "/en/about-us",
        seoTitle: "About us",
        description:
          "Moderni Tvora – a fence production and installation company. 3D measuring, quality materials and experienced installation teams.",
      },
    },
    blocks: [
      { id: "virsus", type: "virsus", data: { title: "Apie mus", title_en: "About us", image: [{ src: "/images/tvoros/tvora11.jpg" }] } },
      {
        id: "izanga",
        type: "tekstas-foto",
        data: {
          title: "Moderni tvora",
          title_en: "Moderni Tvora",
          text: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "„Moderni Tvora“ – šiuolaikiškus tvorų sprendimus siūlanti įmonė. Ilgametę patirtį turinti profesionalų komanda padeda išsirinkti geriausią tvoros, vartų ir vartelių variantą jūsų įmonės ar privačiam sklypui bei atlieka visus montavimo darbus.",
                  },
                ],
              ],
            },
          ],
          text_en: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "„Moderni Tvora“ is a company offering contemporary fencing solutions. Our professional team, with many years of experience, helps you choose the best fence, gate, and wicket options for your company or private plot, and carries out all installation work.",
                  },
                ],
              ],
            },
          ],
          image: [
            {
              src: "/images/sertifikatai/stipriausi.jpg",
              alt: "Moderni Tvora įvertinimai: „Stipriausi Lietuvoje“ ir „European Business Masters“",
            },
          ],
          look: "middle",
        },
      },
      { id: "video", type: "video", data: { image: [{ src: "/video/MTLOOP3-poster.jpg" }] } },
      {
        id: "apie-1",
        type: "tekstas-foto",
        data: {
          title: "Kodėl mes?",
          title_en: "Why Us?",
          text: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "„Moderni Tvora“ naudojasi pačia pažangiausia įranga, užtikrinančia projektų įgyvendinimo tikslumą. Mūsų asortimente – tik kokybiškiausios medžiagos, garantuojančios tvoros, vartų ar vartelių ilgaamžiškumą jūsų įmonei ar namams.",
                  },
                ],
              ],
            },
          ],
          text_en: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "„Moderni Tvora“ uses the most advanced equipment, ensuring precise project execution. Our assortment includes only the highest quality materials, guaranteeing the durability of fences, gates, and wickets for your company or home.",
                  },
                ],
              ],
            },
          ],
          image: [{ src: "/images/tvoros/modernitvora-4688-1.jpg" }],
        },
      },
      {
        id: "privalumai",
        type: "korteles",
        data: {
          items: [
            {
              title: "Nestandartiniai projektai",
              title_en: "Custom Projects",
              text: "Nestandartiniams sklypams paruošiame individualius planus, atsižvelgiant į unikalų teritorijos reljefą, taip užtikrindami tobulą tvoros pritaikymą jūsų valdoms.",
              text_en:
                "For non-standard plots, we prepare individual plans, taking into account the unique terrain of the area, ensuring a perfect fence fit for your property.",
              image: [{ src: "/images/tvoros/modernitvora-4372-1.jpg" }],
            },
            {
              title: "Greitis",
              title_en: "Speed",
              text: "Kokybiškas ir greitas projektų įgyvendinimas nuo plano sudarymo iki tvoros sumontavimo – bene sparčiausiai Lietuvos rinkoje.",
              text_en:
                "High-quality and fast project implementation from planning to fence installation – one of the fastest in the Lithuanian market.",
              image: [{ src: "/images/tvoros/modernitvora-5139-1.jpg" }],
            },
            {
              title: "Modernus matavimas",
              title_en: "Modern Measurements",
              text: "Naudodami inovatyviausią įrangą, sudarome tikslius 3D formato teritorijos planus, kurie atspindi specifinį jūsų sklypo reljefą.",
              text_en:
                "Using the most innovative equipment, we create precise 3D plans of the area, reflecting the specific terrain of your plot.",
              image: [{ src: "/images/tvoros/tvora4.jpg" }],
            },
            {
              title: "Pilnas projekto įgyvendinimas",
              title_en: "Full Project Implementation",
              text: "Ilgametę patirtį turinčios brigados pasirūpins sklandžiu procesu, nuo pirmo pamatavimo iki galutinio tvoros, vartų ir vartelių sumontavimo.",
              text_en:
                "Our experienced teams ensure a smooth process, from the initial measurement to the final installation of fences, gates, and wickets.",
              image: [{ src: "/images/tvoros/tvora5.jpg" }],
            },
          ],
        },
      },
      {
        id: "apie-2",
        type: "tekstas-foto",
        data: {
          title: "Darbų garantija",
          title_en: "Work Guarantee",
          text: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "Užtikrindami kokybę, atliktiems darbams suteikiame 2 metų garantiją, tvoralentėms taikoma 5-10 metų garantija, o mūsų naudojamoms skardoms suteikiama net 45 metų garantija.",
                  },
                ],
              ],
            },
          ],
          text_en: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "We guarantee the quality of our work: a 2-year warranty for installation services, a 5-10 year warranty for fences, and up to 45 years for the metal sheets we use.",
                  },
                ],
              ],
            },
          ],
          image: [{ src: "/images/tvoros/tvora4.jpg" }],
          side: "left",
        },
      },
      {
        id: "apie-3",
        type: "tekstas-foto",
        data: {
          title: "Gyva konsultacija biure",
          title_en: "Live Consultation at the Office",
          text: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "Atvykite į „Moderni Tvora“ biurą Marijampolėje, kur galėsite gyvai apžiūrėti mūsų medžiagų asortimentą, pasikonsultuoti su specialistais dėl savo projekto ir gauti patarimų.",
                  },
                ],
              ],
            },
          ],
          text_en: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "Visit the „Moderni Tvora“ office in Marijampolė, where you can see our materials assortment in person, consult with our specialists about your project, and receive professional advice.",
                  },
                ],
              ],
            },
          ],
          image: [{ src: "/images/tvoros/modernitvora-4372-1.jpg" }],
        },
      },
    ],
  },
  {
    id: "kontaktai",
    path: "/kontaktai",
    title: "Kontaktai",
    seo: {
      title: "Kontaktai",
      description: "Susisiekite su Moderni Tvora: +370 663 47011, info@modernitvora.lt. Biurai Marijampolėje ir Kaune.",
    },
    langs: {
      en: {
        title: "Contacts",
        path: "/en/contacts",
        seoTitle: "Contacts",
        description: "Contact Moderni Tvora: +370 663 47011, info@modernitvora.lt. Offices in Marijampolė and Kaunas.",
      },
    },
    blocks: [
      { id: "virsus", type: "virsus", data: { title: "Kontaktai", title_en: "Contacts", image: [{ src: "/images/tvoros/tvora20.jpg" }] } },
      {
        id: "kontaktai",
        type: "kontaktai",
        data: {
          title: "Susisiekite su mumis!",
          title_en: "Contact us!",
          text: "Mūsų profesionalų komanda atsakys į visus jums rūpimus klausimus, pakonsultuos ir pateiks individualų pasiūlymą, atitinkantį jūsų poreikius.",
          text_en:
            "Our team of professionals will answer all your questions, advise you and prepare an individual offer that meets your needs.",
          button: "Siųsti užklausą",
          button_en: "Send an inquiry",
        },
      },
      {
        id: "komanda",
        type: "komanda",
        data: {
          title: "Mūsų komanda",
          title_en: "Our team",
          items: [
            { role: "Direktorius", role_en: "Director", name: "Andrius", phone: "+370 690 36336", email: "andrius@modernitvora.lt" },
            { role: "Vadybininkas", role_en: "Sales manager", name: "Audrius", phone: "+370 675 17745", email: "audrius@modernitvora.lt" },
            { role: "Vadybininkas", role_en: "Sales manager", name: "Dalius", phone: "+370 600 97933", email: "dalius@modernitvora.lt" },
            { role: "Buhalterė", role_en: "Accountant", name: "Vaida", phone: "+370 611 10211", email: "vaida@modernitvora.lt" },
          ],
        },
      },
      { id: "zemelapis", type: "zemelapis", data: {} },
    ],
  },
  {
    id: "finansuojamas-projektas",
    path: "/finansuojamas-projektas",
    title: "Finansuojamas projektas",
    seo: { title: "Finansuojamas projektas", description: "Informacija apie Moderni Tvora finansuojamą projektą." },
    langs: {
      en: {
        title: "Funded project",
        path: "/en/funded-project",
        seoTitle: "Funded project",
        description: "Information about the funded project of Moderni Tvora.",
      },
    },
    blocks: [
      {
        id: "virsus",
        type: "virsus",
        data: { title: "Finansuojamas projektas", title_en: "Funded project", image: [{ src: "/images/hero1.jpg" }] },
      },
      { id: "plakatai", type: "finansuojamas", data: {} },
    ],
  },
  {
    id: "parduotuve",
    path: "/parduotuve",
    title: "Parduotuvė",
    seo: { title: "Parduotuvė", description: "Tvorų medžiagos ir priedai." },
    langs: { en: { title: "Shop", path: "/en/shop", seoTitle: "Shop", description: "Fence materials and accessories." } },
    blocks: [
      { id: "virsus", type: "virsus", data: { title: "Parduotuvė", title_en: "Shop", image: [{ src: "/images/hero1.jpg" }] } },
      {
        id: "tekstas",
        type: "tekstas",
        data: {
          title: "Parduotuvė jau ruošiama",
          title_en: "The shop is on its way",
          text: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "Internetinę parduotuvę dar kuriame. Kol kas tvoras, vartus ir lauko žaliuzes galite užsisakyti susisiekę su mumis – pakonsultuosime ir parengsime pasiūlymą.",
                  },
                ],
              ],
            },
          ],
          text_en: [
            {
              kind: "p",
              lines: [
                [
                  {
                    text: "We are still building the online shop. In the meantime you can order fences, gates and outdoor blinds by contacting us – we will advise you and prepare an offer.",
                  },
                ],
              ],
            },
          ],
          look: "center",
          button: "Tvoros",
          button_en: "Fences",
          link: "/tvoros",
          secondButton: "Kontaktai",
          secondButton_en: "Contacts",
          secondLink: "/kontaktai",
        },
      },
    ],
  },
  {
    id: "taisykles",
    path: "/taisykles",
    title: "Taisyklės",
    seo: {
      title: "Paslaugų teikimo sąlygos – Moderni tvora",
      description: "Susipažinkite su MB „Moderni tvora“ tvoros įrangos gamybos, garantijos ir atsakomybės sąlygomis.",
    },
    langs: {
      en: {
        title: "Rules",
        path: "/en/rules",
        seoTitle: "Service Terms – Moderni tvora",
        description: "Learn about MB Moderni tvora fence equipment production terms, warranty rules, and liability conditions.",
      },
    },
    blocks: [
      { id: "virsus", type: "virsus", data: { title: "Taisyklės", title_en: "Rules", image: [{ src: "/images/hero1.jpg" }] } },
      { id: "tekstas", type: "ilgas-tekstas", data: legal["taisykles"] },
    ],
  },
  {
    id: "privatumo-politika",
    path: "/privatumo-politika",
    title: "Privatumo politika",
    seo: {
      title: "Privatumo politika – Moderni tvora",
      description: "Sužinokite, kaip MB „Moderni tvora“ renka, saugo ir tvarko jūsų asmens duomenis pagal BDAR reikalavimus.",
    },
    langs: {
      en: {
        title: "Privacy policy",
        path: "/en/privacy-policy",
        seoTitle: "Privacy Policy – Moderni tvora",
        description: "Learn how MB Moderni tvora collects, stores, and processes your personal data in compliance with GDPR requirements.",
      },
    },
    blocks: [
      {
        id: "virsus",
        type: "virsus",
        data: { title: "Privatumo politika", title_en: "Privacy policy", image: [{ src: "/images/hero1.jpg" }] },
      },
      { id: "tekstas", type: "ilgas-tekstas", data: legal["privatumo-politika"] },
    ],
  },
  {
    id: "pristatymas-ir-grazinimas",
    path: "/pristatymas-ir-grazinimas",
    title: "Pristatymas ir grąžinimas",
    seo: {
      title: "Prekių pristatymas – Moderni tvora",
      description:
        "Sužinokite apie prekių pristatymo terminus, kainas, atsiėmimo sąlygas ir mokėjimo būdus MB „Moderni tvora“ el. parduotuvėje.",
    },
    langs: {
      en: {
        title: "Shipping and return",
        path: "/en/shipping-and-return",
        seoTitle: "Delivery Information – Moderni tvora",
        description: "Learn about delivery terms, pickup options, shipping fees, and payment methods in the Moderni tvora online store.",
      },
    },
    blocks: [
      {
        id: "virsus",
        type: "virsus",
        data: { title: "Pristatymas ir grąžinimas", title_en: "Shipping and return", image: [{ src: "/images/hero1.jpg" }] },
      },
      { id: "tekstas", type: "ilgas-tekstas", data: legal["pristatymas-ir-grazinimas"] },
    ],
  },
];

export const pages: SitePage[] = [...sitePages, ...(articles as unknown as SitePage[])];
