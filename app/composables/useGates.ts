import type { Image } from "~/data/interfaces";

/** Vartų nuotraukos iš MTSoft (Tinklapio nustatymai) */
export const useGates = () => ({ gateImages: useState("gateImages", () => [] as Image[]) });
