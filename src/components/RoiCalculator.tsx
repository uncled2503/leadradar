"use client";

import React, { useState } from "react";
import { TrendingUp, Sparkles, HelpCircle, ArrowRight } from "lucide-react";

export const RoiCalculator: React.FC = () => {
  const [leads, setLeads] = useState(250);
  const [ticket, setTicket] = useState(3000); // R$ Average Ticket
  const [conversionRate, setConversionRate] = useState(4); // 4% conversion rate with rich signals

  const calculatedRevenue = Math.round((leads * (conversionRate / 100)) * ticket);
  const manualRevenue = Math.round((leads * 0.01) * ticket); // 1% is the typical low-intent cold out-reach conversion
  const growthMultiplier = (conversionRate / 1).toFixed(1);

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
              Calculadora de Retorno (ROI)
            </span>
            <h3 className="text-2xl lg:text-3xl font-bold tracking-tight text-white font-sans">
              Meça o impacto dos <br className="hidden md:inline" />
              <span className="text-blue-400">leads de altíssima intenção</span>
            </h3>
            <p className="text-sm text-neutral-400 mt-2">
              Compare as conversões tradicionais frias (1% de taxa de conversão padrão) com os leads rastreados por gatilhos de comportamento do LeadRadar.
            </p>
          </div>

          <div className="space-y-5">
            {/* Leads Scan Volume Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-300 font-medium">Leads Qualificados Gerados/Mês</span>
                <span className="text-white font-bold">{leads} leads</span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="50"
                value={leads}
                onChange={(e) => setLeads(Number(e.target.value))}
                className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[10px] text-neutral-500">
                <span>50</span>
                <span>500</span>
                <span>1000</span>
              </div>
            </div>

            {/* Average Ticket Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-300 font-medium">Ticket Médio do seu Produto/Serviço</span>
                <span className="text-white font-bold">R$ {ticket.toLocaleString("pt-BR")}</span>
              </div>
              <input
                type="range"
                min="500"
                max="25000"
                step="500"
                value={ticket}
                onChange={(e) => setTicket(Number(e.target.value))}
                className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[10px] text-neutral-500">
                <span>R$ 500</span>
                <span>R$ 12.000</span>
                <span>R$ 25.000</span>
              </div>
            </div>

            {/* Conversion Rate with Signals */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-300 font-medium">Taxa de Conversão estimada (com Gatilhos)</span>
                <span className="text-blue-400 font-bold">{conversionRate}%</span>
              </div>
              <input
                type="range"
                min="1"
                max="15"
                step="0.5"
                value={conversionRate}
                onChange={(e) => setConversionRate(Number(e.target.value))}
                className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-400"
              />
              <div className="flex justify-between text-[10px] text-neutral-500">
                <span>1% (Tradicional)</span>
                <span>8% (Bom)</span>
                <span>15% (Líderes de Mercado)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Visual Comparison Cards */}
        <div className="grid grid-cols-1 gap-4">
          {/* Main projection card with gradient border */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-950 border border-blue-500/30 shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
            <span className="text-xs font-semibold text-blue-400 tracking-wider uppercase block mb-1">
              Faturamento Estimado com LeadRadar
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
                Oportunidades em tempo real geram um retorno de <strong className="text-white">{growthMultiplier}x maior</strong> comparado a listas frias compradas.
              </p>
            </div>
          </div>

          {/* Traditional cold method comparison */}
          <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 flex justify-between items-center">
            <div>
              <span className="text-xs text-neutral-400 font-medium block">
                Abordagem Fria Tradicional (1% conv.)
              </span>
              <span className="text-xl font-bold text-neutral-500 mt-1 block">
                R$ {manualRevenue.toLocaleString("pt-BR")}
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-emerald-400 font-bold block bg-emerald-950/40 px-2 py-1 rounded-lg border border-emerald-900/30">
                + R$ {(calculatedRevenue - manualRevenue).toLocaleString("pt-BR")} de ganho
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoiCalculator;