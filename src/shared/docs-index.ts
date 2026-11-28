/*
 * Which repositories have a section on docs.html. Kept apart from the docs text so the browser
 * bundle can link to a plugin's docs without shipping the whole page.
 * Each id is the repository name in lowercase and is also the section's anchor.
 */
export const documented = new Set([
  "plugins-manager", "vatsys64", "aliasd", "better-ground-window", "discord-rp", "drag-and-zoom", "rdf-plugin", "vch",
]);

export const docsHref = (name: string): string | null =>
  documented.has(name.toLowerCase()) ? `docs.html#${name.toLowerCase()}` : null;

/** Anchor of the "plugin not loading" fix, linked from the plugin list and every plugin page. */
export const unblockHref = "docs.html#unblock";
