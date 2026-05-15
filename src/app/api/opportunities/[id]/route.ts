import { NextResponse } from "next/server";
import { ZodError } from "zod";
import {
  getOpportunityById,
  updateOpportunity,
} from "@/lib/backend/services/opportunity-service";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const opportunity = getOpportunityById(id);

  if (!opportunity) {
    return NextResponse.json({ error: "Oportunidade nao encontrada" }, { status: 404 });
  }

  return NextResponse.json({ opportunity });
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const opportunity = updateOpportunity(id, body);

    return NextResponse.json({ opportunity });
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

    if (error instanceof Error && error.message === "Opportunity not found") {
      return NextResponse.json({ error: "Oportunidade nao encontrada" }, { status: 404 });
    }

    return NextResponse.json({ error: "Falha ao atualizar oportunidade" }, { status: 500 });
  }
}
