import { NextResponse } from "next/server";
import { listOpportunities, searchOpportunities } from "@/lib/backend/services/opportunity-service";
import { sourceSchema, stageSchema } from "@/lib/backend/validation";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const stageValue = searchParams.get("stage") ?? undefined;
  const sourceValue = searchParams.get("source") ?? undefined;
  const minFitValue = searchParams.get("minFitScore");
  const qValue = searchParams.get("q") ?? undefined;

  const stage = stageValue ? stageSchema.safeParse(stageValue) : undefined;
  const source = sourceValue ? sourceSchema.safeParse(sourceValue) : undefined;

  if (stage && !stage.success) {
    return NextResponse.json({ error: "stage invalido" }, { status: 400 });
  }

  if (source && !source.success) {
    return NextResponse.json({ error: "source invalido" }, { status: 400 });
  }

  const minFitScore = minFitValue ? Number(minFitValue) : undefined;

  const filters = {
    stage: stage?.success ? stage.data : undefined,
    source: source?.success ? source.data : undefined,
    minFitScore: Number.isFinite(minFitScore) ? minFitScore : undefined,
    q: qValue,
  };

  let opportunities = listOpportunities(filters);

  if (opportunities.length === 0) {
    searchOpportunities({
      query: qValue,
      limit: 25,
    });

    opportunities = listOpportunities(filters);
  }

  return NextResponse.json({ opportunities });
}
