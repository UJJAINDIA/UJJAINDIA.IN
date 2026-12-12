"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials, testimonialsAreSamples } from "@/data/company";
import { Stars } from "./Stars";

export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 7000);
    return () => clearInterval(t);
  }, [paused, n]);
  const t = testimonials[i];
  return (
    <section className="section" aria-labelledby="testimonials-title">
      <div className="container testi" ref={ref} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        <div className="testi__head">
          <h2 id="testimonials-title" className="section-title">What clients say</h2>
          {testimonialsAreSamples && <p className="note">Sample testimonials, shown for layout until client feedback is published.</p>}
          <div className="testi__controls">
            <button type="button" className="round-btn" aria-label="Previous testimonial" onClick={() => setI((i - 1 + n) % n)}><ChevronLeft size={20} aria-hidden="true" /></button>
            <span className="testi__count" aria-live="polite">{i + 1} of {n}</span>
            <button type="button" className="round-btn" aria-label="Next testimonial" onClick={() => setI((i + 1) % n)}><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
        </div>
        <figure key={i} className="testi__card glass">
          <Quote size={34} aria-hidden="true" className="testi__q" />
          <blockquote><p>{t.quote}</p></blockquote>
          <figcaption>
            <span className="avatar" aria-hidden="true">{t.name.split(" ").slice(-1)[0]}</span>
            <span>
              <strong>{t.name}</strong>
              <small>{t.role}, {t.company}</small>
              <Stars n={t.rating} />
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
