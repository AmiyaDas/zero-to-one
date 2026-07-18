import type { BusinessAnalysis } from "@/lib/ai/schemas";
import { AgentContext, confidence } from "./context";

export const businessAgent = {
  name: "Business",
  analyze(context: AgentContext): BusinessAnalysis {
    return {
      revenueModel: "Subscription with a lightweight free trial or limited free reports.",
      pricingHypothesis: "Start with founder-friendly monthly pricing, then test team pricing after repeated usage appears.",
      goToMarket: [
        "Launch with founder communities and hackathon builders.",
        "Publish example validation reports for recognizable startup ideas.",
        "Offer concierge validation to learn before automating more workflows."
      ],
      successMetrics: [
        "Idea-to-report completion rate.",
        "Percentage of users exporting at least one artifact.",
        "Customer interviews booked after report generation."
      ],
      confidence: confidence(0.46, context)
    };
  }
};
