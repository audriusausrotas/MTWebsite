import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "#shared/site";

// Įmonės duomenys paieškos sistemoms (schema.org JSON-LD): pradžios ir kontaktų puslapiuose.
// Koordinatės – Marijampolės biuro (tos pačios kaip žemėlapyje, Contacts/Map.vue).
export function useBusinessSchema() {
  const { t } = useI18n();
  // „Lauko g. 1, Trakiškių k., Marijampolės sav.“
  const [street, ...locality] = t("contacts.registracijosAdresas").split(",");
  const [street2, ...locality2] = t("contacts.ofiso2Adresas").split(",");

  useHead({
    script: [
      {
        key: "business-schema",
        type: "application/ld+json",
        // „<“ – kad įrašytas tekstas negalėtų užbaigti <script>
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HomeAndConstructionBusiness",
          "@id": SITE_URL + "/#business",
          name: SITE_NAME,
          legalName: "MB „Moderni tvora“",
          url: SITE_URL,
          logo: SITE_URL + "/images/logo.png",
          image: SITE_URL + DEFAULT_OG_IMAGE,
          telephone: t("contacts.ofisoTelNr").replaceAll(" ", ""),
          email: t("company.email"),
          vatID: t("company.vat"),
          address: {
            "@type": "PostalAddress",
            streetAddress: street,
            addressLocality: locality.join(",").trim(),
            addressCountry: "LT",
          },
          geo: { "@type": "GeoCoordinates", latitude: 54.562596, longitude: 23.350908 },
          // antras biuras
          location: [
            {
              "@type": "Place",
              name: `${SITE_NAME} – ${t("contacts.offices.kaunas")}`,
              address: {
                "@type": "PostalAddress",
                streetAddress: street2,
                addressLocality: locality2.join(",").trim(),
                addressCountry: "LT",
              },
            },
          ],
          areaServed: { "@type": "Country", name: "Lietuva" },
          sameAs: [t("company.facebook")],
        }).replaceAll("<", "\\u003c"),
      },
    ],
  });
}
