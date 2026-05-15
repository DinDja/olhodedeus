import { NextResponse } from "next/server";
import { getRobotStatus } from "@/lib/backend/services/robot-service";

export async function GET() {
  return NextResponse.json({ status: getRobotStatus() });
}
