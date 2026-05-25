"use client";

import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import LeadRadarLogo from "@/components/LeadRadarLogo";
import { showSuccess, showError } from "@/utils/toast";
import {
  LayoutDashboard, Radar, Bot, History, Download, Settings, LogOut,
  Sparkles, Terminal, Activity, Building2, AlertTriangle, ShieldCheck,
  TrendingUp, Search, Sliders, Play, Copy, Check, MessageSquare, 
  HelpCircle, User, Bell, RefreshCw, Layers, Globe, Mail, DollarSign,
  ChevronRight, ArrowUpRight, ArrowDownRight, Compass
} from "lucide-react";

interface LiveOpportunity {
  id: string;
  name: string;
  category: string;
  score: number;
  location: string;
  potential: string;
  flaws: string[];
  improvements: string[];
  prompt: string;
  contactPerson: string;
  approachScript: string;
  timestamp: string;
}

const mockDbOpportunities: LiveOpportunity[] = [
  {
    id: "op-1",
    name: "Sushi Prime Delivery",
    category: "Gastronomia & Vendas",
    score: 96,
    location: "São Paulo, SP",
    potential: "R$ 8.500 - R$ 14.000 /mês",
    flaws: [
      "Sem site mobile próprio (depende 100% de terceiros)",
      "Cardápio com carregamento acima de 6s",
      "Instagram sem link de redirecionamento no perfil"
    ],
    improvements: [
      "Landing page mobile-first ultrarrápida",
      "Menu digital de alta performance com checkout instantâneo",
      "Acoplador de pixel de remarketing no Instagram"
    ],
    prompt: "Aja como especialista de CRO e Front-end Sênior. Crie uma landing page de alta conversão para o 'Sushi Prime Delivery'. Use paleta de fundo escuro com neon salmão premium. Foque em carregamento em menos de 1s e botões de chamada de ação do WhatsApp pulsantes.",
    contactPerson: "Eduardo (Sócio Proprietário)",
    approachScript: "Olá Eduardo! Notei que o Sushi Prime é fantástico no atendimento físico, mas vocês estão perdendo cerca de 30% dos pedidos recorrentes por não terem um canal próprio mobile e dependerem de taxas do iFood. Configurei um protótipo rápido que resolve isso em 48 horas. Podemos ver?",
    timestamp: "Há 1 min"
  },
  {
    id: "op-2",
    name: "Dra. Sandra Alencar - Odontologia Estética",
    category: "Saúde & Estética",
    score: 93,
    location: "Rio de Janeiro, RJ",
    potential: "R$ 12.000 - R$ 19.500 /mês",
    flaws: [
      "Invisível no Google Maps (SEO Local zerado)",
      "Site atual sem pixel do Facebook/Google para anúncios",
      "Formulário de contato com erro crítico no envio de dados"
    ],
    improvements: [
      "Otimização completa do Google Meu Negócio",
      "Landing page premium focada na captura de leads de Invisalign",
      "Funil de agendamento automático integrado com CRM"
    ],
    prompt: "Atue como UI Designer de luxo especialista em clínicas estéticas. Desenvolva uma página sofisticada em tons Off-White e Dourado Acetinado para a Clínica Alencar. Destaque depoimentos reais de implantes e agendamento instantâneo via calendário.",
    contactPerson: "Dra. Sandra Alencar",
    approachScript: "Doutora Sandra, tudo bem? Vi que sua clínica tem excelentes recomendações presenciais, mas o seu site hoje demora mais de 7 segundos para carregar e perde 40% das visitas no Google. Preparei um relatório visual de 2 minutos mostrando como captar pacientes de alto valor online sem complicação.",
    timestamp: "Há 4 min"
  },
  {
    id: "op-3",
    name: "CrossFit Alpha Box",
    category: "Fitness & Wellness",
    score: 91,
    location: "Belo Horizonte, MG",
    potential: "R$ 5.500 - R$ 11.000 /mês",
    flaws: [
      "Sem página dedicada para aulas experimentais",
      "Inexistência de resposta automatizada no direct/Google",
      "Anúncios digitais apontando para link quebrado"
    ],
    improvements: [
      "Funil simplificado de captura de novos alunos",
      "Automação instantânea de boas-vindas do Google My Business",
      "Mural de fotos interativo focado em transformação e comunidade"
    ],
    prompt: "Crie um design de página agressivo e de alta energia em brutalismo escuro e amarelo-neon para 'CrossFit Alpha Box'. Inclua grade horária dinâmica de aulas experimentais e formulário simples de agendamento rápido.",
    contactPerson: "Marcos (Head Coach)",
    approachScript: "Eai Marcos! Cara, tentei agendar uma aula experimental no perfil do Google de vocês e está com a resposta automática inativa. Vários alunos desistem de treinar por causa dessa demora. Desenhei um fluxo simples de WhatsApp que capta e agenda esses alunos sozinho. Bora dar uma olhada?",
    timestamp: "Há 12 min"
  },
  {
    id: "op-4",
    name: "Pet Shop Amigo Fiel",
    category: "Serviços Locais",
    score: 88,
    location: "Curitiba, PR",
    potential: "R$ 4.000 - R$ 7.500 /mês",
    flaws: [
      "Falta de sistema de fidelidade ou site próprio",
      "Sem pixel de captura de dados de clientes",
      "Site antigo incompatível com dispositivos móveis"
    ],
    improvements: [
      "Plataforma responsiva para agendamento de banho e tosa online",
      "Integração de clube de benefícios para assinantes recorrentes",
      "Galeria de fotos com otimização leve de SEO de imagens locais"
    ],
    prompt: "Desenvolva o código completo de um site de agendamento rápido de serviços veterinários para o 'Pet Shop Amigo Fiel'. Estilo moderno, limpo, amigável e focado em alta velocidade de resposta no celular.",
    contactPerson: "Clara (Gerente Geral)",
    approachScript: "Oi Clara, tudo bem? Notei que o Pet Shop é super elogiado na região, mas o site atual de vocês está ilegível em celulares, fazendo vocês perderem clientes para a concorrência que agenda banho e tosa online. Montei um modelo rápido e prático de agendamento que vocês podem usar. Vamos agendar uma conversa?",
    timestamp: "Há 25 min"
  }
];

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"dashboard" | "opportunities" | "radar" | "ai" | "history" | "exports" | "settings">("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOp, setSelectedOp] = useState<LiveOpportunity>(mockDbOpportunities[0]);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    "LR_TELEMETRY: Aguardando inicialização de varredura comercial...",
    "LR_CRAWLER: Status operacional ok.",
    "LR_AI_ENGINE: Modelos de análise de CRO ativos."
  ]);
  const [aiTyping, setAiTyping] = useState("");
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [opportunities, setOpportunities] = useState<LiveOpportunity[]>(mockDbOpportunities);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [newScanPrompt, setNewScanPrompt] = useState("");
  const [notifications, setNotifications] = useState<string[]>([
    "Novo sinal detectado: Sushi Prime Delivery possui Opportunity Score™ de 96%",
    "Análise de mercado finalizada na região de São Paulo, SP."
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Simulation parameters for Radar
  const [radarAngle, setRadarAngle] = useState(0);
  const [radarDots, setRadarDots] = useState<{ x: number; y: number; id: string; active: boolean; label: string }[]>([
    { x: 130, y: 110, id: "dot-1", active: true, label: "Sushi Prime" },
    { x: 230, y: 150, id: "dot-2", active: true, label: "Clínica Alencar" },
    { x: 100, y: 220, id: "dot-3", active: true, label: "Alpha Box" },
    { x: 190, y: 70, id: "dot-4", active: true, label: "Amigo Fiel" }
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Verification on Auth State
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
      } else {
        setCurrentUser({
          name: session.user.user_metadata?.first_name || session.user.email?.split("@")[0] || "Operador",
          email: session.user.email,
          usage: 42,
          limit: 100,
          plan: "Pro Master"
        });
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        navigate("/auth");
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [navigate]);

  // Terminal logging logic
  const addLog = (msg: string) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  // Autoscroll logging terminal
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  // Animated sweep logic for Radar
  useEffect(() => {
    const sweep = setInterval(() => {
      setRadarAngle(prev => (prev + 2.5) % 360);
    }, 30);
    return () => clearInterval(sweep);
  }, []);

  // Simulates AI strategizing when active item changes
  useEffect(() => {
    setAiAnalyzing(true);
    setAiTyping("");
    addLog(`AI_ENGINE: Iniciando geração de estrutura cognitiva de vendas para ${selectedOp.name}...`);
    
    let index = 0;
    const targetPrompt = selectedOp.prompt;
    
    const delay = setTimeout(() => {
      setAiAnalyzing(false);
      const typingInterval = setInterval(() => {
        setAiTyping(prev => prev + targetPrompt.charAt(index));
        index++;
        if (index >= targetPrompt.length) {
          clearInterval(typingInterval);
          addLog(`AI_ENGINE: Dossiê e engenharia de prompt completo para ${selectedOp.name}.`);
        }
      }, 8);
      return () => clearInterval(typingInterval);
    }, 1000);

    return () => clearTimeout(delay);
  }, [selectedOp]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    showSuccess("Você saiu com segurança do painel de inteligência.");
    navigate("/");
  };

  // Simulating custom area scan
  const triggerNewScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (scanning) return;
    
    setScanning(true);
    setScanProgress(0);
    addLog("LR_SYSTEM: Inicializando Varredura de Sinais em Larga Escala...");
    showSuccess("Acelerando crawlers geográficos. Varredura iniciada!");

    const interval = setInterval(() => {
      setScanProgress(prev => {
        const next = prev + 10;
        if (next === 30) {
          addLog("LR_CRAWLER: Vasculhando dados de geo-localização de redes...");
        } else if (next === 60) {
          addLog("LR_AI_ENGINE: Cruzando taxas de carregamento de páginas web...");
        } else if (next === 80) {
          addLog("LR_SYSTEM: Calculando score de perda financeira...");
        }
        
        if (next >= 100) {
          clearInterval(interval);
          setScanning(false);
          
          // Generate simulated new hot lead
          const newLead: LiveOpportunity = {
            id: `op-dyn-${Date.now()}`,
            name: "Boutique Bella Donna",
            category: "Varejo Premium",
            score: 95,
            location: "Porto Alegre, RS",
            potential: "R$ 9.000 - R$ 15.000 /mês",
            flaws: [
              "Sem site de vendas responsivo",
              "Instagram sem pixel de remarketing",
              "Invisível em buscas locais do nicho fashion"
            ],
            improvements: [
              "Landing Page de vendas elegante integrada ao WhatsApp",
              "Otimização do ecossistema de anúncios de remarketing",
              "Mapeamento de SEO local de moda na região"
            ],
            prompt: "Aja como estrategista visual para marcas de moda de luxo. Crie o mockup de uma vitrine virtual mobile-first em tons pretos, dourados e fontes elegantes de altíssimo impacto visual.",
            contactPerson: "Carla Silveira",
            approachScript: "Olá Carla, tudo bem? Vi seu Instagram e as peças são incrivelmente sofisticadas. Mas notei que vocês ainda não possuem um catálogo próprio otimizado de vendas no celular, perdendo compradores de alta intenção que buscam no Google. Preparei um modelo de demonstração. Podemos conversar?",
            timestamp: "Agora mesmo"
          };

          setOpportunities(prev => [newLead, ...prev]);
          setSelectedOp(newLead);
          setNotifications(prev => ["Nova oportunidade encontrada: Boutique Bella Donna com 95% de score!", ...prev]);
          addLog("LR_SYSTEM: Varredura concluída. 1 Nova oportunidade adicionada à central.");
          showSuccess("Deteção ativa! Nova oportunidade de altíssimo score identificada!");
          return 100;
        }
        return next;
      });
    }, 400);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    showSuccess("Copiado com sucesso!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filtered Opportunities based on Search
  const filteredOps = opportunities.filter(op => 
    op.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    op.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    op.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#020203] text-white selection:bg-blue-500 flex font-sans antialiased overflow-hidden">
      
      {/* GLOW E BIOLUMINESCENCE ATMOSPHERE */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-indigo-500/5 rounded-full blur-[160px] pointer-events-none" />

      {/* ================= SIDEBAR FIXA ================= */}
      <aside className="w-64 border-r border-[#121316] bg-[#070709]/95 backdrop-blur-xl flex flex-col justify-between p-5 shrink-0 relative z-30 hidden lg:flex">
        <div className="space-y-8">
          
          {/* Brand Logo Header */}
          <div className="flex items-center gap-3">
            <LeadRadarLogo size={32} glow={true} showText={true} />
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            <span className="text-[10px] font-bold text-neutral-600 uppercase tracking-widest block px-2.5 mb-2">
              Sinal de Operações
            </span>
            {[
              { id: "dashboard", label: "Painel de Inteligência", icon: LayoutDashboard },
              { id: "opportunities", label: "Central de Leads", icon: Building2 },
              { id: "radar", label: "Radar Telemetria", icon: Radar },
              { id: "ai", label: "IA Estratégica", icon: Bot },
              { id: "history", label: "Histórico de Varredura", icon: History },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 group relative ${
                    activeTab === item.id
                      ? "bg-blue-600/10 border border-blue-500/20 text-blue-400 font-extrabold shadow-lg shadow-blue-500/5"
                      : "text-neutral-400 hover:text-white hover:bg-[#0c0d10]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 transition-transform group-hover:scale-105 ${activeTab === item.id ? "text-blue-400" : "text-neutral-500 group-hover:text-neutral-300"}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.id === "radar" && (
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Core System Live Info Stats */}
          <div className="space-y-4 pt-4 border-t border-[#121316]">
            <span className="text-[10px] font-bold text-neutral-600 uppercase tracking-widest block px-2.5">
              Uso Mensal
            </span>
            <div className="bg-[#0c0d10] border border-[#16171d] rounded-2xl p-4 space-y-3">
              <div className="flex justify-between text-[11px]">
                <span className="text-neutral-400 font-medium">Scans Consumidos</span>
                <span className="text-white font-mono font-bold">42 / 100</span>
              </div>
              <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full" style={{ width: "42%" }} />
              </div>
              <div className="flex justify-between text-[10px] text-neutral-500 pt-0.5">
                <span>Renova em 15 dias</span>
                <span className="text-blue-400">Upgrade</span>
              </div>
            </div>
          </div>
        </div>

        {/* User Profile & Footer Area */}
        <div className="pt-4 border-t border-[#121316] space-y-4">
          <div className="flex items-center justify-between p-2 rounded-2xl bg-[#090a0d] border border-[#121316]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold text-xs flex-shrink-0">
                {currentUser?.name?.charAt(0).toUpperCase() || "O"}
              </div>
              <div className="min-w-0">
                <h5 className="text-xs font-bold text-white truncate leading-none mb-1">{currentUser?.name || "Operador"}</h5>
                <span className="text-[9px] text-neutral-500 tracking-wider uppercase font-semibold">{currentUser?.plan || "Plano Pro"}</span>
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              className="p-1.5 rounded-lg text-neutral-500 hover:text-red-400 hover:bg-[#16171d] transition-all"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* ================= MAIN CONTAINER ================= */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden relative z-20">
        
        {/* ================= HEADER SUPERIOR ================= */}
        <header className="h-16 border-b border-[#121316] bg-[#040406]/95 backdrop-blur-xl px-6 flex items-center justify-between shrink-0 relative z-40">
          
          <div className="flex items-center gap-4">
            {/* Show tiny logo in mobile */}
            <div className="lg:hidden flex items-center gap-2">
              <LeadRadarLogo size={24} showText={false} />
            </div>

            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs text-neutral-400 font-bold tracking-wide uppercase">
                Sistemas Operacionais Live: <span className="text-white font-mono">42 Oportunidades Localizadas</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            
            {/* Trigger Scan Trigger form */}
            <form onSubmit={triggerNewScan} className="hidden sm:flex items-center gap-2">
              <input
                type="text"
                placeholder="Filtrar região (ex: São Paulo, SP)"
                value={newScanPrompt}
                onChange={(e) => setNewScanPrompt(e.target.value)}
                className="bg-[#0b0c10] border border-[#16171d] hover:border-neutral-800 focus:border-blue-500 text-[11px] text-white rounded-xl px-3.5 py-1.5 outline-none transition-all w-48"
              />
              <button
                type="submit"
                disabled={scanning}
                className="py-1.5 px-3.5 bg-white text-black hover:bg-neutral-200 transition-all font-bold text-xs rounded-xl flex items-center gap-1.5 disabled:opacity-50"
              >
                {scanning ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Radar className="w-3.5 h-3.5" />
                )}
                <span>Varredura Rápida</span>
              </button>
            </form>

            {/* Notification alert bell */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-xl bg-[#090a0d] hover:bg-[#121318] border border-[#121316] text-neutral-400 hover:text-white transition-all relative"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-blue-500" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2.5 w-80 bg-[#070709] border border-[#16171d] rounded-2xl p-4 shadow-2xl space-y-3 z-50 animate-fade-in">
                  <h4 className="text-xs font-bold text-white border-b border-[#121316] pb-2">Central de Telemetria</h4>
                  <div className="space-y-2.5 max-h-60 overflow-y-auto">
                    {notifications.map((not, idx) => (
                      <p key={idx} className="text-[10px] text-neutral-400 leading-normal flex items-start gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                        <span>{not}</span>
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Nav Button */}
            <button
              onClick={handleLogout}
              className="lg:hidden p-2 rounded-xl bg-red-950/20 border border-red-900/30 text-red-400 hover:bg-red-950/40 transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>

          </div>
        </header>

        {/* ================= CORE INTERNAL CONTENT ================= */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* Active scan progress indicator banner */}
          {scanning && (
            <div className="p-4 rounded-3xl bg-blue-950/25 border border-blue-500/20 animate-pulse flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <RefreshCw className="w-4 h-4 text-blue-400 animate-spin" />
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-white">PROCESSO DE GEOLOCALIZAÇÃO ATIVO</span>
                  <p className="text-[10px] text-blue-300">Analisando empresas sem site estruturado ou com pixel desligado no Instagram...</p>
                </div>
              </div>
              <div className="text-xs text-white font-mono font-bold">{scanProgress}%</div>
            </div>
          )}

          {/* ================= HERO INTERNO ================= */}
          <div className="bg-gradient-to-r from-neutral-950 via-[#07070a] to-[#040407] border border-[#121316] rounded-[32px] p-6 lg:p-8 flex flex-col lg:flex-row justify-between items-center gap-8 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="space-y-3 max-w-xl text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-[#0c0d10] text-blue-400 border border-[#16171d] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                Central de Telemetria Ativa
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                Seu radar encontrou novas oportunidades.
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                O LeadRadar AI continua analisando o mercado local, detectando falhas de conversão de páginas e gerando estratégias de vendas automaticamente.
              </p>
            </div>

            {/* Quick Metrics Display Panel (painel militarizado) */}
            <div className="grid grid-cols-2 gap-4 w-full lg:w-auto shrink-0 min-w-[280px]">
              <div className="p-4 rounded-2xl bg-[#090a0d] border border-[#121316]">
                <span className="text-[9px] text-neutral-500 font-bold uppercase tracking-wider block">POTENCIAL ESTIMADO</span>
                <span className="text-lg font-black text-emerald-400 block mt-1">R$ 51.500</span>
                <p className="text-[9px] text-neutral-400 mt-1">Soma das oportunidades identificadas</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#090a0d] border border-[#121316]">
                <span className="text-[9px] text-neutral-500 font-bold uppercase tracking-wider block">SCORE MÉDIO</span>
                <span className="text-lg font-black text-blue-400 block mt-1">92.4%</span>
                <p className="text-[9px] text-neutral-400 mt-1">Altíssima taxa de conversão</p>
              </div>
            </div>
          </div>

          {/* ================= CORE GRID: OPP FEEDS & STRATEGY PANEL ================= */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
            
            {/* LEFT 7 COLS: LIVE OPPORTUNITIES FEED */}
            <div className="xl:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-blue-500" />
                    Feed de Sinais de Alta Intenção
                  </h3>
                  <p className="text-xs text-neutral-500">Selecione uma empresa para revelar o diagnóstico e script de abordagem imediato.</p>
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Filtrar por nome/nicho..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-[#0b0c10] border border-[#121316] hover:border-neutral-800 text-xs text-white rounded-xl pl-8 pr-3 py-1.5 outline-none transition-all w-44"
                  />
                </div>
              </div>

              {/* Feed Card List */}
              <div className="space-y-3.5">
                {filteredOps.map((op) => {
                  const isSelected = selectedOp?.id === op.id;
                  return (
                    <div
                      key={op.id}
                      onClick={() => setSelectedOp(op)}
                      className={`p-5 rounded-[24px] border transition-all duration-300 cursor-pointer relative overflow-hidden flex flex-col md:flex-row justify-between md:items-center gap-4 ${
                        isSelected
                          ? "bg-blue-600/5 border-blue-500/40 shadow-[0_4px_30px_rgba(59,130,246,0.04)]"
                          : "bg-[#070709] border-[#121316] hover:border-[#1c1d24] hover:bg-[#0c0d10]"
                      }`}
                    >
                      {/* Left Side: General Info */}
                      <div className="space-y-3 flex-1 min-w-0">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h4 className="font-extrabold text-white text-base truncate">{op.name}</h4>
                          <span className="px-2 py-0.5 rounded-lg text-[10px] bg-[#0c0d10] border border-[#16171d] text-neutral-400 font-semibold uppercase">
                            {op.category}
                          </span>
                        </div>

                        {/* Flaw List Mini-Showcase */}
                        <div className="space-y-1.5">
                          {op.flaws.slice(0, 2).map((flaw, idx) => (
                            <p key={idx} className="text-xs text-red-400/90 flex items-center gap-1.5">
                              <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                              <span className="truncate">{flaw}</span>
                            </p>
                          ))}
                        </div>

                        {/* Estimated Potential & Location */}
                        <div className="flex items-center gap-4 text-[10px] text-neutral-400 pt-1">
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
                            Potencial: <strong className="text-emerald-400">{op.potential}</strong>
                          </span>
                          <span>&bull;</span>
                          <span>{op.location}</span>
                        </div>
                      </div>

                      {/* Right Side: Score, Visual status indicator & Button */}
                      <div className="flex items-center justify-between md:justify-end gap-5 border-t md:border-t-0 border-neutral-900 pt-3 md:pt-0">
                        <div className="text-left md:text-right">
                          <span className="text-[9px] text-neutral-500 block uppercase tracking-wider font-semibold">OPPORTUNITY SCORE™</span>
                          <span className="text-base font-black text-blue-400 block mt-0.5">{op.score}%</span>
                        </div>
                        <button
                          onClick={() => setSelectedOp(op)}
                          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                            isSelected
                              ? "bg-blue-600 text-white shadow-lg"
                              : "bg-[#0d0e12] text-neutral-400 border border-[#16171d] hover:text-white hover:border-neutral-700"
                          }`}
                        >
                          Analisar Empresa
                        </button>
                      </div>

                      {/* Active side bar indicator */}
                      {isSelected && (
                        <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT 5 COLS: IA DE FECHAMENTO (IA COMERCIAL) */}
            <div className="xl:col-span-5 flex">
              <div className="w-full bg-[#070709] border border-[#121316] rounded-[28px] p-5 flex flex-col justify-between relative overflow-hidden backdrop-blur-md">
                
                <div className="space-y-4">
                  
                  {/* Strategic Header */}
                  <div className="border-b border-[#121316] pb-4 space-y-1.5 text-left">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-blue-950 text-[10px] font-bold text-blue-400 uppercase tracking-wider border border-blue-900/40">
                      <Bot className="w-3.5 h-3.5" />
                      IA COGNITIVA COMERCIAL ACTIVE
                    </span>
                    <h3 className="text-lg font-black text-white tracking-tight">{selectedOp.name}</h3>
                    <p className="text-xs text-neutral-500">
                      Responsável pelo contato: <strong className="text-neutral-400">{selectedOp.contactPerson}</strong>
                    </p>
                  </div>

                  {/* AI Strategizing simulated loader */}
                  {aiAnalyzing ? (
                    <div className="py-12 flex flex-col items-center justify-center space-y-3">
                      <RefreshCw className="w-6 h-6 text-blue-400 animate-spin" />
                      <p className="text-xs text-neutral-400 animate-pulse">Consultando algoritmos de conversão e desenhando prompt...</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      
                      {/* Recommended Script */}
                      <div className="space-y-1.5 text-left">
                        <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block">Roteiro de Abordagem Emocional</span>
                        <div className="p-4 rounded-2xl bg-[#090a0d] border border-[#121316] text-xs text-neutral-300 italic font-serif leading-relaxed">
                          "{selectedOp.approachScript}"
                        </div>
                        <div className="flex justify-end">
                          <button
                            onClick={() => copyToClipboard(selectedOp.approachScript, "script")}
                            className="text-[11px] text-blue-400 hover:text-blue-300 flex items-center gap-1 font-bold mt-1"
                          >
                            {copiedId === "script" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedId === "script" ? "Copiado!" : "Copiar Argumento"}</span>
                          </button>
                        </div>
                      </div>

                      {/* Code Generation prompt terminal */}
                      <div className="space-y-1.5 text-left">
                        <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block">Prompt Gerador de Landing Page (v0.dev / Bolt.new)</span>
                        <div className="bg-black/90 p-4 rounded-xl border border-[#16171d] font-mono text-[10px] text-blue-300/90 leading-relaxed max-h-36 overflow-y-auto relative scrollbar-none select-all">
                          {aiTyping}
                        </div>
                        <div className="flex justify-end">
                          <button
                            onClick={() => copyToClipboard(selectedOp.prompt, "prompt")}
                            className="text-[11px] text-blue-400 hover:text-blue-300 flex items-center gap-1 font-bold mt-1"
                          >
                            {copiedId === "prompt" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedId === "prompt" ? "Copiado!" : "Copiar Engenharia de Prompt"}</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  )}

                </div>

                <div className="pt-4 border-t border-[#121316] mt-4 flex gap-2">
                  <a
                    href="https://v0.dev"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2.5 bg-neutral-900 hover:bg-neutral-850 text-white font-bold text-xs rounded-xl border border-[#1a1b24] hover:border-neutral-700 transition-all text-center"
                  >
                    Abrir v0.dev
                  </a>
                  <button
                    onClick={() => {
                      copyToClipboard(selectedOp.prompt, "lp");
                      showSuccess("Pronto para colar no v0/Bolt e enviar para o cliente!");
                    }}
                    className="flex-1 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl transition-all text-center flex items-center justify-center gap-1.5 shadow-[0_4px_20px_rgba(59,130,246,0.15)]"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Criar Protótipo Site
                  </button>
                </div>

              </div>
            </div>

          </div>

          {/* ================= RADAR AO VIVO (CINEMATOGRÁFICO) ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#070709] border border-[#121316] rounded-[32px] p-6 lg:p-8 relative overflow-hidden">
            <div className="absolute top-3 left-4 text-[9px] font-mono text-neutral-600 tracking-widest uppercase">
              GRID RADAR: ACTIVE_TELEMETRY_V4
            </div>

            {/* Simulated interactive active telemetry Radar */}
            <div className="lg:col-span-5 flex flex-col items-center">
              
              <div className="relative w-64 h-64 rounded-full bg-black border border-neutral-900 flex items-center justify-center shadow-inner overflow-hidden">
                
                {/* Simulated circles */}
                <div className="absolute w-52 h-52 rounded-full border border-[#121316]" />
                <div className="absolute w-40 h-40 rounded-full border border-neutral-900/60" />
                <div className="absolute w-24 h-24 rounded-full border border-neutral-900/40" />
                <div className="absolute w-12 h-12 rounded-full border border-neutral-900/20" />

                {/* Radar Grid layout */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-[90%] h-[1px] bg-neutral-900/30 absolute" />
                  <div className="h-[90%] w-[1px] bg-neutral-900/30 absolute" />
                </div>

                {/* Sweep active element */}
                <div
                  className="absolute top-1/2 left-1/2 w-[120px] h-[120px] origin-top-left border-l border-blue-500/20 pointer-events-none"
                  style={{
                    transform: `rotate(${radarAngle}deg)`,
                    background: "conic-gradient(from 270deg, rgba(59,130,246,0.08) 0deg, transparent 90deg)"
                  }}
                />

                {/* Simulated live dots */}
                {radarDots.map((dot) => (
                  <div
                    key={dot.id}
                    className="absolute group z-20"
                    style={{
                      left: `${dot.x}px`,
                      top: `${dot.y}px`
                    }}
                  >
                    <span className="absolute flex h-5 w-5 -left-2 -top-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    <span className="absolute left-2.5 -top-1.5 text-[8px] bg-[#0c0d10] border border-neutral-800 text-neutral-400 px-1 rounded font-mono block whitespace-nowrap">
                      {dot.label}
                    </span>
                  </div>
                ))}

                {/* Central Point */}
                <div className="relative w-8 h-8 rounded-full bg-neutral-950 border border-neutral-800 flex items-center justify-center shadow-lg z-10">
                  <Radar className="w-4 h-4 text-blue-500 animate-pulse" />
                </div>

              </div>

            </div>

            {/* Live Signals list description */}
            <div className="lg:col-span-7 space-y-4 text-left">
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-blue-400 uppercase tracking-widest">
                <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "12s" }} />
                Rastreamento Geográfico Automatizado
              </span>
              <h3 className="text-xl font-black text-white">Varredura contínua de inconsistências digitais</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Nossos crawlers realizam escaneamento contínuo em portais de mapas comerciais e redes sociais locais para identificar marcas físicas fortes com fragilidades no ambiente web. O radar exibe a proximidade e intensidade de oportunidades quentes para abordagem imediata.
              </p>

              {/* Active list feed logs */}
              <div className="p-4 bg-black/80 rounded-2xl border border-neutral-900 font-mono text-[10px] text-emerald-400 space-y-1.5 max-h-32 overflow-y-auto">
                {logs.map((log, idx) => (
                  <p key={idx}>{log}</p>
                ))}
                <div ref={terminalEndRef} />
              </div>
            </div>

          </div>

          {/* ================= HISTÓRICO DE DETECÇÕES ================= */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-white text-left flex items-center gap-2">
              <History className="w-4 h-4 text-neutral-400" />
              Histórico de Deteções Recentes
            </h3>

            <div className="overflow-x-auto bg-[#070709] border border-[#121316] rounded-[28px]">
              <table className="w-full text-left text-xs text-neutral-400 border-collapse">
                <thead>
                  <tr className="border-b border-[#121316] bg-[#0c0d10] text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                    <th className="p-4 pl-6">Empresa</th>
                    <th className="p-4">Segmento</th>
                    <th className="p-4">Geolocalização</th>
                    <th className="p-4 text-center">Score</th>
                    <th className="p-4">Inconsistência Principal</th>
                    <th className="p-4 text-right pr-6">Abordagem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#121316]/50">
                  {opportunities.map((op) => (
                    <tr key={op.id} className="hover:bg-[#0c0d10]/50 transition-colors">
                      <td className="p-4 pl-6 font-bold text-white">{op.name}</td>
                      <td className="p-4">{op.category}</td>
                      <td className="p-4">{op.location}</td>
                      <td className="p-4 text-center font-bold text-blue-400">{op.score}%</td>
                      <td className="p-4 text-red-400/95 max-w-xs truncate">{op.flaws[0]}</td>
                      <td className="p-4 text-right pr-6">
                        <button
                          onClick={() => {
                            setSelectedOp(op);
                            copyToClipboard(op.approachScript, "script");
                            showSuccess(`Roteiro para ${op.name} copiado!`);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#0d0e12] border border-[#16171d] hover:border-neutral-700 text-neutral-300 font-bold text-[11px] transition-all"
                        >
                          Copiar Script
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </main>

    </div>
  );
};

export default Dashboard;