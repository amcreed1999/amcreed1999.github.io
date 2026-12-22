"use client";

import { type MutableRefObject } from "react";
import type { OrbitProject } from "@/lib/orbit-projects";

interface OrbitLabelsProps {
  projects: OrbitProject[];
  labelRefs: MutableRefObject<Record<string, HTMLAnchorElement | null>>;
}

export default function OrbitLabels({ projects, labelRefs }: OrbitLabelsProps) {
  if (projects.length === 0) return null;

  return (
    <nav className="orbit-labels" aria-label="Featured project case studies">
      {projects.map((project) => (
        <a
          key={project.id}
          ref={(node) => {
            labelRefs.current[project.id] = node;
          }}
          className="orbit-label"
          href={project.href}
          data-analytics-event="orbit_project_click"
          data-analytics-label={project.label}
        >
          <span className="orbit-label-dot" aria-hidden="true" />
          <span className="orbit-label-text">{project.label}</span>
        </a>
      ))}
    </nav>
  );
}
