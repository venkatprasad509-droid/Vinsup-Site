import PlayBook from "../../src/pages/PlayBook";
import { getPlaybook } from "../../src/lib/serverFeeds";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/playbook");

export const revalidate = 3600;

export default async function Page() {
  const data = await getPlaybook();
  return (
    <>
      <PageJsonLd path="/playbook" />
      <PlayBook initial={data} />
    </>
  );
}
