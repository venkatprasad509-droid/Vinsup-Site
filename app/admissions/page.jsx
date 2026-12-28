import Admissions from "../../src/pages/Admissions";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/admissions");

export default function Page() {
  return (
    <>
      <PageJsonLd path="/admissions" />
      <Admissions />
    </>
  );
}
