import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "#shared/site";

// Įmonės duomenys paieškos sistemoms (schema.org JSON-LD): pradžios ir kontaktų puslapiuose.
// Koordinatės – Marijampolės biuro (tos pačios kaip žemėlapyje, Contacts/Map.vue).
export function useBusinessSchema() {
  const { text } = useContent();
  // „Lauko g. 1, Trakiškių k., Marijampolės sav.“
  const [street, ...locality] = text("office1.address").split(",");
  const [street2, ...locality2] = text("office2.address").split(",");

  useHead({
    script: [
      {
        key: "business-schema",
        type: "application/ld+json",
        innerHTML: jsonLd({
          "@type": "HomeAndConstructionBusiness",
          "@id": SITE_URL + "/#business",
          name: SITE_NAME,
          legalName: "MB „Moderni tvora“",
          url: SITE_URL,
          logo: SITE_URL + "/images/logo.png",
          image: SITE_URL + DEFAULT_OG_IMAGE,
          telephone: text("company.phone").replaceAll(" ", ""),
          email: text("company.email"),
          vatID: text("company.vat"),
          address: {
            "@type": "PostalAddress",
            streetAddress: street,
            addressLocality: locality.join(",").trim(),
            addressCountry: "LT",
          },
          geo: { "@type": "GeoCoordinates", latitude: 54.562596, longitude: 23.350908 },
          // antras biuras
          location: street2 && [
            {
              "@type": "Place",
              name: `${SITE_NAME} – ${text("office2.city")}`,
              address: {
                "@type": "PostalAddress",
                streetAddress: street2,
                addressLocality: locality2.join(",").trim(),
                addressCountry: "LT",
              },
            },
          ],
          areaServed: { "@type": "Country", name: "Lietuva" },
          sameAs: [text("company.facebook")].filter(Boolean),
        }),
      },
    ],
  });
}
