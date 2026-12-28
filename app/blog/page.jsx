import Blog from "../../src/pages/Blog";
import { getEvents } from "../../src/lib/serverFeeds";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/blog");

export const revalidate = 3600;

export default async function Page() {
  const data = await getEvents();
  return (
    <>
      <PageJsonLd path="/blog" />
      <Blog initialEvents={data} initialNow={Date.now()} />
    </>
  );
}
