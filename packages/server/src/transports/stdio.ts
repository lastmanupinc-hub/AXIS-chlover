/**
 * transports/stdio.ts
 * StdioServerTransport — reads line-framed JSON-RPC from stdin, writes responses to stdout.
 * Standard adapter for local IDE integrations and CLI-hosted MCP servers.
 */

import { createInterface } from "node:readline";
import type { McpServer } from "../McpServer.js";
import type { TransportAdapter } from "./types.js";
import type { JsonRpcRequest } from "../protocol.js";

export class StdioServerTransport implements TransportAdapter {
  private readonly server: McpServer;

  constructor(server: McpServer) {
    this.server = server;
  }

  async start(): Promise<void> {
    const rl = createInterface({ input: process.stdin, terminal: false });

    for await (const line of rl) {
      const trimmed = line.trim();
      if (!trimmed) continue;

      let request: unknown;
      try {
        request = JSON.parse(trimmed) as unknown;
      } catch {
        const parseError = JSON.stringify({
          jsonrpc: "2.0",
          id: null,
          error: { code: -32700, message: "Parse error" },
        });
        process.stdout.write(`${parseError}\n`);
        continue;
      }

      const response = await this.server.handleRequest(request as JsonRpcRequest);
      process.stdout.write(`${JSON.stringify(response)}\n`);
    }
  }

  async stop(): Promise<void> {
    // Teardown is handled when stdin closes and the readline iterator completes.
  }
}
