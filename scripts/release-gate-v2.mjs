#!/usr/bin/env node
// release-gate-v2.mjs — verify server package dist exists
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const serverDist = resolve("packages/server/dist/index.js");

if (!existsSync(serverDist)) {
  console.error(`[release:gate:v2] FAIL — ${serverDist} not found. Run 'npm run build' first.`);
  process.exitCode = 1;
} else {
  console.log("[release:gate:v2] PASS — packages/server/dist/index.js present");
}
