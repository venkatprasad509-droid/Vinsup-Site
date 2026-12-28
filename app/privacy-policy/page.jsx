import PrivacyPolicy from "../../src/pages/PrivacyPolicy";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/privacy-policy");

export default function Page() {
  return (
    <>
      <PageJsonLd path="/privacy-policy" />
      <PrivacyPolicy />
    </>
  );
}
