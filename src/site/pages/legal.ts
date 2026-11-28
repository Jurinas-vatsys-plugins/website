import { html, text } from "../../build/html.ts";
import { legalClosing, legalIntro, legalSections } from "../content/legal.ts";
import { layout, type Assets } from "../layout.ts";

/** legal.html: the disclaimer for vatSys64 and the other plugins. */
export const legalPage = (assets: Assets): string => layout("legal", html`
  <main class="doc-main doc-main-narrow shell">
    <header class="doc-hero">
      <p class="eyebrow" ${text("legalEyebrow")}</p>
      <h1 ${text("legalHeading")}</h1>
      <p class="doc-lead">${legalIntro}</p>
    </header>
    <div class="doc-content">
${legalSections.map(({ id, title, body }) => html`
      <section class="doc-section" id="${id}" aria-labelledby="${id}-title">
        <h2 id="${id}-title">${title}</h2>
        ${body}
      </section>`)}
      <p class="doc-closing">${legalClosing}</p>
    </div>
  </main>`, assets);
