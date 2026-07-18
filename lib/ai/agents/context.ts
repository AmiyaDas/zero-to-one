import type { ValidationRequest } from "@/lib/ai/schemas";

export type AgentContext = {
  ideaTitle: string;
  ideaDescription: string;
  targetCustomer: string;
  problem: string;
  solution: string;
  answerText: string;
  hasInterviewDepth: boolean;
};

export function createAgentContext(request: ValidationRequest): AgentContext {
  const answerText = request.answers.map((answer) => answer.answer).join(" ");

  return {
    ideaTitle: request.normalizedIdea.title,
    ideaDescription: request.normalizedIdea.description,
    targetCustomer: request.normalizedIdea.targetCustomer ?? "early adopters with urgent workflow pain",
    problem: request.normalizedIdea.problem ?? "a costly, frequent problem that needs validation",
    solution: request.normalizedIdea.solution ?? request.normalizedIdea.description,
    answerText,
    hasInterviewDepth: request.answers.length >= 3
  };
}

export function confidence(base: number, context: AgentContext) {
  return Math.min(0.9, base + (context.hasInterviewDepth ? 0.18 : 0.04));
}
