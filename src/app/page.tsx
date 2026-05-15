"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import { Cpu, Radar, Settings2, Workflow } from "lucide-react";
import ProfileSetup, { type BusinessProfileInput } from "@/components/ProfileSetup";
import JobsList from "@/components/JobsList";
import RobotControl from "@/components/RobotControl";
import bigEyeAnimation from "../../big eye.json";

export default function Home() {
  const [showProfileSetup, setShowProfileSetup] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  async function saveBusinessProfile(profile: BusinessProfileInput) {
    setSaveError(null);
    setIsSavingProfile(true);

    try {
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });

      if (!response.ok) {
        const errorPayload = (await response.json()) as {
          error?: string;
          details?: {
            fieldErrors?: Record<string, string[]>;
          };
        };

        const fieldErrors = errorPayload.details?.fieldErrors ?? {};
        const firstFieldError = Object.values(fieldErrors)
          .flat()
          .find((msg) => Boolean(msg));

        throw new Error(firstFieldError || errorPayload.error || "Nao foi possivel salvar o perfil comercial");
      }

      setShowProfileSetup(false);
      setRefreshKey((prev) => prev + 1);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Falha ao salvar perfil");
    } finally {
      setIsSavingProfile(false);
    }
  }

  return (
    <main className="min-h-screen bg-transparent text-cyber-green relative overflow-hidden font-mono">
      <div className="absolute inset-0 matrix-bg pointer-events-none opacity-70" />
      <div className="absolute inset-0 matrix-vignette pointer-events-none" />

      <motion.header
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b border-cyber-green/40 backdrop-blur-md bg-black/80 sticky top-0 z-40"
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8">
              <Lottie animationData={bigEyeAnimation} loop={true} className="w-full h-full" />
            </div>
            <h1 className="text-2xl font-bold tracking-widest text-white">
              O OLHO DE <span className="text-cyber-pink">DEUS</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/propostas"
              className="btn-cyber px-4 py-1 text-xs tracking-widest"
            >
              VER PROPOSTAS
            </Link>
            <div className="flex items-center gap-2 text-cyber-green border border-cyber-green/30 px-3 py-1 rounded bg-cyber-green/10 text-xs tracking-widest">
              <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
               ONLINE
            </div>
          </div>
        </div>
      </motion.header>

      <section className="container mx-auto px-4 py-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter uppercase">
            <span className="text-cyber-blue text-glow-blue">Olho</span>
            <br />
            <span className="text-cyber-pink text-glow-pink">de Deus</span>
            <br />
            <span className="text-cyber-green text-glow-green"></span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
            {[
              { icon: Radar, text: "Varredura de mercado", color: "text-cyber-blue" },
              { icon: Workflow, text: "Priorizacao de leads", color: "text-cyber-pink" },
              { icon: Cpu, text: "Inteligencia comercial", color: "text-cyber-green" },
            ].map((item) => (
              <div key={item.text} className="card-cyber p-6 flex flex-col items-center gap-4 border-t-4 border-cyber-blue/40">
                <item.icon className={`w-10 h-10 ${item.color}`} />
                <span className="font-bold text-sm tracking-widest text-center">{item.text}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              className="btn-cyber px-5 py-2 text-sm flex items-center gap-2"
              onClick={() => {
                setSaveError(null);
                setShowProfileSetup((prev) => !prev);
              }}
            >
              <Settings2 className="w-4 h-4" />
              {showProfileSetup ? "FECHAR AJUSTES" : "AJUSTAR PERFIL (OPCIONAL)"}
            </button>
          </div>
        </motion.div>

        {showProfileSetup && (
          <div className="mb-10">
            <ProfileSetup onProfileComplete={saveBusinessProfile} />
            {isSavingProfile && <p className="text-center mt-4 text-cyber-blue">Salvando perfil...</p>}
            {saveError && <p className="text-center mt-4 text-cyber-pink">{saveError}</p>}
          </div>
        )}
      </section>

      <section className="container mx-auto px-4 pb-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <RobotControl onCycleComplete={() => setRefreshKey((prev) => prev + 1)} />
          </div>

          <div className="lg:col-span-2 card-cyber p-6 h-[calc(100vh-180px)] flex flex-col">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-cyber-pink/30">
              <h3 className="text-xl font-bold tracking-widest text-cyber-pink">OPORTUNIDADES MAPEADAS</h3>
              <button
                type="button"
                className="btn-cyber px-4 py-1 text-xs"
                onClick={() => setRefreshKey((prev) => prev + 1)}
              >
                RECARREGAR
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <JobsList key={refreshKey} />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-cyber-green/20 mt-20 py-8 bg-black/90 relative z-10">
        <div className="container mx-auto px-4 text-center">
          <p className="text-cyber-green/60 text-sm tracking-widest">© 2026 O OLHO DE DEUS // AUTONOMOUS SALES OPS</p>
          <p className="text-cyber-blue/40 text-xs mt-2 uppercase tracking-[0.3em]">Escaneia. Prioriza. Entrega leads.</p>
        </div>
      </footer>
    </main>
  );
}