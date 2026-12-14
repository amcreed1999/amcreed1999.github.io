"use client";

import { useRef } from "react";
import DataCore from "./DataCore";

export default function HeroSystem() {
  const storyRef = useRef<HTMLElement>(null);

  return (
    <section ref={storyRef} id="top" className="hero">
      <DataCore storyRef={storyRef} />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-frame" aria-hidden="true" />
      <div className="hero-shell section-shell">
        <div className="hero-kicker">
          <span>Engineering Team Lead</span>
          <span>Melbourne / Australia</span>
          <span className="hero-status"><i /> Core online</span>
        </div>

        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            Technical leadership · AWS platforms · Reliability
          </p>
          <h1>
            <span>Adam Creed</span>
            <span>Engineering</span>
            <span className="hero-line-accent">Team Lead.</span>
          </h1>
        </div>

        <div className="hero-lower">
          <p className="hero-lede">
            I lead an engineering team at FreightCyber in Melbourne. I still
            write and review code for the systems dispatchers use to track
            trucks and finance teams use to process invoices.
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

      </div>
    </section>
  );
}
