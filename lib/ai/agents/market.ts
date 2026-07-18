import type { MarketAnalysis } from "@/lib/ai/schemas";
import { AgentContext, confidence } from "./context";

export const marketAgent = {
  name: "Market",
  analyze(context: AgentContext): MarketAnalysis {
    return {
      demandSignal: `${context.targetCustomer} likely feel demand when ${context.problem} is frequent, expensive, or blocks launch decisions.`,
      targetMarket: context.targetCustomer,
      trends: [
        "Teams increasingly expect AI-assisted research and planning workflows.",
        "Founders want faster paths from idea to validated MVP scope.",
        "Buyers favor tools that turn ambiguous inputs into concrete artifacts."
      ],
      tamSamSom: {
        tam: "Broad market: founders, product teams, and innovation teams validating new products.",
        sam: `Serviceable market: ${context.targetCustomer} actively evaluating new product ideas.`,
        som: "Initial wedge: solo founders and hackathon teams needing rapid validation."
      },
      confidence: confidence(0.5, context)
    };
  }
};
