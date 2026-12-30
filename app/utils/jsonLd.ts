/** schema.org duomenys <script> žymai; „<“ – kad įrašytas tekstas negalėtų jos užbaigti */
export const jsonLd = (data: Record<string, unknown>) =>
  JSON.stringify({ "@context": "https://schema.org", ...data }).replaceAll("<", "\\u003c");
