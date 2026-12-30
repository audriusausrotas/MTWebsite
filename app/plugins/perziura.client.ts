// Tinklapis Platformos redaktoriaus peržiūros lange: ten pažymimas pasirinktas blokas, o paspaudus bloką čia – atveriami jo laukai
export default defineNuxtPlugin((nuxt) => {
  if (window.parent === window || !new URLSearchParams(location.search).get("perziura")) return;
  nuxt.hook("app:mounted", async () =>
    (await import("../utils/perziura")).startPreview(useRuntimeConfig().public.platformUrl),
  );
});
