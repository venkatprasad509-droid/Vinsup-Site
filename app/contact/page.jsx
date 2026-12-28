import Contact from "../../src/pages/Contact";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/contact");

export default function Page() {
  return (
    <>
      <PageJsonLd path="/contact" />
      <Contact />
    </>
  );
}
