import type { FunctionalComponent } from "vue";
import { BaseLink } from "#components";
import type { RichRun } from "../svetaine/tipai";

/** Vienos eilutės dalys: tekstas, paryškinimas, pasvirimas, nuorodos */
const RichRuns: FunctionalComponent<{ runs: RichRun[] }> = ({ runs }) =>
  runs.map(({ text, bold, italic, href }) => {
    const styled = italic ? h("em", text) : text;
    const node = bold ? h("strong", styled) : styled;
    return href ? h(BaseLink, { to: href, class: "font-semibold text-red-main hover:underline" }, () => node) : node;
  });
RichRuns.props = ["runs"];

export default RichRuns;
