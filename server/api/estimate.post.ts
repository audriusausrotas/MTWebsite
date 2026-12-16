import type { EstimateLine, EstimateLines, EstimateResponse } from "#shared/types/calculator";

const textOf = (value: unknown, max: number) => (typeof value === "string" ? value.slice(0, max) : "");
const numberOf = (value: unknown) => (Number.isFinite(Number(value)) ? Number(value) : 0);

// MTSoft sąmatos eilutės → tik tai, kas rodoma lankytojui (kitkas nepraleidžiama)
const linesOf = (value: unknown): EstimateLine[] =>
  (Array.isArray(value) ? value : [])
    .slice(0, 200)
    .map((item) => ({
      name: textOf(item?.name, 120),
      details: textOf(item?.details, 160),
      color: textOf(item?.color, 40),
      quantity: numberOf(item?.quantity),
      unit: textOf(item?.unit, 10),
      unitPrice: numberOf(item?.unitPrice),
      total: numberOf(item?.total),
    }))
    .filter((item) => item.name);

const totalsOf = (value: unknown) => {
  const raw = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  const totals = { net: numberOf(raw.net), vat: numberOf(raw.vat), gross: numberOf(raw.gross) };
  return totals.net > 0 && totals.gross > 0 ? totals : undefined;
};

const detailOf = (value: unknown): EstimateLines | undefined => {
  if (!value || typeof value !== "object") return undefined;
  const raw = value as Record<string, unknown>;
  const consoles = linesOf(raw.mailConsoles);
  return {
    materials: linesOf(raw.materials),
    gates: linesOf(raw.gates),
    works: linesOf(raw.works),
    ...(consoles.length ? { mailConsoles: consoles } : {}),
  };
};

// Preliminari kaina: lankytojo pasirinkimai perduodami MTSoft skaičiuoklei (ji viską patikrina ir suskaičiuoja).
// Naršyklė į MTSoft tiesiogiai nesikreipia.
export default defineEventHandler(async (event): Promise<EstimateResponse> => {
  const body = await readBody(event);
  if (!body || typeof body !== "object" || JSON.stringify(body).length > 8000) {
    return { status: "invalid", message: "" };
  }

  try {
    const response = await requestEstimate(body, getRequestIP(event, { xForwardedFor: true }));
    if (!response?.success || !response.data) return { status: "invalid", message: response?.message || "" };

    const data = response.data as Record<string, any>;
    if (data.ok !== true) return { status: "manual" };

    return {
      status: "ok",
      price: Number(data.price) || 0,
      priceNet: Number(data.priceNet) || 0,
      parts: {
        materials: Number(data.parts?.materials) || 0,
        gates: Number(data.parts?.gates) || 0,
        works: Number(data.parts?.works) || 0,
        ...(Number(data.parts?.mailConsoles) > 0 ? { mailConsoles: Number(data.parts.mailConsoles) } : {}),
      },
      ...(totalsOf(data.totals) ? { totals: totalsOf(data.totals) } : {}),
      ...(detailOf(data.lines) ? { lines: detailOf(data.lines) } : {}),
      ...(typeof data.estimate === "string" && /^[a-f0-9]{64}$/.test(data.estimate) ? { estimate: data.estimate } : {}),
    };
  } catch (error) {
    console.error("Nepavyko paskaičiuoti kainos MTSoft'e:", error);
    return { status: "error" };
  }
});
