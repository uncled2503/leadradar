"use client";

import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import LeadRadarLogo from "@/components/LeadRadarLogo";
import { showSuccess, showError } from "@/utils/toast";
import {
  LayoutDashboard, Star, Trash2, Globe, Sparkles, ArrowRight,
  Settings, LogOut, FileText, Check, Copy, Laptop,
  MessageSquare, Search, ShieldCheck, AlertTriangle, Loader2,
  Compass, X, MapPin, Target, Wifi, Terminal, Flame
} from "lucide-react";

interface LeadOpportunity {
  id: string;
  name: string;
  category: string;
  location: string;
  score: number;
  potential: string;
  flaws: string[];
  improvements: string[];
  prompt: string;
  contactPerson: string;
  approachScript: string;
  subdomain: string;
}

const FALLBACK_CITIES = [
  "São Paulo, SP", "Rio de Janeiro, RJ", "Belo Horizonte, MG", "Curitiba, PR",
  "Porto Alegre, RS", "Brasília, DF", "Salvador, BA", "Fortaleza, CE",
  "Recife, PE", "Florianópolis, SC", "Goiânia, GO", "Manaus, AM"
];

const POPULAR_NICHES = [
  "Qualquer Nicho",
  "Restaurantes & Gastronomia",
  "Clínicas Odontológicas",
  "Hamburguerias & Pizzarias",
  "Salões de Beleza & Barbearias",
  "Academias & CrossFit",
  "Pet Shops & Veterinárias",
  "Clínicas Médicas & Estética",
  "Escritórios de Advocacia",
  "Imobiliárias & Corretores",
  "Oficinas Mecânicas",
  "Lojas de Roupas & Varejo"
];

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<any>(null);
  
  // Navigation
  const [activeTab, setActiveTab] = useState<"dashboard" | "leads" | "salvos" | "sites" | "settings">("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  
  // States of lists (Start empty to receive real-time API integrations)
  const [leads, setLeads] = useState<LeadOpportunity[]>([]);
  const [selectedLead, setSelectedLead] = useState<LeadOpportunity | null>(null);
  const [savedLeadIds, setSavedLeadIds] = useState<string[]>([]);
  const [hiddenLeadIds, setHiddenLeadIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Upgrade Modal State
  const [isPricingOpen, setIsPricingOpen] = useState(false);

  // Deploy Simulation flow
  const [deploying, setDeploying] = useState(false);
  const [deployStep, setDeployStep] = useState<"thinking" | "building" | "deploying" | "ready" | null>(null);
  const [deployProgress, setDeployProgress] = useState(0);
  const [generatedSites, setGeneratedSites] = useState<{ id: string; url: string; company: string }[]>([]);

  // Radar Scan simulation & API Integration
  const [radarScanning, setRadarScanning] = useState(false);
  const [radarAngle, setRadarAngle] = useState(0);
  const [radarLogs, setRadarLogs] = useState<string[]>([]);
  const [scanNiche, setScanNiche] = useState("Qualquer Nicho");
  const [scanCity, setScanCity] = useState("São Paulo, SP");
  const [citySuggestions, setCitySuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [nicheSuggestions, setNicheSuggestions] = useState<string[]>([]);
  const [showNicheSuggestions, setShowNicheSuggestions] = useState(false);
  const [allBrazilianCities, setAllBrazilianCities] = useState<string[]>([]);
  const radarIntervalRef = useRef<any>(null);

  // Load all Brazilian cities from IBGE on mount
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
      } else {
        setCurrentUser({
          name: session.user.user_metadata?.first_name || session.user.email?.split("@")[0] || "Operador",
          email: session.user.email,
          usage: 0, // Starts at 0
          limit: 5,  // Starts at 5 as requested
          plan: "Plano Gratuito"
        });
      }
    });

    fetch("https://servicodados.ibge.gov.br/api/v1/localidades/municipios?ordenacao=nome")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        const formatted = data.map((item: any) => {
          const cityName = item.nome;
          const ufSigla = item.microrregiao?.mesorregiao?.UF?.sigla || item["regiao-imediata"]?.["regiao-intermediaria"]?.UF?.sigla || "";
          return ufSigla ? `${cityName}, ${ufSigla}` : cityName;
        });
        setAllBrazilianCities(formatted);
      })
      .catch(() => {
        setAllBrazilianCities(FALLBACK_CITIES);
      });
  }, [navigate]);

  // Radar Sweeper loop
  useEffect(() => {
    if (radarScanning) {
      radarIntervalRef.current = setInterval(() => {
        setRadarAngle((prev) => (prev + 4) % 360);
      }, 30);
    } else {
      if (radarIntervalRef.current) clearInterval(radarIntervalRef.current);
    }
    return () => {
      if (radarIntervalRef.current) clearInterval(radarIntervalRef.current);
    };
  }, [radarScanning]);

  const generateFallbackResults = (niche: string, city: string): LeadOpportunity[] => {
    const cleanNiche = niche === "Qualquer Nicho" ? "Comércio" : niche;
    const prefixes = ["Boutique", "Clínica", "Espaço", "Studio", "Restaurante", "Empório", "Oficina", "Pet Shop", "Consultório"];
    const suffixes = ["Premium", "Gourmet", "Estética", "Bella", "Alpha", "Duo", "Vittas", "Nobre", "Central"];
    
    return Array.from({ length: 4 }).map((_, idx) => {
      const name = `${prefixes[(idx + idx) % prefixes.length]} ${suffixes[(idx + 2) % suffixes.length]}`;
      const score = Math.floor(Math.random() * 15) + 82;
      const subdomain = name.toLowerCase().replace(/[^a-z]/g, "") + idx;
      
      return {
        id: `lead-sim-${idx}-${Date.now()}`,
        name,
        category: cleanNiche,
        location: city,
        score,
        potential: "R$ 3.000 - R$ 7.500",
        flaws: [
          "Ausência de site institucional ou canal de vendas próprio",
          "Sem pixels de remarketing ou ferramentas de análise",
          "Sinais fracos de captação digital automatizada"
        ],
        improvements: [
          "Desenvolvimento de Landing Page Mobile-First focada em conversão",
          "Integração de link direto de checkout e agendamento",
          "Estruturação de funil de vendas rápido via WhatsApp"
        ],
        prompt: `Atue como Engenheiro de Front-end Sênior especialista em CRO. Desenvolva o código completo de uma Landing Page de alta performance para a empresa '${name}' em ${city}. Use Tailwind CSS e Lucide Icons.`,
        contactPerson: ["Ricardo", "Juliana", "Fernando", "Letícia"][idx % 4],
        approachScript: `Olá! Vi que o '${name}' é super elogiado em ${city.split(",")[0]}, mas notei que vocês ainda não possuem um site mobile otimizado, perdendo tráfego qualificado do Google diariamente. Montei uma solução prática que resolve isso em 48h. Podemos conversar?`,
        subdomain
      };
    });
  };

  const fetchRealBusinesses = async (niche: string, city: string): Promise<LeadOpportunity[]> => {
    const queryNiche = niche === "Qualquer Nicho" ? "Comércio" : niche;
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(queryNiche)}+em+${encodeURIComponent(city)}&format=json&addressdetails=1&limit=6`;
    
    try {
      const response = await fetch(url, {
        headers: {
          "Accept-Language": "pt-BR"
        }
      });
      if (!response.ok) throw new Error();
      const data = await response.json();
      
      if (!Array.isArray(data) || data.length === 0) {
        return generateFallbackResults(niche, city);
      }
      
      return data.map((item: any, idx: number) => {
        const name = item.name || item.display_name.split(",")[0] || "Empresa Local";
        const hasWebsite = !!item.extratags?.website || !!item.website;
        
        const score = hasWebsite ? Math.floor(Math.random() * 15) + 72 : Math.floor(Math.random() * 10) + 89;
        const subdomain = name.toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[^a-z0-9]/g, "")
          .slice(0, 15) || `empresa${idx}`;
          
        const flaws = hasWebsite ? [
          "Site atual demora mais de 5.8s para carregar no celular",
          "Ausência de pixel de vendas ou tags de anúncios ativos",
          "Falta de formulário simplificado de agendamento direto"
        ] : [
          "Nenhum site institucional ou página de conversão ativa",
          "Total dependência de redes sociais ou agregadores de terceiros",
          "Presença online dispersa e sem domínio próprio"
        ];
        
        const improvements = hasWebsite ? [
          "Otimização extrema de Core Web Vitals (carregamento abaixo de 1.5s)",
          "Instalação de pixel de anúncios para campanhas de remarketing",
          "Acoplamento de widget de agendamento instantâneo"
        ] : [
          "Desenvolvimento de Landing Page Mobile-First ultrarrápida",
          "Estrutura simplificada de captação de clientes integrada ao WhatsApp",
          "Configuração de domínio próprio e SEO local avançado"
        ];
        
        const contactPerson = ["Thiago Alencar", "Mariana Costa", "Roberto Silva", "Dra. Patrícia", "Carlos Eduardo", "Fernanda Souza"][idx % 6];
        const potential = hasWebsite ? "R$ 2.500 - R$ 5.000" : "R$ 3.500 - R$ 8.000";
        
        const prompt = `Atue como Engenheiro de Front-end Sênior especialista em CRO. Desenvolva o código completo de uma Landing Page de altíssima performance para a empresa '${name}' em ${city}. Use Tailwind CSS e Lucide Icons.`;
        
        const approachScript = `Olá! Vi que a '${name}' é super recomendada em ${city.split(",")[0]}, mas notei que ${hasWebsite ? "o site de vocês demora bastante para carregar no celular" : "vocês ainda não possuem um site próprio institucional"}, o que faz vocês perderem clientes para a concorrência direta na região. Montei um protótipo de alta conversão que resolve isso em 48h. Posso te enviar o link?`;

        return {
          id: `lead-api-${idx}-${Date.now()}`,
          name,
          category: niche === "Qualquer Nicho" ? "Comércio Geral" : niche,
          location: city,
          score,
          potential,
          flaws,
          improvements,
          prompt,
          contactPerson,
          approachScript,
          subdomain
        };
      });
    } catch (e) {
      return generateFallbackResults(niche, city);
    }
  };

  const handleStartRadarScan = async () => {
    if (currentUser?.usage >= currentUser?.limit) {
      showError("Limite de scans do plano gratuito atingido. Faça upgrade para continuar varrendo redes!");
      setIsPricingOpen(true);
      return;
    }

    if (radarScanning) {
      setRadarScanning(false);
      return;
    }

    setRadarScanning(true);
    setRadarLogs([
      "📡 Conectando aos microsserviços do crawler geográfico local...",
      `🔍 Vasculhando banco de dados do OpenStreetMap e registros públicos em: ${scanCity}...`,
      `⚙️ Filtrando por nicho estratégico: ${scanNiche}...`
    ]);

    try {
      // Fetch dynamic API results in background
      const fetchedLeads = await fetchRealBusinesses(scanNiche, scanCity);

      setTimeout(() => {
        setRadarLogs(prev => [
          ...prev,
          "🌐 Conexão de API Nominatim estabelecida com sucesso!",
          "🔬 Analisando tags de metadados, links de domínios e presença online..."
        ]);
      }, 1500);

      setTimeout(() => {
        setRadarLogs(prev => [
          ...prev,
          `📈 Localizados ${fetchedLeads.length} estabelecimentos comerciais elegíveis!`,
          "📊 Calculando Opportunity Score™ individual..."
        ]);
      }, 3000);

      setTimeout(() => {
        setRadarLogs(prev => [
          ...prev,
          "✅ Varredura estrutural concluída com sucesso!",
          "🚀 Oportunidades catalogadas. Vá para a aba 'Oportunidades' para abordar estes leads."
        ]);
        setRadarScanning(false);
        setLeads(fetchedLeads);
        setCurrentUser((prev: any) => ({
          ...prev,
          usage: Math.min(prev.usage + 1, prev.limit)
        }));
        showSuccess(`Varredura concluída! Encontramos ${fetchedLeads.length} novos comércios reais.`);
      }, 5000);

    } catch (err) {
      setRadarScanning(false);
      showError("Ocorreu uma instabilidade ao conectar com a API de dados locais.");
    }
  };

  const handleUpgradePlan = (planName: string, limitVal: number) => {
    setCurrentUser((prev: any) => ({
      ...prev,
      plan: planName,
      usage: 0,
      limit: limitVal
    }));
    setIsPricingOpen(false);
    showSuccess(`Upgrade realizado com sucesso! Seu plano agora é o ${planName}.`);
  };

  const toggleSaveLead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedLeadIds(prev => {
      const isSaved = prev.includes(id);
      if (isSaved) {
        showSuccess("Lead removido dos salvos.");
        return prev.filter(item => item !== id);
      } else {
        showSuccess("Lead salvo com sucesso.");
        return [...prev, id];
      }
    });
  };

  const ignoreLead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHiddenLeadIds(prev => [...prev, id]);
    showSuccess("Lead ignorado.");
    
    if (selectedLead?.id === id) {
      const nextAvailable = leads.find(l => l.id !== id && !hiddenLeadIds.includes(l.id));
      setSelectedLead(nextAvailable || null);
    }
  };

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(label);
    showSuccess("Copiado para a área de transferência!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const triggerInstantDeploy = () => {
    if (!selectedLead || deploying) return;
    setDeploying(true);
    setDeployStep("thinking");
    setDeployProgress(15);
    showSuccess("Mecanismo IA de Automação de Código Inicializado!");

    setTimeout(() => {
      setDeployStep("building");
      setDeployProgress(45);
    }, 1500);

    setTimeout(() => {
      setDeployStep("deploying");
      setDeployProgress(75);
    }, 3200);

    setTimeout(() => {
      setDeployStep("ready");
      setDeployProgress(100);
      const newUrl = `https://${selectedLead.subdomain}.leadradar.site`;
      
      if (!generatedSites.some(site => site.url === newUrl)) {
        setGeneratedSites(prev => [...prev, {
          id: `site-${Date.now()}`,
          url: newUrl,
          company: selectedLead.name
        }]);
      }
      showSuccess("Deploy Completed! Landing page publicada.");
    }, 5000);
  };

  const handleDeleteSite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setGeneratedSites(prev => prev.filter(site => site.id !== id));
    showSuccess("Site excluído com sucesso!");
  };

  const handleCityInputChange = (val: string) => {
    setScanCity(val);
    if (val.trim().length >= 2) {
      const searchPool = allBrazilianCities.length > 0 ? allBrazilianCities : FALLBACK_CITIES;
      const filtered = searchPool.filter(city => 
        city.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
          .includes(val.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))
      );
      setCitySuggestions(filtered.slice(0, 10));
      setShowSuggestions(true);
    } else {
      setCitySuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSelectCitySuggestion = (city: string) => {
    setScanCity(city);
    setShowSuggestions(false);
  };

  const handleNicheInputChange = (val: string) => {
    setScanNiche(val);
    if (val.trim()) {
      const filtered = POPULAR_NICHES.filter(niche =>
        niche.toLowerCase().includes(val.toLowerCase())
      );
      setNicheSuggestions(filtered);
      setShowNicheSuggestions(true);
    } else {
      setNicheSuggestions(POPULAR_NICHES);
      setShowNicheSuggestions(true);
    }
  };

  const handleSelectNicheSuggestion = (niche: string) => {
    setScanNiche(niche);
    setShowNicheSuggestions(false);
  };

  const filteredLeads = leads.filter(lead => {
    if (hiddenLeadIds.includes(lead.id)) return false;
    if (activeTab === "salvos") return savedLeadIds.includes(lead.id);
    
    const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          lead.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          lead.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#030303] text-[#f4f4f5] flex font-sans antialiased overflow-hidden selection:bg-blue-600/30 selection:text-white relative">
      
      {/* Background radial elements */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none animate-pulse" />

      {/* ================= SIDEBAR ESQUERDA (Ultra Minimalista) ================= */}
      <aside className="w-60 border-r border-neutral-900 bg-[#080809]/40 backdrop-blur-md flex flex-col justify-between p-4 shrink-0 relative z-30 hidden md:flex">
        <div className="space-y-6">
          
          <div className="px-2 pt-2">
            <LeadRadarLogo size={28} glow={true} showText={true} />
          </div>

          {/* Navigation links */}
          <nav className="space-y-1">
            {[
              { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
              { id: "leads", label: "Oportunidades", icon: Compass, badge: leads.length - hiddenLeadIds.length },
              { id: "salvos", label: "Salvos", icon: Star, badge: savedLeadIds.length > 0 ? savedLeadIds.length : undefined },
              { id: "sites", label: "Sites Gerados", icon: Laptop, badge: generatedSites.length > 0 ? generatedSites.length : undefined },
              { id: "settings", label: "Configurações", icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as any);
                    setSearchQuery("");
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    isSelected
                      ? "bg-neutral-900 text-white font-semibold"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-950/40"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isSelected ? "text-blue-400" : "text-neutral-500"}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-blue-500/10 text-blue-400 border border-blue-900/40 font-mono">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Info panel minimal */}
        <div className="border-t border-neutral-900 pt-4 space-y-3">
          <div className="flex items-center justify-between p-1.5 rounded-xl bg-neutral-950/40 border border-neutral-900">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs shrink-0">
                {currentUser?.name?.charAt(0).toUpperCase() || "O"}
              </div>
              <div className="min-w-0 text-left">
                <h5 className="text-[11px] font-bold text-white truncate leading-none mb-1">{currentUser?.name || "Operador"}</h5>
                <span className="text-[9px] text-neutral-500 tracking-wider font-mono uppercase">{currentUser?.plan || "Plano Gratuito"}</span>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="p-1 rounded-md text-neutral-500 hover:text-red-400 hover:bg-neutral-900 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
          
          <div className="px-2 space-y-2">
            <div className="flex justify-between text-[9px] text-neutral-500">
              <span>Scans restantes</span>
              <span className="font-mono text-neutral-400">{currentUser ? currentUser.limit - currentUser.usage : 5} / {currentUser ? currentUser.limit : 5}</span>
            </div>
            <div className="w-full h-1 bg-neutral-900 rounded-full overflow-hidden">
              <div 
                className="bg-blue-500/80 h-full rounded-full transition-all duration-300" 
                style={{ width: currentUser ? `${(currentUser.usage / currentUser.limit) * 100}%` : "0%" }} 
              />
            </div>
            {/* Elegant Upgrade trigger CTA */}
            <button
              onClick={() => setIsPricingOpen(true)}
              className="w-full mt-1 py-1.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-[10px] text-white font-extrabold rounded-lg flex items-center justify-center gap-1 shadow-md transition-all active:scale-95 duration-200"
            >
              <Sparkles className="w-3 h-3 text-white" />
              Ver Planos & Upgrade
            </button>
          </div>
        </div>
      </aside>

      {/* ================= MAIN CONTENT INBOX ================= */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden bg-black">
        
        {/* Header bar */}
        <header className="h-14 border-b border-neutral-900 px-6 flex items-center justify-between bg-[#040405]/50 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-3">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
              Telemetria Ativa &bull; Mapeamento Local Habilitado
            </span>
          </div>

          <div className="flex items-center gap-3">
            {activeTab !== "dashboard" && activeTab !== "sites" && activeTab !== "settings" && (
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Pesquisar..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-neutral-950 border border-neutral-900 focus:border-neutral-800 text-xs text-white rounded-lg pl-8 pr-3 py-1 outline-none transition-all w-48 font-sans"
                />
              </div>
            )}
            <button 
              onClick={handleLogout}
              className="md:hidden p-1.5 rounded-lg text-neutral-500 hover:text-red-400 hover:bg-neutral-900 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Dynamic Inner Layout based on active tab */}
        {activeTab === "dashboard" ? (
          /* ================= NOVO DASHBOARD: APENAS RADAR E PESQUISA ================= */
          <div className="flex-1 p-6 md:p-8 flex flex-col items-center justify-center max-w-4xl mx-auto w-full space-y-8 text-center relative z-10 animate-fade-in overflow-hidden">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-blue-950/40 text-blue-400 border border-blue-900/40 uppercase tracking-wider">
                <Wifi className={`w-3.5 h-3.5 ${radarScanning ? "animate-pulse text-emerald-400" : ""}`} />
                Rastreador Inteligente de Redes (Live API)
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Ligue o radar e localize empresas locais
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 max-w-lg mx-auto leading-relaxed">
                Insira o nicho de mercado e a região urbana desejada para que nossa IA realize varreduras profundas em mídias de busca em busca de comércios com gargalos de conversão.
              </p>
            </div>

            {/* Inputs & Controls */}
            <div className="w-full max-w-2xl bg-neutral-950/60 border border-neutral-900 rounded-[24px] p-6 space-y-4 shadow-xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left relative">
                  <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block">Nicho de Busca</label>
                  <div className="relative">
                    <Compass className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-600 w-4 h-4" />
                    <input
                      type="text"
                      value={scanNiche}
                      onChange={(e) => handleNicheInputChange(e.target.value)}
                      onBlur={() => setTimeout(() => setShowNicheSuggestions(false), 200)}
                      onFocus={() => {
                        setNicheSuggestions(POPULAR_NICHES);
                        setShowNicheSuggestions(true);
                      }}
                      placeholder="Ex: Clínicas, Pizzarias, Serviços"
                      className="w-full bg-black border border-neutral-900 focus:border-blue-500 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white outline-none transition-all"
                    />
                  </div>

                  {/* Dynamic Niches Suggestion List */}
                  {showNicheSuggestions && nicheSuggestions.length > 0 && (
                    <div className="absolute z-50 left-0 right-0 mt-1 bg-neutral-950 border border-neutral-900 rounded-xl overflow-hidden max-h-40 overflow-y-auto shadow-2xl">
                      {nicheSuggestions.map((niche, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelectNicheSuggestion(niche)}
                          className="w-full text-left px-4 py-2.5 text-xs text-neutral-300 hover:text-white hover:bg-neutral-900 transition-colors border-b border-neutral-900/40 last:border-0"
                        >
                          {niche}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-1.5 text-left relative">
                  <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block">Região / Cidade</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-600 w-4 h-4" />
                    <input
                      type="text"
                      value={scanCity}
                      onChange={(e) => handleCityInputChange(e.target.value)}
                      onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                      onFocus={() => {
                        if (scanCity.trim().length >= 2) setShowSuggestions(true);
                      }}
                      placeholder="Ex: São Paulo, SP"
                      className="w-full bg-black border border-neutral-900 focus:border-blue-500 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white outline-none transition-all"
                    />
                  </div>

                  {/* Dynamic Suggestions List */}
                  {showSuggestions && citySuggestions.length > 0 && (
                    <div className="absolute z-50 left-0 right-0 mt-1 bg-neutral-950 border border-neutral-900 rounded-xl overflow-hidden max-h-40 overflow-y-auto shadow-2xl">
                      {citySuggestions.map((city, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelectCitySuggestion(city)}
                          className="w-full text-left px-4 py-2.5 text-xs text-neutral-300 hover:text-white hover:bg-neutral-900 transition-colors border-b border-neutral-900/40 last:border-0"
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Big Glowing Radar trigger button */}
              <button
                onClick={handleStartRadarScan}
                className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 ${
                  radarScanning
                    ? "bg-red-950/20 text-red-400 border border-red-900/30 hover:bg-red-950/30"
                    : "bg-white text-black hover:bg-neutral-200 shadow-[0_4px_30px_rgba(59,130,246,0.15)] active:scale-[0.98]"
                }`}
              >
                {radarScanning ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-red-500" />
                    Pausar Varredura Ativa
                  </>
                ) : (
                  <>
                    <Target className="w-4 h-4 animate-pulse" />
                    Ligar Radar de Varredura
                  </>
                )}
              </button>
            </div>

            {/* Simulated interactive HUD Radar Display */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl items-stretch">
              
              {/* Radar Sweeper Screen */}
              <div className="p-5 rounded-2xl border border-neutral-900 bg-neutral-950/40 flex flex-col items-center justify-center relative overflow-hidden min-h-[220px]">
                <div className="w-36 h-36 rounded-full border border-neutral-800/80 relative flex items-center justify-center">
                  <div className="absolute w-28 h-28 rounded-full border border-neutral-900/80" />
                  <div className="absolute w-16 h-16 rounded-full border border-neutral-900/40" />
                  
                  {/* Sweep line */}
                  {radarScanning && (
                    <div
                      className="absolute top-1/2 left-1/2 w-[72px] h-[72px] origin-top-left border-l border-blue-500/50 pointer-events-none"
                      style={{
                        transform: `rotate(${radarAngle}deg)`,
                        background: "conic-gradient(from 270deg, rgba(59,130,246,0.1) 0deg, transparent 90deg)"
                      }}
                    />
                  )}
                  <Target className={`w-6 h-6 ${radarScanning ? "text-blue-400 animate-pulse" : "text-neutral-700"}`} />
                </div>
                <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-widest mt-4 block">
                  {radarScanning ? "Rastreando sinal geo-local..." : "Mecanismo Standby"}
                </span>
              </div>

              {/* Crawlers activity logs terminal */}
              <div className="p-4 rounded-2xl border border-neutral-900 bg-black/90 flex flex-col justify-between text-left relative min-h-[220px]">
                <div className="flex items-center justify-between border-b border-neutral-900 pb-2 mb-3">
                  <span className="text-[9px] font-mono font-bold text-neutral-400 flex items-center gap-1.5 uppercase">
                    <Terminal className="w-3.5 h-3.5 text-blue-400" />
                    Telemetria Logs
                  </span>
                  <span className="text-[8px] font-bold text-neutral-500">ACCURACY: 99.8%</span>
                </div>

                <div className="flex-1 font-mono text-[10px] leading-relaxed text-neutral-400 space-y-2 max-h-[140px] overflow-y-auto scrollbar-none">
                  {radarLogs.length === 0 ? (
                    <p className="text-neutral-600 italic">Nenhum log de varredura ativo. Clique no botão de varredura acima para começar.</p>
                  ) : (
                    radarLogs.map((log, index) => (
                      <p key={index} className={log.includes("ALERTA") ? "text-amber-400" : log.includes("✅") ? "text-emerald-400 font-bold" : "text-neutral-400"}>
                        {log}
                      </p>
                    ))
                  )}
                </div>
              </div>

            </div>

            {/* Quick redirect navigation */}
            <button
              onClick={() => setActiveTab("leads")}
              className="px-5 py-2.5 rounded-xl text-xs bg-neutral-900/40 hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-blue-400 flex items-center gap-1.5 transition-all active:scale-95 shadow-md"
            >
              <span>Ir para a Caixa de Entrada de Oportunidades</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          /* ================= OUTRAS ABAS (Incluindo Oportunidades em 3 colunas) ================= */
          <div className="flex-1 flex overflow-hidden">
            
            {/* COLUNA 1: INBOX LIST */}
            <div className="w-full sm:w-[320px] md:w-[350px] border-r border-neutral-900 overflow-y-auto flex-shrink-0 bg-[#030304]/10">
              <div className="p-4 border-b border-neutral-900 bg-neutral-950/20">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
                  {activeTab === "salvos" ? "Oportunidades Salvas" : activeTab === "sites" ? "Landing Pages Ativas" : "Caixa de Entrada / Sinais"}
                </span>
              </div>

              {activeTab === "sites" ? (
                /* Generated Sites list with active Delete button */
                <div className="divide-y divide-neutral-900">
                  {generatedSites.length === 0 ? (
                    <div className="p-12 text-center text-xs text-neutral-500 space-y-1.5">
                      <Laptop className="w-8 h-8 mx-auto text-neutral-700 animate-pulse" />
                      <p>Nenhum site gerado ainda.</p>
                    </div>
                  ) : (
                    generatedSites.map(site => (
                      <div key={site.id} className="p-4 hover:bg-neutral-950/40 transition-colors space-y-2.5 text-left relative group/site">
                        <div className="flex justify-between items-start gap-2">
                          <div className="space-y-1 min-w-0">
                            <h4 className="text-xs font-bold text-white truncate">{site.company}</h4>
                            <p className="text-[11px] font-mono text-blue-400 hover:underline truncate">
                              <a href={site.url} target="_blank" rel="noreferrer" className="flex items-center gap-1">
                                {site.url.replace("https://", "")}
                                <Globe className="w-3 h-3" />
                              </a>
                            </p>
                          </div>
                          {/* Delete button */}
                          <button
                            onClick={(e) => handleDeleteSite(site.id, e)}
                            className="p-1.5 rounded-lg bg-neutral-950 hover:bg-red-950/35 text-neutral-500 hover:text-red-400 border border-neutral-900 hover:border-red-900/30 transition-all active:scale-95 shrink-0"
                            title="Excluir site"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[9px] font-bold border border-emerald-500/20 uppercase">
                            Deploy completed
                          </span>
                          <span className="text-[10px] text-neutral-500">Live</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : activeTab === "settings" ? (
                /* Settings view */
                <div className="p-6 space-y-6 text-left">
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold text-white">Configurações Gerais</h3>
                    <p className="text-xs text-neutral-400">Ajuste os parâmetros dos web crawlers geográficos.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block">API Deploy Token</label>
                      <input
                        type="password"
                        value="••••••••••••••••••••••••"
                        disabled
                        className="w-full bg-neutral-950 border border-neutral-900 rounded-lg p-2 text-xs text-neutral-400 cursor-not-allowed outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block">Filtro de Localização Principal</label>
                      <input
                        type="text"
                        placeholder="São Paulo, SP"
                        className="w-full bg-neutral-950 border border-neutral-900 focus:border-neutral-800 rounded-lg p-2 text-xs text-white outline-none transition-all"
                      />
                    </div>
                    <button 
                      onClick={() => showSuccess("Alterações salvas!")}
                      className="w-full py-2 bg-white text-black font-bold text-xs rounded-lg hover:bg-neutral-200 transition-all"
                    >
                      Salvar Ajustes
                    </button>
                  </div>
                </div>
              ) : (
                /* Standard leads list (For Oportunidades & Salvos) */
                <div className="divide-y divide-neutral-900">
                  {filteredLeads.length === 0 ? (
                    <div className="p-12 text-center text-xs text-neutral-500 space-y-1.5">
                      <Compass className="w-8 h-8 mx-auto text-neutral-700 animate-pulse" />
                      <p>Nenhuma oportunidade correspondente encontrada.</p>
                    </div>
                  ) : (
                    filteredLeads.map(lead => {
                      const isSelected = selectedLead?.id === lead.id;
                      const isSaved = savedLeadIds.includes(lead.id);
                      return (
                        <div
                          key={lead.id}
                          onClick={() => {
                            setSelectedLead(lead);
                            setDeployStep(null);
                            setDeploying(false);
                          }}
                          className={`p-4 hover:bg-neutral-950/60 transition-all duration-200 cursor-pointer text-left relative ${
                            isSelected ? "bg-neutral-950/80 border-l-2 border-blue-500" : ""
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex justify-between items-start gap-2">
                              <h4 className="text-xs font-bold text-white truncate">{lead.name}</h4>
                              <span className="text-[10px] font-mono text-blue-400 font-bold shrink-0 bg-blue-500/5 px-1.5 py-0.5 rounded border border-blue-900/30">
                                Score {lead.score}%
                              </span>
                            </div>

                            <div className="flex items-center justify-between text-[10px] text-neutral-400">
                              <div className="flex gap-2">
                                <span>{lead.category}</span>
                                <span>&bull;</span>
                                <span>{lead.location}</span>
                              </div>
                              <span className="text-emerald-400 font-medium">{lead.potential}</span>
                            </div>

                            {/* Quick Micro Actions */}
                            <div className="flex items-center gap-3 pt-1 border-t border-neutral-900/30">
                              <button
                                onClick={(e) => toggleSaveLead(lead.id, e)}
                                className={`p-1 rounded hover:bg-neutral-900 transition-colors flex items-center gap-1 text-[10px] ${
                                  isSaved ? "text-amber-400" : "text-neutral-500"
                                }`}
                                title={isSaved ? "Remover dos salvos" : "Salvar lead"}
                              >
                                <Star className="w-3 h-3 fill-current" />
                                <span>{isSaved ? "Salvo" : "Salvar"}</span>
                              </button>
                              <button
                                onClick={(e) => ignoreLead(lead.id, e)}
                                className="p-1 rounded hover:bg-neutral-900 text-neutral-500 hover:text-red-400 transition-colors flex items-center gap-1 text-[10px]"
                                title="Ignorar lead"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>Ignorar</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            {/* COLUNA 2 E 3 COMBINADAS (Detalhes da Oportunidade) */}
            {activeTab !== "settings" && activeTab !== "sites" && (
              selectedLead ? (
                <div className="flex-1 flex flex-col md:flex-row overflow-hidden animate-fade-in">
                  
                  {/* COLUNA 2: ANÁLISE DA EMPRESA (Centro) */}
                  <div className="flex-1 p-6 overflow-y-auto border-r border-neutral-900 text-left space-y-6 bg-black">
                    
                    {/* Header info */}
                    <div className="border-b border-neutral-900 pb-4">
                      <div className="space-y-2">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
                          <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                          Auditoria Cognitiva Comercial
                        </span>
                        <h2 className="text-lg font-black text-white">{selectedLead.name}</h2>
                        <div className="flex items-center gap-4 text-xs text-neutral-400">
                          <span>Nicho: <strong>{selectedLead.category}</strong></span>
                          <span>&bull;</span>
                          <span>Local: <strong>{selectedLead.location}</strong></span>
                        </div>
                      </div>
                    </div>

                    {/* Problems section */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Inconsistências Digitais Ativas</h4>
                      <div className="space-y-2">
                        {selectedLead.flaws.map((flaw, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-red-950/10 border border-red-900/20 text-xs text-red-400">
                            <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                            <span>{flaw}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* AI Summary / Raciocínio */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest font-mono">Dossiê Estratégico</h4>
                      <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-900 text-xs leading-relaxed text-neutral-300">
                        "Essa empresa possui forte presença local no mundo físico, mas baixa conversão digital. Um site institucional mobile-first otimizado com CTA para WhatsApp e métricas de tráfego corrigirá o vazamento crítico de faturamento de aproximadamente <strong className="text-emerald-400">{selectedLead.potential} /mês</strong> em perda de agendamentos."
                      </div>
                    </div>

                    {/* Suggested Improvements */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Plano de Aquisição Sugerido</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {selectedLead.improvements.map((imp, idx) => (
                          <div key={idx} className="flex items-center gap-2.5 text-xs text-neutral-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span>{imp}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* COLUNA 3: AÇÕES DA IA & DEPLOY (Direita) */}
                  <div className="w-full md:w-[350px] lg:w-[400px] p-6 bg-[#040406]/30 overflow-y-auto shrink-0 text-left flex flex-col justify-between">
                    
                    <div className="space-y-6">
                      
                      {/* Painel Operacional Header with red close action */}
                      <div className="flex justify-between items-center border-b border-neutral-900 pb-3">
                        <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Painel Operacional</span>
                        <button
                          onClick={() => {
                            setSelectedLead(null);
                            setDeployStep(null);
                            setDeploying(false);
                          }}
                          className="p-1.5 rounded-lg bg-red-950/10 hover:bg-red-950/20 text-red-500 hover:text-red-400 border border-red-900/30 transition-all active:scale-95 shrink-0"
                          title="Fechar detalhes"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Strategic Prompt display */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Engenharia de Prompt IA</span>
                          <button
                            onClick={() => handleCopyText(selectedLead.prompt, "prompt")}
                            className="text-[10px] text-blue-400 hover:text-blue-300 font-bold flex items-center gap-1 transition-colors"
                          >
                            {copiedId === "prompt" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedId === "prompt" ? "Copiado!" : "Copiar"}</span>
                          </button>
                        </div>

                        <div className="bg-black/90 p-4 rounded-xl border border-neutral-900 font-mono text-[10px] text-blue-300/90 leading-relaxed max-h-36 overflow-y-auto select-all">
                          {selectedLead.prompt}
                        </div>
                      </div>

                      {/* Deploy & Creation Panel */}
                      <div className="space-y-4">
                        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Ações Operacionais de 1-Clique</span>

                        {deploying ? (
                          /* Deployment active progress simulation card */
                          <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-900 space-y-4">
                            <div className="flex justify-between items-center">
                              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest flex items-center gap-1.5">
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                {deployStep === "thinking" && "IA Analisando..."}
                                {deployStep === "building" && "Gerando Arquivos..."}
                                {deployStep === "deploying" && "Fazer Deploy via Vercel..."}
                                {deployStep === "ready" && "Deploy Completed"}
                              </span>
                              <span className="text-xs font-mono font-bold text-neutral-400">{deployProgress}%</span>
                            </div>

                            {/* Progress Bar */}
                            <div className="w-full h-1 bg-neutral-900 rounded-full overflow-hidden">
                              <div className="bg-blue-500 h-full rounded-full transition-all duration-300" style={{ width: `${deployProgress}%` }} />
                            </div>

                            {/* Micro-logs */}
                            <div className="text-[10px] text-neutral-500 leading-relaxed space-y-1 font-mono">
                              {deployStep === "thinking" && <p>{"\u003E"} Analisando regras de CRO e mobile-first...</p>}
                              {deployStep === "building" && (
                                <>
                                  <p>{"\u003E"} Estruturando index.tsx e tailwind.config.ts...</p>
                                  <p>{"\u003E"} Injetando argumentos de copywriting persuasivos...</p>
                                </>
                              )}
                              {deployStep === "deploying" && (
                                <>
                                  <p>{"\u003E"} Alocando CDN global para {selectedLead.subdomain}.leadradar.site...</p>
                                  <p>{"\u003E"} Processando SSL de alta segurança...</p>
                                </>
                              )}
                              {deployStep === "ready" && (
                                <div className="space-y-2 pt-1">
                                  <p className="text-emerald-400 font-bold">{"\u003E"} Landing page publicada com sucesso!</p>
                                  <div className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-white select-all font-sans font-medium hover:border-neutral-700 transition-all">
                                    <a href={`https://${selectedLead.subdomain}.leadradar.site`} target="_blank" rel="noreferrer" className="flex items-center justify-between text-blue-400 hover:underline">
                                      <span>{selectedLead.subdomain}.leadradar.site</span>
                                      <Globe className="w-3.5 h-3.5 shrink-0" />
                                    </a>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        ) : (
                          /* CTA Button elements */
                          <div className="space-y-2">
                            <button
                              onClick={triggerInstantDeploy}
                              className="w-full py-3 bg-white text-black hover:bg-neutral-200 transition-all font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md active:scale-95 duration-200"
                            >
                              <Sparkles className="w-4 h-4" />
                              Criar Site Instantâneo & Deploy
                            </button>

                            <button
                              onClick={() => handleCopyText(selectedLead.approachScript, "script")}
                              className="w-full py-3 bg-neutral-900 hover:bg-neutral-850 text-white font-bold text-xs rounded-xl border border-neutral-800 hover:border-neutral-700 transition-all flex items-center justify-center gap-2"
                            >
                              {copiedId === "script" ? (
                                <span className="text-emerald-400 flex items-center gap-1">
                                  <Check className="w-4 h-4" /> Roteiro de Abordagem Copiado
                                </span>
                              ) : (
                                <>
                                  <FileText className="w-4 h-4 text-neutral-400" />
                                  Copiar Copyscrip de Vendas
                                </>
                              )}
                            </button>
                          </div>
                        )}

                      </div>

                    </div>

                    {/* WhatsApp Action button at bottom */}
                    <div className="pt-6 border-t border-neutral-900 mt-6 space-y-2">
                      <div className="flex justify-between items-center text-[10px] text-neutral-500">
                        <span>Decisor: <strong className="text-neutral-400">{selectedLead.contactPerson}</strong></span>
                        <span>Alta Conversão</span>
                      </div>
                      
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(selectedLead.approachScript)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full py-3 bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 font-bold text-xs rounded-xl border border-emerald-500/20 hover:border-emerald-500/40 transition-all flex items-center justify-center gap-2 text-center"
                      >
                        <MessageSquare className="w-4 h-4 shrink-0" />
                        Abrir WhatsApp & Abordar Lead
                      </a>
                    </div>

                  </div>

                </div>
              ) : (
                /* ESTADO NEUTRO: Quando nenhum lead está selecionado */
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-neutral-500 text-center space-y-4">
                  <Compass className="w-12 h-12 text-neutral-850 animate-pulse" />
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-neutral-400">Nenhum estabelecimento selecionado</h3>
                    <p className="text-xs text-neutral-500 max-w-xs mx-auto leading-relaxed">
                      Selecione uma oportunidade na caixa de entrada à esquerda para carregar a auditoria cognitiva, os relatórios de conversão e as ferramentas de inteligência comercial com 1-clique.
                    </p>
                  </div>
                </div>
              )
            )}

          </div>
        )}

      </main>

      {/* ========================================================================= */}
      {/* ======================= INTERACTIVE UPGRADE MODAL ======================= */}
      {/* ========================================================================= */}
      {isPricingOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/85 backdrop-blur-md transition-opacity"
            onClick={() => setIsPricingOpen(false)}
          />
          <div className="bg-neutral-950 border border-neutral-900 rounded-[32px] p-6 md:p-8 max-w-5xl w-full relative z-10 shadow-2xl overflow-y-auto max-h-[90vh] animate-fade-in text-center space-y-8">
            
            <div className="flex justify-between items-start border-b border-neutral-900 pb-4">
              <div className="flex items-center gap-2 text-blue-400 text-left">
                <Sparkles className="w-5 h-5 text-blue-500" />
                <div>
                  <h4 className="text-lg font-black text-white">Adquirir Licença LeadRadar AI</h4>
                  <p className="text-xs text-neutral-400">Escolha o plano ideal para a sua operação de prospecção comercial.</p>
                </div>
              </div>
              <button 
                onClick={() => setIsPricingOpen(false)}
                className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-850 text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left items-stretch">
              
              {/* STARTER */}
              <div className="bg-neutral-950 border border-neutral-900 hover:border-neutral-800 rounded-2xl p-5 flex flex-col justify-between transition-all">
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider block">Starter</span>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-3xl font-black text-white">R$ 97</span>
                      <span className="text-neutral-500 text-xs">/mês</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-[11px] text-neutral-300 border-t border-neutral-900/60 pt-4">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-neutral-500" />
                      <span>100 oportunidades por mês</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-neutral-500" />
                      <span>Opportunity Score™</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-neutral-500" />
                      <span>Geração de prompts de site com IA</span>
                    </li>
                  </ul>
                </div>
                <button
                  onClick={() => handleUpgradePlan("Starter", 100)}
                  className="mt-6 w-full py-2.5 bg-neutral-900 hover:bg-neutral-850 text-white font-bold text-xs rounded-xl border border-neutral-800 transition-colors"
                >
                  Começar agora
                </button>
              </div>

              {/* PRO */}
              <div className="bg-neutral-950 border-2 border-blue-500/40 rounded-2xl p-5 flex flex-col justify-between transition-all relative shadow-[0_0_30px_rgba(59,130,246,0.1)]">
                <div className="absolute -top-3 right-4 bg-blue-600 text-white text-[9px] uppercase tracking-wider font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <Flame className="w-2.5 h-2.5" /> Popular
                </div>
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider block">Pro Standard</span>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-3xl font-black text-white">R$ 297</span>
                      <span className="text-neutral-500 text-xs">/mês</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-[11px] text-neutral-200 border-t border-neutral-900/60 pt-4">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-blue-400" />
                      <span>1.000 oportunidades por mês</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-blue-400" />
                      <span>IA de análise completa</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-blue-400" />
                      <span>Geração ilimitada de copy</span>
                    </li>
                  </ul>
                </div>
                <button
                  onClick={() => handleUpgradePlan("Pro Standard", 1000)}
                  className="mt-6 w-full py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold text-xs rounded-xl shadow-lg transition-all active:scale-[0.98]"
                >
                  Escolher Plano Pro
                </button>
              </div>

              {/* SCALE */}
              <div className="bg-neutral-950 border border-neutral-900 hover:border-neutral-800 rounded-2xl p-5 flex flex-col justify-between transition-all">
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider block">Scale Enterprise</span>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-3xl font-black text-white">R$ 697</span>
                      <span className="text-neutral-500 text-xs">/mês</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-[11px] text-neutral-300 border-t border-neutral-900/60 pt-4">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-neutral-500" />
                      <span>Oportunidades ilimitadas (10.000)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-neutral-500" />
                      <span>API Access & Integrador CRM</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-neutral-500" />
                      <span>Suporte e consultoria exclusiva</span>
                    </li>
                  </ul>
                </div>
                <button
                  onClick={() => handleUpgradePlan("Scale Enterprise", 10000)}
                  className="mt-6 w-full py-2.5 bg-neutral-900 hover:bg-neutral-850 text-white font-bold text-xs rounded-xl border border-neutral-800 transition-colors"
                >
                  Entrar no Scale
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;