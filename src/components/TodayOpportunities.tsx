"use client";

import React, { useState } from "react";
import { Sparkles, AlertTriangle, ArrowRight, Flame, MessageSquare, Check, ShieldCheck } from "lucide-react";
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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-900 pb-8">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-neutral-900 text-blue-400 border border-neutral-800">
            <Flame className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            Oportunidades Quentes
          </span>
          <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-white font-sans">
            Negócios detectados hoje
          </h3>
          <p className="text-sm text-neutral-400 max-w-lg">
            Estes comércios locais possuem falhas graves no ar agora. Toque para revelar o diagnóstico e script de vendas gerado por IA.
          </p>
        </div>

        {/* Clean counter badge */}
        <div className="flex items-center gap-2 px-3.5 py-2 bg-neutral-950/80 border border-neutral-900 rounded-2xl text-xs font-mono text-neutral-400">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span>+42 novas oportunidades ativas</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Opportunities List formatted as elegant Linear-like rows */}
        <div className="lg:col-span-7 flex flex-col gap-3 justify-center">
          {mockTodayOpportunities.map((op) => {
            const isSelected = selectedOp?.id === op.id;
            return (
              <button
                key={op.id}
                onClick={() => setSelectedOp(op)}
                className={`w-full text-left p-5 rounded-2xl transition-all duration-300 flex items-center justify-between gap-4 border relative overflow-hidden ${
                  isSelected
                    ? "bg-neutral-900/60 border-blue-500/40 shadow-[0_0_20px_rgba(59,130,246,0.1)]"
                    : "bg-neutral-950/40 border-neutral-900/60 hover:border-neutral-800 hover:bg-neutral-900/30"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-500" />
                )}

                <div className="space-y-2.5 flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h4 className="font-bold text-white text-base truncate">{op.name}</h4>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-neutral-900 text-neutral-400 border border-neutral-800 font-medium">
                      {op.niche}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-red-400 font-medium">
                    <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0" />
                    <span className="truncate">{op.flaws[0]}</span>
                  </div>
                </div>

                {/* Metric Alignments fixed */}
                <div className="flex items-center gap-6 flex-shrink-0 pl-4 border-l border-neutral-900">
                  <div className="text-right">
                    <span className="text-[9px] text-neutral-500 block uppercase tracking-wider font-semibold">Score</span>
                    <span className="text-base font-black text-blue-400">{op.score}%</span>
                  </div>
                  
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                    isSelected ? "bg-blue-600 border-blue-500 text-white" : "bg-neutral-950 border-neutral-900 text-neutral-500"
                  }`}>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Side: Copier Display structured like a Premium Tool panel */}
        <div className="lg:col-span-5 flex">
          {selectedOp ? (
            <div className="w-full bg-neutral-900/40 border border-neutral-800/80 rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-5">
                <div className="border-b border-neutral-800/80 pb-4 space-y-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-blue-950/60 border border-blue-800/40 text-[10px] font-bold text-blue-400 uppercase tracking-wider">
                    <ShieldCheck className="w-3 h-3" />
                    Argumento de Alta Conversão
                  </span>
                  <h4 className="text-xl font-black text-white tracking-tight">{selectedOp.name}</h4>
                  <p className="text-xs text-neutral-400">
                    Falar diretamente com: <span className="text-white font-semibold">{selectedOp.contactPerson}</span>
                  </p>
                </div>

                {/* Interactive Script Block */}
                <div className="relative">
                  <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-5 font-serif leading-relaxed text-sm text-neutral-300 italic">
                    "{selectedOp.approachScript}"
                  </div>
                </div>
              </div>

              {/* Copy Action button */}
              <button
                onClick={() => handleCopyScript(selectedOp.approachScript, selectedOp.id)}
                className="w-full mt-6 py-3.5 px-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-xl font-bold text-xs transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(59,130,246,0.15)] hover:translate-y-[-1px]"
              >
                {copiedId === selectedOp.id ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    Copiado para o WhatsApp!
                  </>
                ) : (
                  <>
                    <MessageSquare className="w-4 h-4" />
                    Copiar Script de Abordagem
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="w-full border border-dashed border-neutral-800 rounded-3xl p-8 text-center flex flex-col items-center justify-center h-full min-h-[280px]">
              <Sparkles className="w-6 h-6 text-neutral-700 mb-2 animate-pulse" />
              <p className="text-xs text-neutral-500">Selecione uma empresa à esquerda para gerar o script estratégico.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default TodayOpportunities;