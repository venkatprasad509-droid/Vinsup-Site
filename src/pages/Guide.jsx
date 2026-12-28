// Career guide pages. Rendered on the server, so the text adds no JavaScript to the page.
import Link from "next/link";
import GuideEnquiry from "../components/GuideEnquiry";
import courses from "../data/courses";
import { CATEGORIES, guidePath } from "../data/guides";
import { GUIDE_REVIEWER } from "../data/seo";
import "./Guide.css";

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Plain text with **bold** and [label](href). */
function Text({ children }) {
  return children.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      return href.startsWith("/")
        ? <Link key={i} href={href}>{label}</Link>
        : <a key={i} href={href} target="_blank" rel="noopener noreferrer">{label}</a>;
    }
    return part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part;
  });
}

function Table({ head, rows }) {
  return (
    <table className="guide-table">
      <thead>
        <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]}>
            {row.map((cell, i) =>
              i === 0
                ? <th key={i} scope="row"><Text>{cell}</Text></th>
                : <td key={i} data-label={head[i]}><Text>{cell}</Text></td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Real placements, grouped by job area, largest first. */
function Placements({ roles, placements }) {
  const groups = new Map();
  for (const { role, company } of placements || []) {
    if (!role || !company || (roles.length && !roles.includes(role))) continue;
    const group = groups.get(role) || { count: 0, companies: new Set() };
    group.count += 1;
    group.companies.add(company);
    groups.set(role, group);
  }
  // Sheet unavailable: the Placements link next to this block still works.
  if (!groups.size) return null;
  const rows = [...groups].sort((a, b) => b[1].count - a[1].count);
  return (
    <Table
      head={["Job area", "Students placed", "Companies include"]}
      rows={rows.map(([role, { count, companies }]) => [role, String(count), [...companies].slice(0, 6).join(", ")])}
    />
  );
}

function Block({ block, placements }) {
  if (typeof block === "string") return <p><Text>{block}</Text></p>;
  if (block.list) return <ul>{block.list.map((item) => <li key={item}><Text>{item}</Text></li>)}</ul>;
  if (block.steps) {
    return (
      <ol className="guide-steps">
        {block.steps.map(({ title, text }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p><Text>{text}</Text></p>
          </li>
        ))}
      </ol>
    );
  }
  if (block.table) return <Table {...block.table} />;
  if (block.quote) return <blockquote>{block.quote}</blockquote>;
  if (block.placements) return <Placements roles={block.placements} placements={placements} />;
  if (block.code) return <pre className="guide-code"><code>{block.code}</code></pre>;
  if (block.qa) {
    return block.qa.map(({ q, a, code }) => (
      <div key={q} className="guide-faq">
        <h3>{q}</h3>
        <p><Text>{a}</Text></p>
        {code && <pre className="guide-code"><code>{code}</code></pre>}
      </div>
    ));
  }
  return null;
}

/** Closing section that points to the guide's courses. */
function helpSection(guide) {
  const linked = (guide.courses || []).map((slug) => courses.find((c) => c.slug === slug)).filter(Boolean);
  if (!linked.length || guide.sections.some((s) => s.h2.startsWith("How Vinsup"))) return null;
  const names = linked.map((c) => `[${c.title}](/courses/${c.slug})`);
  const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0];
  return {
    h2: "How Vinsup can help",
    body: [
      `You can learn these skills in our ${list} ${linked.length > 1 ? "courses" : "course"}, at our campus in Ganapathy, Coimbatore, or in live online classes. Our [seven-step Job Readiness Program](/admissions) adds resume and portfolio work, an internship, mock interviews and placement help. The company always makes the final choice, so your own practice matters most.`,
    ],
  };
}

/** Guides grouped under their category headings. */
export function GuideGroups({ guides }) {
  return CATEGORIES.map((category) => {
    const list = guides.filter((g) => g.category === category);
    return list.length ? (
      <section key={category}>
        <h2>{category}</h2>
        <GuideList guides={list} />
      </section>
    ) : null;
  });
}

export function GuideList({ guides }) {
  return (
    <ul className="guide-cards">
      {guides.map((g) => (
        <li key={g.slug}>
          <Link href={guidePath(g)}>
            <strong>{g.title}</strong>
            <span>{g.card}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Guide({ guide, others, placements }) {
  const sections = [...guide.sections, helpSection(guide)].filter(Boolean);
  const reviewer = guide.reviewer || GUIDE_REVIEWER;
  return (
    <article className="guide">
      <nav className="guide-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/guides">Career guides</Link>
      </nav>
      <h1>{guide.title}</h1>
      <p className="guide-meta">
        By Vinsup Skill Academy, Coimbatore. Reviewed by {reviewer.name}{reviewer.role ? `, ${reviewer.role}` : ""}. Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
      </p>
      <p className="guide-answer">{guide.answer}</p>

      {sections.map(({ h2, body }) => (
        <section key={h2}>
          <h2>{h2}</h2>
          {body.map((block, i) => <Block key={i} block={block} placements={placements} />)}
        </section>
      ))}

      <section>
        <h2>Common questions</h2>
        {guide.faq.map(({ q, a }) => (
          <div key={q} className="guide-faq">
            <h3>{q}</h3>
            <p><Text>{a}</Text></p>
          </div>
        ))}
      </section>

      <section className="guide-enquire">
        <h2>Talk to us</h2>
        <p>{guide.form || "Have a question about this? Send your details and we will call you back."}</p>
        <GuideEnquiry formLocation={guide.formLocation || `guide_${guide.slug.replace(/-/g, "_")}`} defaultCourse={guide.course} />
      </section>

      <section>
        <h2>More career guides</h2>
        <GuideList guides={others} />
      </section>
    </article>
  );
}
