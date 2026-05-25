"use client";

import React, { useState } from "react";
import { AlertTriangle, ArrowRight, Flame, MessageSquare, Check, ShieldCheck } from "lucide-react";
import { showSuccess } from "@/utils/toast";

interface Opportunity {
  id: string;
  name: string;
  niche: string;
  flaws: string[];
  score: number;
  location: string;
  contactPerson: string;
  approachScript: string;
}

const mockTodayOpportunities: Opportunity[] = [
  {
    id: "op-1",
    name: "Sushi Prime Delivery",
    niche: "Gastronomia & Restaurantes",
    flaws: ["Sem site ou cardápio próprio", "Instagram sem link de WhatsApp", "Não aparece no Google Mapas"],
    score: 96,
    location: "São Paulo, SP",
    contactPerson: "Eduardo (Sócio Proprietário)",
    approachScript: "Olá Eduardo! Notei que o Sushi Prime é muito elogiado, mas vocês estão perdendo cerca de 30% dos pedidos diários por não terem um cardápio digital próprio e dependerem 100% de taxas do iFood. Montei uma estrutura rápida que resolve isso em 48h. Podemos conversar?"
  },
  {
    id: "op-2",
    name: "Clínica Sorriso & Arte",
    niche: "Saúde & Odontologia",
    flaws: ["Site lento no celular", "Sem pixel de anúncios instalado", "Instagram abandonado há 3 meses"],
    score: 93,
    location: "Rio de Janeiro, RJ",
    contactPerson: "Dra. Sandra Alencar",
    approachScript: "Dra. Sandra, tudo bem? Vi que sua clínica tem excelentes avaliações, mas seu site atual demora mais de 6 segundos para carregar no celular, fazendo vocês perderem pacientes que buscam no Google. Preparei um diagnóstico visual gratuito mostrando como corrigir isso."
  },
  {
    id: "op-3",
    name: "CrossFit Alpha Box",
    niche: "Fitness & Academias",
    flaws: ["Não responde mensagens do Google", "Sem página de captura de alunos", "Anúncios antigos desativados"],
    score: 91,
    location: "Belo Horizonte, MG",
    contactPerson: "Marcos (Head Coach)",
    approachScript: "Eai Marcos! Cara, tentei mandar mensagem no perfil do Google de vocês e está sem resposta automática. Muitos alunos desistem de agendar aula experimental por isso. Desenhei um fluxo simples de WhatsApp que capta e agenda esses alunos sozinho. Bora ver?"
  }
];

export const TodayOpportunities: React.FC = () => {
  const [selectedOp, setSelectedOp] = useState<Opportunity | null>(mockTodayOpportunities[0]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyScript = (script: string, id: string) => {
    navigator.clipboard.writeText(script);
    setCopiedId(id);
    showSuccess("Roteiro de abordagem copiado!");
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="space-y-10">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6">
        <div className="space-y-2">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Negócios detectados hoje
          </h3>
          <p className="text-xs text-neutral-400 max-w-lg leading-relaxed">
            Estes comércios locais possuem falhas graves no ar agora. Toque para revelar o diagnóstico e roteiro gerado por IA.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-neutral-400 font-medium">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
          <span>+42 novas oportunidades ativas</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Opportunities List formatted minimalistically */}
        <div className="lg:col-span-7 flex flex-col gap-2 justify-center">
          {mockTodayOpportunities.map((op) => {
            const isSelected = selectedOp?.id === op.id;
            return (
              <button
                key={op.id}
                onClick={() => setSelectedOp(op)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex items-center justify-between gap-4 border ${
                  isSelected
                    ? "bg-[#111] border-neutral-800"
                    : "bg-transparent border-transparent hover:border-neutral-900 hover:bg-[#0c0c0c]/40"
                }`}
              >
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white text-sm truncate">{op.name}</h4>
                    <span className="text-[10px] text-neutral-500 font-medium">
                      • {op.niche}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-red-400/80">
                    <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="truncate">{op.flaws[0]}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 flex-shrink-0 pl-4 border-l border-neutral-900">
                  <div className="text-right">
                    <span className="text-[9px] text-neutral-500 block uppercase font-semibold">Prioridade</span>
                    <span className="text-xs font-bold text-blue-400">{op.score}%</span>
                  </div>
                  
                  <div className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-all ${
                    isSelected ? "bg-white border-white text-black" : "bg-transparent border-neutral-900 text-neutral-500"
                  }`}>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Side: Clean text block */}
        <div className="lg:col-span-5 flex">
          {selectedOp && (
            <div className="w-full bg-[#0c0c0c] border border-neutral-900 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden text-left">
              <div className="space-y-4">
                <div className="border-b border-neutral-900 pb-3 space-y-1">
                  <span className="text-[9px] font-bold text-blue-400 uppercase tracking-wider block">
                    ROTEIRO DE CONVERSÃO
                  </span>
                  <h4 className="text-lg font-bold text-white tracking-tight">{selectedOp.name}</h4>
                  <p className="text-[10px] text-neutral-400">
                    Falar com: <span className="text-neutral-200 font-semibold">{selectedOp.contactPerson}</span>
                  </p>
                </div>

                <div className="bg-black/40 border border-neutral-900 rounded-xl p-4 text-xs text-neutral-300 leading-relaxed italic">
                  "{selectedOp.approachScript}"
                </div>
              </div>

              <button
                onClick={() => handleCopyScript(selectedOp.approachScript, selectedOp.id)}
                className="w-full mt-6 py-3 px-4 bg-white hover:bg-neutral-200 text-black rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                {copiedId === selectedOp.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Roteiro Copiado!
                  </>
                ) : (
                  <>
                    <MessageSquare className="w-3.5 h-3.5" />
                    Copiar Script
                  </>
                )}
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default TodayOpportunities;