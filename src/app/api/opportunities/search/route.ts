import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { searchOpportunities } from "@/lib/backend/services/opportunity-service";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const opportunities = searchOpportunities(body);

    return NextResponse.json({ opportunities });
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

    return NextResponse.json({ error: "Falha ao buscar oportunidades" }, { status: 500 });
  }
}
