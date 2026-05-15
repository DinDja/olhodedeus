"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, Layers, Target, Wallet, ArrowRight } from "lucide-react";

interface ProfileSetupProps {
  onProfileComplete: (profile: BusinessProfileInput) => void;
}

export interface BusinessProfileInput {
  companyName: string;
  contactName: string;
  email: string;
  website: string;
  services: string[];
  products: string[];
  idealClientProfiles: string[];
  regions: string[];
  minBudget: number;
  maxBudget: number;
  differentiators: string;
}

export default function ProfileSetup({ onProfileComplete }: ProfileSetupProps) {
  const [step, setStep] = useState(0);
  const [formError, setFormError] = useState<string | null>(null);
  const [profile, setProfile] = useState<BusinessProfileInput>({
    companyName: "",
    contactName: "",
    email: "",
    website: "",
    services: [],
    products: [],
    idealClientProfiles: [],
    regions: [],
    minBudget: 15000,
    maxBudget: 250000,
    differentiators: "",
  });

  const [serviceInput, setServiceInput] = useState("");
  const [productInput, setProductInput] = useState("");
  const [icpInput, setIcpInput] = useState("");
  const [regionInput, setRegionInput] = useState("");

  const steps = [
    {
      icon: Building2,
      title: "Empresa",
      fields: [
        { name: "companyName", label: "Empresa", type: "text", placeholder: "Ex: Nexus Tech" },
        { name: "contactName", label: "Responsavel comercial", type: "text", placeholder: "Ex: Ana Silva" },
        { name: "email", label: "Email comercial", type: "email", placeholder: "comercial@suaempresa.com" },
        { name: "website", label: "Website", type: "text", placeholder: "https://suaempresa.com" },
      ],
    },
    {
      icon: Layers,
      title: "Oferta",
      fields: [
        {
          name: "differentiators",
          label: "Diferenciais",
          type: "text",
          placeholder: "Ex: squad senior, entrega rapida e foco em resultado",
        },
      ],
    },
    {
      icon: Target,
      title: "ICP",
      fields: [],
    },
    {
      icon: Wallet,
      title: "Faixa de ticket",
      fields: [
        { name: "minBudget", label: "Ticket minimo (R$)", type: "number", placeholder: "15000" },
        { name: "maxBudget", label: "Ticket maximo (R$)", type: "number", placeholder: "250000" },
      ],
    },
  ];

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const validateCurrentStep = (): string | null => {
    if (step === 0) {
      if (!profile.companyName.trim()) return "Preencha o nome da empresa";
      if (!profile.contactName.trim()) return "Preencha o responsavel comercial";
      if (!profile.email.trim()) return "Preencha o email comercial";
      if (!isValidEmail(profile.email)) return "Informe um email valido";
      return null;
    }

    if (step === 1) {
      if (!profile.differentiators.trim()) return "Informe os diferenciais da empresa";
      if (!profile.services.length) return "Adicione ao menos 1 servico principal";
      return null;
    }

    if (step === 2) {
      if (!profile.idealClientProfiles.length) return "Adicione ao menos 1 ICP";
      if (!profile.regions.length) return "Adicione ao menos 1 regiao de atuacao";
      return null;
    }

    if (step === 3) {
      if (profile.minBudget <= 0) return "Ticket minimo deve ser maior que zero";
      if (profile.maxBudget <= 0) return "Ticket maximo deve ser maior que zero";
      if (profile.maxBudget < profile.minBudget) return "Ticket maximo deve ser maior ou igual ao minimo";
      return null;
    }

    return null;
  };

  const handleNext = () => {
    const validationError = validateCurrentStep();
    if (validationError) {
      setFormError(validationError);
      return;
    }

    setFormError(null);

    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onProfileComplete(profile);
    }
  };

  const addItem = (
    key: "services" | "products" | "idealClientProfiles" | "regions",
    value: string,
    reset: () => void,
  ) => {
    const normalized = value.trim();
    if (!normalized) return;

    const list = profile[key];
    if (list.includes(normalized)) {
      reset();
      return;
    }

    setProfile({ ...profile, [key]: [...list, normalized] });
    setFormError(null);
    reset();
  };

  const removeItem = (
    key: "services" | "products" | "idealClientProfiles" | "regions",
    value: string,
  ) => {
    setProfile({
      ...profile,
      [key]: profile[key].filter((item) => item !== value),
    });
    setFormError(null);
  };

  const currentStep = steps[step];
  const StepIcon = currentStep.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto"
    >
      <div className="card-cyber p-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {steps.map((s, i) => (
              <div
                key={i}
                className={`flex-1 h-1 ${
                  i <= step ? "bg-cyber-blue" : "bg-cyber-blue/20"
                } ${i > 0 ? "ml-2" : ""} transition-all duration-300`}
              />
            ))}
          </div>
          <p className="text-cyber-blue/70 text-sm font-mono text-center">
            PASSO {step + 1} DE {steps.length}
          </p>
        </div>

        {/* Step Content */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <StepIcon className="w-8 h-8 text-cyber-pink" />
            <h3 className="text-2xl font-bold font-mono text-cyber-blue">
              {currentStep.title}
            </h3>
          </div>

          <div className="space-y-4">
            {currentStep.fields.map((field) => (
              <div key={field.name}>
                <label className="block text-cyber-blue font-mono mb-2">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  className="input-cyber w-full"
                  value={String(profile[field.name as keyof BusinessProfileInput] ?? "")}
                  onChange={(e) => {
                    setProfile({
                      ...profile,
                      [field.name]: field.type === "number" ? Number(e.target.value || 0) : e.target.value,
                    });
                    setFormError(null);
                  }}
                />
              </div>
            ))}

            {/* Oferta */}
            {step === 1 && (
              <div>
                <label className="block text-cyber-blue font-mono mb-2">
                  Servicos principais
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Ex: Desenvolvimento SaaS"
                    className="input-cyber flex-1"
                    value={serviceInput}
                    onChange={(e) => {
                      setServiceInput(e.target.value);
                      setFormError(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addItem("services", serviceInput, () => setServiceInput(""));
                      }
                    }}
                  />
                  <button
                    onClick={() => addItem("services", serviceInput, () => setServiceInput(""))}
                    className="btn-cyber px-4"
                    type="button"
                  >
                    +
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {profile.services.map((service) => (
                    <motion.span
                      key={service}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="px-3 py-1 bg-cyber-blue/20 border border-cyber-blue/50 
                               text-cyber-blue font-mono text-sm flex items-center gap-2
                               hover:bg-cyber-blue/30 cursor-pointer"
                      onClick={() => removeItem("services", service)}
                    >
                      {service}
                      <span className="text-cyber-pink">×</span>
                    </motion.span>
                  ))}
                </div>

                <label className="block text-cyber-blue font-mono mb-2 mt-6">Produtos</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Ex: Plataforma white-label"
                    className="input-cyber flex-1"
                    value={productInput}
                    onChange={(e) => {
                      setProductInput(e.target.value);
                      setFormError(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addItem("products", productInput, () => setProductInput(""));
                      }
                    }}
                  />
                  <button
                    onClick={() => addItem("products", productInput, () => setProductInput(""))}
                    className="btn-cyber px-4"
                    type="button"
                  >
                    +
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {profile.products.map((product) => (
                    <button
                      key={product}
                      type="button"
                      className="px-3 py-1 bg-cyber-green/10 border border-cyber-green/40 text-cyber-green font-mono text-sm"
                      onClick={() => removeItem("products", product)}
                    >
                      {product} ×
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ICP */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-cyber-blue font-mono mb-2">Perfil de cliente ideal</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ex: PMEs com processos manuais"
                      className="input-cyber flex-1"
                      value={icpInput}
                      onChange={(e) => {
                        setIcpInput(e.target.value);
                        setFormError(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addItem("idealClientProfiles", icpInput, () => setIcpInput(""));
                        }
                      }}
                    />
                    <button
                      onClick={() => addItem("idealClientProfiles", icpInput, () => setIcpInput(""))}
                      className="btn-cyber px-4"
                      type="button"
                    >
                      +
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {profile.idealClientProfiles.map((icp) => (
                      <button
                        key={icp}
                        type="button"
                        className="px-3 py-1 bg-cyber-pink/10 border border-cyber-pink/40 text-cyber-pink font-mono text-sm"
                        onClick={() => removeItem("idealClientProfiles", icp)}
                      >
                        {icp} ×
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-cyber-blue font-mono mb-2">Regioes de atuacao</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ex: Brasil, Sao Paulo, Remoto"
                      className="input-cyber flex-1"
                      value={regionInput}
                      onChange={(e) => {
                        setRegionInput(e.target.value);
                        setFormError(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addItem("regions", regionInput, () => setRegionInput(""));
                        }
                      }}
                    />
                    <button
                      onClick={() => addItem("regions", regionInput, () => setRegionInput(""))}
                      className="btn-cyber px-4"
                      type="button"
                    >
                      +
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {profile.regions.map((region) => (
                      <button
                        key={region}
                        type="button"
                        className="px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/40 text-cyber-blue font-mono text-sm"
                        onClick={() => removeItem("regions", region)}
                      >
                        {region} ×
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {formError && (
            <p className="mt-4 text-sm text-cyber-pink font-mono">
              {formError}
            </p>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              className="btn-cyber px-6"
              disabled={step === 0}
            >
              ← VOLTAR
            </button>
            <button
              onClick={handleNext}
              className="btn-cyber px-6 flex items-center gap-2"
            >
              {step === steps.length - 1 ? "INICIAR" : "PRÓXIMO"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
