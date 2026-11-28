/*
 * Small helpers for the long-form pages (docs, legal). Paths and code go through `k` and `block`,
 * which are tagged templates read raw: Windows paths keep their backslashes and the text is escaped.
 */
import { escapeHtml } from "../../shared/format.ts";

const raw = (strings: TemplateStringsArray, values: unknown[]) => escapeHtml(String.raw(strings, ...values));

/** Inline code: k`C:\Program Files (x86)\vatSys`. */
export const k = (strings: TemplateStringsArray, ...values: unknown[]): string => `<code>${raw(strings, values)}</code>`;

/** A code block. Write the lines flush left; the first and last line breaks are dropped. */
export const block = (strings: TemplateStringsArray, ...values: unknown[]): string =>
  `<pre><code>${raw(strings, values).replace(/^\n|\n$/g, "")}</code></pre>`;

/** A table whose cells are HTML. */
export const table = (head: string[], rows: string[][]): string =>
  `<div class="doc-table"><table><thead><tr>${head.map((cell) => `<th>${cell}</th>`).join("")}</tr></thead>`
  + `<tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

export const list = (items: string[], ordered = false): string => {
  const tag = ordered ? "ol" : "ul";
  return `<${tag}>${items.map((item) => `<li>${item}</li>`).join("")}</${tag}>`;
};

/** Link to a page on GitHub, opening in a new tab. */
export const gh = (path: string, label: string): string =>
  `<a href="https://github.com/Jurinas-vatsys-plugins/${escapeHtml(path)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
