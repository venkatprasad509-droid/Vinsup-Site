import { slugify } from "./eventsFeed";

export const PLAYBOOK_API_URL =
  "https://script.google.com/macros/s/AKfycbxAOltiOUVgZcoYxM8TyWhDRo-IVOb5isfpXdKqNoyiNn-4zK1h7NoRJ18XpA7PNWUt/exec";
export const PLAYBOOK_PAGE_SIZE = 8;

// Each article lives at /playbook/<slug>, made from its title in the sheet.
export const articleSlug = (item) => slugify(String(item.Title || "").replace(/['’]/g, ""));

export const sortByDate = (items) => [...items].sort((a, b) => new Date(b.Date) - new Date(a.Date));
