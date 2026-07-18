import { aiOrchestrator } from "@/lib/ai/orchestrator";
import { ExportRequestSchema } from "@/lib/ai/schemas";
import { toErrorResponse } from "@/lib/api/errors";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const payload = ExportRequestSchema.parse(await request.json());
    const artifact = await aiOrchestrator.runExport(payload);

    return NextResponse.json(artifact);
  } catch (error) {
    return toErrorResponse(error);
  }
}
