import { NextResponse } from "next/server";
import { pipelineSummary } from "@/lib/backend/services/opportunity-service";

export async function GET() {
  return NextResponse.json({ pipeline: pipelineSummary() });
}
