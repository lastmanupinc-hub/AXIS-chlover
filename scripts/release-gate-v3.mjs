#!/usr/bin/env node
// release-gate-v3.mjs — verify type declarations exported
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const typeDefs = resolve("packages/server/dist/index.d.ts");

if (!existsSync(typeDefs)) {
  console.error(`[release:gate:v3] FAIL — ${typeDefs} not found. Type declarations missing.`);
  process.exitCode = 1;
} else {
  console.log("[release:gate:v3] PASS — packages/server/dist/index.d.ts present");
}
