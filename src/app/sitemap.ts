import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const base = "https://amcreed1999.github.io";

const routes = [
  "/",
  "/adam-os/",
  "/work/fcx-mcp/",
  "/work/driver-assignment/",
  "/work/reliability/",
  "/work/invoicing/",
  "/work/fleet-tracking/",
  "/work/costing/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${base}${path === "/" ? "/" : path}`,
    lastModified: new Date("2026-12-22"),
  }));
}
