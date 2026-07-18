"use client";

import { useState } from "react";
import { Copy, Download, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type {
  ExportArtifact,
  ExportArtifactType,
  ValidationReport
} from "@/lib/ai/schemas";

const artifactOptions: Array<{ type: ExportArtifactType; label: string; description: string }> = [
  {
    type: "prd",
    label: "PRD",
    description: "Product requirements, MVP scope, metrics, and risks."
  },
  {
    type: "roadmap",
    label: "Roadmap",
    description: "Validation-first milestones and deliverables."
  },
  {
    type: "architecture",
    label: "Architecture",
    description: "System shape, stack, API, database, and screens."
  },
  {
    type: "api_spec",
    label: "API Spec",
    description: "Route purposes with example requests and responses."
  },
  {
    type: "db_schema",
    label: "DB Schema",
    description: "PostgreSQL table sketch for Supabase."
  },
  {
    type: "codex_prompt",
    label: "Codex Prompt",
    description: "Implementation prompt grounded in the validation report."
  }
];

export function ArtifactExportPanel({ report }: { report: ValidationReport }) {
  const [selectedType, setSelectedType] = useState<ExportArtifactType>("prd");
  const [artifact, setArtifact] = useState<ExportArtifact | null>(null);
  const [status, setStatus] = useState<"idle" | "generating">("idle");
  const [message, setMessage] = useState("");

  async function generateSelectedArtifact(type = selectedType) {
    setSelectedType(type);
    setStatus("generating");
    setMessage("");

    try {
      const response = await fetch("/api/export", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          type,
          report
        })
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to generate artifact.");
      }

      setArtifact(payload);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to generate artifact.");
    } finally {
      setStatus("idle");
    }
  }

  async function copyArtifact() {
    if (!artifact) {
      return;
    }

    await navigator.clipboard.writeText(artifact.content);
    setMessage("Copied artifact to clipboard.");
  }

  function downloadArtifact() {
    if (!artifact) {
      return;
    }

    const blob = new Blob([artifact.content], { type: artifact.mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = artifact.filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2 text-sm font-medium text-primary">
          <FileText className="h-4 w-4" />
          Artifact exports
        </div>
        <h3 className="text-2xl font-semibold">Generate build-ready outputs</h3>
        <p className="text-sm text-muted-foreground">
          Exports are generated through the API route from the structured validation report.
        </p>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {artifactOptions.map((option) => (
            <button
              className={`rounded-2xl border p-4 text-left transition ${
                selectedType === option.type
                  ? "border-primary bg-primary/10"
                  : "border-border bg-secondary/40 hover:border-primary/60"
              }`}
              key={option.type}
              onClick={() => generateSelectedArtifact(option.type)}
              type="button"
            >
              <p className="font-semibold">{option.label}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{option.description}</p>
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            {artifact ? artifact.title : "Select an artifact to generate."}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              className="gap-2"
              disabled={status === "generating"}
              onClick={() => generateSelectedArtifact()}
              variant="secondary"
            >
              {status === "generating" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Generate
            </Button>
            <Button className="gap-2" disabled={!artifact} onClick={copyArtifact} variant="ghost">
              <Copy className="h-4 w-4" />
              Copy
            </Button>
            <Button className="gap-2" disabled={!artifact} onClick={downloadArtifact} variant="ghost">
              <Download className="h-4 w-4" />
              Download
            </Button>
          </div>
        </div>

        {message ? (
          <p className="rounded-2xl border border-border bg-secondary/40 p-3 text-sm text-muted-foreground">
            {message}
          </p>
        ) : null}

        {artifact ? (
          <pre className="max-h-96 overflow-auto rounded-2xl border border-border bg-background/80 p-4 text-sm leading-6 text-muted-foreground">
            {artifact.content}
          </pre>
        ) : null}
      </CardContent>
    </Card>
  );
}
