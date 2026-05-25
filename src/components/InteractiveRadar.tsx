"use client";

import React, { useState, useEffect, useRef } from "react";
import { Radar, Target, MapPin, Building2, TrendingUp, Sparkles, AlertCircle, ShieldCheck } from "lucide-react";

interface DetectedLead {
  id: string;
  company: string;
  industry: string;
  signal: string;
  score: number;
  angle: number; 
  distance: number; 
  size: number; 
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
  const [scanSpeed, setScanSpeed] = useState(2); 
  const [activeSegment, setActiveSegment] = useState("Todos");
  
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (scanning) {
      const updateSweep = () => {
        setAngle((prev) => {
          const next = (prev + scanSpeed) % 360;
          
          sampleLeads.forEach((lead) => {
            if (Math.abs(next - lead.angle) < scanSpeed && !detected.some((d) => d.id === lead.id)) {
              setDetected((current) => [...current, lead]);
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
    const r = (distancePct / 100) * 135; 
    const x = 160 + r * Math.cos(angleRad);
    const y = 160 + r * Math.sin(angleRad);
    return { x, y };
  };

  const filteredLeads = detected.filter(
    (lead) => activeSegment === "Todos" || lead.industry === activeSegment
  );

  return (
    <div className="bg-neutral-950/90 border border-neutral-900 rounded-[32px] p-6 lg:p-8 relative overflow-hidden shadow-2xl transition-all duration-300">
      {/* HUD subtle lines */}
      <div className="absolute top-4 left-4 text-[9px] font-mono text-neutral-600 tracking-widest uppercase">
        HUD: LR-RADAR-V3
      </div>
      <div className="absolute bottom-4 right-4 text-[9px] font-mono text-neutral-600 tracking-widest uppercase">
        GRID ACCURACY: 99.8%
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row gap-8 items-center">
        {/* Radar Map Visualizer */}
        <div className="flex flex-col items-center flex-shrink-0 w-full lg:w-auto">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-950/30 text-blue-400 border border-blue-900/40 shadow-inner">
              <span className={`w-2 h-2 rounded-full ${scanning ? "bg-emerald-400 animate-pulse" : "bg-blue-400"}`} />
              {scanning ? "SISTEMA DE INFRAVERMELHO ATIVO" : "SCANNER COMERCIAL STANDBY"}
            </span>
          </div>

          <div className="w-[320px] h-[320px] rounded-full bg-black/60 border border-neutral-800/80 relative flex items-center justify-center p-4 shadow-[0_0_50px_rgba(59,130,246,0.03)]">
            
            {/* Concentric rings */}
            <div className="absolute w-[270px] h-[270px] rounded-full border border-neutral-900/80 pointer-events-none" />
            <div className="absolute w-[190px] h-[190px] rounded-full border border-neutral-900/60 pointer-events-none" />
            <div className="absolute w-[110px] h-[110px] rounded-full border border-neutral-900/40 pointer-events-none" />
            <div className="absolute w-[40px] h-[40px] rounded-full border border-neutral-900/20 pointer-events-none" />

            {/* Radar Coordinates crosshairs */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[290px] h-[1px] bg-neutral-900/40 absolute" />
              <div className="h-[290px] w-[1px] bg-neutral-900/40 absolute" />
            </div>

            {/* Scanning beam effect */}
            {scanning && (
              <div
                className="absolute top-1/2 left-1/2 w-[150px] h-[150px] origin-top-left border-l border-blue-500/40 pointer-events-none"
                style={{
                  transform: `rotate(${angle}deg)`,
                  background: "conic-gradient(from 270deg, rgba(59,130,246,0.12) 0deg, transparent 90deg)",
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
                  <span className={`absolute inline-flex h-7 w-7 rounded-full transition-all duration-300 ${isSelected ? "bg-blue-400/25 animate-ping" : "bg-blue-500/5 opacity-50"} group-hover:scale-125`} />
                  <span className={`relative inline-flex rounded-full h-3.5 w-3.5 border-2 border-neutral-950 transition-all duration-300 ${isSelected ? "bg-white scale-125 shadow-[0_0_12px_rgba(59,130,246,0.8)]" : "bg-blue-500 group-hover:bg-white"}`} />
                </button>
              );
            })}

            {/* Core Radar Central Hub */}
            <div className="relative w-12 h-12 rounded-full bg-neutral-950 border border-neutral-800 flex items-center justify-center shadow-lg z-10 group-hover:border-blue-500/30 transition-colors">
              <Target className="w-5 h-5 text-blue-500" />
            </div>
          </div>

          {/* Trigger Scan Buttons */}
          <div className="flex gap-3 mt-6 w-full max-w-[280px]">
            {!scanning ? (
              <button
                onClick={handleStartScan}
                className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(59,130,246,0.3)] hover:-translate-y-[1px] flex items-center justify-center gap-2"
              >
                <Radar className="w-4 h-4 animate-spin" style={{ animationDuration: "3s" }} />
                Iniciar Varredura
              </button>
            ) : (
              <button
                onClick={handleStopScan}
                className="flex-1 py-3 px-4 bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 text-neutral-300 rounded-xl font-bold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                Pausar Radar
              </button>
            )}
          </div>
        </div>

        {/* Lead Discovery Intel Panel */}
        <div className="flex-1 w-full min-w-0">
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <div>
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-500" />
                Dossiês Estratégicos Ativos
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                Localizamos inconsistências críticas de conversão em tempo real.
              </p>
            </div>
            
            {/* Category Filter Pills */}
            <div className="flex gap-1.5 bg-neutral-900/50 p-1 rounded-xl border border-neutral-900">
              {["Todos", "Gastronomia", "Saúde & Odonto", "Fitness"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveSegment(cat)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all duration-200 ${
                    activeSegment === cat
                      ? "bg-neutral-950 text-blue-400 border border-neutral-800 shadow"
                      : "text-neutral-400 hover:text-neutral-200 border border-transparent"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* List of Detected Leads */}
          <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
            {filteredLeads.length === 0 ? (
              <div className="border border-neutral-900 rounded-2xl p-8 text-center flex flex-col items-center justify-center h-[180px] bg-black/40">
                <Radar className="w-8 h-8 text-neutral-700 mb-2 animate-pulse" />
                <p className="text-sm text-neutral-400 font-bold">
                  {scanning ? "Varrendo infraestrutura de redes locais..." : "Mecanismo em modo de espera."}
                </p>
                <p className="text-xs text-neutral-500 mt-1">
                  Ative o radar de varredura acima para buscar falhas digitais imediatas.
                </p>
              </div>
            ) : (
              filteredLeads.map((lead) => (
                <div
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 ${
                    selectedLead?.id === lead.id
                      ? "bg-blue-950/10 border-blue-500/40 shadow-lg"
                      : "bg-neutral-900/20 border-neutral-900/60 hover:border-neutral-800 hover:bg-neutral-900/50"
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-blue-400 flex-shrink-0">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-sm truncate">{lead.company}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] bg-neutral-900 text-neutral-400 font-bold border border-neutral-800">
                          {lead.industry}
                        </span>
                      </div>
                      <p className="text-xs text-red-400/90 truncate mt-1">
                        ⚠️ {lead.signal}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 flex-shrink-0">
                    <div className="text-right">
                      <span className="text-[10px] text-neutral-500 block font-semibold uppercase">Close %</span>
                      <span className="text-sm font-black text-blue-400">{lead.score}%</span>
                    </div>
                    <div className="w-1.5 h-8 rounded-full bg-neutral-900 overflow-hidden">
                      <div className="bg-gradient-to-b from-blue-400 to-blue-600 h-full rounded-full" style={{ width: `${lead.score}%` }} />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Deep Intel Card details */}
          {selectedLead && (
            <div className="mt-5 p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800 text-left animate-fade-in relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between mb-4 border-b border-neutral-800 pb-2.5">
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  Dossiê Analítico Avançado
                </span>
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Altíssima Propensão
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <h4 className="font-bold text-white text-base">{selectedLead.company}</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Esta marca goza de forte demanda orgânica e boa reputação no mundo físico, mas possui barreiras graves no funil digital. O fechamento é facilitado pela dor clara que sentem na perda de receita diária.
                  </p>
                </div>
                <div className="space-y-2.5 text-xs text-neutral-300">
                  <div className="flex justify-between py-1 border-b border-neutral-800/40">
                    <span className="text-neutral-500 font-medium">Inconsistência Identificada:</span>
                    <span className="text-white font-bold">{selectedLead.signal}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-neutral-800/40">
                    <span className="text-neutral-500 font-medium">Primeira Abordagem:</span>
                    <span className="text-white font-bold">Vídeo curto no Instagram DM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500 font-medium">Grau de Conversão:</span>
                    <span className="text-emerald-400 font-extrabold uppercase">Garantido / 48h</span>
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