import { permanentRedirect, redirect } from "next/navigation";
import courses, { getCourseRouteHref, normalizeCourseSlug } from "../../../src/data/courses";
import CourseDetails from "../../../src/pages/CourseDetails";
import { getBatches } from "../../../src/lib/serverFeeds";
import { pageMetadata, PageJsonLd } from "../../../src/lib/pageSeo";

export const revalidate = 3600;

export const generateStaticParams = () => courses.map((c) => ({ slug: c.slug }));

function decode(slug) {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

function findCourse(slug) {
  const requested = normalizeCourseSlug(decode(slug));
  return courses.find((c) =>
    [c.slug, c.navSlug, ...(c.aliases || [])].filter(Boolean).map(normalizeCourseSlug).includes(requested)
  );
}

export async function generateMetadata({ params }) {
  const course = findCourse((await params).slug);
  return course ? pageMetadata(`/courses/${course.slug}`) : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  const course = findCourse(slug);
  if (!course) redirect("/courses");
  // Old course URLs -> one clean canonical URL
  if (slug !== course.slug) permanentRedirect(getCourseRouteHref(course));

  const batches = await getBatches();

  return (
    <>
      <PageJsonLd path={`/courses/${course.slug}`} />
      <CourseDetails initialBatches={batches} />
    </>
  );
}
