/**
 * McpServer.ts
 * Core MCP server: tool/resource/prompt registration, JSON-RPC dispatch,
 * capability negotiation, and lifecycle management.
 */

import type {
  JsonRpcRequest,
  JsonRpcResponse,
  JsonRpcId,
  CapabilityAdvertisement,
  InitializeParams,
  InitializeResult,
  ToolDefinition,
  ToolCallParams,
  ToolCallResult,
  ToolSchema,
  ResourceDefinition,
  ResourceReadParams,
  ResourceReadResult,
  ResourcesListResult,
  PromptDefinition,
  PromptGetParams,
  PromptGetResult,
  ToolsListResult,
} from "./protocol.js";

export type ToolHandler = (args: Record<string, unknown>) => Promise<ToolCallResult>;
export type ResourceHandler = (params: ResourceReadParams) => Promise<ResourceReadResult>;
export type PromptHandler = (args: Record<string, unknown>) => Promise<PromptGetResult>;

interface RegisteredTool {
  name: string;
  description: string;
  schema: ToolSchema;
  handler: ToolHandler;
}

interface RegisteredResource {
  name: string;
  description: string;
  uriTemplate: string;
  handler: ResourceHandler;
}

interface RegisteredPrompt {
  name: string;
  description: string;
  schema: Record<string, unknown>;
  handler: PromptHandler;
}

export interface ServerConfig {
  name: string;
  version: string;
}

export class McpServer {
  private readonly config: ServerConfig;
  private readonly toolRegistry = new Map<string, RegisteredTool>();
  private readonly resourceRegistry = new Map<string, RegisteredResource>();
  private readonly promptRegistry = new Map<string, RegisteredPrompt>();

  constructor(config: ServerConfig) {
    this.config = config;
  }

  initialize(params: InitializeParams): InitializeResult {
    const caps: CapabilityAdvertisement = {};
    if (this.toolRegistry.size > 0) caps.tools = true;
    if (this.resourceRegistry.size > 0) caps.resources = true;
    if (this.promptRegistry.size > 0) caps.prompts = true;
    return {
      protocolVersion: params.protocolVersion,
      capabilities: caps,
      serverInfo: { name: this.config.name, version: this.config.version },
    };
  }

  tool(
    name: string,
    description: string,
    schema: ToolSchema,
    handler: ToolHandler,
  ): void {
    this.toolRegistry.set(name, { name, description, schema, handler });
  }

  resource(
    name: string,
    description: string,
    uriTemplate: string,
    handler: ResourceHandler,
  ): void {
    this.resourceRegistry.set(name, { name, description, uriTemplate, handler });
  }

  prompt(
    name: string,
    description: string,
    schema: Record<string, unknown>,
    handler: PromptHandler,
  ): void {
    this.promptRegistry.set(name, { name, description, schema, handler });
  }

  shutdown(): void {
    this.toolRegistry.clear();
    this.resourceRegistry.clear();
    this.promptRegistry.clear();
  }

  async handleRequest(request: JsonRpcRequest): Promise<JsonRpcResponse> {
    const { id, method } = request;

    try {
      switch (method) {
        case "initialize": {
          const params = (request.params as InitializeParams | undefined) ?? {
            protocolVersion: "2024-11-05",
            capabilities: {},
          };
          const result = this.initialize(params);
          return { jsonrpc: "2.0", id, result };
        }

        case "tools/list": {
          const tools: ToolDefinition[] = [];
          for (const t of this.toolRegistry.values()) {
            const def: ToolDefinition = {
              name: t.name,
              description: t.description,
              inputSchema: t.schema,
            };
            tools.push(def);
          }
          const result: ToolsListResult = { tools };
          return { jsonrpc: "2.0", id, result };
        }

        case "tools/call": {
          const callParams = request.params as ToolCallParams | undefined;
          if (!callParams?.name) {
            return errorResponse(id, -32602, "Invalid params: missing tool name");
          }
          const reg = this.toolRegistry.get(callParams.name);
          if (!reg) {
            return errorResponse(id, -32601, `Tool not found: ${callParams.name}`);
          }
          const args = callParams.arguments ?? {};
          const result = await reg.handler(args);
          return { jsonrpc: "2.0", id, result };
        }

        case "resources/list": {
          const resources: ResourceDefinition[] = [];
          for (const r of this.resourceRegistry.values()) {
            const def: ResourceDefinition = {
              uri: r.uriTemplate,
              name: r.name,
              description: r.description,
            };
            resources.push(def);
          }
          const result: ResourcesListResult = { resources };
          return { jsonrpc: "2.0", id, result };
        }

        case "resources/read": {
          const readParams = request.params as ResourceReadParams | undefined;
          if (!readParams?.uri) {
            return errorResponse(id, -32602, "Invalid params: missing uri");
          }
          const handler = this.findResourceHandler(readParams.uri);
          if (!handler) {
            return errorResponse(id, -32601, `Resource not found: ${readParams.uri}`);
          }
          const result = await handler({ uri: readParams.uri });
          return { jsonrpc: "2.0", id, result };
        }

        case "prompts/list": {
          const prompts: PromptDefinition[] = [];
          for (const p of this.promptRegistry.values()) {
            const def: PromptDefinition = {
              name: p.name,
              description: p.description,
            };
            prompts.push(def);
          }
          return { jsonrpc: "2.0", id, result: { prompts } };
        }

        case "prompts/get": {
          const getParams = request.params as PromptGetParams | undefined;
          if (!getParams?.name) {
            return errorResponse(id, -32602, "Invalid params: missing prompt name");
          }
          const reg = this.promptRegistry.get(getParams.name);
          if (!reg) {
            return errorResponse(id, -32601, `Prompt not found: ${getParams.name}`);
          }
          const args = getParams.arguments ?? {};
          const result = await reg.handler(args);
          return { jsonrpc: "2.0", id, result };
        }

        default:
          return errorResponse(id, -32601, `Method not found: ${method}`);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      return errorResponse(id, -32603, `Internal error: ${message}`);
    }
  }

  private findResourceHandler(uri: string): ResourceHandler | undefined {
    for (const reg of this.resourceRegistry.values()) {
      if (reg.uriTemplate === uri) return reg.handler;
    }
    return undefined;
  }
}

function errorResponse(id: JsonRpcId, code: number, message: string): JsonRpcResponse {
  return { jsonrpc: "2.0", id, error: { code, message } };
}
