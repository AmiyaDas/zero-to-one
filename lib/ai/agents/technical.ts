import type { TechnicalAnalysis } from "@/lib/ai/schemas";
import { AgentContext, confidence } from "./context";

export const technicalAgent = {
  name: "Technical",
  analyze(context: AgentContext): TechnicalAnalysis {
    return {
      architecture: [
        "Next.js App Router UI.",
        "Route Handlers for interview, validation, and exports.",
        "Single AI orchestrator coordinating specialized modules.",
        "Supabase PostgreSQL for persisted reports when storage is enabled."
      ],
      databaseEntities: ["ideas", "interview_answers", "validation_reports", "export_artifacts"],
      apiEndpoints: ["POST /api/interview", "POST /api/validate", "POST /api/export"],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI Responses API", "Zod", "Supabase"],
      confidence: confidence(0.72, context)
    };
  }
};
