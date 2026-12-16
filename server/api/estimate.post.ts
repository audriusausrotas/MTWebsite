import type { EstimateLine, EstimateLines, EstimateResponse } from "#shared/types/calculator";

// MTSoft sąmatos eilutės → tik pavadinimas, kiekis ir suma (kitkas nepraleidžiama)
const linesOf = (value: unknown): EstimateLine[] =>
  (Array.isArray(value) ? value : [])
    .slice(0, 200)
    .map((item) => ({
      name: typeof item?.name === "string" ? item.name.slice(0, 120) : "",
      quantity: Number(item?.quantity) || 0,
      price: Number(item?.price) || 0,
    }))
    .filter((item) => item.name);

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
      ...(detailOf(data.lines) ? { lines: detailOf(data.lines) } : {}),
    };
  } catch (error) {
    console.error("Nepavyko paskaičiuoti kainos MTSoft'e:", error);
    return { status: "error" };
  }
});
