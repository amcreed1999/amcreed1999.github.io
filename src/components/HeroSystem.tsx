"use client";

import { useRef } from "react";
import DataCore from "./DataCore";
import ImpactRail from "./ImpactRail";

export default function HeroSystem() {
  const storyRef = useRef<HTMLElement>(null);

  return (
    <section ref={storyRef} id="top" className="hero">
      <DataCore storyRef={storyRef} />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-frame" aria-hidden="true" />
      <div className="hero-shell section-shell">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            FreightCyber · Melbourne, Australia
          </p>
          <h1>
            <span>Adam Creed</span>
            <span>Technical Lead</span>
            <span className="hero-line-accent">& AI Engineer.</span>
          </h1>
        </div>

        <div className="hero-lower">
          <p className="hero-lede">
            I lead 13 engineers at FreightCyber while staying hands-on—shipping
            AI and agentic systems to production, and working directly with
            transport operators, FreightCyber’s customers, to build AI workflows
            around their problems.
          </p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href="#work"
              data-analytics-event="primary_cta_click"
              data-analytics-label="Explore my work"
            >
              Explore my work
              <span aria-hidden="true">↓</span>
            </a>
            <a
              className="text-link"
              href="/Adam-Creed-Resume.pdf"
              download
              data-analytics-event="resume_download"
              data-analytics-label="Résumé from hero"
            >
              Résumé <span aria-hidden="true">↓</span>
            </a>
            <a
              className="text-link"
              href="https://www.linkedin.com/in/adam-creed/"
              target="_blank"
              rel="noreferrer"
              data-analytics-event="profile_click"
              data-analytics-label="LinkedIn from hero"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <ImpactRail />
      </div>
    </section>
  );
}
