import type { CustomerAnalysis } from "@/lib/ai/schemas";
import { AgentContext, confidence } from "./context";

export const customerAgent = {
  name: "Customer",
  analyze(context: AgentContext): CustomerAnalysis {
    return {
      icp: context.targetCustomer,
      personas: [
        "Solo founder validating a new product idea before building.",
        "Product builder deciding MVP scope under time pressure.",
        "Hackathon team converting a concept into a credible demo plan."
      ],
      jobsToBeDone: [
        "When I have a raw idea, help me decide if it is worth building.",
        "When assumptions are fuzzy, ask me the few questions that matter.",
        "When I commit to an MVP, turn validation into concrete build artifacts."
      ],
      pains: [
        "Validation research is scattered across documents and tabs.",
        "Generic AI answers require manual synthesis.",
        "Founders often build before identifying the riskiest assumption."
      ],
      confidence: confidence(0.54, context)
    };
  }
};
