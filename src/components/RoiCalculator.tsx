"use client";

import React, { useState } from "react";
import { TrendingUp, Sparkles, AlertCircle, ArrowRight, ShieldAlert } from "lucide-react";

export const RoiCalculator: React.FC = () => {
  const [opportunities, setOpportunities] = useState(120);
  const [servicePrice, setServicePrice] = useState(3000); 
  const [conversionRate, setConversionRate] = useState(15); 

  const calculatedRevenue = Math.round((opportunities * (conversionRate / 100)) * servicePrice);
  const rawRevenue = Math.round((opportunities * 0.02) * servicePrice); 
  const lostRevenue = calculatedRevenue - rawRevenue;

  return (
    <div className="relative overflow-hidden py-10">
      {/* Background soft red backlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-red-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left text */}
        <div className="lg:col-span-5 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-red-950/40 text-red-400 border border-red-900/40 shadow-inner">
            <ShieldAlert className="w-3.5 h-3.5" />
            Vazamento Crítico de Faturamento
          </span>
          <h3 className="text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight font-sans">
            Seu negócio local <br />
            deixa de lucrar <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-400 to-orange-400">
              R$ {lostRevenue.toLocaleString("pt-BR")}
            </span>{" "}
            este mês.
          </h3>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Abordagens tradicionais de prospecção fria geram apenas 2% de conversão porque ignoram a dor exata do cliente. Nossa prospecção contextualizada baseada na dor atinge mais de 15% de fechamento de contratos de alta rentabilidade.
          </p>

          <div className="space-y-4 pt-5 border-t border-neutral-900">
            <div className="flex justify-between items-center text-xs">
              <span className="text-neutral-500 font-medium">Conversão padrão de mercado:</span>
              <span className="text-neutral-400 font-bold">~ 2.1% (Abordagem manual)</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-neutral-500 font-medium">Conversão com LeadRadar AI:</span>
              <span className="text-blue-400 font-black">15.4% - 24.8% (Abordagem baseada na dor)</span>
            </div>
          </div>
        </div>

        {/* Right card */}
        <div className="lg:col-span-7 bg-neutral-950/90 backdrop-blur-md border border-neutral-900 rounded-[32px] p-6 sm:p-8 space-y-8 shadow-2xl relative">
          
          {/* Loss meter display */}
          <div className="text-center py-6 border-b border-neutral-900 relative">
            <span className="text-xs text-neutral-500 uppercase tracking-widest block mb-2 font-bold">
              Dinheiro não captado mensalmente
            </span>
            <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight font-mono select-none drop-shadow-[0_4px_12px_rgba(239,68,68,0.1)]">
              R$ {lostRevenue.toLocaleString("pt-BR")}
            </div>
            <p className="text-xs text-neutral-400 mt-4 leading-relaxed">
              Baseado na análise de <strong className="text-white font-bold">{opportunities} empresas locais</strong> com falhas graves em sua região geográfica.
            </p>
          </div>

          {/* Precision Sliders */}
          <div className="space-y-6">
            {/* Opportunities Slider */}
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-neutral-400">Empresas Analisadas</span>
                <span className="text-white font-mono">{opportunities}</span>
              </div>
              <div className="relative flex items-center">
                <input
                  type="range"
                  min="20"
                  max="400"
                  step="10"
                  value={opportunities}
                  onChange={(e) => setOpportunities(Number(e.target.value))}
                  className="w-full h-1 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Ticket Slider */}
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-neutral-400">Preço do seu Serviço (Site / Criação / Tráfego)</span>
                <span className="text-white font-mono">R$ {servicePrice.toLocaleString("pt-BR")}</span>
              </div>
              <div className="relative flex items-center">
                <input
                  type="range"
                  min="1000"
                  max="10000"
                  step="500"
                  value={servicePrice}
                  onChange={(e) => setServicePrice(Number(e.target.value))}
                  className="w-full h-1 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Interactive info card footer */}
          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-neutral-900/40 border border-neutral-900/80">
            <span className="flex-shrink-0 w-8 h-8 rounded-xl bg-blue-950 border border-blue-900/30 flex items-center justify-center text-blue-400 text-xs font-black">
              %
            </span>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Esta simulação matemática compara o aproveitamento de oportunidades locais usando as copys direcionadas contra estratégias comuns de outbound.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoiCalculator;