/**
 * transports/types.ts
 * TransportAdapter interface — each transport implements start/stop lifecycle hooks
 * and delegates JSON-RPC handling to McpServer.
 */

export interface TransportAdapter {
  start(): Promise<void>;
  stop(): Promise<void>;
}
