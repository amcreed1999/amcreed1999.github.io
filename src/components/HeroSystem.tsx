"use client";

import { useRef } from "react";
import DataCore from "./DataCore";
import ImpactRail from "./ImpactRail";
import OrbitLabels from "./OrbitLabels";
import type { OrbitProject } from "@/lib/orbit-projects";

interface HeroSystemProps {
  orbitProjects: OrbitProject[];
}

export default function HeroSystem({ orbitProjects }: HeroSystemProps) {
  const storyRef = useRef<HTMLElement>(null);
  const labelRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  return (
    <section ref={storyRef} id="top" className="hero">
      <DataCore storyRef={storyRef} projects={orbitProjects} labelRefs={labelRefs} />
      <OrbitLabels projects={orbitProjects} labelRefs={labelRefs} />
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
            I lead engineering at FreightCyber while staying hands-on across
            web, mobile and backend. For transport operators—FreightCyber’s
            customers—I am the primary technical point of contact: I own
            discovery with them, scope operational problems into production AI
            workflows, and stay through rollout and adoption.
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
