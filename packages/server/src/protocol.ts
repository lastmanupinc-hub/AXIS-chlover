/**
 * protocol.ts
 * Core JSON-RPC and MCP protocol types for the AXIS Chlover server package.
 * Authoritative contract: spec.types.ts at workspace root.
 */

export type JsonRpcVersion = "2.0";
export type JsonRpcId = string | number | null;

export interface JsonRpcRequest<TParams = Record<string, unknown>> {
  jsonrpc: JsonRpcVersion;
  id: JsonRpcId;
  method: string;
  params?: TParams;
}

export interface JsonRpcSuccess<TResult = unknown> {
  jsonrpc: JsonRpcVersion;
  id: JsonRpcId;
  result: TResult;
}

export interface JsonRpcErrorObject {
  code: number;
  message: string;
  data?: unknown;
}

export interface JsonRpcErrorResponse {
  jsonrpc: JsonRpcVersion;
  id: JsonRpcId;
  error: JsonRpcErrorObject;
}

export type JsonRpcResponse<TResult = unknown> =
  | JsonRpcSuccess<TResult>
  | JsonRpcErrorResponse;

export interface CapabilityAdvertisement {
  tools?: boolean | Record<string, unknown>;
  resources?: boolean | Record<string, unknown>;
  prompts?: boolean | Record<string, unknown>;
  experimental?: Record<string, unknown>;
}

export interface InitializeParams {
  protocolVersion: string;
  capabilities: CapabilityAdvertisement;
}

export interface InitializeResult {
  protocolVersion: string;
  capabilities: CapabilityAdvertisement;
  serverInfo: { name: string; version: string };
}

/**
 * JSON Schema subset used for tool input schemas.
 * Compatible with Standard Schema v1 and Zod output schemas.
 */
export interface ToolSchema {
  type: string;
  $schema: string;
  required?: string[];
  properties?: Record<string, unknown>;
  additionalProperties?: boolean;
}

export interface ToolDefinition {
  name: string;
  description?: string;
  inputSchema: ToolSchema;
}

export interface ToolCallParams {
  name: string;
  arguments?: Record<string, unknown>;
}

export interface ToolContentBlock {
  type: string;
  text?: string;
  data?: unknown;
  mimeType?: string;
}

export interface ToolCallResult {
  content: ToolContentBlock[];
  isError?: boolean;
}

export interface ToolsListResult {
  tools: ToolDefinition[];
}

export interface ResourceDefinition {
  uri: string;
  name: string;
  description?: string;
  mimeType?: string;
}

export interface ResourceReadParams {
  uri: string;
}

export interface ResourceContent {
  uri: string;
  mimeType?: string;
  text?: string;
}

export interface ResourceReadResult {
  contents: ResourceContent[];
}

export interface ResourcesListResult {
  resources: ResourceDefinition[];
}

export interface PromptDefinition {
  name: string;
  description?: string;
}

export interface PromptGetParams {
  name: string;
  arguments?: Record<string, unknown>;
}

export interface PromptMessage {
  role: "system" | "user" | "assistant";
  content: ToolContentBlock;
}

export interface PromptGetResult {
  messages: PromptMessage[];
}
