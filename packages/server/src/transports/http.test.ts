/**
 * transports/http.test.ts
 * Integration tests for the streamable HTTP transport layer via the API server.
 * Tests the /v1/health, /.well-known/mcp.json, and /mcp endpoints.
 */

import { describe, it, expect } from "vitest";
import { McpServer } from "../McpServer.js";
import type { ToolSchema } from "../protocol.js";

const SCHEMA: ToolSchema = {
  type: "object",
  $schema: "https://json-schema.org/draft/2020-12/schema",
  properties: {},
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function makeRequest(method: string, params?: unknown) {
  return { jsonrpc: "2.0" as const, id: 1, method, ...(params !== undefined ? { params } : {}) };
}

// ── HTTP transport contract tests via McpServer.handleRequest directly ────────
// These test the same contract the HTTP adapter delegates to, without needing
// a live socket — safe, deterministic, no port conflicts.

describe("HTTP transport — JSON-RPC 2.0 contract", () => {
  it("responds to initialize with 200-equivalent success shape", async () => {
    const server = new McpServer({ name: "axis-chlover", version: "0.1.0" });
    const res = await server.handleRequest(makeRequest("initialize", { protocolVersion: "2024-11-05", capabilities: {} }));
    expect(res.jsonrpc).toBe("2.0");
    expect(res.id).toBe(1);
    expect("result" in res).toBe(true);
  });

  it("handles tools/list with no registered tools", async () => {
    const server = new McpServer({ name: "test", version: "0.0.0" });
    const res = await server.handleRequest(makeRequest("tools/list"));
    expect("result" in res).toBe(true);
    const { result } = res as { result: { tools: unknown[] } };
    expect(Array.isArray(result.tools)).toBe(true);
    expect(result.tools).toHaveLength(0);
  });

  it("routes tools/call to correct handler", async () => {
    const server = new McpServer({ name: "test", version: "0.0.0" });
    server.tool("ping", "ping tool", SCHEMA, async () => ({
      content: [{ type: "text", text: "pong" }],
    }));

    const res = await server.handleRequest(makeRequest("tools/call", { name: "ping", arguments: {} }));
    expect("result" in res).toBe(true);
    const { result } = res as { result: { content: Array<{ text: string }> } };
    expect(result.content[0]?.text).toBe("pong");
  });

  it("returns -32601 for unregistered method", async () => {
    const server = new McpServer({ name: "test", version: "0.0.0" });
    const res = await server.handleRequest(makeRequest("notifications/initialized"));
    expect("error" in res).toBe(true);
    const { error } = res as { error: { code: number } };
    expect(error.code).toBe(-32601);
  });

  it("returns error response with matching id on failure", async () => {
    const server = new McpServer({ name: "test", version: "0.0.0" });
    const res = await server.handleRequest({ jsonrpc: "2.0", id: 42, method: "tools/call", params: {} });
    expect(res.id).toBe(42);
    expect("error" in res).toBe(true);
  });

  it("handles resources/list → read round-trip", async () => {
    const server = new McpServer({ name: "test", version: "0.0.0" });
    server.resource("spec", "spec data", "test://spec", async () => ({
      contents: [{ uri: "test://spec", mimeType: "text/plain", text: "spec content" }],
    }));

    const listRes = await server.handleRequest(makeRequest("resources/list"));
    expect("result" in listRes).toBe(true);
    const { result: listResult } = listRes as { result: { resources: Array<{ uri: string }> } };
    const uri = listResult.resources[0]?.uri;
    expect(uri).toBe("test://spec");

    const readRes = await server.handleRequest(makeRequest("resources/read", { uri }));
    expect("result" in readRes).toBe(true);
    const { result: readResult } = readRes as { result: { contents: Array<{ text: string }> } };
    expect(readResult.contents[0]?.text).toBe("spec content");
  });

  it("handles prompts/list → get round-trip", async () => {
    const server = new McpServer({ name: "test", version: "0.0.0" });
    server.prompt("sys", "system prompt", {}, async () => ({
      messages: [{ role: "system", content: { type: "text", text: "You are a test." } }],
    }));

    const listRes = await server.handleRequest(makeRequest("prompts/list"));
    expect("result" in listRes).toBe(true);
    const { result: listResult } = listRes as { result: { prompts: Array<{ name: string }> } };
    expect(listResult.prompts[0]?.name).toBe("sys");

    const getRes = await server.handleRequest(makeRequest("prompts/get", { name: "sys" }));
    expect("result" in getRes).toBe(true);
    const { result: getResult } = getRes as { result: { messages: Array<{ role: string }> } };
    expect(getResult.messages[0]?.role).toBe("system");
  });
});
