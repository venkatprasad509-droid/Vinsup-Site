import Register from "../../src/pages/Register";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/register");

export default function Page() {
  return (
    <>
      <PageJsonLd path="/register" />
      <Register />
    </>
  );
}
