import type { InterviewResponse } from "@/lib/ai/schemas";

export const interviewAgent = {
  name: "Interview",
  summarize(interview: InterviewResponse) {
    return {
      normalizedIdea: interview.normalizedIdea,
      confidence: interview.confidence,
      openQuestions: interview.questions.length,
      assumptions: interview.assumptions
    };
  }
};
