import Careers from "../../src/pages/Careers";
import { getJobs } from "../../src/lib/serverFeeds";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/careers");

export const revalidate = 3600;

export default async function Page() {
  const data = await getJobs();
  return (
    <>
      <PageJsonLd path="/careers" />
      <Careers initialJobs={data || []} />
    </>
  );
}
