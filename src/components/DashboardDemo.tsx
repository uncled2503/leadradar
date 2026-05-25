"use client";

import React, { useState, useEffect } from "react";
import { 
  Play, Sparkles, MessageSquare, AlertCircle, Compass, 
  Check, Flame, Wifi, Activity, Smartphone, CheckCheck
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
    <div className="bg-neutral-950/80 backdrop-blur-md border border-neutral-900 rounded-[32px] overflow-hidden shadow-2xl relative transition-all duration-300">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Sleek Header Bar */}
      <div className="px-6 py-4 border-b border-neutral-900/80 flex items-center justify-between flex-wrap gap-4 bg-black/40">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
          </div>
          <span className="text-[11px] font-mono font-bold text-neutral-400 flex items-center gap-1.5 uppercase tracking-wider">
            <Wifi className={`w-3.5 h-3.5 text-blue-500 ${isScanning ? "animate-pulse" : ""}`} />
            Monitoramento de Sinais
          </span>
        </div>

        <span className="text-[10px] font-bold text-neutral-400 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full uppercase tracking-widest">
          {isScanning ? "VARRENDO REDES SOCIAIS" : "PRONTO PARA ESCANEAR"}
        </span>
      </div>

      <div className="p-6 lg:p-8 space-y-6">
        
        {/* Dynamic Search Bar */}
        <form onSubmit={handleToggleScan} className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Compass className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/60 border border-neutral-900 focus:border-blue-500 rounded-xl py-3.5 pl-11 pr-4 text-xs text-white placeholder-neutral-500 transition-all outline-none"
            />
          </div>
          <button
            type="submit"
            className={`font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 ${
              isScanning 
                ? "bg-red-950/20 text-red-400 border border-red-900/30 hover:bg-red-950/30" 
                : "bg-white hover:bg-neutral-200 text-black shadow-md"
            }`}
          >
            {isScanning ? "Interromper Busca" : "Lançar Busca Automática"}
          </button>
        </form>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Feed List */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between text-[11px] text-neutral-500 font-bold">
              <span className="uppercase tracking-widest flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-blue-500" />
                Deteções Geolocalizadas
              </span>
              <span>Prioridade de Alta Intenção</span>
            </div>

            <div className="space-y-3">
              {events.map((ev) => (
                <div 
                  key={ev.id}
                  className="p-4 rounded-2xl bg-black border border-neutral-900 hover:border-neutral-800 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h5 className="font-extrabold text-white text-sm">{ev.company}</h5>
                      <span className="text-[10px] text-neutral-500 font-mono">{ev.time}</span>
                    </div>
                    
                    <span className="inline-flex items-center gap-1 text-[11px] text-red-400/90 bg-red-950/10 px-2.5 py-1 rounded-lg border border-red-950">
                      <AlertCircle className="w-3.5 h-3.5 text-red-500" />
                      {ev.flaw}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 flex-shrink-0 justify-between sm:justify-end border-t sm:border-t-0 border-neutral-900 pt-3 sm:pt-0">
                    <div className="text-left sm:text-right">
                      <span className="text-[9px] text-neutral-500 block uppercase tracking-wider font-bold">Score</span>
                      <span className="text-sm font-black text-blue-400">{ev.score}%</span>
                    </div>
                    <button
                      onClick={() => handleCopyQuickText(ev.company)}
                      className="px-4 py-2 bg-neutral-900 hover:bg-neutral-850 text-xs font-bold text-white border border-neutral-800 rounded-xl transition-all hover:border-neutral-700"
                    >
                      {approachCopy === ev.company ? (
                        <span className="text-emerald-400 flex items-center gap-1">
                          <CheckCheck className="w-3.5 h-3.5" /> Copiado!
                        </span>
                      ) : (
                        "Copiar Roteiro"
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Metrics side-box */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="p-6 rounded-3xl bg-neutral-900/50 border border-neutral-900 space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
              <div>
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block">
                  Clientes analisados na região
                </span>
                <span className="text-3xl font-black text-white mt-1.5 block tracking-tight">
                  +42 Oportunidades
                </span>
                <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                  Negócios detectados nas últimas horas que possuem marcas fortes offline, porém estão invisíveis ou quebradas no online.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-neutral-900/20 border border-neutral-900 space-y-4">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                Metodologia de Filtro
              </span>
              
              <div className="space-y-3.5 text-xs leading-relaxed">
                <div className="flex items-start gap-3 text-neutral-300">
                  <Smartphone className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                  <span>Nosso crawler vasculha redes e mapas por empresas que dependem 100% do local físico e carecem de automação de vendas.</span>
                </div>
                <div className="flex items-start gap-3 text-neutral-300">
                  <Flame className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                  <span>Calculamos a perda estimada com base nas buscas diárias da região, entregando a você o argumento irrecusável pronto.</span>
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