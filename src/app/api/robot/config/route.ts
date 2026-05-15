import { NextResponse } from "next/server";
import { ZodError } from "zod";
import {
  getRobotConfig,
  updateRobotConfig,
} from "@/lib/backend/services/robot-service";

export async function GET() {
  return NextResponse.json({ config: getRobotConfig() });
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const config = updateRobotConfig(body);

    return NextResponse.json({ config });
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

    return NextResponse.json({ error: "Falha ao atualizar configuracao do robo" }, { status: 500 });
  }
}
