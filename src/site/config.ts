import type { CopyKey } from "../shared/copy.ts";

export type PageId = "home" | "plugin" | "docs" | "legal";

export type PageMeta = {
  id: PageId;
  /** Output file name, also used in links between pages. */
  file: string;
  titleKey: CopyKey;
  description: string;
};

export const pages: Record<PageId, PageMeta> = {
  home: {
    id: "home",
    file: "index.html",
    titleKey: "homeTitle",
    description: "Plugins for the vatSys ATC client by Jurina. Downloads and release notes come from GitHub.",
  },
  plugin: {
    id: "plugin",
    file: "plugin.html",
    titleKey: "pluginPageTitle",
    description: "Download and release notes for a vatSys plugin.",
  },
  docs: {
    id: "docs",
    file: "docs.html",
    titleKey: "docsTitle",
    description: "How to install Jurina's vatSys plugins, fix a plugin that won't load, and use each one.",
  },
  legal: {
    id: "legal",
    file: "legal.html",
    titleKey: "legalTitle",
    description: "Legal notice for vatSys64 and Jurina's other unofficial vatSys plugins.",
  },
};

export const links = {
  org: "https://github.com/Jurinas-vatsys-plugins",
  homepage: "https://www.jurina.org/",
  projects: "https://www.jurina.org/projects.html",
  github: "https://github.com/lpxlpx7",
  mailGeneral: "contact@jurina.org",
  mailDevelopment: "dev@jurina.org",
};
