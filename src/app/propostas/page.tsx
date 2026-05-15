"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Building2, Clock, DollarSign, ExternalLink, Loader2, MapPin, Radar } from "lucide-react";
import type { Opportunity } from "@/types/business";

export default function PropostasPage() {
  const [proposals, setProposals] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadProposals() {
    setLoading(true);
    try {
      const response = await fetch("/api/opportunities?stage=proposta", { cache: "no-store" });
      const data = (await response.json()) as { opportunities: Opportunity[] };
      setProposals(data.opportunities ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProposals();
  }, []);

  return (
    <main className="min-h-screen bg-transparent text-cyber-blue font-mono relative overflow-hidden">
      <div className="absolute inset-0 matrix-bg pointer-events-none opacity-70" />
      <div className="absolute inset-0 matrix-vignette pointer-events-none" />

      <section className="container mx-auto px-4 py-10 relative z-10">
        <div className="flex items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-cyber-pink tracking-widest">PROPOSTAS</h1>
            <p className="text-cyber-blue/70 mt-2">Oportunidades que estao na etapa de proposta comercial.</p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" className="btn-cyber px-4 py-2 text-xs" onClick={loadProposals}>
              RECARREGAR
            </button>
            <Link href="/" className="btn-cyber px-4 py-2 text-xs inline-flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              VOLTAR
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="card-cyber p-10 text-center">
            <Loader2 className="w-6 h-6 mx-auto mb-2 animate-spin text-cyber-blue" />
            <p className="text-cyber-blue/70">Carregando propostas...</p>
          </div>
        ) : proposals.length === 0 ? (
          <div className="card-cyber p-10 text-center">
            <p className="text-cyber-blue/70">Nenhuma proposta encontrada no momento.</p>
            <p className="text-cyber-blue/50 text-sm mt-2">
              Dica: na tela principal, mova uma oportunidade para etapa proposta para ela aparecer aqui.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {proposals.map((opportunity, index) => (
              <motion.article
                key={opportunity.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                className="card-cyber p-5"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h2 className="text-lg font-bold text-cyber-blue">{opportunity.companyName}</h2>
                    <div className="flex items-center gap-2 text-sm text-cyber-blue/70 mt-1">
                      <Building2 className="w-4 h-4" />
                      <span>{opportunity.sector} | {opportunity.projectType}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-cyber-green">{opportunity.fitScore}%</div>
                    <div className="text-xs text-cyber-blue/60">fit</div>
                  </div>
                </div>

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
                </div>

                <div className="text-xs text-cyber-blue/70 border border-cyber-blue/20 p-3">
                  {opportunity.nextAction}
                </div>

                <a
                  href={opportunity.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyber mt-3 px-3 py-2 text-xs inline-flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  ABRIR FONTE
                </a>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
