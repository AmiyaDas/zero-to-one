import { getOpenAIClient } from "@/lib/ai/openai";
import {
  businessAgent,
  competitorAgent,
  createAgentContext,
  customerAgent,
  marketAgent,
  riskAgent,
  technicalAgent,
  uxAgent
} from "@/lib/ai/agents";
import { interviewSystemPrompt, validationSystemPrompt } from "@/lib/ai/prompts";
import {
  BusinessAnalysis,
  CompetitorAnalysis,
  CustomerAnalysis,
  ExportArtifact,
  ExportArtifactSchema,
  ExportRequest,
  ExportRequestSchema,
  InterviewRequest,
  InterviewRequestSchema,
  InterviewQuestion,
  InterviewResponse,
  InterviewResponseSchema,
  MarketAnalysis,
  RiskAnalysis,
  ScoreBreakdown,
  StartupIdea,
  TechnicalAnalysis,
  UXAnalysis,
  ValidationReport,
  ValidationReportSchema,
  ValidationRequest,
  ValidationRequestSchema
} from "@/lib/ai/schemas";
import { generateArtifact } from "@/lib/ai/artifacts";

const model = process.env.OPENAI_MODEL ?? "gpt-4.1-mini";

export class AIOrchestrator {
  async runInterview(input: InterviewRequest): Promise<InterviewResponse> {
    const request = InterviewRequestSchema.parse(input);
    const client = getOpenAIClient();

    if (!client) {
      return InterviewResponseSchema.parse(createFallbackInterview(request));
    }

    const response = await client.responses.create({
      model,
      input: [
        {
          role: "system",
          content: interviewSystemPrompt
        },
        {
          role: "user",
          content: JSON.stringify({
            schemaName: "InterviewResponse",
            request
          })
        }
      ],
      text: {
        format: {
          type: "json_object"
        }
      }
    } as never);

    return InterviewResponseSchema.parse(parseJsonOutput(response));
  }

  async runValidation(input: ValidationRequest): Promise<ValidationReport> {
    const request = ValidationRequestSchema.parse(input);
    const client = getOpenAIClient();

    if (!client) {
      return ValidationReportSchema.parse(createFallbackValidation(request));
    }

    const response = await client.responses.create({
      model,
      input: [
        {
          role: "system",
          content: validationSystemPrompt
        },
        {
          role: "user",
          content: JSON.stringify({
            schemaName: "ValidationReport",
            request
          })
        }
      ],
      text: {
        format: {
          type: "json_object"
        }
      }
    } as never);

    return ValidationReportSchema.parse(parseJsonOutput(response));
  }

  async runExport(input: ExportRequest): Promise<ExportArtifact> {
    const request = ExportRequestSchema.parse(input);

    return ExportArtifactSchema.parse(generateArtifact(request.type, request.report));
  }
}

export const aiOrchestrator = new AIOrchestrator();

function parseJsonOutput(response: unknown) {
  const outputText =
    typeof response === "object" &&
    response !== null &&
    "output_text" in response &&
    typeof response.output_text === "string"
      ? response.output_text
      : "";

  if (!outputText) {
    throw new Error("OpenAI response did not include JSON output.");
  }

  return JSON.parse(outputText);
}

function createFallbackInterview(request: InterviewRequest): InterviewResponse {
  const normalizedIdea = normalizeIdea(request.idea);
  const answeredFields = new Set<InterviewQuestion["field"]>(
    request.answers.map((answer) => inferField(answer.question))
  );

  const questionBank: InterviewResponse["questions"] = [
    {
      id: "target-customer",
      question: "Who is the first narrow customer segment that urgently needs this?",
      reason: "A precise ICP makes validation faster and sharper.",
      field: "targetCustomer"
    },
    {
      id: "pain-frequency",
      question: "How often does this customer experience the problem today?",
      reason: "Frequency helps estimate urgency and willingness to switch.",
      field: "problem"
    },
    {
      id: "current-alternatives",
      question: "What are customers using today instead, including manual workarounds?",
      reason: "Alternatives reveal competitors and differentiation pressure.",
      field: "differentiation"
    },
    {
      id: "business-model",
      question: "How do you expect to charge for the product?",
      reason: "Pricing assumptions affect viability and MVP scope.",
      field: "businessModel"
    },
    {
      id: "success-signal",
      question: "What measurable signal would prove this is worth building?",
      reason: "A validation signal turns the idea into an experiment.",
      field: "constraints"
    }
  ];

  const questions = questionBank
    .filter((question) => !answeredFields.has(question.field))
    .slice(0, request.answers.length >= 3 ? 0 : 5 - request.answers.length);

  const confidence = Math.min(0.85, 0.35 + request.answers.length * 0.15 + request.idea.length / 500);

  return {
    normalizedIdea,
    questions,
    confidence,
    assumptions: [
      "Generated locally because OPENAI_API_KEY is not configured.",
      "Market and competitor specifics still require validation."
    ],
    isReadyForValidation: questions.length === 0 || confidence >= 0.72
  };
}

function createFallbackValidation(request: ValidationRequest): ValidationReport {
  const answerCount = request.answers.length;
  const context = createAgentContext(request);
  const market = marketAgent.analyze(context);
  const competitor = competitorAgent.analyze(context);
  const customer = customerAgent.analyze(context);
  const business = businessAgent.analyze(context);
  const technical = technicalAgent.analyze(context);
  const ux = uxAgent.analyze(context);
  const risk = riskAgent.analyze(context);
  const scores = createScoreBreakdown({
    market,
    competitor,
    customer,
    business,
    technical,
    ux,
    risk
  });
  const confidence = Math.min(0.82, 0.38 + answerCount * 0.12);
  const score = Math.round(
    Object.values(scores).reduce((total, value) => total + value, 0) / Object.values(scores).length
  );

  return {
    score: Math.min(score, 88),
    confidence,
    summary: `${request.normalizedIdea.title} has a plausible wedge if the team proves customer urgency and keeps the MVP focused on fast validation artifacts.`,
    scores,
    market,
    competitor,
    customer,
    business,
    technical,
    ux,
    risk,
    roadmap: [
      {
        phase: "Phase 1",
        goal: "Prove the problem is urgent.",
        deliverables: ["5 customer interviews", "Landing page smoke test", "Manual validation report"]
      },
      {
        phase: "Phase 2",
        goal: "Build the smallest useful workflow.",
        deliverables: ["Adaptive interview", "Validation dashboard", "Basic PRD export"]
      },
      {
        phase: "Phase 3",
        goal: "Increase repeat usage and trust.",
        deliverables: ["Saved reports", "Improved agent quality", "Shareable artifact bundle"]
      }
    ],
    assumptions: [
      "The target customer has an urgent enough problem to try a new workflow.",
      "The MVP can demonstrate value before deep automation is built.",
      "Differentiation will come from validation speed and artifact quality."
    ],
    risks: [
      "The customer segment may be too broad for early traction.",
      "Existing tools or manual workflows may already solve enough of the pain.",
      "The product could become a generic AI workspace without a sharp wedge."
    ],
    nextExperiments: [
      "Interview 5 target customers about their current validation workflow.",
      "Create a landing page with one concrete promise and measure signups.",
      "Manually produce one validation report for a founder before automating."
    ],
    recommendation: confidence >= 0.7 ? "build_mvp" : "validate_more",
    generatedAt: new Date().toISOString()
  };
}

function createScoreBreakdown({
  market,
  competitor,
  customer,
  business,
  technical,
  ux,
  risk
}: {
  market: MarketAnalysis;
  competitor: CompetitorAnalysis;
  customer: CustomerAnalysis;
  business: BusinessAnalysis;
  technical: TechnicalAnalysis;
  ux: UXAnalysis;
  risk: RiskAnalysis;
}): ScoreBreakdown {
  return {
    market: toScore(market.confidence, 70),
    customer: toScore(customer.confidence, 72),
    business: toScore(business.confidence, 64),
    technical: toScore(technical.confidence, 82),
    ux: toScore(ux.confidence, 76),
    risk: toScore(1 - risk.confidence * 0.45, 68 + competitor.confidence * 12)
  };
}

function toScore(confidence: number, base: number) {
  return Math.round(Math.max(35, Math.min(92, base * 0.65 + confidence * 35)));
}

function normalizeIdea(rawIdea: string): StartupIdea {
  const sentence = rawIdea.trim().split(/[.!?]/)[0]?.trim() || rawIdea.trim();
  const title = sentence.length > 72 ? `${sentence.slice(0, 69)}...` : sentence;

  return {
    title,
    description: rawIdea.trim(),
    targetCustomer: inferTargetCustomer(rawIdea),
    problem: inferProblem(rawIdea),
    solution: rawIdea.trim()
  };
}

function inferTargetCustomer(rawIdea: string) {
  const match = rawIdea.match(/\b(for|helps|helping)\s+([^,.]+)/i);
  return match?.[2]?.trim();
}

function inferProblem(rawIdea: string) {
  const match = rawIdea.match(/\b(validate|solve|manage|automate|track|generate|plan)\s+([^,.]+)/i);
  return match?.[0]?.trim();
}

function inferField(question: string) {
  const lowerQuestion = question.toLowerCase();

  if (lowerQuestion.includes("customer") || lowerQuestion.includes("segment")) {
    return "targetCustomer";
  }

  if (lowerQuestion.includes("charge") || lowerQuestion.includes("pricing")) {
    return "businessModel";
  }

  if (lowerQuestion.includes("alternative") || lowerQuestion.includes("competitor")) {
    return "differentiation";
  }

  if (lowerQuestion.includes("problem") || lowerQuestion.includes("often")) {
    return "problem";
  }

  return "constraints";
}
