import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "olho-de-deus-automation-api",
    timestamp: new Date().toISOString(),
  });
}
