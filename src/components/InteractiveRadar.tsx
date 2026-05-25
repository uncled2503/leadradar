"use client";

import React, { useState, useEffect, useRef } from "react";
import { Radar, Target, MapPin, Building2, TrendingUp, Sparkles, AlertCircle } from "lucide-react";
import { showSuccess } from "@/utils/toast";

interface DetectedLead {
  id: string;
  company: string;
  industry: string;
  signal: string;
  score: number;
  angle: number; // For plotting on visual radar
  distance: number; // Distance from center 0 to 100
  size: number; // Financial tier
}

const sampleLeads: DetectedLead[] = [
  { id: "1", company: "Sushi Prime Delivery", industry: "Gastronomia", signal: "Sem cardápio próprio ou link no Instagram", score: 98, angle: 45, distance: 35, size: 3 },
  { id: "2", company: "Dra. Sandra Alencar", industry: "Saúde & Odonto", signal: "Site demora mais de 6s para carregar no celular", score: 94, angle: 130, distance: 55, size: 2 },
  { id: "3", company: "CrossFit Alpha Box", industry: "Fitness", signal: "Mensagens automáticas do Google inativas", score: 91, angle: 220, distance: 75, size: 1 },
  { id: "4", company: "Boutique Bella Donna", industry: "Varejo", signal: "Sem pixel de vendas ou anúncios instalados", score: 89, angle: 310, distance: 45, size: 2 },
  { id: "5", company: "Pizzaria Bella Napoli", industry: "Gastronomia", signal: "Instagram abandonado e sem link de vendas", score: 96, angle: 15, distance: 65, size: 3 },
  { id: "6", company: "Sorriso Clean Odonto", industry: "Saúde & Odonto", signal: "Invisível nas pesquisas do Google Meu Negócio", score: 87, angle: 280, distance: 80, size: 1 },
];

export const InteractiveRadar: React.FC = () => {
  const [scanning, setScanning] = useState(false);
  const [angle, setAngle] = useState(0);
  const [detected, setDetected] = useState<DetectedLead[]>([]);
  const [selectedLead, setSelectedLead] = useState<DetectedLead | null>(null);
  const [scanSpeed, setScanSpeed] = useState(2); // Sweep animation increment
  const [activeSegment, setActiveSegment] = useState("Todos");
  
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (scanning) {
      const updateSweep = () => {
        setAngle((prev) => {
          const next = (prev + scanSpeed) % 360;
          
          // Check if sweep line crossed a lead's angle to dynamically "reveal" it
          sampleLeads.forEach((lead) => {
            if (Math.abs(next - lead.angle) < scanSpeed && !detected.some((d) => d.id === lead.id)) {
              setDetected((current) => [...current, lead]);
              showSuccess(`Oportunidade capturada: ${lead.company}`);
            }
          });
          
          return next;
        });
        animationRef.current = requestAnimationFrame(updateSweep);
      };
      animationRef.current = requestAnimationFrame(updateSweep);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [scanning, scanSpeed, detected]);

  const handleStartScan = () => {
    setScanning(true);
    setDetected([]);
    setSelectedLead(null);
    setAngle(0);
  };

  const handleStopScan = () => {
    setScanning(false);
  };

  const getCoordinates = (angleDeg: number, distancePct: number) => {
    const angleRad = (angleDeg - 90) * (Math.PI / 180);
    const r = (distancePct / 100) * 150; // Max radius on visual container is 150px
    const x = 160 + r * Math.cos(angleRad);
    const y = 160 + r * Math.sin(angleRad);
    return { x, y };
  };

  const filteredLeads = detected.filter(
    (lead) => activeSegment === "Todos" || lead.industry === activeSegment
  );

  return (
    <div className="bg-neutral-950 border border-neutral-800 rounded-3xl p-6 relative overflow-hidden shadow-2xl">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      {/* Glow Effect top right */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row gap-8 items-center">
        {/* Radar Map Visualizer */}
        <div className="flex flex-col items-center flex-shrink-0 w-full lg:w-auto">
          <div className="text-center mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-950/40 text-blue-400 border border-blue-500/20">
              <span className={`w-2 h-2 rounded-full ${scanning ? "bg-emerald-400 animate-ping" : "bg-blue-400"}`} />
              {scanning ? "Módulo Ativo: Rastreando Falhas" : "Scanner Pronto"}
            </span>
          </div>

          <div className="w-[320px] h-[320px] rounded-full bg-neutral-900/60 border border-neutral-800 relative flex items-center justify-center p-4">
            {/* Radar Concentric Circles */}
            <div className="absolute w-[280px] h-[280px] rounded-full border border-neutral-800/80 pointer-events-none" />
            <div className="absolute w-[200px] h-[200px] rounded-full border border-neutral-800/50 pointer-events-none" />
            <div className="absolute w-[120px] h-[120px] rounded-full border border-neutral-800/30 pointer-events-none" />
            <div className="absolute w-[40px] h-[40px] rounded-full border border-neutral-800/10 pointer-events-none" />

            {/* Radar Axes */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[300px] h-[1px] bg-neutral-800/30 absolute" />
              <div className="h-[300px] w-[1px] bg-neutral-800/30 absolute" />
            </div>

            {/* Visual sweeping line */}
            {scanning && (
              <div
                className="absolute top-1/2 left-1/2 w-[150px] h-[150px] origin-top-left border-l border-blue-500/50 pointer-events-none"
                style={{
                  transform: `rotate(${angle}deg)`,
                  background: "conic-gradient(from 270deg, rgba(59,130,246,0.15) 0deg, transparent 90deg)",
                }}
              />
            )}

            {/* Simulated Lead Dots */}
            {detected.map((lead) => {
              const { x, y } = getCoordinates(lead.angle, lead.distance);
              const isSelected = selectedLead?.id === lead.id;
              return (
                <button
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className="absolute group z-20 focus:outline-none transition-all duration-300"
                  style={{
                    left: `${x}px`,
                    top: `${y}px`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <span className={`absolute inline-flex h-6 w-6 rounded-full transition-all duration-300 ${isSelected ? "bg-blue-400/30" : "bg-blue-500/10 opacity-70"} group-hover:scale-150`} />
                  <span className={`relative inline-flex rounded-full h-3.5 w-3.5 border-2 border-neutral-950 transition-colors ${isSelected ? "bg-white shadow-[0_0_8px_rgba(255,255,255,1)]" : "bg-blue-400 group-hover:bg-white"}`} />
                  
                  {/* Miniature tooltip on hover */}
                  <div className="absolute hidden group-hover:block bottom-6 left-1/2 -translate-x-1/2 bg-neutral-900 border border-neutral-800 text-[10px] text-white px-2 py-1 rounded whitespace-nowrap shadow-lg">
                    {lead.company} (Score: {lead.score}%)
                  </div>
                </button>
              );
            })}

            {/* Core Scanner Center */}
            <div className="relative w-10 h-10 rounded-full bg-blue-950 border border-blue-400/50 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.3)] z-10">
              <Target className="w-5 h-5 text-blue-400" />
            </div>
          </div>

          {/* Trigger Scan Buttons */}
          <div className="flex gap-3 mt-5 w-full max-w-[280px]">
            {!scanning ? (
              <button
                onClick={handleStartScan}
                className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-xl font-medium text-sm transition-all duration-300 shadow-[0_4px_20px_rgba(59,130,246,0.3)] hover:translate-y-[-1px] flex items-center justify-center gap-2"
              >
                <Radar className="w-4 h-4 animate-spin" style={{ animationDuration: "3s" }} />
                Buscar Oportunidades
              </button>
            ) : (
              <button
                onClick={handleStopScan}
                className="flex-1 py-3 px-4 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-neutral-300 rounded-xl font-medium text-sm transition-colors flex items-center justify-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                Pausar Radar
              </button>
            )}
          </div>
        </div>

        {/* Lead Discovery Intel Panel */}
        <div className="flex-1 w-full min-w-0">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-400" />
                Empresas com Falha Ativa Captadas
              </h3>
              <p className="text-xs text-neutral-400 mt-0.5">
                Inteligência visual que detecta problemas de captação de clientes.
              </p>
            </div>
            
            {/* Category Filter Pills */}
            <div className="flex gap-1.5">
              {["Todos", "Gastronomia", "Saúde & Odonto", "Fitness"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveSegment(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                    activeSegment === cat
                      ? "bg-blue-500/20 text-blue-300 border border-blue-500/40"
                      : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900 border border-transparent"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* List of Detected Leads or Guide Message */}
          <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
            {filteredLeads.length === 0 ? (
              <div className="border border-dashed border-neutral-800 rounded-xl p-8 text-center flex flex-col items-center justify-center h-[180px]">
                <Radar className="w-8 h-8 text-neutral-600 mb-2" />
                <p className="text-sm text-neutral-400 font-medium">
                  {scanning ? "Varrendo a internet... Aguardando falhas digitais" : "Clique em 'Buscar Oportunidades' acima"}
                </p>
                <p className="text-xs text-neutral-500 mt-1">
                  Varremos as redes e mapas por empresas locais necessitando de otimização.
                </p>
              </div>
            ) : (
              filteredLeads.map((lead) => (
                <div
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className={`p-3.5 rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 ${
                    selectedLead?.id === lead.id
                      ? "bg-blue-950/20 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.1)]"
                      : "bg-neutral-900/40 border-neutral-800/80 hover:border-neutral-700 hover:bg-neutral-900/80"
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="p-2 rounded-lg bg-neutral-850 border border-neutral-800 text-blue-400 flex-shrink-0">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white text-sm truncate">{lead.company}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] bg-neutral-800 text-neutral-300 font-medium border border-neutral-700">
                          {lead.industry}
                        </span>
                      </div>
                      <p className="text-xs text-red-400 truncate mt-1">
                        ⚠️ {lead.signal}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="text-right">
                      <span className="text-xs text-neutral-400 block">Close Score</span>
                      <span className="text-sm font-bold text-blue-400">{lead.score}%</span>
                    </div>
                    <div className="w-1.5 h-8 rounded-full bg-neutral-800 overflow-hidden">
                      <div className="bg-blue-400 h-full rounded-full" style={{ width: `${lead.score}%` }} />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Deep Intel Card details */}
          {selectedLead && (
            <div className="mt-4 p-4 rounded-2xl bg-neutral-900 border border-neutral-800 text-left animate-fade-in">
              <div className="flex items-center justify-between mb-3 border-b border-neutral-800 pb-2">
                <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  Dossiê de Oportunidade
                </span>
                <span className="text-xs text-neutral-500">Alta propensão de fechamento</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-bold text-white text-base">{selectedLead.company}</h4>
                  <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                    Esta empresa está faturando bem no físico, mas o ambiente digital está quebrado. Eles fecham o projeto de site/otimização rapidamente porque sentem a perda de clientes na pele.
                  </p>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-neutral-800/50">
                    <span className="text-neutral-400">Ponto de Dor Principal:</span>
                    <span className="text-white font-medium">{selectedLead.signal}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-neutral-800/50">
                    <span className="text-neutral-400">Canal Sugerido:</span>
                    <span className="text-white font-medium">WhatsApp Direto / Instagram DM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Facilidade de Conversão:</span>
                    <span className="text-emerald-400 font-semibold">Garantida em poucas horas</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InteractiveRadar;