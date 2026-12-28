// /llms.txt: a plain-text map of the site for AI assistants (ChatGPT, Claude, Perplexity and others).
// Built from the same course and guide data as the pages, so new guides appear here automatically.
import courses from "../../src/data/courses";
import guides, { CATEGORIES, guidePath } from "../../src/data/guides";
import { SITE_URL, BUSINESS, coursePath } from "../../src/data/seo";

export const revalidate = 3600;

// The five main courses, all taught with AI, listed first.
const FOCUS = [
  ["digital-marketing", "AI & Digital Marketing", "SEO, Google Ads, Meta Ads, social media, email and analytics, with AI tools for content and campaigns."],
  ["data-analytics", "AI-Ready Data Analytics", "Excel, SQL, Power BI and Python for data analysis, with AI tools for faster analysis."],
  ["data-verse-pro", "Data Science with Gen AI", "Python, statistics, machine learning and generative AI."],
  ["ui-ux-design", "AI-Powered UI/UX & Graphic Design", "User research, wireframes, prototypes, Figma and graphic design, with AI design tools."],
  ["mern-stack", "AI-Integrated MERN Stack", "MongoDB, Express, React and Node.js full stack development, with AI coding tools."],
];

const line = (title, path, note) => `- [${title}](${SITE_URL}${path})${note ? `: ${note}` : ""}`;

export function GET() {
  const focusSlugs = FOCUS.map(([slug]) => slug);
  const otherCourses = courses.filter((c) => c.slug && !focusSlugs.includes(c.slug));

  const text = [
    "# Vinsup Skill Academy",
    "",
    `> AI-integrated IT and digital marketing training institute in Ganapathy, Coimbatore, Tamil Nadu, India. Courses in digital marketing, data analytics, data science, UI/UX design and MERN full stack development, with live projects, internship and placement support.`,
    "",
    `- Address: ${BUSINESS.street}, ${BUSINESS.locality}, ${BUSINESS.region} ${BUSINESS.postalCode}, India`,
    `- Phone: ${BUSINESS.phone}`,
    `- Email: ${BUSINESS.email}`,
    `- Website: ${SITE_URL}/`,
    "- For current fees, batch dates and course duration, contact the academy.",
    "",
    "## Main courses (all taught with AI)",
    ...FOCUS.map(([slug, title, note]) => line(title, coursePath(slug), note)),
    "",
    "## Other courses",
    ...otherCourses.map((c) => line(c.title, coursePath(c.slug))),
    "",
    "## About the academy",
    line("About Vinsup Skill Academy", "/about"),
    line("Training institute in Coimbatore", "/training-institute-in-coimbatore"),
    line("Placements", "/placements", "students placed and the companies that hired them"),
    line("Testimonials", "/testimonials", "student reviews and video stories"),
    line("Admissions", "/admissions"),
    line("FAQs", "/faqs"),
    line("Contact", "/contact"),
    "",
    ...CATEGORIES.flatMap((cat) => [
      `## Career guides: ${cat}`,
      ...guides.filter((g) => g.category === cat).map((g) => line(g.title, guidePath(g), g.card)),
      "",
    ]),
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
