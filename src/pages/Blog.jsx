"use client";
// src/pages/Blog.jsx — "Events & News" listing (URL stays /blog)
import { useEffect, useMemo, useState } from "react";
import { Link } from "../lib/router";
import { loadEvents, isUpcoming } from "../lib/eventsFeed";
import "../styles/Events.css";

const PER_PAGE = 9;

function EventCard({ e, big = false }) {
  const img = e.images[0];
  return (
    <Link to={`/blog/${e.slug}`} className={`ev-card${big ? " ev-card--big" : ""}`}>
      <div className="ev-card-img">
        {img ? (
          <img src={img} alt={e.title} loading={big ? "eager" : "lazy"} decoding="async" referrerPolicy="no-referrer" />
        ) : (
          <div className="ev-card-noimg" aria-hidden="true">
            <span>{e.title.slice(0, 1)}</span>
          </div>
        )}
        {e.images.length > 1 && <span className="ev-photos">{e.images.length} photos</span>}
      </div>
      <div className="ev-card-body">
        <div className="ev-card-meta">
          {e.dateFormatted && <time>{e.dateFormatted}</time>}
          {e.tags[0] && <span className="ev-chip">{e.tags[0]}</span>}
        </div>
        <h3 className="ev-card-title">{e.title}</h3>
        {e.excerpt && <p className="ev-card-excerpt">{e.excerpt}</p>}
        <span className="ev-card-more">View event →</span>
      </div>
    </Link>
  );
}

// initialEvents/initialNow come from the server so the events are in the page HTML;
// the browser then refreshes them from the sheet.
export default function Blog({ initialEvents = null, initialNow }) {
  const [events, setEvents] = useState(initialEvents);
  const [now, setNow] = useState(initialNow);
  const [failed, setFailed] = useState(false);
  const [tag, setTag] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let alive = true;
    setNow(Date.now());
    loadEvents()
      .then((list) => alive && setEvents(list))
      .catch(() => alive && (setFailed(true), setEvents((shown) => shown || [])));
    return () => {
      alive = false;
    };
  }, []);

  const tags = useMemo(() => {
    const s = new Set();
    (events || []).forEach((e) => e.tags.forEach((t) => s.add(t)));
    return [...s];
  }, [events]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return (events || []).filter((e) => {
      if (tag && !e.tags.includes(tag)) return false;
      if (!query) return true;
      return [e.title, e.excerpt, e.content, e.tags.join(" "), e.location].join(" ").toLowerCase().includes(query);
    });
  }, [events, tag, q]);

  const upcoming = filtered.filter((e) => isUpcoming(e, now)).sort((a, b) => a.date - b.date);
  const past = filtered.filter((e) => !isUpcoming(e, now));
  const [latest, ...rest] = past;
  const pages = Math.max(1, Math.ceil(rest.length / PER_PAGE));
  const shown = rest.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  useEffect(() => setPage(1), [tag, q]);

  return (
    <main className="ev-page">
      <header className="ev-hero">
        <div className="ev-wrap">
          <p className="ev-kicker">Life at Vinsup</p>
          <h1>Events &amp; News</h1>
          <p className="ev-lead">
            Workshops, certification days, placement drives, hackathons and celebrations at our Ganapathy,
            Coimbatore campus.
          </p>
        </div>
      </header>

      <div className="ev-wrap">
        <div className="ev-toolbar">
          <div className="ev-chips" role="tablist" aria-label="Filter events">
            <button className={!tag ? "on" : ""} onClick={() => setTag("")}>All</button>
            {tags.map((t) => (
              <button key={t} className={tag === t ? "on" : ""} onClick={() => setTag(t)}>
                {t}
              </button>
            ))}
          </div>
          <input
            className="ev-search"
            type="search"
            placeholder="Search events…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search events"
          />
        </div>

        {events === null && (
          <div className="ev-grid" aria-busy="true">
            {[0, 1, 2].map((i) => (
              <div key={i} className="ev-card ev-skeleton" />
            ))}
          </div>
        )}

        {events !== null && filtered.length === 0 && (
          <p className="ev-empty">
            {failed
              ? "Events couldn't load right now. Please refresh in a moment."
              : "No events found. Try another category or search."}
          </p>
        )}

        {upcoming.length > 0 && (
          <section className="ev-section">
            <h2 className="ev-h2">Upcoming</h2>
            <div className="ev-grid">
              {upcoming.map((e) => (
                <EventCard key={e.id} e={e} />
              ))}
            </div>
          </section>
        )}

        {latest && (
          <section className="ev-section">
            <h2 className="ev-h2">Latest</h2>
            <EventCard e={latest} big />
          </section>
        )}

        {shown.length > 0 && (
          <section className="ev-section">
            <h2 className="ev-h2">Past events</h2>
            <div className="ev-grid">
              {shown.map((e) => (
                <EventCard key={e.id} e={e} />
              ))}
            </div>
            {pages > 1 && (
              <nav className="ev-pager" aria-label="Pages">
                <button disabled={page === 1} onClick={() => setPage(page - 1)}>← Newer</button>
                <span>
                  Page {page} of {pages}
                </span>
                <button disabled={page === pages} onClick={() => setPage(page + 1)}>Older →</button>
              </nav>
            )}
          </section>
        )}

        <aside className="ev-cta">
          <div>
            <h2>Want to join the next batch?</h2>
            <p>Talk to our counsellors about courses, batch timings and placement support.</p>
          </div>
          <div className="ev-cta-btns">
            <Link to="/contact" className="ev-btn">Book a free counselling</Link>
            <a className="ev-btn ev-btn--ghost" href="https://wa.me/918248826374" target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}
