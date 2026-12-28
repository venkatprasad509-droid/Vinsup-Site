import Courses from "../../src/pages/Courses";
import { getBatches } from "../../src/lib/serverFeeds";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/courses");

export const revalidate = 3600;

export default async function Page() {
  const batches = await getBatches();
  return (
    <>
      <PageJsonLd path="/courses" />
      <Courses initialBatches={batches} />
    </>
  );
}
