"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Bot, Loader2, Play, RefreshCcw, ShieldCheck, ToggleLeft, ToggleRight } from "lucide-react";
import type { AutomationConfig, RobotRunReport, RobotStatus } from "@/types/business";

interface RobotControlProps {
  onCycleComplete: () => void;
}

export default function RobotControl({ onCycleComplete }: RobotControlProps) {
  const [status, setStatus] = useState<RobotStatus | null>(null);
  const [config, setConfig] = useState<AutomationConfig | null>(null);
  const [query, setQuery] = useState("");
  const [dryRun, setDryRun] = useState(false);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastReport, setLastReport] = useState<RobotRunReport | null>(null);

  async function loadStatus() {
    setLoading(true);
    setError(null);

    try {
      const [statusResponse, configResponse] = await Promise.all([
        fetch("/api/robot/status", { cache: "no-store" }),
        fetch("/api/robot/config", { cache: "no-store" }),
      ]);

      const statusData = (await statusResponse.json()) as { status: RobotStatus };
      const configData = (await configResponse.json()) as { config: AutomationConfig };

      setStatus(statusData.status);
      setConfig(configData.config);
      setLastReport(statusData.status.lastRun ?? null);
    } catch {
      setError("Falha ao carregar status do robo");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStatus();
  }, []);

  const runRobot = async () => {
    setRunning(true);
    setError(null);

    try {
      const response = await fetch("/api/robot/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: query.trim() || undefined,
          dryRun,
          limit: 15,
        }),
      });

      const data = (await response.json()) as { report?: RobotRunReport; error?: string };

      if (!response.ok || !data.report) {
        throw new Error(data.error || "Falha ao executar robo");
      }

      setLastReport(data.report);
      await loadStatus();
      onCycleComplete();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao executar robo");
    } finally {
      setRunning(false);
    }
  };

  const toggleAutomation = async () => {
    if (!config) return;

    setError(null);
    try {
      const nextConfig: AutomationConfig = {
        ...config,
        automationEnabled: !config.automationEnabled,
      };

      const response = await fetch("/api/robot/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextConfig),
      });

      if (!response.ok) {
        throw new Error("Nao foi possivel atualizar o modo de automacao");
      }

      setConfig(nextConfig);
      await loadStatus();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao atualizar configuracao");
    }
  };

  if (loading) {
    return (
      <div className="card-cyber p-6 h-full flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-cyber-blue animate-spin" />
      </div>
    );
  }

  return (
    <div className="card-cyber p-6 h-full flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
        </div>
        <button type="button" className="btn-cyber px-3 py-1 text-xs" onClick={loadStatus}>
          <RefreshCcw className="w-4 h-4" />
        </button>
      </div>

      {status && (
        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
          <div className="p-2 border border-cyber-blue/20 text-cyber-blue">TOTAL: {status.totalOpportunities}</div>
          <div className="p-2 border border-cyber-blue/20 text-cyber-blue">NOVAS: {status.pipeline.nova}</div>
          <div className="p-2 border border-cyber-green/20 text-cyber-green">QUALIFICADAS: {status.pipeline.qualificada}</div>
          <div className="p-2 border border-cyber-pink/20 text-cyber-pink">PROPOSTAS: {status.pipeline.proposta}</div>
          <div className="p-2 border border-cyber-blue/20 text-cyber-blue">NEGOCIACAO: {status.pipeline.negociacao}</div>
          <div className="p-2 border border-cyber-green/20 text-cyber-green">GANHAS: {status.pipeline.ganha}</div>
        </div>
      )}

      {config && (
        <div className="border border-cyber-blue/20 p-3 flex items-center justify-between">
          <div className="text-xs font-mono text-cyber-blue">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Prospeccao automatica</span>
            </div>
            <div className="mt-1 text-cyber-blue/70">
              Alta prioridade em {config.highPriorityThreshold}% e media prioridade em {config.mediumPriorityThreshold}%
            </div>
          </div>
          <button type="button" onClick={toggleAutomation} className="text-cyber-green">
            {config.automationEnabled ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8" />}
          </button>
        </div>
      )}

      <div className="space-y-3">
        <label className="block text-cyber-blue font-mono text-sm">Filtro rapido do ciclo</label>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="input-cyber w-full"
          placeholder="Ex: varejo saas, integracao erp, automacao comercial"
        />

        <label className="flex items-center gap-2 text-xs text-cyber-blue/80 font-mono">
          <input type="checkbox" checked={dryRun} onChange={(e) => setDryRun(e.target.checked)} />
          Dry run (somente simulacao de prospeccao)
        </label>

        <button
          type="button"
          className="btn-cyber w-full flex items-center justify-center gap-2"
          onClick={runRobot}
          disabled={running}
        >
          {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
          {running ? "Executando ciclo..." : "Executar ciclo de prospeccao"}
        </button>
      </div>

      {error && <p className="text-cyber-pink text-xs font-mono">{error}</p>}

      {lastReport && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-cyber-green/20 p-3 text-xs font-mono text-cyber-green/90 space-y-1"
        >
          <div>Ultima execucao: {new Date(lastReport.finishedAt).toLocaleString("pt-BR")}</div>
          <div>Leads: {lastReport.leadsFound} | Alta prioridade: {lastReport.highPriority} | Media: {lastReport.mediumPriority}</div>
          <div>Acoes geradas: {lastReport.actions.length} | Erros: {lastReport.errors.length}</div>
        </motion.div>
      )}
    </div>
  );
}
