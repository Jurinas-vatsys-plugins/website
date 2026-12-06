import { css } from "../../build/css.ts";

/** doc-cn/: Chinese text, the page grid, figures and the original's colour swatches and label diagrams. */
export default css`
html[lang="zh-CN"] body { font-family: var(--font), "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif; letter-spacing: 0; }
html[lang="zh-CN"] :is(h1, h2, h3, .brand) { font-family: var(--display-font), "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif; letter-spacing: 0; }
html[lang="zh-CN"] .doc-hero h1 { letter-spacing: 0; }
.doc-hero .eyebrow a:hover { color: var(--ink); }

.cn-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
.cn-card { display: block; padding: 26px 28px; border-radius: 22px; background: var(--surface); box-shadow: var(--tile-shadow); transition: box-shadow .3s var(--ease-out), transform .3s var(--ease-out); }
.cn-card:hover { box-shadow: var(--tile-shadow-hover); transform: translateY(-2px); }
.cn-card h2 { margin: 0 0 6px; font-size: 21px; font-weight: 600; line-height: 1.25; }
.cn-card p { margin: 0; color: var(--muted); font-size: 15px; }

.doc-toc a[aria-current="page"] { background: rgba(127,127,127,.12); font-weight: 600; }

.cn-doc .doc-section h4 { margin: 22px 0 8px; font-size: 16px; font-weight: 600; }
.cn-doc .doc-section h5 { margin: 18px 0 8px; color: var(--muted); font-size: 15px; font-weight: 600; }
.cn-doc .doc-section img { margin: 4px 0 14px; border-radius: 8px; }
.cn-doc .doc-section td img { display: inline-block; margin: 2px 4px 2px 0; vertical-align: middle; }
.cn-doc blockquote { margin: 0 0 14px; padding: 10px 16px; border-left: 3px solid var(--line); color: var(--muted); }
.cn-doc blockquote p { margin: 0; }
.cn-doc table:not(.cn-label) { width: 100%; margin: 0 0 14px; border-collapse: collapse; font-size: 14px; }
.cn-doc table:not(.cn-label) th { padding: 8px 14px 8px 0; color: var(--muted); font-weight: 600; text-align: left; border-bottom: 1px solid var(--line); }
.cn-doc table:not(.cn-label) td { padding: 10px 14px 10px 0; vertical-align: top; border-bottom: 1px solid var(--line); }
.cn-doc table:not(.cn-label) tbody tr:last-child > td { border-bottom: 0; }
.cn-doc .doc-section { overflow-x: auto; }
.cn-doc td ul { margin: 4px 0 6px; }

.cn-label { border-collapse: collapse; border: 1px solid var(--line); font: 12px/1.3 var(--mono); }
.cn-label td { min-width: 1.5em; padding: 1px 4px; white-space: nowrap; }
.cn-swatch { display: flex; align-items: center; justify-content: center; width: 100%; max-width: 150px; height: 26px; border: 2px solid var(--ink); border-radius: 4px; background: var(--swatch); color: #000; font-size: 13px; }
.cn-swatch-dark { color: #fff; }
.cn-symbols td img { min-width: 120px; }

.cn-notice { margin-top: 20px; padding: 24px 28px; border-radius: 22px; border: 1px solid var(--line); color: var(--muted); font-size: 14px; line-height: 1.6; }
.cn-notice h2 { margin: 0 0 8px; color: var(--ink); font-size: 15px; font-weight: 600; }
.cn-notice p { margin: 0 0 4px; }
.cn-notice a { color: var(--blue); overflow-wrap: anywhere; }
.cn-notice a:hover { text-decoration: underline; text-underline-offset: 3px; }
.doc-main > .cn-notice { margin-top: 32px; }

@media (max-width: 734px) {
  .cn-card { padding: 22px 22px; }
  .cn-notice { padding: 20px 22px; }
}
`;
