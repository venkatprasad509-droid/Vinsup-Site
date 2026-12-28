// Events & News feed — reads the "Blogs" Google Sheet through the Apps Script.
// Staff add a row in the sheet; nothing in the code needs to change.
//
// Sheet columns (header names are case-insensitive):
//   title | date | category (or tags) | excerpt | content | images (or heroImages)
//   | author | slug | published | location
// Only "title", "date" and "published = TRUE" are required.

const FEED_URL =
  "https://script.google.com/macros/s/AKfycbzVwzboGQdxKjR6V_My4deJNzHjCo5V4sJWvpJK36qxtowqHyOmUPW4Y5CekNPKTMVb/exec?sheet=Blogs";

// Dates are Indian calendar days, whatever timezone the server or visitor is in.
const IST_OFFSET = 5.5 * 60 * 60 * 1000;
const DAY = 24 * 60 * 60 * 1000;

let cache = null;

// Case-insensitive column lookup: pick(row, "heroImages", "images")
function pick(row, ...names) {
  const keys = Object.keys(row || {});
  for (const n of names) {
    const k = keys.find((x) => x.trim().toLowerCase() === n.toLowerCase());
    if (k && row[k] !== undefined && row[k] !== null && String(row[k]).trim() !== "") return row[k];
  }
  return "";
}

export function slugify(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

// Turn any Google Drive share link into a direct image URL.
export function toImageUrl(raw) {
  let u = String(raw || "").trim();
  if (!u) return "";
  if (u.includes("&t=")) u = u.slice(0, u.indexOf("&t="));
  const m =
    u.match(/drive\.google\.com\/file\/d\/([\w-]{10,})/) ||
    u.match(/drive\.google\.com\/(?:open|uc|thumbnail)\?(?:.*&)?id=([\w-]{10,})/);
  if (m) return `https://lh3.googleusercontent.com/d/${m[1]}=w1600-rj-l85`;
  return u;
}

function parseDate(raw) {
  if (!raw) return null;
  if (raw instanceof Date && !isNaN(raw)) return raw;
  const s = String(raw).trim();
  // dd/mm/yyyy or dd-mm-yyyy (how most people type dates in India)
  const dmy = s.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})/);
  if (dmy) {
    const d = new Date(Date.UTC(+dmy[3], +dmy[2] - 1, +dmy[1]) - IST_OFFSET);
    return isNaN(d) ? null : d;
  }
  const d = new Date(s);
  return isNaN(d) ? null : d;
}

export function formatDate(d) {
  if (!d) return "";
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}

function splitList(v) {
  if (Array.isArray(v)) return v.map((x) => String(x).trim()).filter(Boolean);
  return String(v || "")
    .split(/[,\n]/)
    .map((x) => x.trim())
    .filter(Boolean);
}

// Image links may themselves contain commas (e.g. Cloudinary "w_800,h_600"),
// so only split where a new link starts.
function splitImages(v) {
  if (Array.isArray(v)) return v.map((x) => String(x).trim()).filter(Boolean);
  return String(v || "")
    .split(/[\s,]+(?=https?:\/\/)/)
    .map((x) => x.trim().replace(/,+$/, ""))
    .filter(Boolean);
}

function normalize(r, idx) {
  const title = String(pick(r, "title") || "").trim();
  const date = parseDate(pick(r, "date", "eventDate", "event date"));
  const publishedRaw = pick(r, "published", "publish", "show");
  const published =
    publishedRaw === true || ["true", "yes", "y", "1"].includes(String(publishedRaw).trim().toLowerCase());
  const content = String(pick(r, "content", "description", "details") || "");
  const excerptRaw = String(pick(r, "excerpt", "summary", "subtitle") || "");
  const plain = content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const excerpt = excerptRaw || (plain.length > 160 ? plain.slice(0, 157).trimEnd() + "…" : plain);
  const slug = String(pick(r, "slug") || "").trim() || slugify(title) || `event-${idx + 1}`;

  return {
    id: String(pick(r, "id") || slug),
    slug,
    title,
    subtitle: String(pick(r, "subtitle") || ""),
    excerpt,
    content,
    author: String(pick(r, "author", "postedBy") || "Vinsup Skill Academy"),
    location: String(pick(r, "location", "venue") || ""),
    date,
    dateFormatted: formatDate(date),
    tags: splitList(pick(r, "category", "categories", "tags")),
    images: splitImages(pick(r, "heroImages", "images", "photos", "image")).map(toImageUrl).filter(Boolean),
    published,
  };
}

export function fetchEvents(options) {
  return fetch(FEED_URL, options)
    .then((r) => r.json())
    .then((data) => {
      const rows = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
      return rows
        .map(normalize)
        .filter((e) => e.published && e.title)
        .sort((a, b) => (b.date?.getTime() || 0) - (a.date?.getTime() || 0));
    });
}

export function loadEvents() {
  if (cache) return cache;
  cache = fetchEvents()
    .catch((err) => {
      cache = null; // allow retry on next visit
      console.error("Events feed failed:", err);
      throw err;
    });
  return cache;
}

export function isUpcoming(e, now = Date.now()) {
  if (!e.date) return false;
  const today = Math.floor((now + IST_OFFSET) / DAY) * DAY - IST_OFFSET;
  return e.date.getTime() >= today;
}

// Split text from the sheet into paragraphs. Supports simple HTML too.
export function contentBlocks(content) {
  const c = String(content || "").trim();
  if (!c) return [];
  if (/<\/?(p|h2|h3|ul|ol|li|br|strong|em|a)\b/i.test(c)) return [{ html: c }];
  return c
    .split(/\n\s*\n|\r\n\s*\r\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => ({ text: p }));
}
