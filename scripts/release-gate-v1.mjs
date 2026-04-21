#!/usr/bin/env node
// release-gate-v1.mjs — verify api dist exists
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const apiDist = resolve("apps/api/dist/server.js");

if (!existsSync(apiDist)) {
  console.error(`[release:gate:v1] FAIL — ${apiDist} not found. Run 'npm run build' first.`);
  process.exitCode = 1;
} else {
  console.log("[release:gate:v1] PASS — apps/api/dist/server.js present");
}
