import JobDetails from "../../../src/pages/JobDetails";
import { getJobs } from "../../../src/lib/serverFeeds";
import { jobJsonLd } from "../../../src/data/seo";
import { JsonLd, pageMetadata, shorten } from "../../../src/lib/pageSeo";

export const revalidate = 3600;

const findJob = async (id) => (await getJobs())?.find((job) => String(job.id) === id) || null;

export async function generateStaticParams() {
  return ((await getJobs()) || []).map((job) => ({ id: String(job.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const job = await findJob(id);
  return pageMetadata(
    `/jobs/${id}`,
    job && {
      title: `${job.title} Job in ${job.location} | Vinsup Skill Academy`,
      description: shorten(
        `${job.title} at Vinsup Skill Academy, ${job.location}. Experience: ${job.experience}. Salary: ${job.salary}. ${job.type}.`
      ),
      keywords: "",
    }
  );
}

export default async function Page({ params }) {
  const { id } = await params;
  const job = await findJob(id);
  return (
    <>
      {job && <JsonLd data={jobJsonLd(job)} />}
      <JobDetails initialJob={job} />
    </>
  );
}
