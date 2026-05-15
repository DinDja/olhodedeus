"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Clock,
  DollarSign,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Radar,
} from "lucide-react";
import type { Opportunity, OpportunityStage } from "@/types/business";

export default function JobsList() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [actingId, setActingId] = useState<string | null>(null);
  const [outreachById, setOutreachById] = useState<Record<string, string>>({});

  async function loadOpportunities() {
    setLoading(true);
    try {
      const response = await fetch("/api/opportunities", { cache: "no-store" });
      const data = (await response.json()) as { opportunities: Opportunity[] };
      setOpportunities(data.opportunities ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOpportunities();
  }, []);

  const moveStage = async (id: string, stage: OpportunityStage) => {
    setActingId(id);
    try {
      await fetch(`/api/opportunities/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage }),
      });
      await loadOpportunities();
    } finally {
      setActingId(null);
    }
  };

  const generateOutreach = async (id: string) => {
    setActingId(id);
    try {
      const response = await fetch(`/api/opportunities/${id}/outreach`, {
        method: "POST",
      });

      const data = (await response.json()) as { message?: string };
      if (data.message) {
        setOutreachById((prev) => ({ ...prev, [id]: data.message ?? "" }));
      }

      await loadOpportunities();
    } finally {
      setActingId(null);
    }
  };

  const getFitColor = (fit: number) => {
    if (fit >= 90) return "text-cyber-green";
    if (fit >= 75) return "text-cyber-blue";
    return "text-cyber-pink";
  };

  const stageClass: Record<OpportunityStage, string> = {
    nova: "border-cyber-blue/40 text-cyber-blue",
    qualificada: "border-cyber-green/40 text-cyber-green",
    proposta: "border-cyber-pink/40 text-cyber-pink",
    negociacao: "border-cyber-pink/60 text-cyber-pink",
    ganha: "border-cyber-green text-cyber-green",
    perdida: "border-gray-500/60 text-gray-400",
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {loading ? (
          <div className="text-center py-12 text-cyber-blue/70 font-mono">
            <Loader2 className="w-6 h-6 mx-auto mb-2 animate-spin" />
            Carregando oportunidades...
          </div>
        ) : opportunities.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-cyber-blue/50 font-mono">
              Nenhuma oportunidade encontrada ainda.
              <br />
              Execute o robo para abastecer o pipeline.
            </p>
          </div>
        ) : (
          opportunities.map((opportunity, index) => (
            <motion.div
              key={opportunity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-cyber-dark/50 border border-cyber-blue/30 p-4 hover:border-cyber-blue/60 
                       transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]"
            >
              {/* Match Score */}
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h4 className="font-bold text-cyber-blue mb-1">{opportunity.companyName}</h4>
                  <div className="flex items-center gap-2 text-sm text-cyber-blue/70">
                    <Building2 className="w-4 h-4" />
                    <span>{opportunity.sector} | {opportunity.projectType}</span>
                  </div>
                </div>
                <div className={`text-right ${getFitColor(opportunity.fitScore)}`}>
                  <div className="text-2xl font-bold font-mono">{opportunity.fitScore}%</div>
                  <div className="text-xs">fit</div>
                </div>
              </div>

              {/* Job Details */}
              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center gap-2 text-cyber-blue/70">
                  <MapPin className="w-4 h-4" />
                  <span>{opportunity.location}</span>
                </div>
                <div className="flex items-center gap-2 text-cyber-green">
                  <DollarSign className="w-4 h-4" />
                  <span>R$ {opportunity.estimatedBudget.toLocaleString("pt-BR")}</span>
                </div>
                <div className="flex items-center gap-2 text-cyber-blue/70">
                  <Clock className="w-4 h-4" />
                  <span>{opportunity.timeframeDays} dias</span>
                </div>
                <div className="flex items-center gap-2 text-cyber-blue/70">
                  <Radar className="w-4 h-4" />
                  <span>fonte: {opportunity.source}</span>
                </div>
                <span className={`inline-flex px-2 py-1 border text-xs uppercase font-mono ${stageClass[opportunity.stage]}`}>
                  {opportunity.stage}
                </span>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => moveStage(opportunity.id, "qualificada")}
                  disabled={actingId === opportunity.id}
                  className="btn-cyber py-2 text-xs"
                >
                  QUALIFICAR (MANUAL)
                </button>
                <button
                  onClick={() => moveStage(opportunity.id, "proposta")}
                  disabled={actingId === opportunity.id}
                  className="btn-cyber py-2 text-xs"
                >
                  PROPOSTA (MANUAL)
                </button>
                <button
                  onClick={() => moveStage(opportunity.id, "negociacao")}
                  disabled={actingId === opportunity.id}
                  className="btn-cyber py-2 text-xs"
                >
                  NEGOCIAR
                </button>
                <a
                  href={opportunity.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyber py-2 text-xs inline-flex items-center justify-center gap-1"
                >
                  <ExternalLink className="w-3 h-3" />
                  ABRIR FONTE
                </a>
                <button
                  onClick={() => generateOutreach(opportunity.id)}
                  disabled={actingId === opportunity.id}
                  className="btn-cyber py-2 text-xs flex items-center justify-center gap-1 col-span-2"
                >
                  {actingId === opportunity.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <Mail className="w-3 h-3" />}
                  RASCUNHO OUTREACH
                </button>
              </div>

              {outreachById[opportunity.id] && (
                <div className="mt-3 p-3 bg-cyber-blue/10 border border-cyber-blue/30 text-xs font-mono text-cyber-blue whitespace-pre-wrap max-h-48 overflow-y-auto">
                  {outreachById[opportunity.id]}
                </div>
              )}
              <div className="mt-3 text-xs text-cyber-blue/60 font-mono">{opportunity.nextAction}</div>
              <div className="mt-2 flex flex-wrap gap-1">
                {opportunity.tags.map((tag) => (
                  <span key={`${opportunity.id}-${tag}`} className="px-2 py-1 border border-cyber-blue/20 text-cyber-blue/70 text-[10px] uppercase font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
