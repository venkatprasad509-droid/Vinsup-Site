import Testimonials from "../../src/pages/Testimonials";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/testimonials");

export default function Page() {
  return (
    <>
      <PageJsonLd path="/testimonials" />
      <Testimonials />
    </>
  );
}
