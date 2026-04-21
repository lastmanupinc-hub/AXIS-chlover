/**
 * index.ts
 * Public API surface for @axis-chlover/server.
 */

export { McpServer } from "./McpServer.js";
export type { ServerConfig, ToolHandler, ResourceHandler, PromptHandler } from "./McpServer.js";

export { StdioServerTransport } from "./transports/stdio.js";
export type { TransportAdapter } from "./transports/types.js";

export type { SchemaValidator, RegisteredSchema } from "./schema/types.js";

export type {
  JsonRpcVersion,
  JsonRpcId,
  JsonRpcRequest,
  JsonRpcResponse,
  JsonRpcSuccess,
  JsonRpcErrorObject,
  JsonRpcErrorResponse,
  CapabilityAdvertisement,
  InitializeParams,
  InitializeResult,
  ToolSchema,
  ToolDefinition,
  ToolCallParams,
  ToolContentBlock,
  ToolCallResult,
  ToolsListResult,
  ResourceDefinition,
  ResourceReadParams,
  ResourceContent,
  ResourceReadResult,
  ResourcesListResult,
  PromptDefinition,
  PromptGetParams,
  PromptMessage,
  PromptGetResult,
} from "./protocol.js";
