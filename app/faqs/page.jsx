import FAQs from "../../src/pages/FAQs";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/faqs");

export default function Page() {
  return (
    <>
      <PageJsonLd path="/faqs" />
      <FAQs />
    </>
  );
}
