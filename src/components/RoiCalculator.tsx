"use client";

import React, { useState } from "react";
import { TrendingUp, Sparkles, AlertCircle, ArrowRight } from "lucide-react";

export const RoiCalculator: React.FC = () => {
  const [opportunities, setOpportunities] = useState(120);
  const [servicePrice, setServicePrice] = useState(3000); 
  const [conversionRate, setConversionRate] = useState(15); 

  const calculatedRevenue = Math.round((opportunities * (conversionRate / 100)) * servicePrice);
  const rawRevenue = Math.round((opportunities * 0.02) * servicePrice); 
  const lostRevenue = calculatedRevenue - rawRevenue;

  return (
    <div className="relative overflow-hidden py-12">
      {/* Background radial soft light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left text - High-end Copywriter emotional angle */}
        <div className="lg:col-span-5 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-950/40 text-red-400 border border-red-900/30">
            <AlertCircle className="w-3.5 h-3.5" />
            Vazamento de Receita Invisível
          </span>
          <h3 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight font-sans">
            Você pode estar perdendo <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-amber-400">
              R$ {lostRevenue.toLocaleString("pt-BR")}
            </span>{" "}
            este mês.
          </h3>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Empresas com falhas graves de presença digital estão ativamente procurando por soluções neste momento. Sem argumentos focados na dor, sua prospecção fria converte apenas 2%. Com nossos roteiros e o Opportunity Score™, a taxa sobe para mais de 15%.
          </p>

          <div className="space-y-4 pt-4 border-t border-neutral-900">
            <div className="flex justify-between items-center text-xs text-neutral-500">
              <span>Média Nacional de Fechamento (Frio)</span>
              <span className="text-neutral-400">~ 2.1%</span>
            </div>
            <div className="flex justify-between items-center text-xs text-neutral-500">
              <span>Média com LeadRadar AI</span>
              <span className="text-blue-400 font-semibold">15.4% - 24.8%</span>
            </div>
          </div>
        </div>

        {/* Right card - Simulated loss widget & fine controls */}
        <div className="lg:col-span-7 bg-neutral-950/80 backdrop-blur-md border border-neutral-900 rounded-3xl p-6 sm:p-8 space-y-8 relative shadow-2xl">
          
          {/* Main Visual Display (The Loss) */}
          <div className="text-center py-6 border-b border-neutral-900">
            <span className="text-xs text-neutral-500 uppercase tracking-widest block mb-2 font-medium">
              Dinheiro deixado na mesa mensalmente
            </span>
            <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight font-mono select-none animate-pulse">
              R$ {lostRevenue.toLocaleString("pt-BR")}
            </div>
            <p className="text-xs text-neutral-400 mt-3">
              Baseado em <strong className="text-white font-semibold">{opportunities} empresas locais</strong> com falhas graves em seu radar.
            </p>
          </div>

          {/* Micro sliders with clean glass layout */}
          <div className="space-y-6">
            {/* Opportunities Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-neutral-400">Empresas Analisadas</span>
                <span className="text-white font-mono font-bold">{opportunities}</span>
              </div>
              <div className="relative flex items-center">
                <input
                  type="range"
                  min="20"
                  max="400"
                  step="10"
                  value={opportunities}
                  onChange={(e) => setOpportunities(Number(e.target.value))}
                  className="w-full h-1 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>
            </div>

            {/* Ticket Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-neutral-400">Ticket do seu Serviço (Criação de Site/Tráfego)</span>
                <span className="text-white font-mono font-bold">R$ {servicePrice.toLocaleString("pt-BR")}</span>
              </div>
              <div className="relative flex items-center">
                <input
                  type="range"
                  min="1000"
                  max="10000"
                  step="500"
                  value={servicePrice}
                  onChange={(e) => setServicePrice(Number(e.target.value))}
                  className="w-full h-1 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Conversion guarantee note */}
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-neutral-900/40 border border-neutral-900/60">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-950 flex items-center justify-center text-blue-400 border border-blue-900/30 text-xs font-bold">
              %
            </span>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Calculamos essa perda comparando a abordagem sem argumento (2% conv.) contra a abordagem baseada na dor estruturada com a IA (15% conv.).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoiCalculator;