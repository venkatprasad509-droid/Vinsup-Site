import { notFound } from "next/navigation";
import PlayBookDetails from "../../../src/pages/PlayBookDetails";
import { BUSINESS, SITE_URL } from "../../../src/data/seo";
import { articleSlug } from "../../../src/lib/playbookFeed";
import { toImageUrl } from "../../../src/lib/eventsFeed";
import { JsonLd, pageMetadata, shorten } from "../../../src/lib/pageSeo";
import { getArticles } from "../../../src/lib/serverFeeds";

export const revalidate = 3600;

// One static page per article in the sheet; new articles get theirs on the first visit.
export async function generateStaticParams() {
  return ((await getArticles()) || []).map((a) => ({ id: articleSlug(a) }));
}

async function load(params) {
  const { id } = await params;
  const articles = await getArticles();
  // Feed down: fail this request (Next keeps serving the last good page) instead of saving a 404.
  if (!articles) throw new Error("Playbook articles are unavailable");
  const index = articles.findIndex((a) => articleSlug(a) === id);
  if (index < 0) notFound();
  return { articles, index, article: articles[index], path: `/playbook/${id}` };
}

const paragraphs = (article) =>
  (article.Sections || [])
    .flatMap((s) => (Array.isArray(s.text) ? s.text.filter((b) => b.type === "paragraph").map((b) => b.value) : [s.text]))
    .filter(Boolean)
    .join(" ");

const describe = (article) => shorten(paragraphs(article) || article.Title);

export async function generateMetadata({ params }) {
  const { article, path } = await load(params);
  const image = toImageUrl(article.CoverImage);
  return pageMetadata(path, {
    title: `${article.Title.trim()} | Vinsup PlayBook`,
    description: describe(article),
    keywords: "",
    ...(image ? { image } : {}),
  });
}

export default async function Page({ params }) {
  const { articles, index, article, path } = await load(params);
  const others = [1, 2, 3].map((n) => articles[(index + n) % articles.length]).filter((a) => a !== article);
  const image = toImageUrl(article.CoverImage);
  const organization = { "@type": "Organization", name: BUSINESS.name, url: SITE_URL };

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.Title.trim(),
          description: describe(article),
          datePublished: article.Date,
          ...(image ? { image } : {}),
          author: organization,
          publisher: organization,
          mainEntityOfPage: `${SITE_URL}${path}`,
        }}
      />
      <PlayBookDetails
        card={article}
        more={[...new Set(others)].map((a) => ({ slug: articleSlug(a), title: a.Title.trim() }))}
      />
    </>
  );
}
