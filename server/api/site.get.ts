// Visam tinklapiui bendri laukai ir puslapių adresai (useContent, useLang)
export default defineEventHandler(async (event) => siteView(await readContent(event)));
