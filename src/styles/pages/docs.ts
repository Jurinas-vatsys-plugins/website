import { css } from "../../build/css.ts";

/** docs.html and legal.html: a heading, a sticky contents list and the text in one card per section. */
export default css`
.doc-main { padding-block: 56px 96px; }
.doc-hero { max-width: 760px; margin-bottom: 40px; }
.doc-hero h1 { margin: 0; font-size: clamp(40px, 5.6vw, 64px); font-weight: 700; line-height: 1.06; letter-spacing: -.03em; }
.doc-lead { margin: 16px 0 0; color: var(--muted); font-size: 21px; line-height: 1.38; }

.doc-layout { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 40px; align-items: start; }
.doc-toc { position: sticky; top: 72px; max-height: calc(100vh - 96px); overflow-y: auto; font-size: 14px; }
.doc-toc h2 { margin: 0 0 8px; color: var(--muted); font-size: 12px; font-weight: 600; letter-spacing: 0; text-transform: uppercase; }
.doc-toc ul { margin: 0 0 24px; padding: 0; list-style: none; display: grid; gap: 2px; }
.doc-toc a { display: block; padding: 5px 10px; margin-inline: -10px; border-radius: 8px; transition: background-color .2s ease; }
.doc-toc a:hover { background: rgba(127,127,127,.12); }

.doc-content { min-width: 0; display: grid; gap: 20px; }
.doc-section { scroll-margin-top: 64px; padding: 36px 40px; border-radius: var(--radius-tile); background: var(--surface); box-shadow: var(--tile-shadow); font-size: 16px; line-height: 1.55; }
.doc-section h2 { margin: 0 0 14px; font-size: 32px; font-weight: 700; line-height: 1.12; letter-spacing: -.025em; }
.doc-section h3 { margin: 28px 0 10px; font-size: 19px; font-weight: 600; line-height: 1.3; letter-spacing: -.015em; }
.doc-section p, .doc-section ul, .doc-section ol { margin: 0 0 14px; }
.doc-section > :last-child { margin-bottom: 0; }
.doc-section ul, .doc-section ol { padding-left: 1.3em; }
.doc-section li + li { margin-top: 6px; }
.doc-section strong { font-weight: 600; }
.doc-section a:not(.product-link) { color: var(--blue); }
.doc-section a:not(.product-link):hover { text-decoration: underline; text-underline-offset: 3px; }
.doc-section pre { margin: 0 0 14px; padding: 14px 18px; border-radius: 12px; background: rgba(127,127,127,.1); overflow-x: auto; }
.doc-section pre code { padding: 0; background: none; font-size: 13px; line-height: 1.55; white-space: pre; overflow-wrap: normal; }
.doc-note { padding: 14px 18px; border-radius: 12px; background: rgba(201,52,0,.08); }
[data-theme="dark"] .doc-note { background: rgba(255,159,10,.12); }
.doc-more { margin-top: 22px !important; padding-top: 16px; border-top: 1px solid var(--line); font-size: 15px; }

.doc-table { margin: 0 0 14px; overflow-x: auto; }
.doc-table table { width: 100%; border-collapse: collapse; font-size: 14px; }
.doc-table th { padding: 8px 14px 8px 0; color: var(--muted); font-weight: 600; text-align: left; white-space: nowrap; border-bottom: 1px solid var(--line); }
.doc-table td { padding: 10px 14px 10px 0; vertical-align: top; border-bottom: 1px solid var(--line); }
.doc-table tr:last-child td { border-bottom: 0; }
.doc-table td:first-child code { white-space: nowrap; }

.doc-main-narrow .doc-hero, .doc-main-narrow .doc-content { max-width: 820px; margin-inline: auto; }
.doc-closing { margin: 8px 0 0; padding-inline: 4px; color: var(--muted); font-size: 15px; }

@media (max-width: 1068px) {
  .doc-layout { grid-template-columns: minmax(0, 1fr); }
  .doc-toc { position: static; max-height: none; padding: 20px 24px; border-radius: 22px; background: var(--surface); box-shadow: var(--tile-shadow); }
  .doc-toc ul { grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); margin-bottom: 18px; }
  .doc-toc ul:last-child { margin-bottom: 0; }
}
@media (max-width: 734px) {
  .doc-main { padding-block: 32px 64px; }
  .doc-hero { margin-bottom: 28px; }
  .doc-lead { font-size: 17px; }
  .doc-section { padding: 26px 22px; }
  .doc-section h2 { font-size: 26px; }
}
`;
