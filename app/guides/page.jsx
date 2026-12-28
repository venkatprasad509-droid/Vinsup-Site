import guides from "../../src/data/guides";
import { GuideGroups } from "../../src/pages/Guide";
import { pageMetadata, PageJsonLd } from "../../src/lib/pageSeo";

export const metadata = pageMetadata("/guides");

export default function Page() {
  return (
    <div className="guide">
      <PageJsonLd path="/guides" />
      <h1>Career guides</h1>
      <p className="guide-meta">Simple, honest help for getting an IT job, from the Vinsup Skill Academy team in Coimbatore.</p>
      <GuideGroups guides={guides} />
    </div>
  );
}
