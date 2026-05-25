"use client";

import React, { useState } from "react";
import { Sparkles, AlertTriangle, ArrowRight, ShieldCheck, Flame, MessageSquare, Check, Mail, PhoneCall } from "lucide-react";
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
  },
  {
    id: "op-4",
    name: "Boutique Bella Donna",
    niche: "Moda & Varejo Local",
    flaws: ["Sem e-commerce integrado", "Não faz anúncios para a região", "Falta botão de compra direta"],
    score: 89,
    location: "Curitiba, PR",
    contactPerson: "Karina Lima (Fundadora)",
    approachScript: "Oi Karina! Seu Instagram tem roupas lindas, mas sem um link direto para fechar a compra rápida no Pix, o cliente desiste. Criei um mini-checkout otimizado para o seu nicho que aumenta as vendas em 40%. Quer dar uma olhada?"
  }
];

export const TodayOpportunities: React.FC = () => {
  const [selectedOp, setSelectedOp] = useState<Opportunity | null>(mockTodayOpportunities[0]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyScript = (script: string, id: string) => {
    navigator.clipboard.writeText(script);
    setCopiedId(id);
    showSuccess("Roteiro de abordagem altamente persuasivo copiado!");
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-3">
            <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Radar de Falhas Digitais Ativo
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Oportunidades encontradas hoje
          </h3>
          <p className="text-sm text-neutral-400 max-w-xl mt-1">
            Empresas reais que estão <strong className="text-white">perdendo clientes agora mesmo</strong> por falhas digitais simples. Toque em qualquer uma para ver o plano de ataque.
          </p>
        </div>

        <div className="flex gap-4 text-xs font-mono bg-neutral-900/40 border border-neutral-800/80 px-4 py-2.5 rounded-xl text-neutral-400">
          <div>
            Disparadores hoje: <span className="text-emerald-400 font-bold">142</span>
          </div>
          <div className="text-neutral-700">|</div>
          <div>
            Média de Fechamento: <span className="text-blue-400 font-bold">34%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive list of current local flaws */}
        <div className="lg:col-span-7 space-y-3">
          {mockTodayOpportunities.map((op) => {
            const isSelected = selectedOp?.id === op.id;
            return (
              <div
                key={op.id}
                onClick={() => setSelectedOp(op)}
                className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden ${
                  isSelected
                    ? "bg-blue-950/20 border-blue-500/40 shadow-[0_0_20px_rgba(59,130,246,0.1)]"
                    : "bg-neutral-900/30 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900/60"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
                )}

                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h4 className="font-bold text-white text-base">{op.name}</h4>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-neutral-800 text-neutral-300 border border-neutral-700 font-medium">
                      {op.niche}
                    </span>
                    {op.score >= 93 && (
                      <span className="px-1.5 py-0.5 rounded text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold flex items-center gap-0.5 animate-pulse">
                        <Flame className="w-2.5 h-2.5" />
                        Fácil de Fechar
                      </span>
                    )}
                  </div>

                  {/* Micro list of business critical issues */}
                  <div className="space-y-1">
                    {op.flaws.slice(0, 2).map((flaw, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-1.5 text-xs text-neutral-400">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-500/80 flex-shrink-0" />
                        <span>{flaw}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 border-t border-neutral-850 pt-3 sm:border-0 sm:pt-0">
                  <div className="text-left sm:text-right">
                    <span className="text-[10px] text-neutral-500 block uppercase tracking-wider">Opportunity Score</span>
                    <span className={`text-base font-extrabold ${isSelected ? "text-blue-400" : "text-neutral-300"}`}>
                      {op.score}%
                    </span>
                  </div>
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                    isSelected ? "bg-blue-600 border-blue-400 text-white" : "bg-neutral-800 border-neutral-700 text-neutral-400"
                  }`}>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Rich AI Copywriter / Instant Script Generator */}
        <div className="lg:col-span-5">
          {selectedOp ? (
            <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 space-y-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="border-b border-neutral-800 pb-4 space-y-1.5">
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block">
                  Plano de Abordagem Pronto
                </span>
                <h4 className="text-xl font-bold text-white">{selectedOp.name}</h4>
                <p className="text-xs text-neutral-400 flex items-center gap-1">
                  <span>Contato direto:</span>
                  <strong className="text-white font-medium">{selectedOp.contactPerson}</strong>
                  <span>• {selectedOp.location}</span>
                </p>
              </div>

              {/* Identified problems list */}
              <div className="space-y-3">
                <span className="text-xs font-semibold text-neutral-300 block">
                  Falhas críticas identificadas pela nossa IA:
                </span>
                <div className="space-y-2">
                  {selectedOp.flaws.map((flaw, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 p-2.5 bg-neutral-950/50 border border-neutral-800/80 rounded-xl">
                      <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                      <span className="text-xs text-neutral-300 font-medium">{flaw}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Persuasive Script Box */}
              <div className="space-y-2 bg-neutral-950 border border-neutral-800 rounded-2xl p-4 relative">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block mb-1">
                  Roteiro de abordagem gerado por IA
                </span>
                <p className="text-xs text-neutral-300 leading-relaxed italic">
                  "{selectedOp.approachScript}"
                </p>
              </div>

              {/* Call to Actions */}
              <button
                onClick={() => handleCopyScript(selectedOp.approachScript, selectedOp.id)}
                className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(59,130,246,0.2)]"
              >
                {copiedId === selectedOp.id ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    Copiado para WhatsApp / E-mail!
                  </>
                ) : (
                  <>
                    <MessageSquare className="w-4 h-4" />
                    Copiar Roteiro de Abordagem
                  </>
                )}
              </button>

              <p className="text-[10px] text-center text-neutral-500">
                Garantia de conversão: Roteiros estruturados com foco no ganho financeiro imediato da empresa abordada.
              </p>
            </div>
          ) : (
            <div className="border border-dashed border-neutral-800 rounded-3xl p-8 text-center flex flex-col items-center justify-center h-[340px] bg-neutral-950/20">
              <Sparkles className="w-8 h-8 text-neutral-700 mb-2 animate-pulse" />
              <p className="text-sm text-neutral-400 font-medium">Selecione uma empresa à esquerda</p>
              <p className="text-xs text-neutral-500 mt-1">Para carregar o roteiro emocional inteligente de abordagem.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodayOpportunities;