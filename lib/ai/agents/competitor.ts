import type { CompetitorAnalysis } from "@/lib/ai/schemas";
import { AgentContext, confidence } from "./context";

export const competitorAgent = {
  name: "Competitor",
  analyze(context: AgentContext): CompetitorAnalysis {
    return {
      competitors: [
        {
          name: "Manual founder research",
          type: "alternative",
          strength: "Flexible and trusted because founders control the process.",
          weakness: "Slow, inconsistent, and hard to convert into build-ready plans."
        },
        {
          name: "General AI chat tools",
          type: "indirect",
          strength: "Fast brainstorming and broad reasoning coverage.",
          weakness: "Unstructured outputs and weak product workflow continuity."
        },
        {
          name: "Startup planning templates",
          type: "indirect",
          strength: "Clear structure and familiar business artifacts.",
          weakness: "Static, non-adaptive, and rarely tailored to missing assumptions."
        }
      ],
      differentiation: [
        "Adaptive interview before validation.",
        "Structured dashboard instead of long-form chat.",
        "Exports tied directly to product implementation."
      ],
      positioning: `${context.ideaTitle} should position around speed from idea to validated build plan.`,
      confidence: confidence(0.48, context)
    };
  }
};
