import { NextResponse } from "next/server";
import { listRobotRuns } from "@/lib/backend/services/robot-service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limitParam = Number(searchParams.get("limit") ?? "20");
  const limit = Number.isFinite(limitParam) ? limitParam : 20;

  return NextResponse.json({ runs: listRobotRuns(limit) });
}
