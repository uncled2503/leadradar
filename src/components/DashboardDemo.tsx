"use client";

import React, { useState, useEffect } from "react";
import { 
  Play, Sparkles, MessageSquare, AlertCircle, Compass, 
  Check, Flame, Wifi, Activity, Smartphone
} from "lucide-react";
import { showSuccess } from "@/utils/toast";

interface RealTimeEvent {
  id: string;
  time: string;
  company: string;
  category: string;
  flaw: string;
  severity: "high" | "medium" | "critical";
  score: number;
}

const initialEvents: RealTimeEvent[] = [
  { id: "ev-1", time: "Há 1 min", company: "Barbearia Dom Pedro", category: "Serviços Locais", flaw: "Sem site e botão de agendamento online", severity: "high", score: 92 },
  { id: "ev-2", time: "Há 3 min", company: "Burger House Gourmet", category: "Restaurantes", flaw: "Instagram sem link e fora do Google Maps", severity: "critical", score: 96 },
  { id: "ev-3", time: "Há 5 min", company: "Dra. Ana Costa - Dermatologista", category: "Medicina", flaw: "Site lento e sem pixel de captação de pacientes", severity: "high", score: 94 },
];

const potentialNewEvents: Omit<RealTimeEvent, "id" | "time">[] = [
  { company: "Pizzaria Bella Napoli", category: "Gastronomia", flaw: "Sem site próprio ou link de pedidos no perfil", severity: "critical", score: 97 },
  { company: "Sorriso Clean Odontologia", category: "Saúde", flaw: "Fora do Google Maps e invisível em buscas locais", severity: "high", score: 95 },
  { company: "Pet Shop Amigo Fiel", category: "Serviços", flaw: "Site lento (8.4s) que perde 45% dos cliques", severity: "medium", score: 89 }
];

export const DashboardDemo: React.FC = () => {
  const [events, setEvents] = useState<RealTimeEvent[]>(initialEvents);
  const [isScanning, setIsScanning] = useState(false);
  const [searchQuery, setSearchQuery] = useState("Restaurantes e clínicas locais sem site em São Paulo");
  const [approachCopy, setApproachCopy] = useState<string | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isScanning) {
      let currentIndex = 0;
      
      interval = setInterval(() => {
        if (currentIndex >= potentialNewEvents.length) {
          clearInterval(interval);
          setIsScanning(false);
          return;
        }

        const rawEvent = potentialNewEvents[currentIndex];
        
        setEvents(prev => {
          if (prev.some(e => e.company === rawEvent.company)) {
            return prev;
          }
          const newEvent: RealTimeEvent = {
            id: `ev-dyn-${Date.now()}-${currentIndex}`,
            time: "Agora mesmo",
            ...rawEvent
          };
          return [newEvent, ...prev.slice(0, 4)];
        });

        currentIndex++;
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isScanning]);

  const handleToggleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      setIsScanning(false);
    } else {
      setEvents(initialEvents);
      setIsScanning(true);
      showSuccess("Auto-Buscador ativo!");
    }
  };

  const handleCopyQuickText = (company: string) => {
    const text = `Olá! Notei que a ${company} é super bem avaliada na região, mas vocês estão perdendo cerca de 30% a 40% das vendas por não terem um site próprio e otimizado para celulares. Posso te enviar um diagnóstico gratuito de 2 minutos mostrando como corrigir isso e vender mais?`;
    navigator.clipboard.writeText(text);
    setApproachCopy(company);
    showSuccess("Copiado com sucesso!");
    setTimeout(() => setApproachCopy(null), 2500);
  };

  return (
    <div className="bg-neutral-950/60 backdrop-blur-md border border-neutral-900 rounded-3xl overflow-hidden shadow-2xl relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Sleek Header Bar */}
      <div className="px-6 py-4 border-b border-neutral-900 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="flex gap-1">
            <span className="w-2 h-2 rounded-full bg-neutral-800" />
            <span className="w-2 h-2 rounded-full bg-neutral-800" />
            <span className="w-2 h-2 rounded-full bg-neutral-800" />
          </div>
          <span className="text-xs text-neutral-500 font-mono flex items-center gap-1.5">
            <Wifi className={`w-3.5 h-3.5 text-blue-500 ${isScanning ? "animate-pulse" : ""}`} />
            Sinais em Tempo Real
          </span>
        </div>

        <span className="text-[10px] font-bold text-neutral-400 bg-neutral-900 border border-neutral-850 px-2.5 py-1 rounded-full">
          {isScanning ? "Buscando falhas..." : "Sistema Pronto"}
        </span>
      </div>

      <div className="p-6 space-y-6">
        
        {/* Dynamic Search Bar */}
        <form onSubmit={handleToggleScan} className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Compass className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black border border-neutral-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-neutral-500 transition-all outline-none"
            />
          </div>
          <button
            type="submit"
            className={`font-semibold px-5 py-3 rounded-xl text-xs transition-all duration-300 flex items-center justify-center gap-2 ${
              isScanning 
                ? "bg-red-950/20 text-red-400 border border-red-900/30" 
                : "bg-white hover:bg-neutral-200 text-black shadow-md"
            }`}
          >
            {isScanning ? "Pausar Busca" : "Ligar Buscador"}
          </button>
        </form>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Feed List (Left side - 7 cols) */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between text-[11px] text-neutral-500">
              <span className="font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-blue-500" />
                Varredura Automatizada
              </span>
              <span>Prioridade: Alta Intenção</span>
            </div>

            <div className="space-y-2">
              {events.map((ev) => (
                <div 
                  key={ev.id}
                  className="p-4 rounded-xl bg-neutral-950 border border-neutral-900/80 hover:border-neutral-800 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h5 className="font-bold text-white text-sm">{ev.company}</h5>
                      <span className="text-[10px] text-neutral-600">{ev.time}</span>
                    </div>
                    
                    <span className="inline-flex items-center gap-1 text-[11px] text-red-400 bg-red-950/20 px-2 py-0.5 rounded border border-red-950">
                      <AlertCircle className="w-3 h-3 text-red-400" />
                      {ev.flaw}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 flex-shrink-0 justify-between sm:justify-end">
                    <div className="text-left sm:text-right">
                      <span className="text-[9px] text-neutral-500 block uppercase tracking-wider">Score</span>
                      <span className="text-xs font-bold text-blue-400">{ev.score}%</span>
                    </div>
                    <button
                      onClick={() => handleCopyQuickText(ev.company)}
                      className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-850 text-[10px] font-bold text-white border border-neutral-800 rounded-lg transition-colors"
                    >
                      {approachCopy === ev.company ? "Copiado!" : "Copiar"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Metrics & Educational Block (Right side - 5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 space-y-3 relative overflow-hidden">
              <div>
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block">
                  Clientes potenciais na região
                </span>
                <span className="text-2xl font-black text-white mt-1 block">
                  +42 Oportunidades
                </span>
                <p className="text-[11px] text-neutral-400 mt-1 leading-relaxed">
                  Negócios detectados na última hora com falhas graves em seus canais digitais.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-950/40 border border-neutral-900 space-y-3">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                Como funciona
              </span>
              
              <div className="space-y-3 text-[11px] leading-relaxed">
                <div className="flex items-start gap-2 text-neutral-300">
                  <Smartphone className="w-3.5 h-3.5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <span>Nossa inteligência comercial localiza furos na estrutura móvel e SEO local de empresas.</span>
                </div>
                <div className="flex items-start gap-2 text-neutral-300">
                  <Flame className="w-3.5 h-3.5 text-amber-400 mt-0.5 flex-shrink-0" />
                  <span>Filtramos as que mais estão perdendo dinheiro no físico devido a essa barreira.</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default DashboardDemo;