import Placements from "../../src/pages/Placements";
import { getPlacements } from "../../src/lib/serverFeeds";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/placements");

export const revalidate = 3600;

export default async function Page() {
  const data = await getPlacements();
  return (
    <>
      <PageJsonLd path="/placements" />
      <Placements initialPlacements={data} />
    </>
  );
}
