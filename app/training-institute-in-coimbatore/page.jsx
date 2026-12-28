import CoimbatoreInstitute from "../../src/pages/CoimbatoreInstitute";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/training-institute-in-coimbatore");

export default function Page() {
  return (
    <>
      <PageJsonLd path="/training-institute-in-coimbatore" />
      <CoimbatoreInstitute />
    </>
  );
}
