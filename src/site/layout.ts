import { attr, html } from "../build/html.ts";
import { copy } from "../shared/copy.ts";
import { pages, type PageId } from "./config.ts";
import { footer } from "./components/footer.ts";
import { header } from "./components/header.ts";

export type Assets = {
  /** Built URL (with cache-busting hash) for a css/ or js/ path. */
  url: (path: string) => string;
  /** The theme bootstrap, inlined so nothing paints in the wrong theme. */
  themeInit: string;
};

/** For a page outside pages[]: its own title and description, and a path back to the site root. */
export type PageOptions = {
  title: string;
  description: string;
  lang: string;
  /** Prefix for links to the site root from the page's folder, e.g. "../". */
  root: string;
  /** Keeps the page out of search results. */
  noindex?: boolean;
};

/** Wraps a page body in the shared head, header, phone menu and footer. */
export const layout = (id: PageId | PageOptions, main: string, assets: Assets): string => {
  const page = typeof id === "string"
    ? { title: copy[pages[id].titleKey], description: pages[id].description, lang: "en", root: "", noindex: false }
    : id;
  const { root } = page;
  return html`<!doctype html>
<html lang="${page.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="description" content="${attr(page.description)}">
  <meta name="theme-color" content="#f5f5f7">
${page.noindex && `  <meta name="robots" content="noindex">
`}  <title>${page.title}</title>
  <link rel="preconnect" href="https://api.jurina.org" crossorigin>
  <link rel="icon" type="image/png" href="${root}img/vatsys/vatsys-icon.png">
  <script>${assets.themeInit}</script>
  <link rel="stylesheet" href="${root}${assets.url("css/style.css")}">
  <script src="${root}${assets.url("js/main.js")}" defer></script>
</head>
<body>
${header(root)}

${main}
${footer(root)}
</body>
</html>
`;
};
