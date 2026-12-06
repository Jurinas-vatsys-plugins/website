import { readFileSync } from "node:fs";
import { external, html } from "../../build/html.ts";
import { cnDocPages, cnDocsOrigin, type CnDocPage } from "../content/doc-cn/pages.ts";
import { layout, type Assets, type PageOptions } from "../layout.ts";

const folder = "doc-cn/";
const root = "../";
const siteName = "vatSys 中文文档";

type Section = { id: string; title: string; body: string };

const text = (id: string) => readFileSync(new URL(`../content/doc-cn/${id}.html`, import.meta.url), "utf8");

/** Splits a page at its <h3> headings into one card each, moving every heading up a level. */
const sections = (source: string): Section[] => {
  const shift = (part: string) => part.replace(/<(\/?)h([4-6])\b/g, (_, slash: string, level: string) => `<${slash}h${Number(level) - 1}`);
  const parts = source.split(/(?=<h3 )/);
  const preface = parts[0].startsWith("<h3 ") ? "" : parts.shift() ?? "";
  return parts.map((part, index) => {
    const [, id, title, body] = part.match(/^<h3 id="([^"]+)">(.*?)<\/h3>\n?([\s\S]*)$/) ?? [];
    if (!id) throw new Error(`doc-cn: unreadable heading in ${part.slice(0, 60)}`);
    return { id, title, body: shift((index === 0 ? preface : "") + body.trim()) };
  });
};

const notice = (page?: CnDocPage) => {
  const source = cnDocsOrigin + (page ? `${page.id}/` : "");
  return html`
    <aside class="cn-notice" aria-label="原文与著作权">
      <h2>原文与著作权</h2>
      <p>本页是 vatSys 官方文档的非官方中文翻译，仅供学习参考，与 vatSys 官方无关。</p>
      <p>原文：<a ${external(source)}>${source}</a></p>
      <p>原文及截图著作权 © 2017–${new Date().getFullYear()} Sawbe，归原作者所有。译文与原文不一致之处，以英文原文为准。</p>
    </aside>`;
};

const options = (title: string, description: string): PageOptions => ({ title, description, lang: "zh-CN", root, noindex: true });

const hero = (eyebrow: string, title: string, lead: string) => html`
    <header class="doc-hero">
      <p class="eyebrow">${eyebrow}</p>
      <h1>${title}</h1>
      <p class="doc-lead">${lead}</p>
    </header>`;

const indexPage = (assets: Assets) => layout(options(siteName, "vatSys 官方文档的中文翻译。"), html`
  <main class="doc-main shell">
    ${hero("vatSys", "文档", "vatSys 官方文档的中文翻译，从安装到制作数据。")}
    <div class="cn-grid">
${cnDocPages.map(({ id, title, lead }) => html`
      <a class="cn-card" href="${id}.html"><h2>${title}</h2><p>${lead}</p></a>`)}
    </div>
    ${notice()}
  </main>`, assets);

const docPage = (page: CnDocPage, assets: Assets) => {
  const parts = sections(text(page.id));
  return layout(options(`${page.title} | ${siteName}`, `${page.title}：${page.lead}`), html`
  <main class="doc-main shell">
    ${hero(`<a href="index.html">vatSys 文档</a>`, page.title, page.lead)}
    <div class="doc-layout">
      <nav class="doc-toc" aria-label="文档目录">
        <h2>本页内容</h2>
        <ul>${parts.map(({ id, title }) => `<li><a href="#${id}">${title}</a></li>`)}</ul>
        <h2>全部文档</h2>
        <ul>${cnDocPages.map(({ id, title }) => `<li><a href="${id}.html"${id === page.id ? ' aria-current="page"' : ""}>${title}</a></li>`)}</ul>
      </nav>
      <div class="doc-content cn-doc">
${parts.map(({ id, title, body }) => html`
        <section class="doc-section" id="${id}" aria-labelledby="${id}-title">
          <h2 id="${id}-title">${title}</h2>
          ${body}
        </section>`)}
        ${notice(page)}
      </div>
    </div>
  </main>`, assets);
};

/** Output path → page, for the build. */
export const cnDocsFiles = (assets: Assets): Record<string, string> => Object.fromEntries([
  [`${folder}index.html`, indexPage(assets)],
  ...cnDocPages.map((page) => [`${folder}${page.id}.html`, docPage(page, assets)]),
]);
