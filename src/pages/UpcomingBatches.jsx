"use client";
import React, { useEffect, useState } from "react";
import { BATCHES_API_URL } from "../lib/batchesFeed";
import "./UpcomingBatches.css";

const QUOTES = [
  "Learn today, lead tomorrow.",
  "Skill up. Rise up.",
  "Small steps create big futures.",
  "Your future starts now.",
  "Every expert was once a beginner.",
  "Greatness begins with learning.",
  "You're closer than you think.",
  "Success begins with one decision.",
  "Grow your skills, grow your life."
];

// initialBatches come from the server so the dates are in the page HTML (each batch once);
// the browser then repeats them for the endless scroll and refreshes them from the sheet.
export default function UpcomingBatches({ initialBatches }) {
  const [batches, setBatches] = useState(initialBatches || []);

  useEffect(() => {
    const start = Math.floor(Math.random() * QUOTES.length);
    const show = (data) => {
      const withQuotes = data.map((item, i) => ({ ...item, quote: QUOTES[(start + i) % QUOTES.length] }));
      // Duplicate ENOUGH items to avoid break
      setBatches([...withQuotes, ...withQuotes, ...withQuotes, ...withQuotes]);
    };

    if (initialBatches) show(initialBatches);
    fetch(BATCHES_API_URL)
      .then((resp) => resp.json())
      .then(show)
      .catch((err) => console.error("Batches load error:", err));
  }, [initialBatches]);

  return (
    <section className="upcoming-wrapper">
      <h2 className="section-title red-title">Upcoming Batches</h2>

      <div className="marquee">
        <div className="marquee-track">
          {batches.map((b, i) => (
            <div className="batch-card" key={i}>
              <h3 className="bc-title">{b.course_name}</h3>

              <div className="bc-row">
                <span>Starting Date:</span>
                <b>{b.start_date}</b>
              </div>

              <div className="bc-row">
                <span>Mode:</span>
                <b>{b.mode}</b>
              </div>

              <div className="bc-row">
                <span>Timing:</span>
                <b>{b.timing}</b>
              </div>

              <div className="bc-quote">"{b.quote || QUOTES[i % QUOTES.length]}"</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
