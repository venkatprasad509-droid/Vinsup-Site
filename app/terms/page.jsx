import Terms from "../../src/pages/Terms";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/terms");

export default function Page() {
  return (
    <>
      <PageJsonLd path="/terms" />
      <Terms />
    </>
  );
}
