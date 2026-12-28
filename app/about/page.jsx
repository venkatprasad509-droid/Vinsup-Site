import About from "../../src/pages/About";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/about");

export default function Page() {
  return (
    <>
      <PageJsonLd path="/about" />
      <About />
    </>
  );
}
