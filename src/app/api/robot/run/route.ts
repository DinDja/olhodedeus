import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { runRobotCycle } from "@/lib/backend/services/robot-service";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const report = runRobotCycle(body);

    return NextResponse.json({ report });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          error: "Payload invalido",
          details: error.flatten(),
        },
        { status: 400 },
      );
    }

    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }

    return NextResponse.json({ error: "Falha ao executar robo" }, { status: 500 });
  }
}
