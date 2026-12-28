"use client";
import React, { useEffect, useState } from "react";
import { Link } from "../lib/router";
import { JOBS_API_URL } from "../lib/jobsFeed";
import "./Contact.css";

export default function Careers({ initialJobs = [] }) {
  const [jobs, setJobs] = useState(initialJobs);

  useEffect(() => {
    fetch(`${JOBS_API_URL}?action=getJobs`)
      .then((res) => res.json())
      .then((data) => setJobs(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Job load error:", err));
  }, []);

  return (
    <main>
      {/* ===========================
          JOB OPENINGS
      ============================ */}
      <section className="section job-listings">
        <div className="section-inner">
          <h1 className="section-title">Current Job Openings</h1>

          {jobs.length === 0 ? (
            <p className="no-jobs">No openings available now.</p>
          ) : (
            <div className="job-cards-grid">
              {jobs.map((job) => (
                <div className="job-card" key={job.id}>
                  <h3 className="job-title">{job.title}</h3>

                  <div className="job-info">
                    <p><b>📍 Location:</b> {job.location}</p>
                    <p><b>🎓 Experience:</b> {job.experience}</p>
                    <p><b>💰 Salary:</b> {job.salary}</p>
                    <p><b>🕒 Type:</b> {job.type}</p>
                  </div>

                  <Link className="btn-read-more" to={`/jobs/${job.id}`}>
                    Read More →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
