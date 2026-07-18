import { aiOrchestrator } from "@/lib/ai/orchestrator";
import { ValidationRequestSchema } from "@/lib/ai/schemas";
import { toErrorResponse } from "@/lib/api/errors";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const payload = ValidationRequestSchema.parse(await request.json());
    const report = await aiOrchestrator.runValidation(payload);

    return NextResponse.json(report);
  } catch (error) {
    return toErrorResponse(error);
  }
}
