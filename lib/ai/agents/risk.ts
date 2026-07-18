import type { RiskAnalysis } from "@/lib/ai/schemas";
import { AgentContext, confidence } from "./context";

export const riskAgent = {
  name: "Risk",
  analyze(context: AgentContext): RiskAnalysis {
    return {
      topRisks: [
        "The initial customer segment is too broad to create urgent adoption.",
        "Users may prefer general AI tools unless the workflow saves clear time.",
        "Generated plans may feel impressive but not change build decisions."
      ],
      mitigations: [
        "Narrow the first ICP and design examples around their exact workflow.",
        "Measure artifact export and follow-through, not just report generation.",
        "Use concierge reports to calibrate quality before scaling automation."
      ],
      invalidationSignals: [
        "Target users do not complete the interview.",
        "Users read the report but do not export or act on it.",
        "Manual research remains faster or more trusted for early adopters."
      ],
      confidence: confidence(0.58, context)
    };
  }
};
