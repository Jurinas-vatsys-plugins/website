import { css } from "../../build/css.ts";

/** "Plugin not loading?" line under the plugin list and in each plugin's files, linking to docs.html#unblock. */
export default css`
.help-note { margin: 24px 0 0; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; color: var(--muted); font-size: 15px; }
.help-note > .icon-alert { width: 17px; height: 17px; color: #c93400; }
[data-theme="dark"] .help-note > .icon-alert { color: #ff9f0a; }
.help-note a { display: inline-flex; align-items: center; gap: 3px; color: var(--blue); }
.help-note a:hover > span { text-decoration: underline; text-underline-offset: 3px; }
.help-note a .icon { width: 11px; height: 11px; }
.detail-card .help-note { margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--line); }
`;
