import type { UXAnalysis } from "@/lib/ai/schemas";
import { AgentContext, confidence } from "./context";

export const uxAgent = {
  name: "UX",
  analyze(context: AgentContext): UXAnalysis {
    return {
      mvpFeatures: [
        "Idea input with quality guidance.",
        "Adaptive interview questions.",
        "Validation score with confidence.",
        "Agent summary cards.",
        "Build-ready artifact exports."
      ],
      userFlow: [
        "Enter startup idea.",
        "Answer missing-context questions.",
        "Run validation.",
        "Review dashboard sections.",
        "Export implementation artifacts."
      ],
      screens: [
        "Landing and idea input.",
        "Interview step.",
        "Validation dashboard.",
        "Artifact export panel."
      ],
      confidence: confidence(0.64, context)
    };
  }
};
