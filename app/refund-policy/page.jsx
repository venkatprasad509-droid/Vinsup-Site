import RefundPolicy from "../../src/pages/RefundPolicy";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/refund-policy");

export default function Page() {
  return (
    <>
      <PageJsonLd path="/refund-policy" />
      <RefundPolicy />
    </>
  );
}
