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

export const ScoreBreakdownSchema = z.object({
  market: z.number().min(0).max(100),
  customer: z.number().min(0).max(100),
  business: z.number().min(0).max(100),
  technical: z.number().min(0).max(100),
  ux: z.number().min(0).max(100),
  risk: z.number().min(0).max(100)
});

export const MarketAnalysisSchema = z.object({
  demandSignal: z.string().min(1),
  targetMarket: z.string().min(1),
  trends: z.array(z.string()),
  tamSamSom: z.object({
    tam: z.string().min(1),
    sam: z.string().min(1),
    som: z.string().min(1)
  }),
  confidence: AgentConfidenceSchema
});

export const CompetitorSchema = z.object({
  name: z.string().min(1),
  type: z.enum(["direct", "indirect", "alternative"]),
  strength: z.string().min(1),
  weakness: z.string().min(1)
});

export const CompetitorAnalysisSchema = z.object({
  competitors: z.array(CompetitorSchema),
  differentiation: z.array(z.string()),
  positioning: z.string().min(1),
  confidence: AgentConfidenceSchema
});

export const CustomerAnalysisSchema = z.object({
  icp: z.string().min(1),
  personas: z.array(z.string()),
  jobsToBeDone: z.array(z.string()),
  pains: z.array(z.string()),
  confidence: AgentConfidenceSchema
});

export const BusinessAnalysisSchema = z.object({
  revenueModel: z.string().min(1),
  pricingHypothesis: z.string().min(1),
  goToMarket: z.array(z.string()),
  successMetrics: z.array(z.string()),
  confidence: AgentConfidenceSchema
});

export const TechnicalAnalysisSchema = z.object({
  architecture: z.array(z.string()),
  databaseEntities: z.array(z.string()),
  apiEndpoints: z.array(z.string()),
  stack: z.array(z.string()),
  confidence: AgentConfidenceSchema
});

export const UXAnalysisSchema = z.object({
  mvpFeatures: z.array(z.string()),
  userFlow: z.array(z.string()),
  screens: z.array(z.string()),
  confidence: AgentConfidenceSchema
});

export const RiskAnalysisSchema = z.object({
  topRisks: z.array(z.string()),
  mitigations: z.array(z.string()),
  invalidationSignals: z.array(z.string()),
  confidence: AgentConfidenceSchema
});

export const RoadmapItemSchema = z.object({
  phase: z.string().min(1),
  goal: z.string().min(1),
  deliverables: z.array(z.string())
});

export const ValidationReportSchema = z.object({
  score: z.number().min(0).max(100),
  confidence: AgentConfidenceSchema,
  summary: z.string().min(1),
  scores: ScoreBreakdownSchema,
  market: MarketAnalysisSchema,
  competitor: CompetitorAnalysisSchema,
  customer: CustomerAnalysisSchema,
  business: BusinessAnalysisSchema,
  technical: TechnicalAnalysisSchema,
  ux: UXAnalysisSchema,
  risk: RiskAnalysisSchema,
  roadmap: z.array(RoadmapItemSchema),
  assumptions: z.array(z.string()),
  risks: z.array(z.string()),
  nextExperiments: z.array(z.string()),
  recommendation: z.enum(["validate_more", "build_mvp", "pivot"]),
  generatedAt: z.string()
});

export const ExportArtifactTypeSchema = z.enum([
  "prd",
  "roadmap",
  "architecture",
  "api_spec",
  "db_schema",
  "codex_prompt"
]);

export const ExportRequestSchema = z.object({
  type: ExportArtifactTypeSchema,
  report: ValidationReportSchema
});

export const ExportArtifactSchema = z.object({
  type: ExportArtifactTypeSchema,
  title: z.string().min(1),
  filename: z.string().min(1),
  mimeType: z.string().min(1),
  content: z.string().min(1),
  generatedAt: z.string()
});

export type StartupIdea = z.infer<typeof StartupIdeaSchema>;
export type InterviewQuestion = z.infer<typeof InterviewQuestionSchema>;
export type InterviewAnswer = z.infer<typeof InterviewAnswerSchema>;
export type InterviewRequest = z.infer<typeof InterviewRequestSchema>;
export type InterviewResponse = z.infer<typeof InterviewResponseSchema>;
export type ValidationRequest = z.infer<typeof ValidationRequestSchema>;
export type ScoreBreakdown = z.infer<typeof ScoreBreakdownSchema>;
export type MarketAnalysis = z.infer<typeof MarketAnalysisSchema>;
export type Competitor = z.infer<typeof CompetitorSchema>;
export type CompetitorAnalysis = z.infer<typeof CompetitorAnalysisSchema>;
export type CustomerAnalysis = z.infer<typeof CustomerAnalysisSchema>;
export type BusinessAnalysis = z.infer<typeof BusinessAnalysisSchema>;
export type TechnicalAnalysis = z.infer<typeof TechnicalAnalysisSchema>;
export type UXAnalysis = z.infer<typeof UXAnalysisSchema>;
export type RiskAnalysis = z.infer<typeof RiskAnalysisSchema>;
export type RoadmapItem = z.infer<typeof RoadmapItemSchema>;
export type ValidationReport = z.infer<typeof ValidationReportSchema>;
export type ExportArtifactType = z.infer<typeof ExportArtifactTypeSchema>;
export type ExportRequest = z.infer<typeof ExportRequestSchema>;
export type ExportArtifact = z.infer<typeof ExportArtifactSchema>;
