import BlogDetails from "../../../src/pages/BlogDetails";
import { getEvents } from "../../../src/lib/serverFeeds";
import { eventJsonLd } from "../../../src/data/seo";
import { JsonLd, pageMetadata } from "../../../src/lib/pageSeo";

// Event content, titles and share images are refreshed from the sheet at most once an hour.
export const revalidate = 3600;

export async function generateStaticParams() {
  return ((await getEvents()) || []).map((ev) => ({ slug: ev.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const ev = (await getEvents())?.find((e) => e.slug === slug);
  return pageMetadata(
    `/blog/${slug}`,
    ev && {
      title: `${ev.title} | Vinsup Skill Academy Events`,
      description: ev.excerpt,
      ...(ev.images[0] ? { image: ev.images[0] } : {}),
    }
  );
}

export default async function Page({ params }) {
  const { slug } = await params;
  const events = await getEvents();
  const ev = events?.find((e) => e.slug === slug);
  return (
    <>
      {ev && <JsonLd data={eventJsonLd(ev)} />}
      <BlogDetails initialEvents={events} />
    </>
  );
}
