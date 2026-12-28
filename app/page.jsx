import Home from "../src/pages/Home";
import { pageMetadata, PageJsonLd } from "../src/lib/pageSeo";
import { getPlacements } from "../src/lib/serverFeeds";
import { GoogleRatingBadge, PlacedCompanies } from "../src/components/TrustStrip";

export const metadata = pageMetadata("/");

// The company list comes from the placements sheet; refresh it at most once an hour.
export const revalidate = 3600;

export default async function Page() {
  const placements = await getPlacements();
  return (
    <>
      <PageJsonLd path="/" />
      <Home
        ratingBadge={<GoogleRatingBadge />}
        placedStrip={<PlacedCompanies placements={placements?.photos} />}
      />
    </>
  );
}
