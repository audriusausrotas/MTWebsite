import type { CalculatorModel, EstimateFence, EstimateGate, EstimateRequest, EstimateResponse, WicketLock } from "#shared/types/calculator";
import type { FenceSelection } from "~/composables/useCalculator";
import type { CameraFocus, SceneData, SceneFence, SceneOpening } from "~/lib/plusScene";
import { edgeOf, polygonArea, selfIntersects, type PlotPoint } from "~/lib/plusGeometry";

// „Skaičiuoklė plus“ (laikinas puslapis /skaiciuokle-plus): sklypas, kraštinės ir tvoros 3D vaizde.
// Tvorų modeliai, spalvos, aukščiai ir kaina – iš MTSoft, kaip ir paprastoje skaičiuoklėje (useCalculator):
// parinktys ir jų taisyklės imamos iš ten, o kaina skaičiuojama MTSoft'e per tą patį /api/estimate.
// Kiekviena kraštinė priskiriama vienai iš tvorų (Tvora 1…4) arba be tvoros; to paties tipo kraštinės
// į MTSoft siunčiamos kaip viena tvora su bendru ilgiu (be vartų ir vartelių).
// Vartai, varteliai ir pašto konsolė („angos“) stovi kraštinėje tam tikroje vietoje; vartų užpildas – tos kraštinės
// tvoros. Jų plotis atimamas iš tvoros ilgio; vartai ir varteliai siunčiami su tvora, konsolės – atskiru skaičiumi.

export type PolesNeed = "need" | "existing";
export type PlinthNeed = "need" | "none" | "existing";
export type PlusStep = "plot" | "fence" | "color" | "gates" | "result";

export const PLUS_STEPS: PlusStep[] = ["plot", "fence", "color", "gates", "result"];

export interface PlusFence extends FenceSelection {
  poles: PolesNeed;
  plinth: PlinthNeed;
  // apkaustai – stulpų apdaila iš abiejų pusių su kepure (tik horizontalioms lamelėms, bindingsChoice)
  bindings: boolean;
}

// Apkaustų pasirinkimas – tik skardinei tvorai horizontaliomis lamelėmis (MTSoft juos skaičiuoja tik tokioms;
// `steps` turi tik horizontalios skardinės tvoros)
export const bindingsChoice = (entry: CalculatorModel | null | undefined) =>
  !!entry && entry.category === "Tvora" && Object.keys(entry.steps).length > 0;

export interface PlusSide {
  id: number;
  // tvoros id; null – šioje kraštinėje tvoros nereikia
  fence: number | null;
}

// Anga kraštinėje: vartai (stumdomi ar varstomi), varteliai ar pašto konsolė
export type OpeningKind = "gate" | "wicket" | "console";
export type GateStyle = "sliding" | "swing";
// stumdomų vartų atitraukimo kryptis žiūrint iš gatvės (iš lauko): kairė – link kraštinės pradžios
export type SlideDirection = "left" | "right";

export interface PlusOpening {
  id: number;
  // kraštinės indeksas
  side: number;
  kind: OpeningKind;
  // vartams; segmentinei tvorai – visada varstomi (gatavas komplektas)
  style: GateStyle;
  // vartų plotis cm (varteliai ir konsolė – standartiniai)
  width: number;
  // pradžia metrais nuo kraštinės pradžios (vaizde pritaikoma, kad tilptų kraštinėje)
  start: number;
  automatics: boolean;
  lock: WicketLock;
  direction: SlideDirection;
}

// Standartiniai pločiai, cm
export const WICKET_WIDTH_CM = 100;
export const MAIL_CONSOLE_WIDTH_CM = 50;

export interface PlacedOpening {
  opening: PlusOpening;
  // metrais nuo kraštinės pradžios
  start: number;
  end: number;
  // kraštinėje yra tvora (kitaip anga neskaičiuojama ir nerodoma)
  active: boolean;
  overlap: boolean;
  // stumdomiems vartams atitraukti trūksta vietos (tik įspėjimas)
  shortRetraction: boolean;
}

export type PlotShape = "rect" | "free";

// Vaizdo režimas (3D ar planas) – bendras vaizdui ir žingsniams
export const usePlusViewMode = () => useState<"3d" | "plan">("plusViewMode", () => "3d");

// Išdėstymas: visa skaičiuoklė per visą naršyklės langą (expanded) ir pasirinkimų juosta išskleista ar suskleista
// (panelOpen; telefone įprastame lange juosta visada matoma po vaizdu)
export const usePlusLayout = () => ({
  expanded: useState<boolean>("plusExpanded", () => false),
  panelOpen: useState<boolean>("plusPanelOpen", () => true),
});

// Laisvos formos sklypo kampų skaičius
export const CORNER_RANGE = { min: 3, max: 12 };
// trumpiausia kraštinė, m
export const MIN_SIDE = 0.5;

export interface PlusState {
  // sklypas, m. Stačiakampis: L – gatvės pusė (A ir C), W – gylis (B ir D). Laisva forma: kampai [x, z]
  // (A kraštinė – nuo 1 iki 2 kampo – gatvės pusė)
  plot: { L: number; W: number; shape: PlotShape; points: PlotPoint[] };
  sides: PlusSide[];
  fences: PlusFence[];
  openings: PlusOpening[];
  // kraštinė, kuriai pridedami nauji vartai (4 žingsnis)
  gateSide: number;
  // redaguojamos tvoros indeksas
  active: number;
  house: boolean;
  installation: boolean;
  step: PlusStep;
  nextId: number;
  ready: boolean;
}

export interface PlusMissing {
  key: string;
  fence?: number;
  max?: number;
  // kraštinės raidė
  side?: string;
}

// Sklypo matmenų ribos, m
export const PLOT_RANGE = { min: 2, max: 150 };
// Stulpai standartiškai kas 2,5 m
export const POST_SPACING = 2.5;
// Tvorų spalvos plane ir skirtukuose (ne tvoros spalva – tik kad matytųsi, kuri kraštinė kuriai tvorai)
export const FENCE_MARKS = ["#df0914", "#2563eb", "#d97706", "#059669"];

// Tie patys atspalviai kaip paprastoje skaičiuoklėje (components/Calculator/Colors.vue)
export const COLOR_HEX: Record<string, string> = {
  "7016": "#474D59",
  "7024": "#636773",
  "8019": "#4F413B",
  "8017": "#69443C",
  "6020": "#335D3A",
  "6005": "#1D703F",
  "9005": "#0A0A0A",
  "3009": "#A74538",
  "8004": "#AF5538",
  Zn: "#c4c8cc",
};

// Vertikalių lamelių tarpas pagal pramatomumą (dalis lamelės pločio) – tik vaizdui
const VERTICAL_GAP: Record<string, number> = {
  aklina: 0,
  nepramatoma: 0.06,
  vidutiniska: 0.12,
  pramatoma: 0.2,
  pramatoma25: 0.33,
  pramatoma50: 1,
};

const SIDE_LETTERS = "ABCDEFGHIJKLMNOP";
export const sideLetter = (index: number) => SIDE_LETTERS[index] ?? String(index + 1);

const closest = (list: number[], value: number) =>
  list.reduce((best, item) => (Math.abs(item - value) < Math.abs(best - value) ? item : best), list[0] ?? value);

const round2 = (value: number) => Math.round(value * 100) / 100;

const newFence = (id: number): PlusFence => ({
  id,
  modelId: "",
  steel: "premium",
  seeThrough: "nepramatoma",
  twoSided: false,
  color: "",
  heightText: "",
  lengthText: "",
  parts: "full",
  noFence: false,
  needGates: false,
  gates: [],
  poles: "need",
  plinth: "need",
  bindings: true,
});

const initialState = (): PlusState => ({
  plot: { L: 30, W: 20, shape: "rect", points: [] },
  sides: [1, 2, 3, 4].map((id) => ({ id, fence: 10 })),
  fences: [newFence(10)],
  openings: [],
  gateSide: 0,
  active: 0,
  house: true,
  installation: true,
  step: "plot",
  nextId: 11,
  ready: false,
});

// MTSoft komplektacija: stulpai ir pamatėliai (borteliai). „Nereikalingi“ ir „jau įrengti“ pamatėliai kainai
// vienodi (nieko nedarome), skiriasi tik vaizdas ir užklausos tekstas.
export const partsOf = (fence: PlusFence): EstimateFence["parts"] => {
  const plinth = fence.plinth === "need";
  if (fence.poles === "need") return plinth ? "full" : "poles";
  return plinth ? "borders" : "none";
};

export const usePlusCalculator = () => {
  const base = useCalculator();
  const { config, modelOf, colorsOf, heightOf, heightValid, heightOptions } = base;

  const state = useState<PlusState>("plusCalculatorState", initialState);
  // vartų žingsnyje paskutinės pridėtos ar keičiamos angos id – prie jos priartinama kamera
  const focusedOpening = useState<number | null>("plusFocusedOpening", () => null);
  const result = useState<EstimateResponse | null>("plusCalculatorResult", () => null);
  const loading = useState<boolean>("plusCalculatorLoading", () => false);

  const fence = computed(() => state.value.fences[state.value.active] ?? state.value.fences[0]!);
  const model = computed(() => modelOf(fence.value));

  // ---------- sklypas

  const rectangle = (L: number, W: number): PlotPoint[] => [
    [-L / 2, W / 2],
    [L / 2, W / 2],
    [L / 2, -W / 2],
    [-L / 2, -W / 2],
  ];

  // Kampai (x, z metrais): A – gatvė (priekyje), toliau B, C, D… aplink
  const corners = computed<PlotPoint[]>(() => {
    const { L, W, shape, points } = state.value.plot;
    return shape === "free" && points.length >= CORNER_RANGE.min ? points : rectangle(L, W);
  });

  const sideLength = (index: number) => {
    const list = corners.value;
    const a = list[index]!;
    const b = list[(index + 1) % list.length]!;
    return Math.hypot(b[0] - a[0], b[1] - a[1]);
  };

  const fenceIndexOf = (id: number | null) => (id === null ? -1 : state.value.fences.findIndex((item) => item.id === id));

  const sidesOf = (item: PlusFence) =>
    state.value.sides.map((side, index) => ({ side, index })).filter(({ side }) => side.fence === item.id);

  // ---------- vartai, varteliai, pašto konsolė

  const fenceOfSide = (index: number) => {
    const found = fenceIndexOf(state.value.sides[index]?.fence ?? null);
    return found >= 0 ? state.value.fences[found]! : null;
  };

  const isSegment = (item: PlusFence | null) => !!item && modelOf(item)?.category === "Segmentas";

  // gatavų segmentinių komplektų aukštis – tvoros aukštis, suapvalintas žemyn iki 10 cm (kaip MTSoft'e)
  const kitHeight = (item: PlusFence) => Math.floor((heightOf(item) ?? 0) / 10) * 10;

  // angos plotis metrais
  const openingWidth = (opening: PlusOpening) =>
    opening.kind === "wicket" ? WICKET_WIDTH_CM / 100 : opening.kind === "console" ? MAIL_CONSOLE_WIDTH_CM / 100 : opening.width / 100;

  // Galimi vartų pločiai (cm) toje kraštinėje: gaminami – iš vartų kainyno, segmentinei tvorai – komplektai jos aukščio
  const gateWidths = (side: number, style: GateStyle) => {
    const item = fenceOfSide(side);
    const gates = config.value?.gates;
    if (!item || !gates) return [];
    if (isSegment(item)) {
      const height = kitHeight(item);
      return [...new Set(gates.segment.filter((kit) => kit.height === height).map((kit) => kit.width))].sort((a, b) => a - b);
    }
    return gates[style] ?? [];
  };

  // Ar tokią angą galima pridėti prie kraštinės tvoros
  const kindAvailable = (side: number, kind: OpeningKind) => {
    const item = fenceOfSide(side);
    const gates = config.value?.gates;
    if (!item || !gates) return false;
    if (kind === "console") return true;
    if (kind === "wicket") return isSegment(item) ? gates.segmentWickets.includes(kitHeight(item)) : gates.wicket;
    return isSegment(item) ? gateWidths(side, "swing").length > 0 : gates.sliding.length > 0 || gates.swing.length > 0;
  };

  // Ar vartams galima automatika (segmentiniams – tik jei komplektui ji kainyne yra)
  const automationAvailable = (opening: PlusOpening) => {
    const item = fenceOfSide(opening.side);
    if (!item || opening.kind !== "gate") return false;
    if (!isSegment(item)) return true;
    const height = kitHeight(item);
    return !!config.value?.gates.segment.some((kit) => kit.width === opening.width && kit.height === height && kit.automation);
  };

  // Angos kraštinėse: vieta pritaikyta prie kraštinės ilgio, persidengimai ir stumdomų vartų atitraukimo vieta
  const placed = computed<PlacedOpening[]>(() => {
    const list = state.value.openings.map((opening) => {
      const length = sideLength(opening.side);
      const width = openingWidth(opening);
      const start = Math.min(Math.max(0, opening.start), Math.max(0, length - width));
      return { opening, start, end: start + width, active: !!fenceOfSide(opening.side), overlap: false, shortRetraction: false };
    });
    list.forEach((item) => {
      if (!item.active) return;
      const others = list.filter((other) => other !== item && other.active && other.opening.side === item.opening.side);
      item.overlap = others.some((other) => other.start < item.end - 0.005 && other.end > item.start + 0.005);
      const { opening } = item;
      if (opening.kind === "gate" && opening.style === "sliding" && !isSegment(fenceOfSide(opening.side))) {
        const need = openingWidth(opening);
        const free =
          opening.direction === "right"
            ? Math.min(sideLength(opening.side), ...others.filter((other) => other.start >= item.end - 0.005).map((other) => other.start)) - item.end
            : item.start - Math.max(0, ...others.filter((other) => other.end <= item.start + 0.005).map((other) => other.end));
        item.shortRetraction = free < need - 0.01;
      }
    });
    return list;
  });

  const placedOn = (side: number) => placed.value.filter((item) => item.opening.side === side).sort((a, b) => a.start - b.start);

  // Laisva vieta naujai angai: pirmiausia kraštinės vidurys, tada šalia esamų (konsolė – prie vartelių)
  const freeStart = (side: number, width: number, kind: OpeningKind) => {
    const length = sideLength(side);
    const taken = placedOn(side).filter((item) => item.active);
    const crosses = (start: number, from: number, to: number) => from < start + width - 0.005 && to > start + 0.005;
    // stumdomų vartų atitraukimo vieta – ten nieko nestatome, jei įmanoma
    const zones = taken
      .filter((item) => item.opening.kind === "gate" && item.opening.style === "sliding")
      .map((item) => (item.opening.direction === "right" ? [item.end, item.end + (item.end - item.start)] : [item.start - (item.end - item.start), item.start]));
    const inside = (start: number) => start >= -1e-6 && start + width <= length + 1e-6;
    const free = (start: number) => inside(start) && !taken.some((item) => crosses(start, item.start, item.end));
    const clear = (start: number) => free(start) && !zones.some(([from, to]) => crosses(start, from!, to!));
    const gap = kind === "console" ? 0.05 : 0.5;
    const near = kind === "console" ? [...taken.filter((item) => item.opening.kind === "wicket"), ...taken.filter((item) => item.opening.kind !== "wicket")] : taken;
    // šalia esamos angos: pirmiausia ne toje pusėje, į kurią atsitraukia stumdomi vartai
    const beside = (item: PlacedOpening) => {
      const left = item.start - gap - width;
      const right = item.end + gap;
      return item.opening.kind === "gate" && item.opening.style === "sliding" && item.opening.direction === "right" ? [left, right] : [right, left];
    };
    const candidates = [
      ...(kind === "console" ? [] : [(length - width) / 2]),
      ...near.flatMap(beside),
      (length - width) / 2,
      0,
      length - width,
    ];
    return round2(Math.max(0, candidates.find(clear) ?? candidates.find(free) ?? (length - width) / 2));
  };

  // Laisva tvora kairėje ir dešinėje nuo angos (m) – stumdomų vartų atitraukimo krypčiai parinkti
  const freeAround = (side: number, start: number, end: number) => {
    const taken = placedOn(side).filter((item) => item.active);
    const left = start - Math.max(0, ...taken.filter((item) => item.end <= start + 0.005).map((item) => item.end));
    const right = Math.min(sideLength(side), ...taken.filter((item) => item.start >= end - 0.005).map((item) => item.start)) - end;
    return { left, right };
  };

  const addOpening = (kind: OpeningKind) => {
    const value = state.value;
    const side = value.gateSide;
    if (!kindAvailable(side, kind)) return;
    const segment = isSegment(fenceOfSide(side));
    const style: GateStyle = segment || !config.value?.gates.sliding.length ? "swing" : "sliding";
    const widths = gateWidths(side, style);
    const opening: PlusOpening = {
      id: value.nextId++,
      side,
      kind,
      style,
      width: kind === "gate" ? closest(widths, 400) : kind === "wicket" ? WICKET_WIDTH_CM : MAIL_CONSOLE_WIDTH_CM,
      start: 0,
      automatics: true,
      lock: "simple",
      direction: "left",
    };
    opening.start = freeStart(side, openingWidth(opening), kind);
    // stumdomi atsitraukia į tą pusę, kur daugiau laisvos tvoros
    const around = freeAround(side, opening.start, opening.start + openingWidth(opening));
    opening.direction = around.left >= around.right ? "left" : "right";
    opening.automatics = kind === "gate" && automationAvailable(opening);
    value.openings.push(opening);
    focusedOpening.value = opening.id;
  };

  // Lankytojas keičia šią angą (paspaudė jos kortelę) – kamera prie jos, kraštinė pažymima
  const focusOpening = (id: number) => {
    const opening = state.value.openings.find((item) => item.id === id);
    if (!opening) return;
    focusedOpening.value = id;
    state.value.gateSide = opening.side;
  };

  const removeOpening = (id: number) => {
    state.value.openings = state.value.openings.filter((opening) => opening.id !== id);
  };

  // Vieta kraštinėje (metrais nuo jos pradžios) – slankikliu ar tempiant plane
  const moveOpening = (id: number, start: number) => {
    const opening = state.value.openings.find((item) => item.id === id);
    if (!opening || !Number.isFinite(start)) return;
    const length = sideLength(opening.side);
    opening.start = round2(Math.min(Math.max(0, start), Math.max(0, length - openingWidth(opening))));
  };

  // Vartų tipas ar plotis pasikeitė – plotis pritaikomas prie galimų
  const setGateStyle = (opening: PlusOpening, style: GateStyle) => {
    opening.style = style;
    const widths = gateWidths(opening.side, style);
    if (!widths.includes(opening.width)) opening.width = closest(widths, opening.width);
    if (!automationAvailable(opening)) opening.automatics = false;
  };

  const setGateWidth = (opening: PlusOpening, width: number) => {
    opening.width = width;
    if (!automationAvailable(opening)) opening.automatics = false;
    moveOpening(opening.id, opening.start);
  };

  // tvoros ilgis be vartų ir vartelių, m
  const fenceLength = (item: PlusFence) => {
    const indexes = sidesOf(item).map(({ index }) => index);
    const sides = indexes.reduce((sum, index) => sum + sideLength(index), 0);
    const openings = placed.value.filter((entry) => entry.active && indexes.includes(entry.opening.side));
    return round2(Math.max(0, sides - openings.reduce((sum, entry) => sum + (entry.end - entry.start), 0)));
  };

  const usedFences = computed(() => state.value.fences.filter((item) => sidesOf(item).length > 0));

  const totalLength = computed(() => round2(usedFences.value.reduce((sum, item) => sum + fenceLength(item), 0)));
  const perimeter = computed(() => round2(state.value.sides.reduce((sum, _side, index) => sum + sideLength(index), 0)));
  const area = computed(() => Math.round(polygonArea(corners.value)));

  // ---------- tvoros parinktys (taisyklės – kaip paprastoje skaičiuoklėje)

  // Siūlomi aukščiai: segmentams – variantai, horizontalioms skardinėms – lamelių žingsnio kartotiniai,
  // kitoms – įprasti aukščiai (galima įvesti ir savo)
  const heightChoices = (item: PlusFence) => {
    const list = heightOptions(item);
    if (list.length) return list;
    return modelOf(item) ? [100, 120, 140, 150, 160, 180, 200] : [];
  };

  const snapHeight = (item: PlusFence) => {
    const entry = modelOf(item);
    if (!entry) return;
    const current = heightOf(item) ?? 160;
    const list = heightOptions(item);
    if (list.length) item.heightText = String(closest(list, current));
    else if (!heightOf(item)) item.heightText = "150";
  };

  const defaultColor = (item: PlusFence) => {
    const list = colorsOf(item);
    if (!list.includes(item.color)) item.color = list.includes("7016") ? "7016" : (list[0] ?? "");
  };

  const selectModel = (item: PlusFence, id: string) => {
    const next = config.value?.models.find((entry) => entry.id === id);
    if (!next) return;
    item.modelId = id;
    if (!next.steel || (item.steel === "eco" && !next.eco)) item.steel = "premium";
    if (!next.seeThrough.includes(item.seeThrough)) {
      item.seeThrough = next.seeThrough.includes("nepramatoma") ? "nepramatoma" : (next.seeThrough[0] ?? "");
    }
    if (!next.twoSided) item.twoSided = false;
    defaultColor(item);
    snapHeight(item);
  };

  const selectSeeThrough = (item: PlusFence, value: string) => {
    item.seeThrough = value;
    snapHeight(item);
  };

  const selectSteel = (item: PlusFence, steel: "premium" | "eco") => {
    item.steel = steel;
    defaultColor(item);
  };

  // Pirmas atidarymas: viena tvora visoms kraštinėms, pirmas skardinės tvoros modelis – kad iškart matytųsi vaizdas ir kaina
  const ensureDefaults = () => {
    const value = state.value;
    if (value.ready || !config.value?.models.length) return;
    const first = config.value.models.find((entry) => entry.category === "Tvora") ?? config.value.models[0]!;
    selectModel(value.fences[0]!, first.id);
    value.ready = true;
  };

  // ---------- kraštinės ir tvoros

  // Kraštinė su tvora ar be: įjungiant – redaguojama tvora
  const toggleSide = (index: number) => {
    const side = state.value.sides[index];
    if (!side) return;
    side.fence = side.fence === null ? fence.value.id : null;
  };

  // Kraštinė su tvora perkeliama redaguojamai tvorai. Ar kraštinėje reikia tvoros – tik žingsnyje „Sklypas“
  // (ir paspaudus kraštinę vaizde, toggleSide), todėl čia kraštinė be tvoros nelieka
  const assignSide = (index: number) => {
    const side = state.value.sides[index];
    if (side && side.fence !== null) side.fence = fence.value.id;
  };

  const canAddFence = computed(() => !!config.value && state.value.fences.length < Math.min(config.value.maxFences, FENCE_MARKS.length));

  // Nauja tvora – su redaguojamos parinktimis; kraštines lankytojas priskiria pats
  const addFence = () => {
    if (!canAddFence.value) return;
    const value = state.value;
    const copy: PlusFence = { ...JSON.parse(JSON.stringify(fence.value)), id: value.nextId++ };
    value.fences.push(copy);
    value.active = value.fences.length - 1;
  };

  const removeFence = (index: number) => {
    const value = state.value;
    if (value.fences.length <= 1) return;
    const [removed] = value.fences.splice(index, 1);
    const fallback = value.fences[0]!.id;
    value.sides.forEach((side) => {
      if (side.fence === removed!.id) side.fence = fallback;
    });
    value.active = Math.min(value.active > index ? value.active - 1 : value.active, value.fences.length - 1);
  };

  const setPlot = (key: "L" | "W", meters: number) => {
    if (!Number.isFinite(meters)) return;
    state.value.plot[key] = Math.min(PLOT_RANGE.max, Math.max(PLOT_RANGE.min, Math.round(meters * 10) / 10));
  };

  // ---------- laisvos formos sklypas

  const snap = (value: number) => Math.round(value * 10) / 10;
  const limit = (value: number) => Math.min(PLOT_RANGE.max, Math.max(-PLOT_RANGE.max, value));

  // Stačiakampis ↔ laisva forma. Į laisvą – nuo dabartinio stačiakampio; atgal – pagal gabaritus (4 kraštinės).
  const setShape = (shape: PlotShape) => {
    const value = state.value;
    if (value.plot.shape === shape) return;
    if (shape === "free") {
      value.plot.points = corners.value.map(([x, z]): PlotPoint => [snap(x), snap(z)]);
    } else {
      const xs = corners.value.map(([x]) => x);
      const zs = corners.value.map(([, z]) => z);
      setPlot("L", Math.max(...xs) - Math.min(...xs));
      setPlot("W", Math.max(...zs) - Math.min(...zs));
      const first = value.sides[0]?.fence ?? null;
      value.sides = Array.from({ length: 4 }, (_, index) => value.sides[index] ?? { id: value.nextId++, fence: first });
      value.openings = value.openings.filter((opening) => opening.side < 4);
    }
    value.plot.shape = shape;
  };

  // Kampas tempiamas plane (0,1 m žingsniu)
  const moveCorner = (index: number, x: number, z: number) => {
    const points = state.value.plot.points;
    if (state.value.plot.shape !== "free" || !points[index] || !Number.isFinite(x) || !Number.isFinite(z)) return;
    points[index] = [snap(limit(x)), snap(limit(z))];
  };

  // Kraštinė padalinama (per pusę arba ties `at` metrų nuo pradžios) – atsiranda naujas kampas (jį galima tempti);
  // vartai lieka savo vietose
  const splitSide = (index: number, at?: number) => {
    const value = state.value;
    const points = value.plot.points;
    if (value.plot.shape !== "free" || points.length >= CORNER_RANGE.max || !points[index]) return;
    const { a, dir, length } = edgeOf(points, index);
    const cut = at !== undefined && at > 0.5 && at < length - 0.5 ? at : length / 2;
    points.splice(index + 1, 0, [snap(a[0] + dir[0] * cut), snap(a[1] + dir[1] * cut)]);
    value.sides.splice(index + 1, 0, { id: value.nextId++, fence: value.sides[index]?.fence ?? null });
    value.openings.forEach((opening) => {
      if (opening.side > index) opening.side++;
      else if (opening.side === index && opening.start >= cut - 0.01) {
        opening.side = index + 1;
        opening.start = round2(opening.start - cut);
      }
    });
  };

  // Kraštinė sujungiama su kita (pašalinamas kampas tarp jų). Paskutinė kraštinė su A nejungiama – A lieka gatvėje.
  const canMerge = (index: number) =>
    state.value.plot.shape === "free" && state.value.plot.points.length > CORNER_RANGE.min && index < state.value.plot.points.length - 1;

  const mergeSide = (index: number) => {
    const value = state.value;
    if (!canMerge(index)) return;
    const first = sideLength(index);
    value.plot.points.splice(index + 1, 1);
    value.sides.splice(index + 1, 1);
    value.openings.forEach((opening) => {
      if (opening.side === index + 1) {
        opening.side = index;
        opening.start = round2(opening.start + first);
      } else if (opening.side > index + 1) opening.side--;
    });
  };

  // Kraštinės ilgis įvedamas skaičiumi: perkeliamas jos galinis kampas (paskutinei – pradinis), kryptis nesikeičia
  const setSideLength = (index: number, meters: number) => {
    const value = state.value;
    const points = value.plot.points;
    if (value.plot.shape !== "free" || !Number.isFinite(meters) || meters < MIN_SIDE) return;
    const { a, b, dir } = edgeOf(points, index);
    const last = index === points.length - 1;
    if (last) points[index] = [snap(limit(b[0] - dir[0] * meters)), snap(limit(b[1] - dir[1] * meters))];
    else points[index + 1] = [snap(limit(a[0] + dir[0] * meters)), snap(limit(a[1] + dir[1] * meters))];
  };

  // Ar sklypo forma tinkama: kraštinės nesikerta ir nė viena ne per trumpa
  const shapeValid = computed(
    () =>
      !selfIntersects(corners.value) &&
      corners.value.every((_, index) => edgeOf(corners.value, index).length >= MIN_SIDE - 1e-6),
  );

  // ---------- kaina

  const missing = computed<PlusMissing | null>(() => {
    if (!config.value) return { key: "chooseModel" };
    if (!shapeValid.value) return { key: "badShape" };
    if (!usedFences.value.length) return { key: "noSides" };
    const many = state.value.fences.length > 1;
    for (const item of usedFences.value) {
      const n = many ? fenceIndexOf(item.id) + 1 : undefined;
      if (!modelOf(item)) return { key: "chooseModel", fence: n };
      if (!colorsOf(item).includes(item.color)) return { key: "chooseColor", fence: n };
      if (!heightValid(item)) return { key: "enterHeight", fence: n };
      if (fenceLength(item) > config.value.lengthRange.max) return { key: "tooLong", fence: n, max: config.value.lengthRange.max };
      if (gatesOf(item).length > config.value.gates.maxItems) return { key: "tooManyGates", fence: n, max: config.value.gates.maxItems };
    }
    for (const entry of placed.value) {
      if (!entry.active) continue;
      const { opening } = entry;
      const side = sideLetter(opening.side);
      if (entry.overlap) return { key: "overlap", side };
      if (!kindAvailable(opening.side, opening.kind)) return { key: "gateUnavailable", side };
      if (opening.kind === "gate") {
        const style = isSegment(fenceOfSide(opening.side)) ? "swing" : opening.style;
        if (!gateWidths(opening.side, style).includes(opening.width)) return { key: "gateWidth", side };
      }
    }
    return null;
  });

  // Tvoros kraštinių vartai ir varteliai MTSoft'ui (konsolės – atskirai)
  const gatesOf = (item: PlusFence): EstimateGate[] => {
    const indexes = sidesOf(item).map(({ index }) => index);
    const segment = isSegment(item);
    return placed.value
      .filter((entry) => entry.active && indexes.includes(entry.opening.side) && entry.opening.kind !== "console")
      .sort((a, b) => a.opening.side - b.opening.side || a.start - b.start)
      .map(({ opening }): EstimateGate => {
        if (opening.kind === "wicket") return segment ? { type: "segmentWicket" } : { type: "wicket", lock: opening.lock };
        if (segment) return { type: "segment", width: opening.width, automatics: opening.automatics };
        return { type: opening.style, width: opening.width, automatics: opening.automatics };
      });
  };

  const consoleCount = computed(() => placed.value.filter((entry) => entry.active && entry.opening.kind === "console").length);

  const fenceRequest = (item: PlusFence): EstimateFence => {
    const entry = modelOf(item)!;
    const height = heightOf(item)!;
    const variant = entry.variants.find((candidate) => candidate.height === height);
    const length = fenceLength(item);
    const gates = gatesOf(item);
    return {
      name: variant ? variant.name : entry.id,
      steel: entry.steel ? item.steel : "premium",
      seeThrough: entry.seeThrough.length ? item.seeThrough : undefined,
      twoSided: entry.twoSided ? item.twoSided : undefined,
      color: item.color,
      height,
      // visa kraštinė – vartai: tvoros atkarpos nėra, skaičiuojami tik vartai
      length: length >= (config.value?.lengthRange.min ?? 1) || !gates.length ? length : undefined,
      parts: partsOf(item),
      ...(bindingsChoice(entry) ? { bindings: item.bindings } : {}),
      gates,
    };
  };

  const request = computed<EstimateRequest | null>(() => {
    if (missing.value) return null;
    const body: EstimateRequest = { scope: "both", fences: usedFences.value.map(fenceRequest), installation: state.value.installation };
    // konsolės kaina – tik jei MTSoft ją skaičiuoja (kitaip rezultate – „kaina bus patikslinta“)
    if (consoleCount.value && config.value?.mailConsole) body.mailConsoles = consoleCount.value;
    return body;
  });

  // ---------- nuoroda su pasirinkimais (?c=…)
  // Trumpas JSON (v:1) → UTF-8 → base64url. Atkuriant viskas tikrinama pagal MTSoft konfigūraciją: netinkamos reikšmės
  // pakeičiamos numatytosiomis, o visiškai sugadinta nuoroda ignoruojama.

  const shareCode = computed(() => {
    const value = state.value;
    const dm = (meters: number) => Math.round(meters * 10);
    const data = {
      v: 1,
      ...(value.plot.shape === "free"
        ? { q: value.plot.points.flatMap(([x, z]) => [dm(x), dm(z)]) }
        : { r: [dm(value.plot.L), dm(value.plot.W)] }),
      s: value.sides.map((side) => fenceIndexOf(side.fence)),
      f: value.fences.map((item) => [
        item.modelId,
        item.steel === "eco" ? "e" : "p",
        item.seeThrough,
        item.twoSided ? 1 : 0,
        item.color,
        item.heightText,
        item.poles === "existing" ? "e" : "n",
        item.plinth === "existing" ? "e" : item.plinth === "none" ? "0" : "n",
        item.bindings ? 1 : 0,
      ]),
      o: value.openings.map((item) => [
        item.side,
        item.kind === "gate" ? "g" : item.kind === "wicket" ? "w" : "c",
        item.style === "swing" ? "w" : "s",
        item.width,
        Math.round(item.start * 100),
        item.automatics ? 1 : 0,
        item.lock === "electric" ? "e" : "s",
        item.direction === "left" ? "l" : "r",
      ]),
      h: value.house ? 1 : 0,
      i: value.installation ? 1 : 0,
    };
    const bytes = new TextEncoder().encode(JSON.stringify(data));
    let binary = "";
    bytes.forEach((byte) => (binary += String.fromCharCode(byte)));
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  });

  const restoreShare = (code: string): boolean => {
    const models = config.value?.models ?? [];
    if (!models.length || code.length > 6000) return false;
    let data: Record<string, unknown>;
    try {
      const binary = atob(code.replace(/-/g, "+").replace(/_/g, "/"));
      data = JSON.parse(new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0))));
    } catch {
      return false;
    }
    if (!data || typeof data !== "object" || data.v !== 1) return false;
    const list = (key: string) => (Array.isArray(data[key]) ? (data[key] as unknown[]) : []);
    const num = (input: unknown, min: number, max: number, fallback: number) =>
      typeof input === "number" && Number.isFinite(input) ? Math.min(max, Math.max(min, input)) : fallback;
    const text = (input: unknown, max = 40) => (typeof input === "string" ? input.slice(0, max) : "");

    const next = initialState();

    // sklypas
    const flat = list("q");
    if (flat.length) {
      const count = Math.floor(flat.length / 2);
      if (count < CORNER_RANGE.min || count > CORNER_RANGE.max) return false;
      next.plot.points = Array.from({ length: count }, (_, k): PlotPoint => [
        num(flat[k * 2], -PLOT_RANGE.max * 10, PLOT_RANGE.max * 10, 0) / 10,
        num(flat[k * 2 + 1], -PLOT_RANGE.max * 10, PLOT_RANGE.max * 10, 0) / 10,
      ]);
      next.plot.shape = "free";
      const xs = next.plot.points.map(([x]) => x);
      const zs = next.plot.points.map(([, z]) => z);
      next.plot.L = Math.min(PLOT_RANGE.max, Math.max(PLOT_RANGE.min, snap(Math.max(...xs) - Math.min(...xs))));
      next.plot.W = Math.min(PLOT_RANGE.max, Math.max(PLOT_RANGE.min, snap(Math.max(...zs) - Math.min(...zs))));
    } else {
      const [L, W] = list("r");
      next.plot.L = num(L, PLOT_RANGE.min * 10, PLOT_RANGE.max * 10, 300) / 10;
      next.plot.W = num(W, PLOT_RANGE.min * 10, PLOT_RANGE.max * 10, 200) / 10;
    }
    const sideCount = next.plot.shape === "free" ? next.plot.points.length : 4;

    // tvoros
    const maxFences = Math.min(config.value?.maxFences ?? 1, FENCE_MARKS.length);
    const fenceList = list("f").slice(0, maxFences);
    if (!fenceList.length) return false;
    next.fences = fenceList.map((raw, index) => {
      const row = Array.isArray(raw) ? raw : [];
      const item = newFence(index + 1);
      item.steel = row[1] === "e" ? "eco" : "premium";
      item.seeThrough = text(row[2]) || "nepramatoma";
      item.twoSided = row[3] === 1;
      item.color = text(row[4], 10);
      item.heightText = String(Math.round(num(Number(row[5]), 0, 1000, 0)) || "");
      item.poles = row[6] === "e" ? "existing" : "need";
      item.plinth = row[7] === "e" ? "existing" : row[7] === "0" ? "none" : "need";
      // senose nuorodose apkaustų nėra – su jais (numatytai)
      item.bindings = row[8] !== 0;
      const id = text(row[0], 80);
      selectModel(item, models.some((entry) => entry.id === id) ? id : (models.find((entry) => entry.category === "Tvora") ?? models[0]!).id);
      return item;
    });

    // kraštinės
    const sideList = list("s");
    next.sides = Array.from({ length: sideCount }, (_, index) => {
      const k = sideList[index];
      const fence = typeof k === "number" && Number.isInteger(k) && k >= 0 && k < next.fences.length ? next.fences[k]!.id : null;
      return { id: 100 + index, fence };
    });

    // vartai, varteliai, konsolės
    next.openings = list("o")
      .slice(0, 30)
      .flatMap((raw, index): PlusOpening[] => {
        const row = Array.isArray(raw) ? raw : [];
        const side = row[0];
        if (typeof side !== "number" || !Number.isInteger(side) || side < 0 || side >= sideCount) return [];
        const kind: OpeningKind = row[1] === "w" ? "wicket" : row[1] === "c" ? "console" : "gate";
        return [
          {
            id: 200 + index,
            side,
            kind,
            style: row[2] === "w" ? "swing" : "sliding",
            width: kind === "gate" ? Math.round(num(row[3], 100, 1500, 400)) : kind === "wicket" ? WICKET_WIDTH_CM : MAIL_CONSOLE_WIDTH_CM,
            start: num(row[4], 0, PLOT_RANGE.max * 100, 0) / 100,
            automatics: row[5] === 1,
            lock: row[6] === "e" ? "electric" : "simple",
            direction: row[7] === "l" ? "left" : "right",
          },
        ];
      });

    next.house = data.h !== 0;
    next.installation = data.i !== 0;
    next.nextId = 300;
    next.ready = true;
    next.step = "result";
    state.value = next;
    return true;
  };

  // ---------- kamera pagal žingsnį
  // Sklypas ir rezultatas – visas sklypas; tvora ir spalva – redaguojamos tvoros ilgiausia kraštinė; vartai – paskutiniai
  // pridėti ar keičiami vartai (jei jų nėra – pasirinkta kraštinė). key keičiasi tik pakeitus žingsnį, tvorą ar angą –
  // tada kamera ir pajuda (lankytojo pasukto vaizdo kitais pakeitimais negadina).

  const freeRuns = (index: number) => {
    const length = sideLength(index);
    const runs: [number, number][] = [];
    let cursor = 0;
    placedOn(index)
      .filter((entry) => entry.active)
      .forEach((entry) => {
        if (entry.start - cursor > 0.05) runs.push([cursor, entry.start]);
        cursor = Math.max(cursor, entry.end);
      });
    if (length - cursor > 0.05) runs.push([cursor, length]);
    return runs;
  };

  const fenceHeight = (index: number) => {
    const item = fenceOfSide(index);
    return (item ? (heightOf(item) ?? 150) : 150) / 100;
  };

  const cameraFocus = computed<{ key: string; focus: CameraFocus | null }>(() => {
    const value = state.value;
    if (value.step === "fence" || value.step === "color") {
      const sides = sidesOf(fence.value).map(({ index }) => index);
      if (!sides.length) return { key: "home", focus: null };
      const side = sides.reduce((best, index) => (sideLength(index) > sideLength(best) ? index : best), sides[0]!);
      const runs = freeRuns(side);
      const run = runs.reduce<[number, number]>((best, item) => (item[1] - item[0] > best[1] - best[0] ? item : best), runs[0] ?? [0, sideLength(side)]);
      const span = Math.min(run[1] - run[0], 7.5);
      return {
        key: `fence:${fence.value.id}:${side}`,
        focus: { side, at: (run[0] + run[1]) / 2, span: Math.max(span, 3), height: fenceHeight(side) },
      };
    }
    if (value.step === "gates") {
      const active = placed.value.filter((entry) => entry.active);
      const entry =
        active.find((item) => item.opening.id === focusedOpening.value && item.opening.side === value.gateSide) ??
        [...active].reverse().find((item) => item.opening.side === value.gateSide);
      if (entry) {
        const width = entry.end - entry.start;
        // stumdomiems – kartu ir atitraukimo vieta
        const sliding = entry.opening.kind === "gate" && entry.opening.style === "sliding" && !isSegment(fenceOfSide(entry.opening.side));
        const shift = sliding ? (entry.opening.direction === "right" ? width / 2 : -width / 2) : 0;
        return {
          key: `opening:${entry.opening.id}`,
          focus: {
            side: entry.opening.side,
            at: (entry.start + entry.end) / 2 + shift / 2,
            span: Math.max(width * (sliding ? 2 : 1) + 2.5, 4),
            height: fenceHeight(entry.opening.side),
          },
        };
      }
      const side = value.gateSide;
      if (side >= value.sides.length || value.sides[side]?.fence === null) return { key: "home", focus: null };
      const length = sideLength(side);
      return { key: `side:${side}`, focus: { side, at: length / 2, span: Math.min(length, 12), height: fenceHeight(side) } };
    }
    return { key: "home", focus: null };
  });

  // ---------- 3D vaizdas

  const sceneFence = (item: PlusFence): SceneFence | null => {
    const entry: CalculatorModel | null = modelOf(item);
    const height = heightOf(item);
    if (!entry || !height) return null;

    const common = {
      color: COLOR_HEX[item.color] ?? "#7a7f87",
      height: height / 100,
      plinth: item.plinth !== "none",
      model: entry.id,
    };

    if (entry.category === "Segmentas") return { ...common, kind: "segment" };
    if (entry.category === "Tvoralentė") return { ...common, kind: "boards", twoSided: item.twoSided };

    if (!Object.keys(entry.steps).length) {
      return { ...common, kind: "vertical", gap: VERTICAL_GAP[item.seeThrough] ?? 0.1 };
    }

    // horizontalios lamelės: lamelių skaičius ir žingsnis kaip gamyboje (aukštis = lamelių skaičius × žingsnis)
    const step = (entry.steps[item.seeThrough] ?? entry.steps.nepramatoma ?? 12) / 100;
    const face = Math.min(step, (entry.steps.aklina ?? step * 100) / 100);
    const kind = /žaliuz/i.test(entry.id) ? "louvre" : "horizontal";
    return { ...common, kind, step, face, bindings: bindingsChoice(entry) && item.bindings };
  };

  const sceneData = computed<SceneData>(() => ({
    corners: corners.value,
    sides: state.value.sides.map((side) => {
      const index = fenceIndexOf(side.fence);
      const item = index >= 0 ? state.value.fences[index]! : null;
      const sideIndex = state.value.sides.indexOf(side);
      const segment = isSegment(item);
      const openings = placedOn(sideIndex)
        .filter((entry) => entry.active)
        .map(({ opening, start, end }): SceneOpening => ({
          kind: opening.kind === "gate" ? (segment ? "swing" : opening.style) : opening.kind,
          start,
          width: end - start,
          direction: opening.direction,
          automatics: opening.kind === "gate" && opening.automatics,
        }));
      return { fence: item ? sceneFence(item) : null, mark: index >= 0 ? FENCE_MARKS[index]! : null, openings };
    }),
    house: state.value.house,
  }));

  return {
    ...base,
    plus: state,
    plusResult: result,
    plusLoading: loading,
    plusFence: fence,
    plusModel: model,
    corners,
    sideLength,
    fenceIndexOf,
    sidesOf,
    fenceLength,
    usedFences,
    totalLength,
    perimeter,
    area,
    heightChoices,
    selectPlusModel: selectModel,
    selectSeeThrough,
    selectPlusSteel: selectSteel,
    ensureDefaults,
    toggleSide,
    assignSide,
    canAddPlusFence: canAddFence,
    addPlusFence: addFence,
    removePlusFence: removeFence,
    setPlot,
    setShape,
    moveCorner,
    splitSide,
    canMerge,
    mergeSide,
    setSideLength,
    shapeValid,
    plusMissing: missing,
    plusRequest: request,
    sceneData,
    fenceOfSide,
    isSegmentFence: isSegment,
    openingWidth,
    gateWidths,
    kindAvailable,
    automationAvailable,
    placed,
    placedOn,
    consoleCount,
    addOpening,
    removeOpening,
    moveOpening,
    setGateStyle,
    setGateWidth,
    shareCode,
    restoreShare,
    focusOpening,
    cameraFocus,
  };
};
