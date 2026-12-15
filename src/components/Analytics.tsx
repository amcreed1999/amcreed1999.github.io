"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import { initializeAnalytics, trackEvent } from "@/lib/analytics";

const sectionNames: Record<string, string> = {
  top: "hero",
  impact: "impact",
  work: "selected_work",
  journey: "career_journey",
  contact: "contact",
};

function cleanLabel(value: string | null | undefined) {
  return value?.replace(/\s+/g, " ").trim().slice(0, 100) || "unknown";
}

function observeCaseStudies() {
  const pendingViews = new Map<Element, number>();
  const headings = document.querySelectorAll<HTMLElement>("[data-analytics-case-study]");
  const viewedStudies = new Set<string>();

  function cancelPendingView(heading: Element) {
    window.clearTimeout(pendingViews.get(heading));
    pendingViews.delete(heading);
  }

  const observer = new IntersectionObserver((entries) => {
    for (const { target, intersectionRatio } of entries) {
      const heading = target as HTMLElement;
      const caseStudyId = heading.dataset.analyticsCaseStudy;
      if (!caseStudyId || viewedStudies.has(caseStudyId)) continue;

      if (intersectionRatio < 0.5 || document.hidden) {
        cancelPendingView(heading);
      } else if (!pendingViews.has(heading)) {
        pendingViews.set(heading, window.setTimeout(() => {
          pendingViews.delete(heading);
          if (document.hidden) return;

          viewedStudies.add(caseStudyId);
          observer.unobserve(heading);
          trackEvent("case_study_view", {
            case_study_id: caseStudyId,
            item_name: cleanLabel(heading.textContent),
          });
        }, 2000));
      }
    }
  }, { threshold: 0.5 });

  function updateVisibility() {
    observer.disconnect();
    pendingViews.forEach((_, heading) => cancelPendingView(heading));
    if (document.hidden) return;

    headings.forEach((heading) => {
      const caseStudyId = heading.dataset.analyticsCaseStudy;
      if (caseStudyId && !viewedStudies.has(caseStudyId)) observer.observe(heading);
    });
  }

  document.addEventListener("visibilitychange", updateVisibility);
  updateVisibility();

  return () => {
    document.removeEventListener("visibilitychange", updateVisibility);
    observer.disconnect();
    pendingViews.forEach((_, heading) => cancelPendingView(heading));
  };
}

export default function Analytics() {
  const pathname = usePathname();
  useReportWebVitals((metric) => {
    trackEvent("web_vital", {
      metric_name: metric.name,
      metric_value: Math.round(
        metric.name === "CLS" ? metric.value * 1000 : metric.value,
      ),
      metric_rating: metric.rating,
      non_interaction: true,
    });
  });

  useEffect(() => {
    initializeAnalytics();
    const stopObservingCaseStudies = observeCaseStudies();

    const viewedSections = new Set<string>();
    const scrollMilestones = new Set<number>();
    let engagedReaderSent = false;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const section = entry.target as HTMLElement;
          const sectionName = sectionNames[section.id] ?? section.id;
          if (!sectionName || viewedSections.has(sectionName)) continue;

          viewedSections.add(sectionName);
          trackEvent("section_view", {
            section_name: sectionName,
            section_order: Object.keys(sectionNames).indexOf(section.id) + 1,
          });
        }
      },
      // Several scroll-driven sections are much taller than the viewport, so a
      // percentage threshold can never be reached. Count a view when a section
      // enters the central 60% of the viewport instead.
      { threshold: 0, rootMargin: "-20% 0px -20% 0px" },
    );

    Object.keys(sectionNames).forEach((id) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const percent = Math.round((window.scrollY / scrollable) * 100);

      for (const milestone of [25, 50, 75, 90]) {
        if (percent >= milestone && !scrollMilestones.has(milestone)) {
          scrollMilestones.add(milestone);
          trackEvent("scroll_depth", {
            percent_scrolled: milestone,
            non_interaction: true,
          });
        }
      }
    };

    const onClick = (event: MouseEvent) => {
      const interactive = event.target instanceof Element
        ? event.target.closest<HTMLElement>("a, button")
        : null;
      if (!interactive) return;

      const section = interactive.closest("section[id], footer[id]");
      const sourceSection = interactive.closest("nav")
        ? "navigation"
        : section && Object.hasOwn(sectionNames, section.id)
          ? sectionNames[section.id]
          : undefined;

      const explicitEvent = interactive.dataset.analyticsEvent;
      const explicitLabel = interactive.dataset.analyticsLabel;
      if (explicitEvent) {
        trackEvent(explicitEvent, {
          item_name: cleanLabel(explicitLabel ?? interactive.textContent),
          link_url: interactive instanceof HTMLAnchorElement ? interactive.href : undefined,
          source_section: sourceSection,
          case_study_id: interactive.dataset.analyticsCaseStudyId,
        });
        return;
      }

      if (interactive.matches('[aria-label^="Read case study"]')) {
        trackEvent("case_study_open", {
          case_study: cleanLabel(interactive.getAttribute("aria-label")?.replace("Read case study:", "")),
          interaction_source: "diagram",
        });
        return;
      }

      if (interactive.classList.contains("case-link")) {
        const title = interactive.closest("article")?.querySelector("h3")?.textContent;
        trackEvent("case_study_open", {
          case_study: cleanLabel(title),
          interaction_source: "text_link",
        });
        return;
      }

      if (!(interactive instanceof HTMLAnchorElement)) return;
      const href = interactive.getAttribute("href") ?? "";

      if (href.startsWith("#")) {
        trackEvent("navigation_click", {
          destination: href.slice(1) || "top",
          link_text: cleanLabel(interactive.textContent),
          source_section: sourceSection,
        });
      }
    };

    const engagementTimer = window.setTimeout(() => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 100;
      if (percent >= 25 && !engagedReaderSent) {
        engagedReaderSent = true;
        trackEvent("engaged_reader", {
          engaged_time_seconds: 30,
          scroll_depth_at_event: Math.round(percent),
          non_interaction: true,
        });
      }
    }, 30_000);

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    onScroll();

    return () => {
      stopObservingCaseStudies();
      sectionObserver.disconnect();
      window.clearTimeout(engagementTimer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, [pathname]);

  return null;
}
