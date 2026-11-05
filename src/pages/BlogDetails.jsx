// src/pages/BlogDetails.jsx — single event page (URL /blog/:slug)
import { useEffect, useMemo, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { loadEvents, contentBlocks } from "../lib/eventsFeed";
import { SITE_URL, BUSINESS } from "../data/seo";
import "../styles/Events.css";

// Content comes from our own sheet, but strip anything executable anyway.
function clean(html) {
  return String(html)
    .replace(/<(script|style|iframe|object|embed)[\s\S]*?<\/\1>/gi, "")
    .replace(/\son\w+\s*=\s*(".*?"|'.*?'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, "");
}

function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export default function BlogDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  // Go back to wherever they came from on our site (keeps their filter/scroll);
  // if they landed here directly (shared link / Google), go to the events list.
  const goBack = () => {
    if (window.history.state && window.history.state.idx > 0) navigate(-1);
    else navigate("/blog");
  };
  const [all, setAll] = useState(null);
  const [idx, setIdx] = useState(0);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    let alive = true;
    loadEvents()
      .then((l) => alive && setAll(l))
      .catch(() => alive && setAll([]));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => setIdx(0), [slug]);

  const ev = useMemo(() => (all || []).find((e) => e.slug === slug), [all, slug]);
  const related = useMemo(() => {
    if (!ev) return [];
    const others = (all || []).filter((e) => e.slug !== ev.slug);
    const same = others.filter((e) => e.tags.some((t) => ev.tags.includes(t)));
    return [...same, ...others.filter((e) => !same.includes(e))].slice(0, 3);
  }, [all, ev]);

  // Page title, description, share image + structured data for Google
  useEffect(() => {
    if (!ev) return;
    const url = `${SITE_URL}/blog/${ev.slug}`;
    const title = `${ev.title} | Vinsup Skill Academy Events`;
    document.title = title;
    setMeta("name", "description", ev.excerpt);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", ev.excerpt);
    setMeta("property", "og:url", url);
    if (ev.images[0]) setMeta("property", "og:image", ev.images[0]);
    const canon = document.head.querySelector('link[rel="canonical"]');
    if (canon) canon.setAttribute("href", url);

    const ld = {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: ev.title,
      description: ev.excerpt,
      datePublished: ev.date ? ev.date.toISOString() : undefined,
      image: ev.images.slice(0, 3),
      author: { "@type": "Organization", name: BUSINESS.name },
      publisher: { "@type": "Organization", name: BUSINESS.name, url: SITE_URL },
      mainEntityOfPage: url,
    };
    let el = document.getElementById("page-jsonld");
    if (!el) {
      el = document.createElement("script");
      el.type = "application/ld+json";
      el.id = "page-jsonld";
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(ld);
  }, [ev]);

  // Gallery keyboard controls
  useEffect(() => {
    if (!ev || ev.images.length < 2) return;
    const n = ev.images.length;
    const onKey = (k) => {
      if (k.key === "ArrowRight") setIdx((i) => (i + 1) % n);
      if (k.key === "ArrowLeft") setIdx((i) => (i - 1 + n) % n);
      if (k.key === "Escape") setZoom(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ev]);

  if (all === null) {
    return (
      <main className="ev-page">
        <div className="ev-wrap ev-detail">
          <div className="ev-skeleton" style={{ height: 380, borderRadius: 16 }} />
        </div>
      </main>
    );
  }

  if (!ev) {
    return (
      <main className="ev-page">
        <div className="ev-wrap ev-detail ev-empty">
          <h1>Event not found</h1>
          <p>It may have been moved or removed.</p>
          <Link to="/blog" className="ev-btn">See all events</Link>
        </div>
      </main>
    );
  }

  const shareUrl = `${SITE_URL}/blog/${ev.slug}`;
  const wa = `https://wa.me/?text=${encodeURIComponent(`${ev.title} — Vinsup Skill Academy\n${shareUrl}`)}`;
  const n = ev.images.length;

  return (
    <main className="ev-page">
      <article className="ev-wrap ev-detail">
        <div className="ev-topbar">
          <button type="button" className="ev-back" onClick={goBack}>
            <span aria-hidden="true">←</span> Back to Events
          </button>
          <nav className="ev-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <Link to="/blog">Events &amp; News</Link>
          </nav>
        </div>

        <header className="ev-detail-head">
          <div className="ev-card-meta">
            {ev.dateFormatted && <time>{ev.dateFormatted}</time>}
            {ev.location && <span>· {ev.location}</span>}
            {ev.tags.map((t) => (
              <span key={t} className="ev-chip">{t}</span>
            ))}
          </div>
          <h1>{ev.title}</h1>
          {ev.subtitle && <p className="ev-lead">{ev.subtitle}</p>}
        </header>

        {n > 0 && (
          <section className="ev-gallery" aria-label="Event photos">
            <div className="ev-gallery-main" onClick={() => setZoom(true)}>
              <img src={ev.images[idx]} alt={`${ev.title} — photo ${idx + 1}`} decoding="async" referrerPolicy="no-referrer" />
              {n > 1 && (
                <>
                  <button className="ev-nav l" aria-label="Previous photo" onClick={(e) => (e.stopPropagation(), setIdx((idx - 1 + n) % n))}>❮</button>
                  <button className="ev-nav r" aria-label="Next photo" onClick={(e) => (e.stopPropagation(), setIdx((idx + 1) % n))}>❯</button>
                  <span className="ev-photos">{idx + 1} / {n}</span>
                </>
              )}
            </div>
            {n > 1 && (
              <div className="ev-thumbs">
                {ev.images.map((src, i) => (
                  <button key={src + i} className={i === idx ? "on" : ""} onClick={() => setIdx(i)} aria-label={`Photo ${i + 1}`}>
                    <img src={src} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        <div className="ev-body">
          {contentBlocks(ev.content).map((b, i) =>
            b.html ? <div key={i} dangerouslySetInnerHTML={{ __html: clean(b.html) }} /> : <p key={i}>{b.text}</p>
          )}
        </div>

        <div className="ev-share">
          <a className="ev-btn ev-btn--wa" href={wa} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
          <Link to="/blog" className="ev-btn ev-btn--ghost">← All events</Link>
        </div>

        {related.length > 0 && (
          <section className="ev-section">
            <h2 className="ev-h2">More from Vinsup</h2>
            <div className="ev-grid">
              {related.map((e) => (
                <Link key={e.id} to={`/blog/${e.slug}`} className="ev-card">
                  <div className="ev-card-img">
                    {e.images[0] ? (
                      <img src={e.images[0]} alt={e.title} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="ev-card-noimg" aria-hidden="true"><span>{e.title.slice(0, 1)}</span></div>
                    )}
                  </div>
                  <div className="ev-card-body">
                    <div className="ev-card-meta">{e.dateFormatted && <time>{e.dateFormatted}</time>}</div>
                    <h3 className="ev-card-title">{e.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <aside className="ev-cta">
          <div>
            <h2>Be part of the next one</h2>
            <p>Join a Vinsup batch in Ganapathy, Coimbatore. Talk to a counsellor today.</p>
          </div>
          <div className="ev-cta-btns">
            <Link to="/contact" className="ev-btn">Book a free counselling</Link>
            <a className="ev-btn ev-btn--ghost" href="tel:+918248826374">Call +91 82488 26374</a>
          </div>
        </aside>
      </article>

      {zoom && n > 0 && (
        <div className="ev-zoom" role="dialog" aria-label="Photo viewer" onClick={() => setZoom(false)}>
          <img src={ev.images[idx]} alt={`${ev.title} — photo ${idx + 1}`} referrerPolicy="no-referrer" />
          <button className="ev-zoom-x" aria-label="Close">✕</button>
        </div>
      )}
    </main>
  );
}
