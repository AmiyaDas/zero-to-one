import { aiOrchestrator } from "@/lib/ai/orchestrator";
import { InterviewRequestSchema } from "@/lib/ai/schemas";
import { toErrorResponse } from "@/lib/api/errors";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const payload = InterviewRequestSchema.parse(await request.json());
    const interview = await aiOrchestrator.runInterview(payload);

    return NextResponse.json(interview);
  } catch (error) {
    return toErrorResponse(error);
  }
}
