import type { ExportArtifact, ExportArtifactType, ValidationReport } from "@/lib/ai/schemas";

const artifactLabels: Record<ExportArtifactType, string> = {
  prd: "Product Requirements Document",
  roadmap: "Roadmap",
  architecture: "Architecture Brief",
  api_spec: "API Specification",
  db_schema: "Database Schema",
  codex_prompt: "Codex Implementation Prompt"
};

export function generateArtifact(type: ExportArtifactType, report: ValidationReport): ExportArtifact {
  const generatedAt = new Date().toISOString();

  return {
    type,
    title: artifactLabels[type],
    filename: `${type}-${slugify(report.generatedAt)}.md`,
    mimeType: "text/markdown",
    content: builders[type](report),
    generatedAt
  };
}

const builders: Record<ExportArtifactType, (report: ValidationReport) => string> = {
  prd: buildPrd,
  roadmap: buildRoadmap,
  architecture: buildArchitecture,
  api_spec: buildApiSpec,
  db_schema: buildDbSchema,
  codex_prompt: buildCodexPrompt
};

function buildPrd(report: ValidationReport) {
  return [
    "# Product Requirements Document",
    "",
    `## Summary`,
    report.summary,
    "",
    "## Problem",
    report.customer.pains.map(toBullet).join("\n"),
    "",
    "## Target Customer",
    report.customer.icp,
    "",
    "## MVP Features",
    report.ux.mvpFeatures.map(toBullet).join("\n"),
    "",
    "## Jobs To Be Done",
    report.customer.jobsToBeDone.map(toBullet).join("\n"),
    "",
    "## Success Metrics",
    report.business.successMetrics.map(toBullet).join("\n"),
    "",
    "## Risks",
    report.risk.topRisks.map(toBullet).join("\n"),
    "",
    "## Recommendation",
    `${report.recommendation} with ${Math.round(report.confidence * 100)}% confidence.`
  ].join("\n");
}

function buildRoadmap(report: ValidationReport) {
  return [
    "# Roadmap",
    "",
    ...report.roadmap.flatMap((item) => [
      `## ${item.phase}: ${item.goal}`,
      "",
      item.deliverables.map(toBullet).join("\n"),
      ""
    ]),
    "## Next Experiments",
    report.nextExperiments.map(toBullet).join("\n")
  ].join("\n");
}

function buildArchitecture(report: ValidationReport) {
  return [
    "# Architecture Brief",
    "",
    "## System Shape",
    report.technical.architecture.map(toBullet).join("\n"),
    "",
    "## Stack",
    report.technical.stack.map(toBullet).join("\n"),
    "",
    "## API Endpoints",
    report.technical.apiEndpoints.map(toBullet).join("\n"),
    "",
    "## Database Entities",
    report.technical.databaseEntities.map(toBullet).join("\n"),
    "",
    "## UX Screens",
    report.ux.screens.map(toBullet).join("\n")
  ].join("\n");
}

function buildApiSpec(report: ValidationReport) {
  const endpoints = report.technical.apiEndpoints.map((endpoint) => {
    const [, path] = endpoint.split(" ");
    return [
      `## ${endpoint}`,
      "",
      "### Purpose",
      endpointPurpose(path ?? endpoint),
      "",
      "### Request",
      "```json",
      JSON.stringify(exampleRequest(path ?? endpoint), null, 2),
      "```",
      "",
      "### Response",
      "```json",
      JSON.stringify(exampleResponse(path ?? endpoint), null, 2),
      "```",
      ""
    ].join("\n");
  });

  return ["# API Specification", "", ...endpoints].join("\n");
}

function buildDbSchema(report: ValidationReport) {
  return [
    "# Database Schema",
    "",
    "```sql",
    "create table ideas (",
    "  id uuid primary key default gen_random_uuid(),",
    "  title text not null,",
    "  description text not null,",
    "  target_customer text,",
    "  created_at timestamptz not null default now()",
    ");",
    "",
    "create table interview_answers (",
    "  id uuid primary key default gen_random_uuid(),",
    "  idea_id uuid references ideas(id) on delete cascade,",
    "  question text not null,",
    "  answer text not null,",
    "  created_at timestamptz not null default now()",
    ");",
    "",
    "create table validation_reports (",
    "  id uuid primary key default gen_random_uuid(),",
    "  idea_id uuid references ideas(id) on delete cascade,",
    "  score integer not null,",
    "  confidence numeric not null,",
    "  report jsonb not null,",
    "  created_at timestamptz not null default now()",
    ");",
    "",
    "create table export_artifacts (",
    "  id uuid primary key default gen_random_uuid(),",
    "  report_id uuid references validation_reports(id) on delete cascade,",
    "  artifact_type text not null,",
    "  content text not null,",
    "  created_at timestamptz not null default now()",
    ");",
    "```",
    "",
    "## Entities",
    report.technical.databaseEntities.map(toBullet).join("\n")
  ].join("\n");
}

function buildCodexPrompt(report: ValidationReport) {
  return [
    "# Codex Implementation Prompt",
    "",
    "You are working in the AI Product Validator codebase. Implement the MVP described below using the existing architecture.",
    "",
    "## Product Summary",
    report.summary,
    "",
    "## Build Scope",
    report.ux.mvpFeatures.map(toBullet).join("\n"),
    "",
    "## Architecture",
    report.technical.architecture.map(toBullet).join("\n"),
    "",
    "## API",
    report.technical.apiEndpoints.map(toBullet).join("\n"),
    "",
    "## Database",
    report.technical.databaseEntities.map(toBullet).join("\n"),
    "",
    "## Guardrails",
    [
      "Use Next.js App Router and Route Handlers.",
      "Do not call OpenAI directly from React components.",
      "Validate AI responses with shared Zod schemas.",
      "Keep UI dashboard-oriented, not chat-oriented.",
      "Avoid auth, payments, Redis, vector DBs, queues, and microservices."
    ].map(toBullet).join("\n"),
    "",
    "## Validation Risks To Address",
    report.risk.topRisks.map(toBullet).join("\n")
  ].join("\n");
}

function endpointPurpose(path: string) {
  if (path.includes("interview")) {
    return "Normalize the raw idea and return adaptive follow-up questions.";
  }

  if (path.includes("validate")) {
    return "Generate the structured validation report and dashboard data.";
  }

  if (path.includes("export")) {
    return "Generate a selected build-ready artifact from a validation report.";
  }

  return "Support the validation workflow.";
}

function exampleRequest(path: string) {
  if (path.includes("interview")) {
    return { idea: "Raw startup idea", answers: [] };
  }

  if (path.includes("validate")) {
    return { normalizedIdea: { title: "Idea", description: "Description" }, answers: [] };
  }

  return { type: "prd", report: "{ValidationReport}" };
}

function exampleResponse(path: string) {
  if (path.includes("export")) {
    return { type: "prd", title: "Product Requirements Document", content: "# PRD" };
  }

  return { ok: true, data: "{Structured JSON}" };
}

function toBullet(item: string) {
  return `- ${item}`;
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
