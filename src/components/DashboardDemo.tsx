"use client";

import React, { useState, useEffect } from "react";
import { 
  Play, Sparkles, MessageSquare, AlertCircle, TrendingUp, Compass, 
  MapPin, Check, Copy, Flame, Wifi, Activity, Smartphone, Ban, Globe
} from "lucide-react";
import { showSuccess, showError } from "@/utils/toast";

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
  { id: "ev-4", time: "Há 8 min", company: "Studio Fit Pilates", category: "Fitness", flaw: "Mensagens automáticas do Google desativadas", severity: "medium", score: 88 },
];

const potentialNewEvents: Omit<RealTimeEvent, "id" | "time">[] = [
  { company: "Pizzaria Bella Napoli", category: "Gastronomia", flaw: "Sem site próprio ou link de pedidos no perfil", severity: "critical", score: 97 },
  { company: "Sorriso Clean Odontologia", category: "Saúde", flaw: "Fora do Google Maps e invisível em buscas locais", severity: "high", score: 95 },
  { company: "Pet Shop Amigo Fiel", category: "Serviços", flaw: "Site lento (8.4s) que perde 45% dos cliques", severity: "medium", score: 89 },
  { company: "Academia Iron Force", category: "Fitness", flaw: "Instagram sem botão de contato ou WhatsApp", severity: "critical", score: 93 },
  { company: "Confeitaria Doce Sonho", category: "Gastronomia", flaw: "Cardápio apenas em PDF pesado de carregar", severity: "high", score: 91 },
  { company: "Clínica de Estética Glow", category: "Saúde", flaw: "Sem anúncios locais e pixel desconfigurado", severity: "medium", score: 86 },
];

export const DashboardDemo: React.FC = () => {
  const [events, setEvents] = useState<RealTimeEvent[]>(initialEvents);
  const [isScanning, setIsScanning] = useState(false);
  const [searchQuery, setSearchQuery] = useState("Restaurantes e comércios locais sem site em São Paulo");
  const [approachCopy, setApproachCopy] = useState<string | null>(null);

  // Controlled scanning sequence to avoid duplicates and stop automatically
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isScanning) {
      let currentIndex = 0;
      
      interval = setInterval(() => {
        if (currentIndex >= potentialNewEvents.length) {
          clearInterval(interval);
          setIsScanning(false);
          showSuccess("Varredura concluída! Todas as oportunidades locais mapeadas.");
          return;
        }

        const rawEvent = potentialNewEvents[currentIndex];
        
        setEvents(prev => {
          // Prevent duplicates by checking if name is already inside current list
          if (prev.some(e => e.company === rawEvent.company)) {
            return prev;
          }
          const newEvent: RealTimeEvent = {
            id: `ev-dyn-${Date.now()}-${currentIndex}`,
            time: "Agora mesmo",
            ...rawEvent
          };
          showSuccess(`Nova oportunidade encontrada: ${newEvent.company}!`);
          return [newEvent, ...prev.slice(0, 5)];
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
      showSuccess("Varredura pausada pelo usuário.");
    } else {
      // Clear out older results to start clean
      setEvents(initialEvents);
      setIsScanning(true);
      showSuccess("Buscador automático de oportunidades ativado!");
    }
  };

  const handleCopyQuickText = (company: string) => {
    const text = `Olá! Notei que a ${company} é super bem avaliada na região, mas vocês estão perdendo cerca de 30% a 40% das vendas por não terem um site próprio e otimizado para celulares. Posso te enviar um diagnóstico gratuito de 2 minutos mostrando como corrigir isso e vender mais?`;
    navigator.clipboard.writeText(text);
    setApproachCopy(company);
    showSuccess("Copiado com sucesso! Pronto para colar no WhatsApp.");
    setTimeout(() => setApproachCopy(null), 2500);
  };

  return (
    <div className="bg-neutral-950 border border-neutral-900 rounded-3xl overflow-hidden shadow-2xl relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Sleek Minimalist Topbar */}
      <div className="bg-neutral-900/40 px-6 py-4 border-b border-neutral-900 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
          </div>
          <span className="text-neutral-700 font-mono text-xs select-none">|</span>
          <span className="text-xs text-neutral-400 font-mono flex items-center gap-1.5">
            <Wifi className={`w-3.5 h-3.5 text-blue-400 ${isScanning ? "animate-pulse" : ""}`} />
            Feed de Sinais em Tempo Real
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border transition-colors ${
            isScanning 
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
              : "bg-blue-500/10 text-blue-400 border-blue-500/20"
          }`}>
            {isScanning ? "Varrendo a Web Dinamicamente" : "Auto-Buscador Pronto"}
          </span>
        </div>
      </div>

      <div className="p-6 space-y-6">
        
        {/* Simple Input Selector */}
        <form onSubmit={handleToggleScan} className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Compass className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ex: Clínicas e academias com falhas no Google em Curitiba"
              className="w-full bg-neutral-900 border border-neutral-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl py-3.5 pl-12 pr-4 text-xs text-white placeholder-neutral-500 transition-all outline-none"
            />
          </div>
          <button
            type="submit"
            className={`font-semibold px-6 py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
              isScanning 
                ? "bg-red-950/40 text-red-400 border border-red-900/40 hover:bg-red-900/20" 
                : "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_4px_20px_rgba(59,130,246,0.3)]"
            }`}
          >
            {isScanning ? (
              <>
                <span className="w-4 h-4 border-2 border-red-400/20 border-t-red-400 rounded-full animate-spin" />
                Pausar Varredura
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Ligar Auto-Buscador
              </>
            )}
          </button>
        </form>

        {/* Dashboard Grid - Less CRM, More Intelligence Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Feed List (Left side, takes 7 columns) */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between text-xs text-neutral-400 px-1">
              <span className="font-bold uppercase tracking-wider flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-blue-400" />
                Sinais de Negócios Perdendo Clientes
              </span>
              <span>Filtrado por: Alta conversão</span>
            </div>

            <div className="space-y-2.5">
              {events.map((ev) => (
                <div 
                  key={ev.id}
                  className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 hover:border-neutral-700 hover:bg-neutral-900 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h5 className="font-bold text-white text-sm">{ev.company}</h5>
                      <span className="text-[10px] text-neutral-500">{ev.time}</span>
                    </div>
                    
                    {/* Visual flaw representation with minimal modern badges */}
                    <div className="flex items-center gap-2 flex-wrap text-[11px]">
                      <span className="inline-flex items-center gap-1 text-red-400 bg-red-950/20 border border-red-900/30 px-2 py-0.5 rounded-lg">
                        <AlertCircle className="w-3 h-3 text-red-400" />
                        {ev.flaw}
                      </span>
                    </div>
                  </div>

                  {/* Actions & Score */}
                  <div className="flex items-center justify-between sm:justify-end gap-4 border-t border-neutral-850 pt-2 sm:border-0 sm:pt-0">
                    <div className="text-left sm:text-right">
                      <span className="text-[9px] text-neutral-500 block uppercase tracking-wider">Opportunity Score™</span>
                      <span className="text-xs font-bold text-blue-400">{ev.score}%</span>
                    </div>
                    <button
                      onClick={() => handleCopyQuickText(ev.company)}
                      className="px-3 py-1.5 bg-neutral-950 hover:bg-neutral-800 text-[11px] font-bold text-neutral-300 rounded-lg border border-neutral-800 transition-colors flex items-center gap-1"
                    >
                      {approachCopy === ev.company ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          Pronto!
                        </>
                      ) : (
                        <>
                          <MessageSquare className="w-3 h-3 text-blue-400" />
                          Copiar Abordagem
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Metrics & Educational Insight Card (Right side, 5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Live Counter Widget */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-950 border border-blue-500/20 space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
              <div>
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block">
                  Seu Saldo Diário de Clientes
                </span>
                <span className="text-3xl font-extrabold text-white mt-1 block">
                  +42 Oportunidades
                </span>
                <p className="text-xs text-neutral-400 mt-1">
                  detectadas na sua região nas últimas 24 horas prontas para receberem sua mensagem.
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-neutral-850 pt-3">
                <span className="text-[10px] text-neutral-500">Inteligência Comercial</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-950/50 border border-emerald-900/30 px-2 py-0.5 rounded-full font-bold">
                  92% Assertividade
                </span>
              </div>
            </div>

            {/* Micro FAQ / Explanation block with modern visual hints */}
            <div className="p-5 rounded-2xl bg-neutral-900/40 border border-neutral-800 space-y-3">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                Como nossa arma secreta funciona?
              </span>
              
              <div className="space-y-3.5 text-xs">
                <div className="flex items-start gap-3">
                  <div className="p-1 rounded bg-blue-950 border border-blue-800 text-blue-400 mt-0.5">
                    <Smartphone className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <strong className="text-neutral-200 block">1. Varredura Inteligente</strong>
                    <span className="text-neutral-400">Rastreamos sites lentos, redes sociais sem link, páginas sem WhatsApp e comércios invisíveis no mapa.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-1 rounded bg-blue-950 border border-blue-800 text-blue-400 mt-0.5">
                    <Flame className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <strong className="text-neutral-200 block">2. Filtro de Alta Intenção</strong>
                    <span className="text-neutral-400">Selecionamos apenas as empresas com faturamento alto, mas com falhas digitais que assustam clientes.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-1 rounded bg-blue-950 border border-blue-800 text-blue-400 mt-0.5">
                    <MessageSquare className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <strong className="text-neutral-200 block">3. Abordagem Pronta</strong>
                    <span className="text-neutral-400">Nossa IA cria o roteiro perfeito e personalizado com o problema da empresa. É só copiar e enviar!</span>
                  </div>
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