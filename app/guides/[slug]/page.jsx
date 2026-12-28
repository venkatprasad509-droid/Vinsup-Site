import { notFound } from "next/navigation";
import guides, { guidePath } from "../../../src/data/guides";
import { guideJsonLd } from "../../../src/data/seo";
import Guide from "../../../src/pages/Guide";
import { JsonLd, pageMetadata } from "../../../src/lib/pageSeo";
import { getPlacements } from "../../../src/lib/serverFeeds";

export const revalidate = 3600;
export const dynamicParams = false;

export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

// Four other guides, from the same group first.
const related = (guide) =>
  [...guides.filter((g) => g.category === guide.category), ...guides.filter((g) => g.category !== guide.category)]
    .filter((g) => g !== guide)
    .slice(0, 4);

async function load(params) {
  const { slug } = await params;
  return guides.find((g) => g.slug === slug) || notFound();
}

export async function generateMetadata({ params }) {
  const guide = await load(params);
  return pageMetadata(guidePath(guide), guide.seo);
}

export default async function Page({ params }) {
  const guide = await load(params);
  const placements = await getPlacements();
  return (
    <>
      <JsonLd data={guideJsonLd(guide, guidePath(guide))} />
      <Guide guide={guide} others={related(guide)} placements={placements?.photos} />
    </>
  );
}
