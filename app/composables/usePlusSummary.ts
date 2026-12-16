import { bindingsChoice, sideLetter, type PlacedOpening, type PlusFence } from "~/composables/usePlusCalculator";

// „Skaičiuoklė plus“ pasirinkimai žmogui suprantamomis eilutėmis: rezultato žingsniui ir užklausai vadybininkui
// (meta-gateway priima iki 12 grupių po 15 eilučių, eilutė iki 200 simbolių).
export const usePlusSummary = () => {
  const { t, locale } = useI18n();
  const { plus, modelOf, heightOf, sidesOf, fenceLength, placed, isSegmentFence, usedFences, fenceIndexOf, sideLength, area, consoleCount } =
    usePlusCalculator();

  const number = (value: number, digits = 0) =>
    new Intl.NumberFormat(locale.value === "en" ? "en-GB" : "lt-LT", { maximumFractionDigits: digits }).format(value);

  const colorName = (color: string) => (color === "Zn" ? t("calc.color.zinc") : `RAL ${color}`);

  // Šios tvoros kraštinių vartai, varteliai ir konsolės
  const openingsOf = (item: PlusFence) => {
    const indexes = sidesOf(item).map(({ index }) => index);
    return placed.value
      .filter((entry) => entry.active && indexes.includes(entry.opening.side))
      .sort((a, b) => a.opening.side - b.opening.side || a.start - b.start);
  };

  // segment – tvora segmentinė (vartai – gatavi komplektai)
  const openingLine = (entry: PlacedOpening, segment: boolean) => {
    const { opening } = entry;
    const side = sideLetter(opening.side);
    const at = t("calcPlus.result.at", { value: number(entry.start, 1) });
    if (opening.kind === "console") return `${side}: ${t("calcPlus.gates.kinds.console")} (${at})`;
    if (opening.kind === "wicket") {
      const lock = !segment && opening.lock === "electric" ? `, ${t("calc.gates.lockElectric").toLowerCase()}` : "";
      return `${side}: ${t(segment ? "calc.gates.types.segmentWicket" : "calc.gates.types.wicket")}${lock} (${at})`;
    }
    const parts = [
      `${t(segment ? "calc.gates.types.segment" : `calc.gates.types.${opening.style}`)} ${number(opening.width / 100, 1)} m`,
      opening.automatics ? t("calc.gates.withAutomatics").toLowerCase() : t("calc.gates.withoutAutomatics").toLowerCase(),
      !segment && opening.style === "sliding" ? t(`calcPlus.gates.slides_${opening.direction}`) : "",
    ].filter(Boolean);
    return `${side}: ${parts.join(", ")} (${at})`;
  };

  const nameOf = (item: PlusFence) => {
    const entry = modelOf(item);
    return entry ? (entry.category === "Segmentas" ? t("calc.model.segment") : entry.name) : t("calc.summary.chooseModel");
  };

  const linesOf = (item: PlusFence) => {
    const entry = modelOf(item);
    if (!entry) return [];
    const details = [
      entry.steel ? t(`calc.steel.${item.steel}`) : "",
      entry.seeThrough.length ? t(`calc.seeThrough.${item.seeThrough}`) : "",
      entry.twoSided ? t(item.twoSided ? "calc.boards.twoSided" : "calc.boards.oneSided") : "",
      item.color ? colorName(item.color) : "",
    ].filter(Boolean);
    const sides = sidesOf(item)
      .map(({ index }) => sideLetter(index))
      .join(", ");
    return [
      details.join(", "),
      t("calcPlus.result.size", { height: heightOf(item) ?? "–", length: number(fenceLength(item), 2), sides }),
      [
        t(`calcPlus.parts.polesShort_${item.poles}`),
        t(`calcPlus.parts.plinthShort_${item.plinth}`),
        bindingsChoice(entry) ? t(item.bindings ? "calcPlus.parts.bindingsShort_yes" : "calcPlus.parts.bindingsShort_no") : "",
      ]
        .filter(Boolean)
        .join(" · "),
      ...openingsOf(item).map((entry) => openingLine(entry, isSegmentFence(item))),
    ].filter(Boolean);
  };

  const fenceTitle = (item: PlusFence) =>
    plus.value.fences.length > 1 ? `${t("calc.fences.tab", { n: fenceIndexOf(item.id) + 1 })}: ${nameOf(item)}` : nameOf(item);

  // Sklypas: forma, plotas ir kiekviena kraštinė (ilgis, kuri tvora)
  const plotLines = computed(() => {
    const { plot, sides } = plus.value;
    const shape =
      plot.shape === "free"
        ? t("calcPlus.result.plotFree", { sides: sides.length, area: number(area.value) })
        : t("calcPlus.result.plotRect", { L: number(plot.L, 1), W: number(plot.W, 1), area: number(area.value) });
    const sideLines = sides.map((side, index) => {
      const k = fenceIndexOf(side.fence);
      const what =
        k < 0
          ? t("calcPlus.plot.noFence").toLowerCase()
          : plus.value.fences.length > 1
            ? t("calc.fences.tab", { n: k + 1 })
            : t("calcPlus.plot.fence").toLowerCase();
      return `${sideLetter(index)} ${number(sideLength(index), 2)} m – ${what}${index === 0 ? ` (${t("calcPlus.plot.street")})` : ""}`;
    });
    return [shape, ...sideLines];
  });

  // Užklausos laukai (be nuorodos – ją prideda forma)
  const inquiryFields = computed(() => {
    const fields: { label: string; values: string[] }[] = [{ label: t("calcPlus.steps.plot"), values: plotLines.value.slice(0, 15) }];
    usedFences.value.forEach((item) => fields.push({ label: fenceTitle(item), values: linesOf(item).slice(0, 15) }));
    fields.push({
      label: t("calc.steps.install"),
      values: [t(plus.value.installation ? "calc.install.yes" : "calc.install.no")],
    });
    if (consoleCount.value) fields.push({ label: t("calcPlus.gates.kinds.console"), values: [String(consoleCount.value)] });
    return fields.slice(0, 11).map((field) => ({ label: field.label.slice(0, 80), values: field.values.map((value) => value.slice(0, 200)) }));
  });

  return { number, linesOf, nameOf, fenceTitle, openingLine, plotLines, inquiryFields };
};
