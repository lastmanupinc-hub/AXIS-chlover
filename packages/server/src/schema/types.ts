/**
 * schema/types.ts
 * Validator interface contract for MCP tool/resource/prompt schemas.
 */

export interface SchemaValidator<TInput> {
  parse(input: unknown): TInput;
}

export interface RegisteredSchema {
  name: string;
  kind: "tool" | "resource" | "prompt";
  validator: SchemaValidator<unknown>;
}
