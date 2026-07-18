import { z } from "zod";

export const AgentConfidenceSchema = z.number().min(0).max(1);

export const StartupIdeaSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  targetCustomer: z.string().optional(),
  problem: z.string().optional(),
  solution: z.string().optional(),
  market: z.string().optional(),
  businessModel: z.string().optional()
});

export const InterviewQuestionSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(1),
  reason: z.string().min(1),
  field: z.enum([
    "targetCustomer",
    "problem",
    "solution",
    "market",
    "businessModel",
    "differentiation",
    "constraints"
  ])
});

export const InterviewAnswerSchema = z.object({
  questionId: z.string().min(1),
  question: z.string().min(1),
  answer: z.string().min(1)
});

export const InterviewRequestSchema = z.object({
  idea: z.string().min(24),
  answers: z.array(InterviewAnswerSchema).default([])
});

export const InterviewResponseSchema = z.object({
  normalizedIdea: StartupIdeaSchema,
  questions: z.array(InterviewQuestionSchema),
  confidence: AgentConfidenceSchema,
  assumptions: z.array(z.string()),
  isReadyForValidation: z.boolean()
});

export const ValidationRequestSchema = z.object({
  normalizedIdea: StartupIdeaSchema,
  answers: z.array(InterviewAnswerSchema).default([])
});

export const ValidationReportSchema = z.object({
  score: z.number().min(0).max(100),
  confidence: AgentConfidenceSchema,
  summary: z.string().min(1),
  assumptions: z.array(z.string()),
  risks: z.array(z.string()),
  nextExperiments: z.array(z.string()),
  recommendation: z.enum(["validate_more", "build_mvp", "pivot"]),
  generatedAt: z.string()
});

export const ExportRequestSchema = z.object({
  type: z.enum(["prd", "roadmap", "architecture", "api_spec", "db_schema", "codex_prompt"]),
  report: ValidationReportSchema
});

export type StartupIdea = z.infer<typeof StartupIdeaSchema>;
export type InterviewQuestion = z.infer<typeof InterviewQuestionSchema>;
export type InterviewAnswer = z.infer<typeof InterviewAnswerSchema>;
export type InterviewRequest = z.infer<typeof InterviewRequestSchema>;
export type InterviewResponse = z.infer<typeof InterviewResponseSchema>;
export type ValidationRequest = z.infer<typeof ValidationRequestSchema>;
export type ValidationReport = z.infer<typeof ValidationReportSchema>;
export type ExportRequest = z.infer<typeof ExportRequestSchema>;
