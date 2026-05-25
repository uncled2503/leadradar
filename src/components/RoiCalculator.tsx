"use client";

import React, { useState } from "react";
import { TrendingUp, Sparkles, HelpCircle, ArrowRight } from "lucide-react";

export const RoiCalculator: React.FC = () => {
  const [opportunities, setOpportunities] = useState(120);
  const [servicePrice, setServicePrice] = useState(2500); // R$ average service setup price
  const [conversionRate, setConversionRate] = useState(15); // 15% closure rate with AI pre-scripts

  const calculatedRevenue = Math.round((opportunities * (conversionRate / 100)) * servicePrice);
  const rawRevenue = Math.round((opportunities * 0.02) * servicePrice); // 2% with raw scripts
  const growthMultiplier = (conversionRate / 2).toFixed(1);

  return (
    <div className="bg-neutral-950 border border-neutral-800 rounded-3xl p-6 lg:p-8 relative overflow-hidden shadow-2xl">
      {/* Decorative Blur Background Accent */}
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Side: Inputs Sliders */}
        <div className="space-y-6">
          <div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-950 text-blue-400 border border-blue-800/50 mb-3">
              <TrendingUp className="w-3.5 h-3.5" />
              Simulador de Ganho Rápido
            </span>
            <h3 className="text-2xl lg:text-3xl font-bold tracking-tight text-white font-sans">
              Descubra quanto você pode faturar <br className="hidden md:inline" />
              <span className="text-blue-400">corrigindo falhas digitais</span>
            </h3>
            <p className="text-sm text-neutral-400 mt-2">
              Selecione o número de empresas com problemas digitais que você deseja abordar no mês e estime seu retorno.
            </p>
          </div>

          <div className="space-y-5">
            {/* Opportunities Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-300 font-medium">Empresas Abordadas por Mês</span>
                <span className="text-white font-bold">{opportunities} comércios</span>
              </div>
              <input
                type="range"
                min="20"
                max="500"
                step="10"
                value={opportunities}
                onChange={(e) => setOpportunities(Number(e.target.value))}
                className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[10px] text-neutral-500">
                <span>20</span>
                <span>250</span>
                <span>500</span>
              </div>
            </div>

            {/* Average Ticket Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-300 font-medium">Preço do seu Serviço (Site/Tráfego/Google)</span>
                <span className="text-white font-bold">R$ {servicePrice.toLocaleString("pt-BR")}</span>
              </div>
              <input
                type="range"
                min="500"
                max="15000"
                step="250"
                value={servicePrice}
                onChange={(e) => setServicePrice(Number(e.target.value))}
                className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[10px] text-neutral-500">
                <span>R$ 500</span>
                <span>R$ 7.500</span>
                <span>R$ 15.000</span>
              </div>
            </div>

            {/* Conversion Rate Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-300 font-medium">Sua Taxa de Fechamento (usando nossos roteiros)</span>
                <span className="text-blue-400 font-bold">{conversionRate}%</span>
              </div>
              <input
                type="range"
                min="2"
                max="30"
                step="1"
                value={conversionRate}
                onChange={(e) => setConversionRate(Number(e.target.value))}
                className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-400"
              />
              <div className="flex justify-between text-[10px] text-neutral-500">
                <span>2% (Abordagem Fria)</span>
                <span>15% (Roteiro com Dor)</span>
                <span>30% (Máxima Conversão)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Visual Comparison Cards */}
        <div className="grid grid-cols-1 gap-4">
          {/* Main projection card with gradient border */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-950 border border-blue-500/30 shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
            <span className="text-xs font-semibold text-blue-400 tracking-wider uppercase block mb-1">
              Faturamento Mensal Estimado
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl lg:text-4xl font-extrabold text-white">
                R$ {calculatedRevenue.toLocaleString("pt-BR")}
              </span>
              <span className="text-xs text-neutral-400">/mês</span>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-blue-950/20 border border-blue-900/40 flex items-center gap-2.5">
              <div className="p-1.5 bg-blue-500/20 text-blue-300 rounded-lg">
                <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: "12s" }} />
              </div>
              <p className="text-xs text-neutral-300">
                Apresentar uma falha real com o roteiro pronto gera um fechamento <strong className="text-white">{growthMultiplier}x mais rápido</strong> do que tentar vender sem argumento.
              </p>
            </div>
          </div>

          {/* Traditional method comparison */}
          <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 flex justify-between items-center">
            <div>
              <span className="text-xs text-neutral-400 font-medium block">
                Método Tradicional sem Diagnóstico (2% conv.)
              </span>
              <span className="text-xl font-bold text-neutral-500 mt-1 block">
                R$ {rawRevenue.toLocaleString("pt-BR")}
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-emerald-400 font-bold block bg-emerald-950/40 px-2 py-1 rounded-lg border border-emerald-900/30">
                + R$ {(calculatedRevenue - rawRevenue).toLocaleString("pt-BR")} de ganho
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoiCalculator;