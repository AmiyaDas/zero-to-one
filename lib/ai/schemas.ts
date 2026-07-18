import { z } from "zod";

export const StartupIdeaSchema = z.object({
  title: z.string(),
  description: z.string(),
  targetCustomer: z.string().optional(),
  problem: z.string().optional(),
  solution: z.string().optional()
});

export const InterviewQuestionSchema = z.object({
  id: z.string(),
  question: z.string(),
  reason: z.string(),
  field: z.string()
});

export const InterviewResponseSchema = z.object({
  normalizedIdea: StartupIdeaSchema,
  questions: z.array(InterviewQuestionSchema),
  confidence: z.number().min(0).max(1),
  assumptions: z.array(z.string())
});

export const ValidationReportSchema = z.object({
  score: z.number().min(0).max(100),
  confidence: z.number().min(0).max(1),
  assumptions: z.array(z.string()),
  risks: z.array(z.string()),
  nextExperiments: z.array(z.string())
});

export const ExportRequestSchema = z.object({
  type: z.enum(["prd", "roadmap", "architecture", "api_spec", "db_schema", "codex_prompt"]),
  report: ValidationReportSchema
});

export type StartupIdea = z.infer<typeof StartupIdeaSchema>;
export type InterviewQuestion = z.infer<typeof InterviewQuestionSchema>;
export type InterviewResponse = z.infer<typeof InterviewResponseSchema>;
export type ValidationReport = z.infer<typeof ValidationReportSchema>;
export type ExportRequest = z.infer<typeof ExportRequestSchema>;
