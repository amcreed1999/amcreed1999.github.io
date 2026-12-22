import { existsSync } from "node:fs";
import path from "node:path";

export type OrbitProject = {
  id: string;
  label: string;
  href: string;
};

/**
 * Orbit labels for the hero planet. Each entry is shown only when its
 * case-study page exists under src/app/work/<id>/page.tsx, so labels appear
 * automatically once those routes land — without editing this list again.
 */
export const ORBIT_PROJECT_CANDIDATES: readonly OrbitProject[] = [
  { id: "fcx-mcp", label: "FCX MCP", href: "/work/fcx-mcp/" },
  { id: "invoicing", label: "Invoicing", href: "/work/invoicing/" },
  { id: "fleet-tracking", label: "Fleet tracking", href: "/work/fleet-tracking/" },
  { id: "driver-assignment", label: "Driver assignment", href: "/work/driver-assignment/" },
] as const;

export function workPageExists(projectId: string, cwd = process.cwd()): boolean {
  return existsSync(path.join(cwd, "src/app/work", projectId, "page.tsx"));
}

export function getAvailableOrbitProjects(cwd = process.cwd()): OrbitProject[] {
  return ORBIT_PROJECT_CANDIDATES.filter((project) => workPageExists(project.id, cwd));
}
