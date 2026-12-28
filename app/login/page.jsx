import Login from "../../src/pages/Login";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/login");

export default function Page() {
  return (
    <>
      <PageJsonLd path="/login" />
      <Login />
    </>
  );
}
