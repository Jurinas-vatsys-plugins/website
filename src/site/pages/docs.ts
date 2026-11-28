import { html, label, text } from "../../build/html.ts";
import { guideSections, pluginSections, readme, docsIntro, type DocSection } from "../content/docs.ts";
import { layout, type Assets } from "../layout.ts";

const section = ({ id, title, repo, body }: DocSection): string => html`
      <section class="doc-section" id="${id}" aria-labelledby="${id}-title">
        <h2 id="${id}-title">${title}</h2>
        ${body}
        ${repo ? readme(repo) : ""}
      </section>`;

const tocList = (sections: DocSection[]) => `<ul>${sections.map(({ id, title }) => `<li><a href="#${id}">${title}</a></li>`).join("")}</ul>`;

/** docs.html: install notes, the fix for blocked DLLs, and a section per plugin. */
export const docsPage = (assets: Assets): string => layout("docs", html`
  <main class="doc-main shell">
    <header class="doc-hero">
      <p class="eyebrow" ${text("docsEyebrow")}</p>
      <h1 ${text("docsHeading")}</h1>
      <p class="doc-lead">${docsIntro}</p>
    </header>
    <div class="doc-layout">
      <nav class="doc-toc" ${label("docsTocLabel")}>
        <h2 ${text("docsGuides")}</h2>
        ${tocList(guideSections)}
        <h2 ${text("docsPlugins")}</h2>
        ${tocList(pluginSections)}
      </nav>
      <div class="doc-content">
${[...guideSections, ...pluginSections].map(section)}
      </div>
    </div>
  </main>`, assets);
