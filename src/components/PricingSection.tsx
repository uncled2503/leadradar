"use client";

import React from "react";
import { Check, Sparkles, Flame, ShieldCheck, Zap } from "lucide-react";
import { showSuccess } from "@/utils/toast";

export const PricingSection: React.FC = () => {
  const handleSelectPlan = (planName: string) => {
    showSuccess(`Plano ${planName} selecionado! Redirecionando para o checkout seguro...`);
  };

  return (
    <section id="pricing" className="relative py-24 border-t border-neutral-900 bg-black overflow-hidden">
      {/* Premium ambient glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-950/60 text-blue-400 border border-blue-900/40">
            <Sparkles className="w-3.5 h-3.5" />
            Planos Sob Medida
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-sans">
            Escale prospecção com inteligência artificial.
          </h2>
          <p className="text-sm sm:text-base text-neutral-400">
            Encontre empresas prontas para fechar, gere estratégias automaticamente e descubra oportunidades antes da concorrência.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* STARTER PLAN */}
          <div className="bg-neutral-950 border border-neutral-900 hover:border-neutral-800 rounded-3xl p-6 lg:p-8 flex flex-col justify-between transition-all duration-300 relative group">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest block">Starter</span>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-4xl font-extrabold text-white">R$ 97</span>
                  <span className="text-neutral-500 text-sm">/mês</span>
                </div>
                <p className="text-xs text-neutral-400 mt-3">Ideal para freelancers e iniciantes.</p>
              </div>

              {/* Bullet benefits */}
              <ul className="space-y-3.5 text-xs text-neutral-300 border-t border-neutral-900 pt-6">
                {[
                  "100 oportunidades por mês",
                  "Opportunity Score™",
                  "Detecção de empresas sem site",
                  "Análise básica da presença digital",
                  "Geração de prompts de site com IA",
                  "Histórico de oportunidades",
                  "Dashboard LeadRadar AI"
                ].map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-neutral-500 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => handleSelectPlan("Starter")}
              className="mt-8 w-full py-3 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 text-white font-bold text-xs rounded-xl transition-all duration-200"
            >
              Começar agora
            </button>
          </div>

          {/* PRO PLAN - Featured with glow */}
          <div className="bg-neutral-950 border-2 border-blue-500/40 rounded-3xl p-6 lg:p-8 flex flex-col justify-between transition-all duration-300 relative shadow-[0_0_50px_rgba(59,130,246,0.15)] scale-100 lg:scale-[1.03] z-10">
            {/* Corner Badge */}
            <div className="absolute -top-3.5 right-6 bg-blue-600 text-white text-[10px] uppercase tracking-wider font-extrabold px-3 py-1 rounded-full border border-blue-400 shadow-md flex items-center gap-1 animate-pulse">
              <Flame className="w-3 h-3" />
              Mais Popular
            </div>

            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-widest block flex items-center gap-1">
                  Pro <Sparkles className="w-3 h-3" />
                </span>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-4xl lg:text-5xl font-extrabold text-white">R$ 297</span>
                  <span className="text-neutral-500 text-sm">/mês</span>
                </div>
                <p className="text-xs text-neutral-300 mt-3">Ideal para agências, social medias e operadores.</p>
              </div>

              {/* Dynamic conversion alert banner */}
              <div className="p-3 rounded-xl bg-blue-950/40 border border-blue-900/40 text-[11px] text-blue-300 flex items-center gap-2 font-medium">
                <Zap className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span>A IA já mostra como fechar o cliente.</span>
              </div>

              {/* Bullet benefits */}
              <ul className="space-y-3.5 text-xs text-neutral-200 border-t border-neutral-900 pt-6">
                {[
                  "1.000 oportunidades por mês",
                  "Opportunity Score™ avançado",
                  "IA de análise completa",
                  "Geração avançada de copy",
                  "Prompts premium para criação de sites",
                  "Sugestões automáticas de conversão",
                  "Feed de oportunidades em tempo real",
                  "Empresas com alta intenção detectadas",
                  "Filtros avançados",
                  "Exportação de leads",
                  "Histórico completo",
                  "Alertas automáticos"
                ].map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => handleSelectPlan("Pro")}
              className="mt-8 w-full py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold text-xs rounded-xl transition-all duration-300 shadow-[0_4px_20px_rgba(59,130,246,0.25)]"
            >
              Escanear oportunidades
            </button>
          </div>

          {/* SCALE PLAN */}
          <div className="bg-neutral-950 border border-neutral-900 hover:border-neutral-800 rounded-3xl p-6 lg:p-8 flex flex-col justify-between transition-all duration-300 relative group">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest block">Scale</span>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-4xl font-extrabold text-white">R$ 697</span>
                  <span className="text-neutral-500 text-sm">/mês</span>
                </div>
                <p className="text-xs text-neutral-400 mt-3">Ideal para agências grandes e operações de outbound.</p>
              </div>

              {/* Bullet benefits */}
              <ul className="space-y-3.5 text-xs text-neutral-300 border-t border-neutral-900 pt-6">
                {[
                  "Oportunidades ilimitadas",
                  "Inteligência de mercado em tempo real",
                  "IA estratégica avançada",
                  "Geração ilimitada de prompts",
                  "Monitoramento contínuo",
                  "API access",
                  "Multiusuários",
                  "Dashboard enterprise",
                  "Prioridade de detecção",
                  "Suporte prioritário",
                  "Novas oportunidades em tempo real"
                ].map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-neutral-500 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 mt-8">
              <p className="text-[10px] text-neutral-500 text-center">
                Para operações que querem dominar prospecção com IA.
              </p>
              <button
                onClick={() => handleSelectPlan("Scale")}
                className="w-full py-3 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 text-white font-bold text-xs rounded-xl transition-all duration-200"
              >
                Entrar no Scale
              </button>
            </div>
          </div>

        </div>

        {/* Bottom microcopy */}
        <div className="mt-16 text-center text-xs text-neutral-500">
          Enquanto outros prospectam manualmente, o <strong className="text-neutral-300">LeadRadar AI</strong> encontra oportunidades automaticamente.
        </div>

      </div>
    </section>
  );
};

export default PricingSection;