// Turns the entries in src/data/seo.js into Next.js metadata and JSON-LD.
import courses from "../data/courses";
import { getSeoForPath, SITE_NAME } from "../data/seo";

export function pageMetadata(path, overrides = {}) {
  const seo = { ...getSeoForPath(path, courses), ...overrides };
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords || undefined,
    alternates: { canonical: seo.canonical },
    openGraph: {
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      title: seo.title,
      description: seo.description,
      url: seo.canonical,
      images: [{ url: seo.image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [seo.image],
    },
  };
}

/** Cut text at a word so it fits a search result description. */
export function shorten(text, max = 155) {
  const t = String(text).replace(/\s+/g, " ").trim();
  return t.length <= max ? t : `${t.slice(0, max).replace(/\s+\S*$/, "")}…`;
}

export function PageJsonLd({ path }) {
  const { jsonLd } = getSeoForPath(path, courses);
  if (!jsonLd?.length) return null;
  return <JsonLd data={jsonLd.length === 1 ? jsonLd[0] : jsonLd} />;
}

export function JsonLd({ data }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script type="application/ld+json" id="page-jsonld" dangerouslySetInnerHTML={{ __html: json }} />
  );
}
