// Google Sheet content fetched on the server, so it is already in the HTML that
// search engines and AI crawlers read. Pages refresh it at most once an hour;
// if a feed is down they get null and the browser loads the content as before.
import { fetchEvents } from "./eventsFeed";
import { PLACEMENTS_API_URL, PLACEMENTS_PAGE_SIZE, firstPlacementsPage } from "./placementsCache";
import { PLAYBOOK_API_URL, PLAYBOOK_PAGE_SIZE, sortByDate } from "./playbookFeed";
import { JOBS_API_URL } from "./jobsFeed";
import { BATCHES_API_URL } from "./batchesFeed";

const options = () => ({ next: { revalidate: 3600 }, signal: AbortSignal.timeout(20000) });

async function safe(name, load) {
  try {
    return await load();
  } catch (err) {
    console.warn(`${name} feed unavailable on the server:`, err?.message);
    return null;
  }
}

const getJson = async (url) => {
  const res = await fetch(url, options());
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
};

export const getEvents = () => safe("Events", () => fetchEvents(options()));

export const getJobs = () =>
  safe("Jobs", async () => {
    const jobs = await getJson(`${JOBS_API_URL}?action=getJobs`);
    return Array.isArray(jobs) ? jobs : null;
  });

export const getBatches = () =>
  safe("Batches", async () => {
    const batches = await getJson(BATCHES_API_URL);
    return Array.isArray(batches) ? batches : null;
  });

export const getPlacements = () =>
  safe("Placements", async () => {
    const res = await getJson(`${PLACEMENTS_API_URL}?page=1&limit=${PLACEMENTS_PAGE_SIZE}`);
    return res.data?.length ? firstPlacementsPage(res.data) : null;
  });

// First page of cards: only what they show, not the article text.
export const getPlaybook = () =>
  safe("Playbook", async () => {
    const res = await getJson(`${PLAYBOOK_API_URL}?page=1&limit=${PLAYBOOK_PAGE_SIZE}`);
    if (!res.data?.length) return null;
    return {
      total: res.total,
      categories: res.categories || [],
      data: sortByDate(res.data).map((item) => ({
        Title: item.Title,
        Category: item.Category,
        Date: item.Date,
        Image: item.Image || (item.Sections?.[0]?.image ? item.CoverImage : ""),
      })),
    };
  });

// Every article in full, newest first.
export const getArticles = () =>
  safe("Playbook articles", async () => {
    const res = await getJson(`${PLAYBOOK_API_URL}?page=1&limit=500`);
    return res.data?.length ? sortByDate(res.data) : null;
  });
