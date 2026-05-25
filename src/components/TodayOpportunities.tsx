"use client";

import React, { useState } from "react";
import { Sparkles, AlertTriangle, ArrowRight, Flame, MessageSquare, Check } from "lucide-react";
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
    <div className="space-y-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-neutral-900 text-blue-400 border border-neutral-850">
            <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Radar de Oportunidades
          </span>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans">
            Negócios detectados hoje
          </h3>
          <p className="text-sm text-neutral-400 max-w-lg">
            Estes comércios locais possuem falhas graves no ar agora. Toque para revelar o script perfeito.
          </p>
        </div>

        {/* Clean counter badge */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-neutral-950/40 border border-neutral-900 rounded-2xl text-xs font-mono text-neutral-400">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span>+42 novas oportunidades ativas na região</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive list (Transparent design, less boxed borders) */}
        <div className="lg:col-span-7 space-y-4">
          {mockTodayOpportunities.map((op) => {
            const isSelected = selectedOp?.id === op.id;
            return (
              <div
                key={op.id}
                onClick={() => setSelectedOp(op)}
                className={`p-5 rounded-2xl transition-all duration-300 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden ${
                  isSelected
                    ? "bg-neutral-900/60 border border-neutral-800 shadow-[0_4px_30px_rgba(59,130,246,0.05)]"
                    : "bg-transparent border border-transparent hover:border-neutral-900 hover:bg-neutral-950/30"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
                )}

                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h4 className="font-bold text-white text-base">{op.name}</h4>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-neutral-900 text-neutral-400 border border-neutral-850">
                      {op.niche}
                    </span>
                  </div>

                  <div className="space-y-1">
                    {op.flaws.slice(0, 1).map((flaw, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-neutral-400">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-500/80 flex-shrink-0" />
                        <span>{flaw}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6">
                  <div className="text-right">
                    <span className="text-[10px] text-neutral-500 block uppercase tracking-wider">Opportunity Score</span>
                    <span className="text-sm font-extrabold text-blue-400">{op.score}%</span>
                  </div>
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                    isSelected ? "bg-blue-600 border-blue-400 text-white" : "bg-neutral-950 border-neutral-900 text-neutral-500"
                  }`}>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: AI Instant Script Showcase (Framed beautifully) */}
        <div className="lg:col-span-5">
          {selectedOp ? (
            <div className="bg-neutral-950/40 border border-neutral-900 rounded-3xl p-6 space-y-6 relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="border-b border-neutral-900 pb-4 space-y-1.5">
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block">
                  Cópia de abordagem pronta
                </span>
                <h4 className="text-xl font-bold text-white">{selectedOp.name}</h4>
                <p className="text-xs text-neutral-500">
                  Falar com: <span className="text-neutral-300 font-medium">{selectedOp.contactPerson}</span>
                </p>
              </div>

              {/* Dynamic Persuasive Script Box */}
              <div className="space-y-2 bg-neutral-950 border border-neutral-900 rounded-2xl p-4 font-sans leading-relaxed text-xs text-neutral-300 italic">
                "{selectedOp.approachScript}"
              </div>

              {/* Call to Actions */}
              <button
                onClick={() => handleCopyScript(selectedOp.approachScript, selectedOp.id)}
                className="w-full py-3.5 px-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-xl font-bold text-xs transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(59,130,246,0.15)]"
              >
                {copiedId === selectedOp.id ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    Roteiro Copiado!
                  </>
                ) : (
                  <>
                    <MessageSquare className="w-4 h-4" />
                    Copiar Script de Vendas
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="border border-dashed border-neutral-900 rounded-3xl p-8 text-center flex flex-col items-center justify-center h-[260px]">
              <Sparkles className="w-6 h-6 text-neutral-700 mb-2 animate-pulse" />
              <p className="text-xs text-neutral-500">Selecione uma empresa à esquerda para ver a estratégia.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodayOpportunities;