"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import GitHubCommitCalendar from "./GitHubCommitCalendar";
import Reveal from "./Reveal";
import { careerEntries, courseBadges, engineeringRoots } from "@/lib/portfolio-data";
import {
  canUsePinnedScroll,
  gsap,
  registerScrollPlugins,
} from "@/lib/scroll";

export default function CareerEvidence() {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || !canUsePinnedScroll()) return;

    registerScrollPlugins();
    const entries = list.querySelectorAll<HTMLElement>(".career-entry");
    const markers = list.querySelectorAll<HTMLElement>(".career-marker");

    const ctx = gsap.context(() => {
      entries.forEach((entry, index) => {
        gsap.fromTo(
          entry,
          { opacity: 0.35 },
          {
            opacity: 1,
            scrollTrigger: {
              trigger: entry,
              start: "top 75%",
              end: "top 40%",
              scrub: 0.4,
            },
          },
        );
        if (markers[index]) {
          gsap.fromTo(
            markers[index],
            { scale: 0.6, backgroundColor: "transparent" },
            {
              scale: 1,
              scrollTrigger: {
                trigger: entry,
                start: "top 70%",
                end: "top 45%",
                scrub: true,
              },
            },
          );
        }
      });
    }, list);

    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" className="journey-section section-shell" aria-labelledby="journey-title">
      <Reveal className="section-intro journey-intro">
        <p className="eyebrow">Journey</p>
        <h2 id="journey-title">Career and research</h2>
      </Reveal>

      <div className="journey-layout">
        <div ref={listRef} className="career-list">
          {careerEntries.map((entry, index) => (
            <Reveal key={`${entry.period}-${entry.role}`} className="career-entry" delay={index * 60}>
              <span className="career-marker" aria-hidden="true" />
              <time>{entry.period}</time>
              <div>
                <h3>{entry.role}</h3>
                <strong>{entry.organisation}</strong>
                {entry.description && <p>{entry.description}</p>}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="education-panel">
          <p className="eyebrow">University College Cork · 2024</p>
          <h3>MEngSc + BEng</h3>
          <p>
            Self-taught software engineer. Master of Engineering by Research and
            Bachelor of Electrical and Electronic Engineering—an electrical
            engineering and embedded systems research background I keep building
            on by shipping new technology: FastMCP, LLM gateways, agentic
            workflows, Anthropic MCP and evals coursework, and products like
            ToothNotes.
          </p>
          {engineeringRoots.map(root => (
            <div className="education-detail" key={root.title}>
              <span>{root.context}</span>
              <h4>{root.title}</h4>
              <p>{root.description}</p>
              {root.href && (
                <a className="text-link" href={root.href} target="_blank" rel="noreferrer"
                  data-analytics-event="publication_click" data-analytics-label={root.title}>
                  {root.linkLabel} ↗
                </a>
              )}
            </div>
          ))}
        </Reveal>
      </div>

      <div className="course-badges">
        <p className="eyebrow">Courses</p>
        <div className="course-badge-grid" aria-label="Course badges">
          {courseBadges.map(badge => (
            <a
              key={badge.title}
              className="course-badge"
              href={badge.href}
              target="_blank"
              rel="noreferrer"
              data-analytics-event="course_badge_click"
              data-analytics-label={badge.title}
            >
              <Image
                src={badge.image}
                alt={`${badge.title} badge from ${badge.issuer}`}
                width={721}
                height={491}
              />
              <span>{badge.issuer}</span>
              <strong>{badge.title}</strong>
            </a>
          ))}
        </div>
      </div>

      <details className="career-activity">
        <summary>GitHub contributions</summary>
        <GitHubCommitCalendar />
      </details>
    </section>
  );
}
