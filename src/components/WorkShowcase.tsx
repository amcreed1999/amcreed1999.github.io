"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import TearCoupon from "./TearCoupon";
import { caseStudies, sideApps, type CaseStudy, type SideApp } from "@/lib/portfolio-data";

const articles = caseStudies.filter(study => study.article);
const products = caseStudies.filter(study => study.category === "Independent product");

export default function WorkShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!sectionRef.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("entered");
        observer.unobserve(entry.target);
      }
    });
    sectionRef.current.querySelectorAll("[data-work-chapter]").forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="work-section"
      aria-labelledby="work-title"
    >
      <span id="engineering-equation" className="work-anchor" aria-hidden="true" />
      <span id="capabilities" className="work-anchor" aria-hidden="true" />
      <div className="section-shell section-intro work-intro">
        <p className="eyebrow">Selected work · FreightCyber</p>
        <h2 id="work-title">Engineering case studies</h2>
      </div>
      <div className="work-chapter-stage section-shell">
        {articles.map((study, index) => (
          <WorkCard key={study.id} study={study} number={index + 1} />
        ))}
      </div>
      <section className="section-shell products apps-section" aria-labelledby="apps-title">
        <h2 id="apps-title">Apps</h2>
        <div className="work-chapter-stage">
          {sideApps.map((app, index) => (
            <AppCard key={app.id} app={app} number={articles.length + index + 1} />
          ))}
        </div>
      </section>
      <section className="section-shell products" aria-labelledby="products-title">
        <h2 id="products-title">Independent products</h2>
        <div className="work-chapter-stage">
          {products.map((study, index) => (
            <WorkCard key={study.id} study={study} number={articles.length + sideApps.length + index + 1} />
          ))}
        </div>
      </section>
    </section>
  );
}

function AppCard({ app, number }: { app: SideApp; number: number }) {
  return (
    <div className="work-chapter" data-work-chapter>
      <TearCoupon
        stubId={`AC/APP.${String(number).padStart(2, "0")}`}
        label="APP"
        className="work-tear"
      >
        <div className="case-row case-row-static is-visible">
          <div className={`case-visual${app.appIcon ? " case-visual-app-icon" : ""}`}>
            {app.image ? (
              app.appIcon ? (
                <Image
                  src={app.image}
                  alt={app.imageAlt ?? ""}
                  width={160}
                  height={160}
                  className="case-image case-image-app-icon case-image-app-icon-rounded"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={app.image} alt={app.imageAlt ?? ""} className="case-image case-image-static" />
              )
            ) : (
              <div className="case-signal app-signal" aria-hidden="true">
                <div className="case-signal-grid" />
                <strong className="app-signal-mark">{app.title}</strong>
              </div>
            )}
          </div>

          <div className="case-copy">
            <h3 data-analytics-case-study={app.id}>{app.title}</h3>
            <p className="case-summary">{app.summary}</p>
            <p className="case-summary">{app.description}</p>
            {app.status && (
              <div className="case-impact">
                <strong>{app.status}</strong>
                <span>Open source</span>
              </div>
            )}
            <div className="tag-list">
              {app.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
            <a
              className="text-link case-link"
              href={app.href}
              target="_blank"
              rel="noreferrer"
              data-analytics-event="project_visit"
              data-analytics-label={app.title}
              data-analytics-case-study-id={app.id}
            >
              {app.linkLabel} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </TearCoupon>
    </div>
  );
}

function WorkCard({ study, number }: { study: CaseStudy; number: number }) {
  return (
    <div className="work-chapter" data-work-chapter>
      <TearCoupon
        stubId={`AC/WRK.${String(number).padStart(2, "0")}`}
        label={
          study.article
            ? "CASE STUDY"
            : study.pastProject
              ? "PAST PROJECT"
              : study.openSource
                ? "OPEN SOURCE"
                : "PRODUCT"
        }
        className="work-tear"
      >
        <div className="case-row case-row-static is-visible">
          <div className={`case-visual${study.appIcon ? " case-visual-app-icon" : ""}`}>
            {study.image ? (
              study.appIcon ? (
                <Image
                  src={study.image}
                  alt={study.imageAlt ?? ""}
                  width={160}
                  height={160}
                  className={`case-image case-image-app-icon${study.appIconMask === "alpha" ? "" : " case-image-app-icon-rounded"}`}
                />
              ) : (
                <Image
                  src={study.image}
                  alt={study.imageAlt ?? ""}
                  fill
                  sizes="(max-width: 767px) 100vw, 46vw"
                  className="case-image"
                />
              )
            ) : (
              <CaseSignal study={study} />
            )}
          </div>

          <div className="case-copy">
            <h3 data-analytics-case-study={study.id}>{study.title}</h3>
            <p className="case-summary">{study.summary}</p>
            {!study.article && (
              <div className="case-impact">
                <strong>{study.impact}</strong>
                <span>{study.impactLabel}</span>
              </div>
            )}
            {study.article && (
              <a className="text-link case-link" href={study.article.path}
                data-analytics-event="case_study_open"
                data-analytics-case-study-id={study.id}
                data-analytics-label={study.title}>
                {study.article.label} <span aria-hidden="true">→</span>
              </a>
            )}
            {study.website && (
              <a
                className="text-link case-link"
                href={study.website}
                target="_blank"
                rel="noreferrer"
                data-analytics-event="project_visit"
                data-analytics-label={study.title}
                data-analytics-case-study-id={study.id}
              >
                {study.openSource ? "View on GitHub" : "Visit the project"}{" "}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </TearCoupon>
    </div>
  );
}

function CaseSignal({ study }: { study: CaseStudy }) {
  return (
    <div className="case-signal" aria-hidden="true">
      <div className="case-signal-grid" />
      <div className="case-signal-track">
        <span className="case-signal-packet" />
      </div>
      {study.signal.map((step, index) => (
        <div
          key={step}
          className="case-signal-node"
          data-signal-node
          style={
            {
              "--signal-step": index,
              "--node-offset": `${(index % 2 ? 1 : -1) * 0.35}rem`,
            } as CSSProperties
          }
        >
          <span>0{index + 1}</span>
          <strong>{step}</strong>
        </div>
      ))}
    </div>
  );
}
