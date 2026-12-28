"use client";
import { useEffect, useRef, useState } from "react";
import COMPANY_LOGOS from "../lib/companyLogos";

const LOOP = [...COMPANY_LOGOS, ...COMPANY_LOGOS];

// Three scrolling logo rows. The HTML carries each logo once; the copies that
// make the endless loop are added just before the rows scroll into view.
export default function PartnerLogoRows() {
  const ref = useRef(null);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setFull(true);
          io.disconnect();
        }
      },
      { rootMargin: "1200px" }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div className="section-inner" ref={ref}>
      {["ltr", "rtl", "ltr"].map((dir, row) => {
        const logos = full ? LOOP : row === 0 ? COMPANY_LOGOS : [];
        return (
          <div className={`logo-row ${dir}`} key={row}>
            <div className="logo-track">
              {logos.length === 0 && <div className="logo-cell" />}
              {logos.map((src, i) => (
                <div className="logo-cell" key={i}>
                  <img decoding="async" src={src} alt={`Hiring partner ${i + 1}`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
