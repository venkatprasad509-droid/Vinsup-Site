import ApplyJob from "../../../src/pages/ApplyJob";
import { pageMetadata } from "../../../src/lib/pageSeo";

// Built on first visit, then reused; the content itself is loaded in the browser.
export const generateStaticParams = () => [];

export async function generateMetadata({ params }) {
  const { jobId } = await params;
  return pageMetadata(`/apply/${jobId}`);
}

export default function Page() {
  return <ApplyJob />;
}
