import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { getProfile, updateProfile } from "@/lib/backend/services/profile-service";

export async function GET() {
  return NextResponse.json({ profile: getProfile() });
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const profile = updateProfile(body);
    return NextResponse.json({ profile });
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

    return NextResponse.json({ error: "Falha ao atualizar perfil" }, { status: 500 });
  }
}
