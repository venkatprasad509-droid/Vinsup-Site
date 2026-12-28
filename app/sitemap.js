import courses from "../src/data/courses";
import guides, { guidePath } from "../src/data/guides";
import { SITE_URL, staticPages, coursePath } from "../src/data/seo";
import { articleSlug } from "../src/lib/playbookFeed";
import { getArticles, getEvents, getJobs } from "../src/lib/serverFeeds";

export const revalidate = 3600;

const priority = (path) => {
  if (path === "/") return 1;
  return path.startsWith("/courses") || path === "/training-institute-in-coimbatore" ? 0.9 : 0.6;
};

export default async function sitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const [events, jobs, articles] = await Promise.all([getEvents(), getJobs(), getArticles()]);

  const pages = [
    ...Object.keys(staticPages).map((path) => [path]),
    ...courses.map((c) => [coursePath(c.slug)]),
    ...guides.map((g) => [guidePath(g), g.updated]),
    ...(events || []).map((e) => [`/blog/${e.slug}`]),
    ...(articles || []).map((a) => [`/playbook/${articleSlug(a)}`, a.Date]),
    ...(jobs || []).map((j) => [`/jobs/${j.id}`]),
  ];

  return pages.map(([path, date]) => ({
    url: `${SITE_URL}${path}`,
    lastModified: date || today,
    priority: priority(path),
  }));
}
