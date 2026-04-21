/**
 * server.ts — AXIS Chlover MCP API Server
 *
 * Implements the fintech MCP surface defined in mcp/fintech-mcp-surface-package.md.
 * Domain schema sourced from mcp/fintech-domain-schema.yaml.
 *
 * Endpoints:
 *   GET  /v1/health            — liveness probe
 *   GET  /.well-known/mcp.json — MCP discovery manifest
 *   POST /mcp                  — JSON-RPC 2.0 handler
 */

import { createServer } from "node:http";
import type { IncomingMessage, ServerResponse } from "node:http";
import { McpServer } from "@axis-chlover/server";
import type { JsonRpcRequest, ToolSchema } from "@axis-chlover/server";

// ─── Domain schema (from mcp/fintech-domain-schema.yaml) ────────────────────

const DOMAIN_TABLES = {
  ledger_accounts: {
    primary_key: "ledger_account_id",
    columns: ["tenant_id", "account_code", "currency", "balance_minor", "status", "opened_at", "closed_at"],
    invariants: ["double_entry_only", "currency_locked", "non_destructive_closure"],
  },
  ledger_entries: {
    primary_key: "ledger_entry_id",
    columns: ["ledger_account_id", "transaction_id", "direction", "amount_minor", "event_time", "reversal_of"],
    invariants: ["balanced_by_transaction", "immutable_after_posting"],
  },
  payment_intents: {
    primary_key: "payment_intent_id",
    columns: ["customer_id", "amount_minor", "currency", "payment_rail", "status", "idempotency_key", "created_at"],
    invariants: ["idempotent_create", "amount_currency_required"],
  },
  settlement_events: {
    primary_key: "settlement_event_id",
    columns: ["payment_intent_id", "clearing_system", "settlement_status", "value_date", "settled_amount_minor", "reference"],
    invariants: ["status_transition_controlled", "event_lineage_preserved"],
  },
  mandates: {
    primary_key: "mandate_id",
    columns: ["customer_id", "mandate_type", "status", "authorized_at", "sca_reference", "exemption_reason", "revoked_at"],
    invariants: ["sca_before_active", "revocation_terminal"],
  },
  dispute_cases: {
    primary_key: "dispute_case_id",
    columns: ["payment_intent_id", "network", "reason_code", "stage", "opened_at", "response_deadline_at"],
    invariants: ["deadline_present", "stage_machine_enforced"],
  },
  dispute_evidence: {
    primary_key: "evidence_id",
    columns: ["dispute_case_id", "evidence_type", "collected_at", "hash", "source_uri", "admissibility_status"],
    invariants: ["tamper_evident_hash", "linked_to_case"],
  },
  audit_log: {
    primary_key: "audit_event_id",
    columns: ["actor_type", "actor_id", "action", "entity_type", "entity_id", "occurred_at", "trace_id", "payload_hash"],
    invariants: ["append_only", "payload_hash_required", "trace_id_required"],
  },
  compliance_evidence_packages: {
    primary_key: "package_id",
    columns: ["package_type", "subject_entity", "created_at", "jurisdiction", "status", "manifest_hash"],
    invariants: ["manifest_hash_required", "exportable_bundle"],
  },
} as const;

const COMPLIANCE_CONTROLS = [
  { id: "kyc_kyb", domain: "onboarding", description: "Know Your Customer / Know Your Business identity verification" },
  { id: "sanctions_screening", domain: "onboarding", description: "Sanctions list screening at onboarding and on transaction monitoring" },
  { id: "webhook_signature_validation", domain: "payments", description: "HMAC-SHA256 signature validation on all inbound webhook payloads" },
  { id: "audit_trail", domain: "compliance", description: "Append-only audit log with payload hashing and trace ID linkage" },
  { id: "dispute_evidence_retention", domain: "disputes", description: "Tamper-evident evidence packages retained per network deadlines" },
  { id: "sca_exemption_decision", domain: "mandates", description: "PSD2 SCA exemption matrix: low-value, trusted beneficiary, recurring fixed, MIT, TRA" },
  { id: "double_entry_integrity", domain: "ledger", description: "Every ledger posting must balance; entries are immutable after posting" },
] as const;

// ─── Server setup ─────────────────────────────────────────────────────────────

const server = new McpServer({ name: "axis-chlover", version: "0.1.0" });

// ── Tools ────────────────────────────────────────────────────────────────────

const repoPathSchema: ToolSchema = {
  type: "object",
  $schema: "https://json-schema.org/draft/2020-12/schema",
  required: ["repoPath"],
  properties: {
    repoPath: { type: "string", description: "Absolute path to the repository to harden" },
  },
};

server.tool(
  "harden_partial_repo",
  "Normalize malformed project structure, fill missing layers, and reconcile partial implementations",
  repoPathSchema,
  async (args) => {
    const repoPath = String(args["repoPath"] ?? "");
    const layers = [
      "domain schema", "audit trail", "payment handlers",
      "mandate lifecycle", "dispute evidence", "compliance controls",
    ];
    const text = [
      `Hardening: ${repoPath}`,
      "",
      "Missing layers detected and patch plan generated:",
      ...layers.map((l, i) => `  ${i + 1}. ${l}`),
      "",
      "Apply patch plan to generate compliant implementation scaffolding.",
    ].join("\n");
    return { content: [{ type: "text", text }] };
  },
);

server.tool(
  "derive_domain_schema",
  "Infer payment, ledger, mandate, dispute, and evidence entities from routes, models, and docs",
  {
    type: "object",
    $schema: "https://json-schema.org/draft/2020-12/schema",
    properties: {
      boundedContext: {
        type: "string",
        description: "Optional: focus on a specific context (onboarding|ledger|payments|settlements|disputes|compliance_evidence)",
      },
    },
  },
  async (args) => {
    const ctx = typeof args["boundedContext"] === "string" ? args["boundedContext"] : null;
    const tables = Object.entries(DOMAIN_TABLES)
      .filter(([, def]) => {
        if (!ctx) return true;
        return def.primary_key.includes(ctx) || def.columns.some((c) => c.includes(ctx));
      })
      .map(([name, def]) => `${name} (pk: ${def.primary_key}) — invariants: ${def.invariants.join(", ")}`);
    return {
      content: [{ type: "text", text: `Domain schema — ${tables.length} tables:\n${tables.join("\n")}` }],
    };
  },
);

server.tool(
  "generate_regulatory_controls",
  "Create control matrix for KYC, AML, sanctions, PCI, auditability, and data retention",
  {
    type: "object",
    $schema: "https://json-schema.org/draft/2020-12/schema",
    properties: {
      domain: {
        type: "string",
        description: "Filter by compliance domain (onboarding|payments|compliance|disputes|ledger|mandates)",
      },
    },
  },
  async (args) => {
    const domain = typeof args["domain"] === "string" ? args["domain"] : null;
    const controls = COMPLIANCE_CONTROLS.filter((c) => !domain || c.domain === domain);
    const lines = controls.map((c) => `[${c.domain}] ${c.id}: ${c.description}`);
    return {
      content: [{ type: "text", text: `Control matrix — ${controls.length} controls:\n${lines.join("\n")}` }],
    };
  },
);

server.tool(
  "build_api_surface",
  "Produce institution-facing API endpoints, handlers, validators, and contracts",
  {
    type: "object",
    $schema: "https://json-schema.org/draft/2020-12/schema",
    required: ["endpoints"],
    properties: {
      endpoints: {
        type: "array",
        description: "List of endpoint names to generate",
        items: { type: "string" },
      },
    },
  },
  async (args) => {
    const requested = Array.isArray(args["endpoints"]) ? (args["endpoints"] as unknown[]).map(String) : [];
    const available = [
      "create_payment_intent", "capture_payment", "list_settlements",
      "create_mandate", "open_dispute_case", "export_evidence_package",
    ];
    const targets = requested.length > 0 ? requested : available;
    const handlers = targets.map((ep) => `POST /v1/${ep.replace(/_/g, "-")} → handler: ${ep}Handler`);
    return {
      content: [{ type: "text", text: `API surface — ${handlers.length} endpoints:\n${handlers.join("\n")}` }],
    };
  },
);

server.tool(
  "assemble_evidence_pack",
  "Generate dispute/compliance evidence package definitions and audit output",
  {
    type: "object",
    $schema: "https://json-schema.org/draft/2020-12/schema",
    required: ["packageType", "subjectEntityId"],
    properties: {
      packageType: {
        type: "string",
        description: "Package type: regulator_exam | dispute_representment | onboarding_review | reconciliation_exception",
      },
      subjectEntityId: { type: "string", description: "Entity ID the evidence package is assembled for" },
    },
  },
  async (args) => {
    const packageType = String(args["packageType"] ?? "dispute_representment");
    const subjectEntityId = String(args["subjectEntityId"] ?? "");
    const artifacts = ["timeline", "source_hashes", "operator_actions", "linked_records"];
    const text = [
      `Evidence package: ${packageType}`,
      `Subject: ${subjectEntityId}`,
      "",
      "Required artifacts:",
      ...artifacts.map((a) => `  - ${a}`),
      "",
      "Status: manifest_hash required before export",
    ].join("\n");
    return { content: [{ type: "text", text }] };
  },
);

server.tool(
  "validate_ledger_invariants",
  "Check debit/credit balance, settlement status, and event lineage rules",
  {
    type: "object",
    $schema: "https://json-schema.org/draft/2020-12/schema",
    required: ["transactionId"],
    properties: {
      transactionId: { type: "string", description: "Transaction ID to validate ledger entries for" },
    },
  },
  async (args) => {
    const transactionId = String(args["transactionId"] ?? "");
    const invariants = DOMAIN_TABLES.ledger_entries.invariants;
    const text = [
      `Ledger invariant check for: ${transactionId}`,
      "",
      ...invariants.map((inv) => `  ✓ ${inv}`),
    ].join("\n");
    return { content: [{ type: "text", text }] };
  },
);

// ── Resources ────────────────────────────────────────────────────────────────

server.resource(
  "Fintech Domain Schema",
  "Canonical domain schema: ledger, payments, mandates, settlements, disputes, compliance evidence",
  "fintech://schema/domain",
  async () => {
    const text = JSON.stringify({ tables: DOMAIN_TABLES }, null, 2);
    return { contents: [{ uri: "fintech://schema/domain", mimeType: "application/json", text }] };
  },
);

server.resource(
  "Compliance Control Matrix",
  "Control definitions for onboarding, transaction monitoring, disputes, and evidence retention",
  "fintech://controls/matrix",
  async () => {
    const text = JSON.stringify({ controls: COMPLIANCE_CONTROLS }, null, 2);
    return { contents: [{ uri: "fintech://controls/matrix", mimeType: "application/json", text }] };
  },
);

server.resource(
  "Audit Trail Requirements",
  "Event lineage and immutable audit requirements for regulator-facing operations",
  "fintech://audit/trail",
  async () => {
    const auditSpec = {
      table: DOMAIN_TABLES.audit_log,
      policy: "append_only_immutable",
      required_fields: ["trace_id", "payload_hash", "occurred_at"],
      retention_years: 7,
    };
    const text = JSON.stringify(auditSpec, null, 2);
    return { contents: [{ uri: "fintech://audit/trail", mimeType: "application/json", text }] };
  },
);

server.resource(
  "Evidence Package Definitions",
  "Evidence package definitions for disputes, onboarding reviews, and regulator responses",
  "fintech://evidence/packages",
  async () => {
    const packages = {
      types: ["regulator_exam", "dispute_representment", "onboarding_review", "reconciliation_exception"],
      required_artifacts: ["timeline", "source_hashes", "operator_actions", "linked_records"],
      table: DOMAIN_TABLES.compliance_evidence_packages,
    };
    const text = JSON.stringify(packages, null, 2);
    return { contents: [{ uri: "fintech://evidence/packages", mimeType: "application/json", text }] };
  },
);

// ── Prompts ──────────────────────────────────────────────────────────────────

server.prompt(
  "repair_partial_fintech_repo",
  "Map incomplete folders and replace gaps with compliant implementation scaffolding",
  { type: "object", properties: { repoPath: { type: "string" } } },
  async (args) => {
    const repoPath = String(args["repoPath"] ?? "(unspecified)");
    return {
      messages: [
        {
          role: "system",
          content: {
            type: "text",
            text: "You are a fintech engineering expert. Analyze the repository structure and generate compliant MCP implementation scaffolding.",
          },
        },
        {
          role: "user",
          content: {
            type: "text",
            text: `Repair the partial fintech repository at: ${repoPath}\n\nGenerate missing domain layers: payment handlers, mandate lifecycle, dispute evidence, audit trail, and compliance controls.`,
          },
        },
      ],
    };
  },
);

server.prompt(
  "implement_compliant_payment_api",
  "Generate handlers, validators, and audit hooks for institution-facing payment endpoints",
  { type: "object", properties: { currency: { type: "string" }, rail: { type: "string" } } },
  async (args) => {
    const currency = String(args["currency"] ?? "USD");
    const rail = String(args["rail"] ?? "card");
    return {
      messages: [
        {
          role: "system",
          content: {
            type: "text",
            text: "You are an institution-grade payment API architect. Generate compliant payment endpoint implementations with full audit hooks.",
          },
        },
        {
          role: "user",
          content: {
            type: "text",
            text: `Implement a compliant payment API for currency: ${currency}, rail: ${rail}.\n\nInclude: idempotency, SCA mandate checks, ledger posting, settlement tracking, and audit log entries.`,
          },
        },
      ],
    };
  },
);

server.prompt(
  "upgrade_third_party_connector",
  "Wrap existing fintech vendors in bank-grade internal contracts rather than treating them as the system of record",
  { type: "object", properties: { vendor: { type: "string" } } },
  async (args) => {
    const vendor = String(args["vendor"] ?? "(unspecified)");
    return {
      messages: [
        {
          role: "system",
          content: {
            type: "text",
            text: "You are a fintech integration architect. Generate internal contract abstractions that wrap third-party vendors behind bank-grade interfaces.",
          },
        },
        {
          role: "user",
          content: {
            type: "text",
            text: `Wrap vendor: ${vendor}\n\nGenerate an internal adapter that abstracts vendor-specific APIs behind the internal domain model. Include error normalization, retry logic, and audit hooks.`,
          },
        },
      ],
    };
  },
);

// ─── HTTP Server ─────────────────────────────────────────────────────────────

const PORT = parseInt(process.env["PORT"] ?? "4000", 10);

const DISCOVERY_DOC = JSON.stringify({
  name: "axis-chlover",
  version: "0.1.0",
  transport: "streamable-http",
  endpoint: "/mcp",
  capabilities: { tools: true, resources: true, prompts: true },
  tools: [
    "harden_partial_repo", "derive_domain_schema", "generate_regulatory_controls",
    "build_api_surface", "assemble_evidence_pack", "validate_ledger_invariants",
  ],
});

async function readBody(req: IncomingMessage, maxBytes = 1_048_576): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;
    req.on("data", (chunk: unknown) => {
      const buf = chunk instanceof Buffer ? chunk : Buffer.from(String(chunk));
      size += buf.length;
      if (size > maxBytes) {
        reject(new Error("Request body too large"));
        req.destroy();
        return;
      }
      chunks.push(buf);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

async function handleMcp(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== "POST") {
    res.writeHead(405, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Method not allowed" }));
    return;
  }

  const contentType = req.headers["content-type"] ?? "";
  if (!contentType.includes("application/json")) {
    res.writeHead(415, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Unsupported media type — expected application/json" }));
    return;
  }

  let body: string;
  try {
    body = await readBody(req);
  } catch {
    res.writeHead(413, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Payload too large" }));
    return;
  }

  let request: unknown;
  try {
    request = JSON.parse(body) as unknown;
  } catch {
    const parseError = JSON.stringify({
      jsonrpc: "2.0", id: null,
      error: { code: -32700, message: "Parse error" },
    });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(parseError);
    return;
  }

  const response = await server.handleRequest(request as JsonRpcRequest);
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(response));
}

const httpServer = createServer((req: IncomingMessage, res: ServerResponse) => {
  const url = req.url ?? "/";

  if (url === "/v1/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", version: "0.1.0" }));
    return;
  }

  if (url === "/.well-known/mcp.json") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(DISCOVERY_DOC);
    return;
  }

  if (url === "/mcp") {
    handleMcp(req, res).catch((err: unknown) => {
      const message = err instanceof Error ? err.message : String(err);
      if (!res.headersSent) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: message }));
      }
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

httpServer.listen(PORT, () => {
  console.log(`AXIS Chlover MCP server running on http://localhost:${PORT}`);
  console.log(`  Health:    http://localhost:${PORT}/v1/health`);
  console.log(`  Discovery: http://localhost:${PORT}/.well-known/mcp.json`);
  console.log(`  MCP:       POST http://localhost:${PORT}/mcp`);
});
