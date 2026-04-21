/**
 * McpServer.test.ts
 * Unit tests for registration paths (tool, resource, prompt) and
 * lifecycle (initialize, shutdown) as required by testing-documentation-polish-artifacts.md.
 */

import { describe, it, expect, beforeEach } from "vitest";
import { McpServer } from "./McpServer.js";
import type { ToolSchema, ResourceReadParams } from "./protocol.js";

const SCHEMA: ToolSchema = {
  type: "object",
  $schema: "https://json-schema.org/draft/2020-12/schema",
  required: ["value"],
  properties: { value: { type: "string" } },
};

describe("McpServer — tool registration", () => {
  let server: McpServer;

  beforeEach(() => {
    server = new McpServer({ name: "test-server", version: "0.0.1" });
  });

  it("lists a registered tool via tools/list", async () => {
    server.tool("echo", "echo back", SCHEMA, async (args) => ({
      content: [{ type: "text", text: String(args["value"] ?? "") }],
    }));

    const res = await server.handleRequest({ jsonrpc: "2.0", id: 1, method: "tools/list" });
    expect("result" in res).toBe(true);
    const result = (res as { result: { tools: Array<{ name: string }> } }).result;
    expect(result.tools).toHaveLength(1);
    expect(result.tools[0]?.name).toBe("echo");
  });

  it("invokes a registered tool via tools/call", async () => {
    server.tool("echo", "echo back", SCHEMA, async (args) => ({
      content: [{ type: "text", text: String(args["value"] ?? "") }],
    }));

    const res = await server.handleRequest({
      jsonrpc: "2.0",
      id: 2,
      method: "tools/call",
      params: { name: "echo", arguments: { value: "hello" } },
    });
    expect("result" in res).toBe(true);
    const result = (res as { result: { content: Array<{ text: string }> } }).result;
    expect(result.content[0]?.text).toBe("hello");
  });

  it("returns -32601 for unknown tool", async () => {
    const res = await server.handleRequest({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "nonexistent" },
    });
    expect("error" in res).toBe(true);
    const err = (res as { error: { code: number } }).error;
    expect(err.code).toBe(-32601);
  });

  it("returns -32602 when tool name is missing", async () => {
    const res = await server.handleRequest({
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: {},
    });
    expect("error" in res).toBe(true);
    const err = (res as { error: { code: number } }).error;
    expect(err.code).toBe(-32602);
  });
});

describe("McpServer — resource registration", () => {
  let server: McpServer;

  beforeEach(() => {
    server = new McpServer({ name: "test-server", version: "0.0.1" });
  });

  it("lists a registered resource via resources/list", async () => {
    server.resource("data", "test data", "test://data", async () => ({
      contents: [{ uri: "test://data", mimeType: "application/json", text: "{}" }],
    }));

    const res = await server.handleRequest({ jsonrpc: "2.0", id: 1, method: "resources/list" });
    expect("result" in res).toBe(true);
    const result = (res as { result: { resources: Array<{ uri: string }> } }).result;
    expect(result.resources[0]?.uri).toBe("test://data");
  });

  it("reads a resource via resources/read", async () => {
    server.resource("data", "test data", "test://data", async (_: ResourceReadParams) => ({
      contents: [{ uri: "test://data", text: "payload" }],
    }));

    const res = await server.handleRequest({
      jsonrpc: "2.0",
      id: 2,
      method: "resources/read",
      params: { uri: "test://data" },
    });
    expect("result" in res).toBe(true);
    const result = (res as { result: { contents: Array<{ text: string }> } }).result;
    expect(result.contents[0]?.text).toBe("payload");
  });

  it("returns -32601 for unknown resource uri", async () => {
    const res = await server.handleRequest({
      jsonrpc: "2.0",
      id: 3,
      method: "resources/read",
      params: { uri: "test://missing" },
    });
    expect("error" in res).toBe(true);
    const err = (res as { error: { code: number } }).error;
    expect(err.code).toBe(-32601);
  });
});

describe("McpServer — prompt registration", () => {
  let server: McpServer;

  beforeEach(() => {
    server = new McpServer({ name: "test-server", version: "0.0.1" });
  });

  it("lists a registered prompt via prompts/list", async () => {
    server.prompt("greet", "greeting", {}, async () => ({
      messages: [{ role: "user", content: { type: "text", text: "hello" } }],
    }));

    const res = await server.handleRequest({ jsonrpc: "2.0", id: 1, method: "prompts/list" });
    expect("result" in res).toBe(true);
    const result = (res as { result: { prompts: Array<{ name: string }> } }).result;
    expect(result.prompts[0]?.name).toBe("greet");
  });

  it("invokes a prompt via prompts/get", async () => {
    server.prompt("greet", "greeting", {}, async () => ({
      messages: [{ role: "assistant", content: { type: "text", text: "hi" } }],
    }));

    const res = await server.handleRequest({
      jsonrpc: "2.0",
      id: 2,
      method: "prompts/get",
      params: { name: "greet" },
    });
    expect("result" in res).toBe(true);
    const result = (res as { result: { messages: Array<{ role: string }> } }).result;
    expect(result.messages[0]?.role).toBe("assistant");
  });

  it("returns -32601 for unknown prompt", async () => {
    const res = await server.handleRequest({
      jsonrpc: "2.0",
      id: 3,
      method: "prompts/get",
      params: { name: "nonexistent" },
    });
    expect("error" in res).toBe(true);
    const err = (res as { error: { code: number } }).error;
    expect(err.code).toBe(-32601);
  });
});

describe("McpServer — lifecycle", () => {
  it("initialize returns server info and capabilities", async () => {
    const server = new McpServer({ name: "axis-chlover", version: "0.1.0" });
    server.tool("t1", "tool 1", SCHEMA, async () => ({ content: [] }));

    const res = await server.handleRequest({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: { protocolVersion: "2024-11-05", capabilities: {} },
    });
    expect("result" in res).toBe(true);
    const result = (res as { result: { serverInfo: { name: string }; capabilities: { tools: unknown } } }).result;
    expect(result.serverInfo.name).toBe("axis-chlover");
    expect(result.capabilities.tools).toBe(true);
  });

  it("shutdown clears all registries", async () => {
    const server = new McpServer({ name: "test", version: "0.0.1" });
    server.tool("t", "tool", SCHEMA, async () => ({ content: [] }));
    server.shutdown();

    const res = await server.handleRequest({ jsonrpc: "2.0", id: 1, method: "tools/list" });
    expect("result" in res).toBe(true);
    const result = (res as { result: { tools: unknown[] } }).result;
    expect(result.tools).toHaveLength(0);
  });

  it("returns -32601 for unknown method", async () => {
    const server = new McpServer({ name: "test", version: "0.0.1" });
    const res = await server.handleRequest({ jsonrpc: "2.0", id: 1, method: "unknown/method" });
    expect("error" in res).toBe(true);
    const err = (res as { error: { code: number } }).error;
    expect(err.code).toBe(-32601);
  });

  it("returns -32603 when handler throws", async () => {
    const server = new McpServer({ name: "test", version: "0.0.1" });
    server.tool("boom", "throws", SCHEMA, async () => {
      throw new Error("handler explosion");
    });

    const res = await server.handleRequest({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "boom" },
    });
    expect("error" in res).toBe(true);
    const err = (res as { error: { code: number; message: string } }).error;
    expect(err.code).toBe(-32603);
    expect(err.message).toContain("handler explosion");
  });
});
