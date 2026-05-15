import { NextResponse } from "next/server";
import {
  createOutreachMessage,
  getOpportunityById,
} from "@/lib/backend/services/opportunity-service";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const opportunity = getOpportunityById(id);

    if (!opportunity) {
      return NextResponse.json({ error: "Oportunidade nao encontrada" }, { status: 404 });
    }

    const message = createOutreachMessage(id);
    return NextResponse.json({ message });
  } catch {
    return NextResponse.json({ error: "Falha ao gerar mensagem de outreach" }, { status: 500 });
  }
}
