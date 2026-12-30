import { defineProvider } from "@nuxt/image/runtime";
import ipx from "@nuxt/image/runtime/providers/ipx";

// Svetainės nuotraukos mažinamos per IPX, o Platformoje įkeltos (/media/…) ten jau turi mažesnes kopijas (480 ir 960 px pločio)
const WIDTHS = [480, 960];

export default defineProvider({
  validateDomains: true,
  getImage: (src, options, ctx) => {
    if (!src.startsWith("/media/")) return ipx().getImage(src, options, ctx);
    const wanted = Number(options.modifiers?.width) || Infinity;
    const width = WIDTHS.find((item) => item >= wanted);
    return { url: width ? `${src}?w=${width}` : src };
  },
});
