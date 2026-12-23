import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const source = readFileSync(path.join(root, "src/lib/orbit-projects.ts"), "utf8");
const candidates = [...source.matchAll(/id:\s*"([^"]+)"/g)].map((match) => match[1]);

assert.deepEqual(
  candidates,
  ["fcx-mcp", "invoicing", "fleet-tracking", "driver-assignment"],
  "orbit candidates should stay aligned with the planned case-study routes",
);

const available = candidates.filter((id) =>
  existsSync(path.join(root, "src/app/work", id, "page.tsx")),
);

assert.ok(available.includes("invoicing"), "invoicing page should be available");
assert.ok(available.includes("fleet-tracking"), "fleet-tracking page should be available");
assert.equal(
  available.includes("fcx-mcp"),
  existsSync(path.join(root, "src/app/work/fcx-mcp/page.tsx")),
);
assert.equal(
  available.includes("driver-assignment"),
  existsSync(path.join(root, "src/app/work/driver-assignment/page.tsx")),
);

const homepage = readFileSync(path.join(root, "src/app/page.tsx"), "utf8");
const legacyPortfolio = readFileSync(
  path.join(root, "src/components/LegacyPortfolio.tsx"),
  "utf8",
);
assert.match(homepage, /LegacyPortfolio/, "homepage should retain the legacy portfolio option");
assert.match(
  legacyPortfolio,
  /getAvailableOrbitProjects/,
  "legacy portfolio should filter orbit labels at build time",
);

console.log(`orbit projects ready: ${available.join(", ")}`);
