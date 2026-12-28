// Home page trust signals, rendered on the server so the text is in the plain HTML.
import Link from "next/link";
import GOOGLE_RATING from "../data/googleRating";

// Obvious spelling slips in the placements sheet, fixed for display only.
const NAME_FIXES = { "Kotak Mahidra Bank": "Kotak Mahindra Bank" };

export function GoogleRatingBadge() {
  const { rating, reviews, url } = GOOGLE_RATING;
  const pct = Math.round((rating / 5) * 100);
  return (
    <a className="g-rating" href={url} target="_blank" rel="noopener noreferrer">
      <span className="g-rating-stars" aria-hidden="true">
        <span className="g-rating-fill" style={{ width: `${pct}%` }}>★★★★★</span>★★★★★
      </span>
      <span className="g-rating-text">
        <strong>{rating.toFixed(1)}</strong> on Google · {reviews.toLocaleString("en-IN")} reviews
      </span>
    </a>
  );
}

// Companies that hired our students, from the placements sheet: most placements first.
export function PlacedCompanies({ placements }) {
  const counts = new Map();
  for (const p of placements || []) {
    const name = NAME_FIXES[p.company] || p.company;
    if (name) counts.set(name, (counts.get(name) || 0) + 1);
  }
  const names = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name);
  if (names.length < 6) return null;

  return (
    <section className="placed-strip" aria-labelledby="placed-strip-title">
      <div className="section-inner">
        <h2 id="placed-strip-title" className="section-title">Where our students work</h2>
        <p className="placed-sub">Companies that have hired Vinsup students, from our placement records.</p>
        <div className="placed-marquee">
          <ul className="placed-track">
            {names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          {/* Second copy only makes the loop seamless; screen readers skip it. */}
          <ul className="placed-track" aria-hidden="true">
            {names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <Link className="placed-more" href="/placements">See our students and their jobs →</Link>
      </div>
    </section>
  );
}
