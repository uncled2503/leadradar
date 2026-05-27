"use client";

import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import LeadRadarLogo from "@/components/LeadRadarLogo";
import { showSuccess, showError, showLoading, dismissToast } from "@/utils/toast";
import {
  LayoutDashboard, Star, Trash2, Globe, Sparkles, ArrowRight,
  Settings, LogOut, FileText, Check, Copy, Laptop, Phone,
  MessageSquare, Search, ShieldCheck, AlertTriangle, Loader2,
  Compass, X, MapPin, Target, Wifi, Terminal, Flame, Plus, Clock, Tag,
  TrendingUp, DollarSign, Cpu, Layers, Users, Percent, ShieldAlert,
  BrainCircuit, Zap
} from "lucide-react";

interface AIAnalysisResult {
  diagnostico: string;
  oportunidades: string[];
  perda_estimada: string;
  estrategia: string;
  whatsapp_copy: string;
  prompt_site: string;
  urgencia: string;
}

interface CRMNote {
  id: string;
  text: string;
  date: string;
}

interface CRMHistoryEvent {
  id: string;
  text: string;
  date: string;
}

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
  website?: string;
  phone?: string;
  rating?: number;
  reviewsCount?: number;
  googleUrl?: string;
  status: "novo" | "em_contato" | "fechado" | "perdido";
  isFavorite: boolean;
  isSaved: boolean;
  notes: CRMNote[];
  tags: string[];
  history: CRMHistoryEvent[];
  aiAnalysis?: AIAnalysisResult; // Novo campo para armazenar a análise profunda
}

const FALLBACK_CITIES = [
  "São Paulo, SP", "Rio de Janeiro, RJ", "Belo Horizonte, MG", "Curitiba, PR",
  "Porto Alegre, RS", "Brasília, DF", "Salvador, BA", "Fortaleza, CE",
  "Recife, PE", "Florianópolis, SC", "Goiânia, GO", "Manaus, AM",
  "Belém, PA", "Vitória, ES", "Natal, RN", "Barueri, SP", "Barretos, SP",
  "Barreiras, BA", "Bauru, SP", "Campinas, SP", "Guarulhos, SP"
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
  "Escolas & Cursos Livres",
  "Escritórios de Advocacia",
  "Imobiliárias & Corretores",
  "Oficinas Mecânicas",
  "Arquitetura & Design",
  "Lojas de Roupas & Varejo",
  "Supermercados & Hortifruti",
  "Hotéis, Pousadas & Turismo",
  "Concessionárias & Revenda de Carros",
  "Contabilidade & Consultoria",
  "Casas de Festas & Buffet",
  "Móveis Planejados & Marcenarias",
  "Sorveterias, Cafeterias & Docerias",
  "Fotografia, Cinema & Produtoras"
];

const mapScrapedItemsToLeads = (items: any[], cityShort: string): LeadOpportunity[] => {
  const urlSafeCity = cityShort.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "");

  return items.map((item, idx) => {
    const rawWebsite = item.website || item.websiteUrl || item.site || "";
    const hasWebsite = !!rawWebsite && rawWebsite.trim() !== "";
    const cleanNiche = item.categoryName || item.subTitle || "Comércio Local";
    const companyName = item.title || item.name || "Empresa Sem Nome";
    const rating = item.stars || item.rating || item.totalScore || 0;
    const phone = item.phone || item.phoneNumber || item.phoneUnformatted || item.internationalPhoneNumber || "";
    const reviewsCount = item.reviewsCount || item.reviews || item.userReviewsCount || 0;
    const googleUrl = item.url || item.placeUrl || item.googleUrl || item.googleMapsUrl || "";

    // =========================================================================
    // MOTOR DE PRÉ-QUALIFICAÇÃO INTELIGENTE (REGRAS OBJETIVAS)
    // =========================================================================
    let score = 0;
    let problemas_detectados: string[] = [];

    // REGRA: WEBSITE
    if (!hasWebsite) {
      score += 35;
      problemas_detectados.push("Sem website (+35 pts)");
    } else {
      score -= 10;
      problemas_detectados.push("Possui website/link ativo (-10 pts)");
    }

    // REGRA: GOOGLE REVIEWS
    if (reviewsCount >= 500) {
      score += 25;
      problemas_detectados.push("Mais de 500 reviews (+25 pts)");
    } else if (reviewsCount >= 200) {
      score += 15;
      problemas_detectados.push("Mais de 200 reviews (+15 pts)");
    } else if (reviewsCount > 0 && reviewsCount < 20) {
      score -= 10;
      problemas_detectados.push("Menos de 20 reviews (-10 pts)");
    }

    // REGRA: AVALIAÇÃO GOOGLE
    if (rating >= 4.5) {
      score += 10;
      problemas_detectados.push("Nota acima de 4.5 (+10 pts)");
    } else if (rating > 0 && rating <= 3.8) {
      score -= 10;
      problemas_detectados.push("Nota abaixo de 3.8 (-10 pts)");
    }

    // REGRA: INSTAGRAM (Inferido em comércios locais)
    score += 10; 
    problemas_detectados.push("Presença em redes sociais presumida (+10 pts)");

    // REGRA: CATEGORIA DE NEGÓCIO (Alta Demanda Digital)
    const highDemandNiches = [
      'restaurante', 'clinica', 'clínica', 'estética', 'estetica', 'academia', 
      'pet shop', 'delivery', 'odontologia', 'advogado', 'imobiliária', 
      'imobiliaria', 'hotel', 'salão', 'salao', 'pizzaria', 'hamburgueria', 'barbearia'
    ];
    const isHighDemand = highDemandNiches.some(n => cleanNiche.toLowerCase().includes(n));
    if (isHighDemand) {
      score += 20;
      problemas_detectados.push("Categoria com alta demanda digital (+20 pts)");
    }

    // REGRA: PRESENÇA DIGITAL
    if (!hasWebsite) {
      score += 20; // Sem pixel
      score += 15; // Sem captura
      score += 10; // Sem SEO
      problemas_detectados.push("Sem pixel/meta ads (+20 pts)");
      problemas_detectados.push("Sem captura de leads (+15 pts)");
      problemas_detectados.push("Sem SEO (+10 pts)");
    }
    if (!phone || phone.trim() === "") {
      score += 15;
      problemas_detectados.push("Sem botão whatsapp / Contato invisível (+15 pts)");
    }

    // REGRA: OPORTUNIDADE ESTRATÉGICA
    if (reviewsCount >= 200 && !hasWebsite) {
      score += 30;
      problemas_detectados.push("Tráfego forte porém estrutura digital fraca (+30 pts)");
    }
    if ((cleanNiche.toLowerCase().includes('restaurante') || cleanNiche.toLowerCase().includes('delivery') || cleanNiche.toLowerCase().includes('pizzaria')) && !hasWebsite) {
      score += 25;
      problemas_detectados.push("Empresa dependendo de iFood/marketplace (+25 pts)");
    }

    // CLASSIFICAÇÃO FINAL & CAP
    score = Math.max(0, Math.min(100, score));

    let nivel_oportunidade = "";
    if (score <= 30) nivel_oportunidade = "BAIXA";
    else if (score <= 60) nivel_oportunidade = "MÉDIA";
    else if (score <= 80) nivel_oportunidade = "ALTA";
    else nivel_oportunidade = "EXTREMA";

    const vale_analise_ia = score > 60;
    // =========================================================================

    const improvements = [];
    if (!hasWebsite) {
      improvements.push("Landing Page mobile-first ultrarrápida voltada para conversão de novos clientes");
      improvements.push("Sistema de agendamento ou pedidos online integrado diretamente via API de WhatsApp");
    } else {
      improvements.push("Otimização profissional de SEO local, velocidade e Core Web Vitals (Página Nova)");
      improvements.push("Instalação profissional de tags de pixel e funil mensurador de vendas");
    }

    if (rating >= 4.5) {
      improvements.push("Carrossel premium de prova social extraindo os depoimentos reais de 5 estrelas do Google");
    }

    const cleanSubdomain = companyName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");

    const script = !hasWebsite 
      ? `Olá! Notei que o ${companyName} é muito bem avaliado na região de ${cityShort}, mas vocês ainda não possuem um site ou cardápio digital próprio, dependendo de intermediários. Desenhei uma estrutura rápida e prática de WhatsApp focada nas suas vendas que resolve isso em 48 horas. Podemos ver?`
      : `Olá! Notei as excelentes avaliações do ${companyName} em ${cityShort}, mas o seu site oficial no celular está demorando bastante para carregar, o que afasta novos clientes. Desenhei um protótipo de alta performance que corrige essa lentidão instantaneamente. Posso te mostrar?`;

    const prompt = `Crie o código de uma Landing Page Mobile-First voltada para CRO e alta velocidade para o negócio '${companyName}' no nicho de '${cleanNiche}'. Design dark contemporâneo com gradientes azuis elétricos, seção de diferenciais, carrossel de avaliações reais e um botão CTA pulsante para o WhatsApp: ${phone || "Número não informado"}.`;

    const timestamp = new Date().toLocaleString("pt-BR", { hour12: false });

    return {
      id: `apify-lead-${Date.now()}-${idx}`,
      name: companyName,
      category: cleanNiche,
      location: item.address || cityShort,
      score: score,
      potential: `R$ ${Math.floor(Math.random() * 4 + 3)}.000 - R$ ${Math.floor(Math.random() * 6 + 8)}.500`,
      flaws: problemas_detectados,
      improvements,
      prompt,
      contactPerson: "Responsável / Gerente",
      approachScript: script,
      subdomain: `${cleanSubdomain}-${urlSafeCity}`,
      website: rawWebsite,
      phone: phone || "Não Cadastrado",
      rating: rating,
      reviewsCount,
      googleUrl,
      status: "novo",
      isFavorite: false,
      isSaved: false,
      notes: [],
      tags: [
        `CHANCE ${nivel_oportunidade}`, 
        !hasWebsite ? "Sem Site" : "Com Site",
        vale_analise_ia ? "Vale Análise IA" : "Descartável"
      ],
      history: [
        { id: `hist-init-${Date.now()}`, text: `Processado pelo Motor de Pré-Qualificação. Score gerado: ${score}% (${nivel_oportunidade}).`, date: timestamp }
      ]
    };
  });
};

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<any>(null);
  
  // Navigation
  const [activeTab, setActiveTab] = useState<"dashboard" | "leads" | "salvos" | "sites" | "settings" | "admin">("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  
  // States of lists & persistent data store
  const [leads, setLeads] = useState<LeadOpportunity[]>([]);
  const [selectedLead, setSelectedLead] = useState<LeadOpportunity | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isAnalyzingIA, setIsAnalyzingIA] = useState(false);
  
  // Middle Panel Inner Tabs
  const [middleTab, setMiddleTab] = useState<"audit" | "crm">("audit");
  
  // CRM Inputs
  const [noteInput, setNoteInput] = useState("");
  const [tagInput, setTagInput] = useState("");

  // Upgrade Modal State
  const [isPricingOpen, setIsPricingOpen] = useState(false);

  // Deploy Simulation flow
  const [deploying, setDeploying] = useState(false);
  const [deployStep, setDeployStep] = useState<"thinking" | "building" | "deploying" | "ready" | null>(null);
  const [deployProgress, setDeployProgress] = useState(0);
  const [generatedSites, setGeneratedSites] = useState<{ id: string; url: string; company: string }[]>([]);

  // Radar Scan simulation (Dashboard Tab Only)
  const [radarScanning, setRadarScanning] = useState(false);
  const [radarAngle, setRadarAngle] = useState(0);
  const [radarLogs, setRadarLogs] = useState<string[]>([]);
  const [scanNiche, setScanNiche] = useState("Qualquer Nicho");
  const [scanCity, setScanCity] = useState("São Paulo, SP");
  const [leadsLimit, setLeadsLimit] = useState<number>(5);
  const [citySuggestions, setCitySuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [nicheSuggestions, setNicheSuggestions] = useState<string[]>([]);
  const [showNicheSuggestions, setShowNicheSuggestions] = useState(false);
  const [allBrazilianCities, setAllBrazilianCities] = useState<string[]>([]);
  const radarIntervalRef = useRef<any>(null);

  // Sidebar List Filters
  const [crmFilter, setCrmFilter] = useState<"all" | "favs" | "novo" | "em_contato" | "fechado" | "perdido">("all");

  // ================= ADMIN SIMULATION METRICS STATE =================
  const [mrrAdmin, setMrrAdmin] = useState(38450);
  const [scansMonthAdmin, setScansMonthAdmin] = useState(4820);
  const [costPerAi, setCostPerAi] = useState(0.12);
  const [costPerScraping, setCostPerScraping] = useState(0.08);
  const [retentionAdmin, setRetentionAdmin] = useState(94.6);
  const [conversionAdmin, setConversionAdmin] = useState(18.2);

  const calculatedCostAi = Math.round(scansMonthAdmin * costPerAi);
  const calculatedCostScraping = Math.round(scansMonthAdmin * costPerScraping);
  const calculatedProfit = mrrAdmin - calculatedCostAi - calculatedCostScraping;
  const totalLeadsSystem = leads.length + 1420;

  // Load CRM leads from LocalStorage segregated by active user session email
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
        return;
      }

      const email = session.user.email || "default_user";
      const uName = session.user.user_metadata?.first_name || email.split("@")[0] || "Operador";
      
      setCurrentUser({
        name: uName,
        email: email,
        usage: 0,
        limit: 100, // Cota de Scans padrão
        plan: "Plano Gratuito"
      });

      // Load specific user's leads from database index
      const userLeadsKey = `lr_crm_leads_${email}`;
      const storedLeads = localStorage.getItem(userLeadsKey);
      if (storedLeads) {
        try {
          const parsed = JSON.parse(storedLeads);
          setLeads(parsed || []);
          if (parsed && parsed.length > 0) {
            setSelectedLead(parsed[0]);
          }
        } catch {
          setLeads([]);
        }
      } else {
        setLeads([]);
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

  // Sync state changes with localStorage for persistent CRM state per account
  useEffect(() => {
    if (currentUser?.email) {
      const userLeadsKey = `lr_crm_leads_${currentUser.email}`;
      localStorage.setItem(userLeadsKey, JSON.stringify(leads));
    }
  }, [leads, currentUser]);

  // Adjust defaults when changing tabs
  useEffect(() => {
    if (activeTab === "leads") {
      setMiddleTab("audit");
    } else if (activeTab === "salvos") {
      setMiddleTab("crm");
    }
  }, [activeTab]);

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

  const handleStartRadarScan = async () => {
    const remainingScans = (currentUser?.limit || 100) - (currentUser?.usage || 0);

    if (remainingScans <= 0) {
      showError("Limite de scans do seu plano atingido. Faça upgrade para continuar varrendo redes!");
      setIsPricingOpen(true);
      return;
    }

    if (leadsLimit > remainingScans) {
      showError(`Você está tentando buscar ${leadsLimit} leads, mas possui apenas ${remainingScans} scans disponíveis.`);
      return;
    }

    if (radarScanning) {
      setRadarScanning(false);
      return;
    }
    setRadarScanning(true);
    setRadarLogs([
      "📡 Conectando aos crawlers locais via Supabase Edge Functions...",
      `🔍 Inicializando parâmetros do Google Maps Scraper no Apify...`,
      `⚙️ Alvo geográfico definido: ${scanCity} | Nicho: ${scanNiche}...`,
      `📊 Solicitado limite máximo de ${leadsLimit} leads nesta varredura...`
    ]);

    try {
      const response = await fetch("https://rjpcakkwqyifkcesxplv.supabase.co/functions/v1/apify-search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          niche: scanNiche === "Qualquer Nicho" ? "restaurant" : scanNiche,
          city: scanCity,
          limit: leadsLimit
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Erro interno ao se comunicar com a API do Apify.");
      }

      const data = await response.json();
      
      setRadarLogs(prev => [
        ...prev,
        "🔌 Analisando parâmetros de SEO local e presença digital...",
        "⚠️ Identificando gargalos nos perfis comerciais detectados..."
      ]);

      setTimeout(() => {
        setRadarLogs(prev => [
          ...prev,
          `⚙️ Submetendo dados ao MOTOR DE PRÉ-QUALIFICAÇÃO IA...`,
          `📊 Calculando pesos de conversão e Score de Oportunidade...`
        ]);
      }, 1200);

      setTimeout(() => {
        const cityShort = scanCity.split(",")[0];
        const newLeads = mapScrapedItemsToLeads(data.items || [], cityShort);

        // Prepend new leads to CRM database list
        setLeads(prev => {
          const filteredPrev = prev.filter(p => !newLeads.some(n => n.name === p.name));
          return [...newLeads, ...filteredPrev];
        });

        setRadarLogs(prev => [
          ...prev,
          `✅ Motor finalizou a análise estrita! Resultados gerados no formato de JSON visível.`,
          `🚀 ${newLeads.length} novas oportunidades qualificadas e integradas ao CRM!`
        ]);
        setRadarScanning(false);
        
        // Desconta os leads novos encontrados diretamente do contador de Scans
        setCurrentUser((prev: any) => ({
          ...prev,
          usage: Math.min(prev.limit, prev.usage + newLeads.length)
        }));
        
        if (newLeads.length > 0) {
          setSelectedLead(newLeads[0]);
          setActiveTab("leads");
          showSuccess(`Varredura e qualificação concluídas! ${newLeads.length} scans consumidos.`);
        } else {
          showSuccess("Busca concluída, porém nenhum lead foi localizado para estes filtros específicos. Saldo poupado.");
        }
      }, 2500);

    } catch (err: any) {
      setRadarScanning(false);
      setRadarLogs(prev => [
        ...prev,
        `❌ ERRO: ${err.message}`
      ]);
      showError(err.message || "Falha na conexão.");
    }
  };

  // ==========================================
  // IA DEEP ANALYSIS - ON DEMAND
  // ==========================================
  const handleAnalyzeWithAI = async () => {
    if (!selectedLead) return;

    setIsAnalyzingIA(true);
    const loadingToastId = showLoading("A IA está processando o diagnóstico de ponta a ponta. Isso pode levar 10-15s...");

    try {
      const payload = {
        companyName: selectedLead.name,
        category: selectedLead.category,
        website: selectedLead.website,
        reviews: selectedLead.reviewsCount,
        rating: selectedLead.rating,
        score: selectedLead.score,
        problems: selectedLead.flaws
      };

      // Chama a Edge Function
      const { data, error } = await supabase.functions.invoke("ai-analysis", {
        body: payload
      });

      if (error) {
        throw new Error(error.message);
      }

      // Opcional: registrar evento de análise profunda no CRM do Lead
      const timestamp = new Date().toLocaleString("pt-BR", { hour12: false });

      setLeads(prev => prev.map(lead => {
        if (lead.id === selectedLead.id) {
          const updatedHistory = [
            { id: `hist-${Date.now()}`, text: "Dossiê Profundo de IA gerado com sucesso.", date: timestamp },
            ...lead.history
          ];
          const updatedLead = { ...lead, aiAnalysis: data as AIAnalysisResult, history: updatedHistory };
          setSelectedLead(updatedLead);
          return updatedLead;
        }
        return lead;
      }));

      dismissToast(loadingToastId as string);
      showSuccess("Análise Cognitiva Completa!");
    } catch (err: any) {
      console.error(err);
      dismissToast(loadingToastId as string);
      showError("Falha ao gerar Dossiê IA: " + err.message);
    } finally {
      setIsAnalyzingIA(false);
    }
  };


  const handleLogout = async () => {
    await supabase.auth.signOut();
    showSuccess("Você saiu com segurança.");
    navigate("/");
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

  // ==========================================
  // CRM CORE CONTROLLER ACTIONS
  // ==========================================

  const toggleSaveLead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLeads(prev => prev.map(lead => {
      if (lead.id === id) {
        const nextState = !lead.isSaved;
        const timestamp = new Date().toLocaleString("pt-BR", { hour12: false });
        const textAction = nextState ? "Lead adicionado à lista de Salvos." : "Lead removido da lista de Salvos.";
        const updatedHistory = [{ id: `hist-${Date.now()}`, text: textAction, date: timestamp }, ...lead.history];
        
        const updatedLead = { ...lead, isSaved: nextState, history: updatedHistory };
        if (selectedLead?.id === id) setSelectedLead(updatedLead);
        
        showSuccess(nextState ? "Lead movido para o CRM!" : "Lead removido do CRM.");
        return updatedLead;
      }
      return lead;
    }));
  };

  const toggleFavoriteLead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLeads(prev => prev.map(lead => {
      if (lead.id === id) {
        const nextState = !lead.isFavorite;
        const timestamp = new Date().toLocaleString("pt-BR", { hour12: false });
        const textAction = nextState ? "Lead marcado como Favorito." : "Lead desmarcado dos Favoritos.";
        const updatedHistory = [{ id: `hist-${Date.now()}`, text: textAction, date: timestamp }, ...lead.history];
        
        const updatedLead = { ...lead, isFavorite: nextState, history: updatedHistory };
        if (selectedLead?.id === id) setSelectedLead(updatedLead);
        
        showSuccess(nextState ? "Lead favoritado!" : "Removido dos favoritos.");
        return updatedLead;
      }
      return lead;
    }));
  };

  const updateLeadStatus = (id: string, newStatus: "novo" | "em_contato" | "fechado" | "perdido") => {
    setLeads(prev => prev.map(lead => {
      if (lead.id === id) {
        const oldStatusDisplay = lead.status.replace("_", " ").toUpperCase();
        const newStatusDisplay = newStatus.replace("_", " ").toUpperCase();
        const timestamp = new Date().toLocaleString("pt-BR", { hour12: false });
        const updatedHistory = [
          { id: `hist-${Date.now()}`, text: `Status alterado de [${oldStatusDisplay}] para [${newStatusDisplay}].`, date: timestamp },
          ...lead.history
        ];

        const updatedLead = { ...lead, status: newStatus, history: updatedHistory };
        setSelectedLead(updatedLead);
        showSuccess(`Status atualizado para: ${newStatusDisplay}`);
        return updatedLead;
      }
      return lead;
    }));
  };

  const addCrmNote = (id: string) => {
    if (!noteInput.trim()) return;
    const timestamp = new Date().toLocaleString("pt-BR", { hour12: false });
    
    setLeads(prev => prev.map(lead => {
      if (lead.id === id) {
        const newNote: CRMNote = {
          id: `note-${Date.now()}`,
          text: noteInput.trim(),
          date: timestamp
        };
        const updatedNotes = [newNote, ...lead.notes];
        const updatedHistory = [
          { id: `hist-${Date.now()}`, text: `Adicionou nota interna: "${noteInput.trim().substring(0, 30)}..."`, date: timestamp },
          ...lead.history
        ];

        const updatedLead = { ...lead, notes: updatedNotes, history: updatedHistory };
        setSelectedLead(updatedLead);
        showSuccess("Nota registrada!");
        return updatedLead;
      }
      return lead;
    }));
    setNoteInput("");
  };

  const addCrmTag = (id: string) => {
    if (!tagInput.trim()) return;
    const cleanTag = tagInput.trim();

    setLeads(prev => prev.map(lead => {
      if (lead.id === id) {
        if (lead.tags.includes(cleanTag)) {
          showError("Esta tag já existe no lead.");
          return lead;
        }
        const updatedTags = [...lead.tags, cleanTag];
        const timestamp = new Date().toLocaleString("pt-BR", { hour12: false });
        const updatedHistory = [
          { id: `hist-${Date.now()}`, text: `Tag adicionada: [${cleanTag}]`, date: timestamp },
          ...lead.history
        ];

        const updatedLead = { ...lead, tags: updatedTags, history: updatedHistory };
        setSelectedLead(updatedLead);
        showSuccess(`Tag [${cleanTag}] adicionada.`);
        return updatedLead;
      }
      return lead;
    }));
    setTagInput("");
  };

  const removeCrmTag = (id: string, tagToRemove: string) => {
    setLeads(prev => prev.map(lead => {
      if (lead.id === id) {
        const updatedTags = lead.tags.filter(t => t !== tagToRemove);
        const timestamp = new Date().toLocaleString("pt-BR", { hour12: false });
        const updatedHistory = [
          { id: `hist-${Date.now()}`, text: `Tag removida: [${tagToRemove}]`, date: timestamp },
          ...lead.history
        ];

        const updatedLead = { ...lead, tags: updatedTags, history: updatedHistory };
        setSelectedLead(updatedLead);
        showSuccess(`Tag [${tagToRemove}] removida.`);
        return updatedLead;
      }
      return lead;
    }));
  };

  const deleteLead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    setLeads(prev => {
      const updated = prev.filter(lead => lead.id !== id);
      showSuccess("Lead excluído permanentemente do CRM.");
      
      if (selectedLead?.id === id) {
        setSelectedLead(updated.length > 0 ? updated[0] : null);
      }
      
      return updated;
    });
  };

  const triggerInstantDeploy = () => {
    if (!selectedLead || deploying) return;
    setDeploying(true);
    setDeployStep("thinking");
    setDeployProgress(15);
    showSuccess("Mecanismo IA de Automação de Código Inicializado!");

    const timestamp = new Date().toLocaleString("pt-BR", { hour12: false });
    setLeads(prev => prev.map(lead => {
      if (lead.id === selectedLead.id) {
        const updatedHistory = [
          { id: `hist-${Date.now()}`, text: "Acionou deploy instantâneo de protótipo de Landing Page.", date: timestamp },
          ...lead.history
        ];
        return { ...lead, history: updatedHistory };
      }
      return lead;
    }));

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

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    showSuccess("Texto copiado para a área de transferência!");

    if (selectedLead) {
      const timestamp = new Date().toLocaleString("pt-BR", { hour12: false });
      setLeads(prev => prev.map(lead => {
        if (lead.id === selectedLead.id) {
          const updatedHistory = [
            { id: `hist-${Date.now()}`, text: `Copiou ${id === 'prompt' ? 'prompt de inteligência artificial' : 'roteiro de prospecção comercial'}.`, date: timestamp },
            ...lead.history
          ];
          return { ...lead, history: updatedHistory };
        }
        return lead;
      }));
    }

    setTimeout(() => setCopiedId(null), 2500);
  };

  const filteredLeads = leads.filter(lead => {
    if (activeTab === "leads" && lead.isSaved) return false;
    if (activeTab === "salvos" && !lead.isSaved) return false;

    if (crmFilter === "favs" && !lead.isFavorite) return false;
    if (crmFilter === "novo" && lead.status !== "novo") return false;
    if (crmFilter === "em_contato" && lead.status !== "em_contato") return false;
    if (crmFilter === "fechado" && lead.status !== "fechado") return false;
    if (crmFilter === "perdido" && lead.status !== "perdido") return false;
    
    const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          lead.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          lead.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          lead.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSearch;
  });

  const isLeadActiveAndInList = selectedLead && filteredLeads.some(l => l.id === selectedLead.id);

  return (
    <div className="min-h-screen bg-[#030303] text-[#f4f4f5] flex font-sans antialiased overflow-hidden selection:bg-blue-600/30 selection:text-white relative font-sans">
      
      {/* Background radial elements */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none animate-pulse" />

      {/* ================= SIDEBAR ESQUERDA ================= */}
      <aside className="w-60 border-r border-neutral-900 bg-[#080809]/40 backdrop-blur-md flex flex-col justify-between p-4 shrink-0 relative z-30 hidden md:flex">
        <div className="space-y-6">
          
          <div className="px-2 pt-2">
            <LeadRadarLogo size={28} glow={true} showText={true} />
          </div>

          {/* Navigation links */}
          <nav className="space-y-1">
            {[
              { id: "dashboard", label: "Dashboard Scan", icon: LayoutDashboard },
              { id: "leads", label: "Oportunidades", icon: Compass, badge: leads.filter(l => !l.isSaved).length || undefined },
              { id: "salvos", label: "Gestão CRM", icon: Star, badge: leads.filter(l => l.isSaved).length || undefined },
              { id: "sites", label: "Sites Gerados", icon: Laptop, badge: generatedSites.length > 0 ? generatedSites.length : undefined },
              { id: "admin", label: "Central Admin", icon: TrendingUp },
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
              <span className="font-mono text-neutral-400">{currentUser ? currentUser.limit - currentUser.usage : 100} / {currentUser ? currentUser.limit : 100}</span>
            </div>
            <div className="w-full h-1 bg-neutral-900 rounded-full overflow-hidden">
              <div 
                className="bg-blue-500/80 h-full rounded-full transition-all duration-300" 
                style={{ width: currentUser ? `${((currentUser.limit - currentUser.usage) / currentUser.limit) * 100}%` : "100%" }} 
              />
            </div>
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
              CRM Comercial &bull; Painel de Controle Operacional
            </span>
          </div>

          <div className="flex items-center gap-3">
            {activeTab !== "dashboard" && activeTab !== "sites" && activeTab !== "settings" && activeTab !== "admin" && (
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Pesquisar por nome, nicho ou tag..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-neutral-950 border border-neutral-900 focus:border-neutral-800 text-xs text-white rounded-lg pl-8 pr-3 py-1 outline-none transition-all w-64 font-sans text-neutral-200"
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
                Rastreador Inteligente de Redes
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
                  <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block font-bold">Nicho de Busca</label>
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
                      className="w-full bg-black border border-neutral-900 focus:border-blue-500 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white outline-none transition-all font-sans font-medium"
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
                          className="w-full text-left px-4 py-2.5 text-xs text-neutral-300 hover:text-white hover:bg-neutral-900 transition-colors border-b border-neutral-900/40 last:border-0 font-sans"
                        >
                          {niche}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-1.5 text-left relative">
                  <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block font-bold">Região / Cidade</label>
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
                      className="w-full bg-black border border-neutral-900 focus:border-blue-500 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white outline-none transition-all font-sans font-medium"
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
                          className="w-full text-left px-4 py-2.5 text-xs text-neutral-300 hover:text-white hover:bg-neutral-900 transition-colors border-b border-neutral-900/40 last:border-0 font-sans"
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Leads Limit Controller Selector */}
              <div className="flex items-center justify-between p-3.5 bg-black/60 border border-neutral-900 rounded-xl">
                <div className="text-left">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block">Volume de Oportunidades</span>
                  <p className="text-[10px] text-neutral-400 mt-0.5">Selecione quantos leads reais quer extrair do maps.</p>
                </div>
                <div className="flex gap-1.5 bg-neutral-900/50 p-1 rounded-lg border border-neutral-800">
                  {[3, 5, 10, 15, 20].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setLeadsLimit(num)}
                      className={`px-3 py-1.5 rounded-md text-xs font-mono font-bold transition-all ${
                        leadsLimit === num
                          ? "bg-blue-600 text-white shadow"
                          : "text-neutral-500 hover:text-neutral-300"
                      }`}
                    >
                      {num}
                    </button>
                  ))}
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
                    Buscar {leadsLimit} Oportunidades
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
                  <span className="text-[8px] font-bold text-neutral-500 font-bold">ACCURACY: 99.8%</span>
                </div>

                <div className="flex-1 font-mono text-[10px] leading-relaxed text-neutral-400 space-y-2 max-h-[140px] overflow-y-auto scrollbar-none">
                  {radarLogs.length === 0 ? (
                    <p className="text-neutral-600 italic">Nenhum log de varredura ativo. Selecione nicho e cidade acima para prospectar.</p>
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
        ) : activeTab === "admin" ? (
          /* ================= NOVO: METRICS CENTER / ADMIN DASHBOARD ================= */
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 animate-fade-in relative z-10 text-left max-w-6xl mx-auto w-full">
            
            {/* Admin Title Block */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-900 pb-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-amber-950/40 text-amber-400 border border-amber-900/40 uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Módulo de Governança e Métricas SaaS
                </span>
                <h2 className="text-3xl font-black text-white tracking-tight">Central de Inteligência Operacional</h2>
                <p className="text-xs text-neutral-400">Visão consolidada de receitas recorrentes, custos de infraestrutura e performance de conversão do LeadRadar AI.</p>
              </div>

              {/* simulated timeframe selection */}
              <div className="flex gap-1.5 bg-neutral-950/80 p-1 rounded-xl border border-neutral-900">
                {["Hoje", "Este Mês", "Histórico"].map((time, idx) => (
                  <button
                    key={idx}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                      idx === 1 ? "bg-neutral-900 text-white border border-neutral-800" : "text-neutral-500 hover:text-neutral-300"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid of 4 Core Financial Metrics cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* MRR */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 space-y-4 relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block font-bold">MRR (Recorrência)</span>
                  <DollarSign className="w-4 h-4 text-blue-500" />
                </div>
                <div className="space-y-1">
                  <span className="text-2xl font-mono font-black text-white">R$ {mrrAdmin.toLocaleString("pt-BR")}</span>
                  <span className="text-[9px] text-emerald-400 block font-bold font-mono">▲ +14.2% este mês</span>
                </div>
              </div>

              {/* Scans do Mês */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 space-y-4 relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 rounded-full blur-xl pointer-events-none" />
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block font-bold">Scans do Mês</span>
                  <Layers className="w-4 h-4 text-emerald-500" />
                </div>
                <div className="space-y-1">
                  <span className="text-2xl font-mono font-black text-white">{scansMonthAdmin.toLocaleString("pt-BR")}</span>
                  <span className="text-[9px] text-neutral-500 block font-bold font-mono">Cota Ativa: 10.000 / mês</span>
                </div>
              </div>

              {/* Custos Operacionais Combinados */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 space-y-4 relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/5 rounded-full blur-xl pointer-events-none" />
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block font-bold">Custo Infraestrutura</span>
                  <Cpu className="w-4 h-4 text-red-500" />
                </div>
                <div className="space-y-1">
                  <span className="text-2xl font-mono font-black text-white">R$ {(calculatedCostAi + calculatedCostScraping).toLocaleString("pt-BR")}</span>
                  <span className="text-[9px] text-neutral-400 block font-bold leading-none font-mono">
                    IA: R$ {calculatedCostAi} | Scraping: R$ {calculatedCostScraping}
                  </span>
                </div>
              </div>

              {/* Lucro Líquido Estimado */}
              <div className="p-5 rounded-2xl bg-[#090b0e] border-2 border-emerald-500/35 space-y-4 relative overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.05)]">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none" />
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block font-bold">Lucro Estimado</span>
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="space-y-1">
                  <span className="text-2xl font-mono font-black text-emerald-400">R$ {calculatedProfit.toLocaleString("pt-BR")}</span>
                  <span className="text-[9px] text-neutral-400 block font-bold font-mono">Margem líquida: {Math.round((calculatedProfit / mrrAdmin) * 100)}%</span>
                </div>
              </div>

            </div>

            {/* Grid of 3 Analytical Metrics cards (Leads, Conversion, Retention) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Total Leads */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 flex items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest block font-bold">Leads Encontrados (Histórico)</span>
                  <span className="text-xl font-mono font-black text-white">{totalLeadsSystem.toLocaleString("pt-BR")} leads</span>
                </div>
                <div className="p-3 rounded-xl bg-blue-950/40 text-blue-400 border border-blue-900/30">
                  <Users className="w-4.5 h-4.5" />
                </div>
              </div>

              {/* Conversão */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 flex items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest block font-bold">Taxa de Conversão Funil</span>
                  <span className="text-xl font-mono font-black text-white">{conversionAdmin}%</span>
                </div>
                <div className="p-3 rounded-xl bg-purple-950/40 text-purple-400 border border-purple-900/30">
                  <Percent className="w-4.5 h-4.5" />
                </div>
              </div>

              {/* Retenção */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 flex items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest block font-bold">Taxa de Retenção (LTV)</span>
                  <span className="text-xl font-mono font-black text-white">{retentionAdmin}%</span>
                </div>
                <div className="p-3 rounded-xl bg-emerald-950/40 text-emerald-400 border border-emerald-900/30">
                  <ShieldCheck className="w-4.5 h-4.5" />
                </div>
              </div>

            </div>

            {/* Interactive Admin Cost Modifiers and simulation controllers */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Cost Simulation Form */}
              <div className="lg:col-span-7 bg-neutral-950/80 border border-neutral-900 rounded-[24px] p-6 space-y-6 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-center gap-2 border-b border-neutral-900 pb-3">
                    <Settings className="w-4.5 h-4.5 text-blue-500" />
                    <h3 className="text-sm font-bold text-white font-bold">Simular e Calibrar Custos de Operação</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Cost Per AI slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-neutral-400 font-semibold">Custo Médio por Requisição IA</span>
                        <span className="text-blue-400 font-mono font-bold">R$ {costPerAi.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min="0.02"
                        max="0.50"
                        step="0.01"
                        value={costPerAi}
                        onChange={(e) => setCostPerAi(Number(e.target.value))}
                        className="w-full h-1 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-blue-500"
                      />
                      <span className="text-[9px] text-neutral-500 block leading-tight">Representa requisições de geração de prompts e auditorias no GPT-4o.</span>
                    </div>

                    {/* Cost Per scraping slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-neutral-400 font-semibold">Custo Unitário de Scraping</span>
                        <span className="text-blue-400 font-mono font-bold">R$ {costPerScraping.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min="0.01"
                        max="0.30"
                        step="0.01"
                        value={costPerScraping}
                        onChange={(e) => setCostPerScraping(Number(e.target.value))}
                        className="w-full h-1 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-blue-500"
                      />
                      <span className="text-[9px] text-neutral-500 block leading-tight">Representa os créditos consumidos no dataset por cada estabelecimento.</span>
                    </div>

                    {/* Simulate Custom MRR slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-neutral-400 font-semibold">Simular MRR Alvo</span>
                        <span className="text-emerald-400 font-mono font-bold">R$ {mrrAdmin.toLocaleString("pt-BR")}</span>
                      </div>
                      <input
                        type="range"
                        min="5000"
                        max="100000"
                        step="2500"
                        value={mrrAdmin}
                        onChange={(e) => setMrrAdmin(Number(e.target.value))}
                        className="w-full h-1 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                      />
                    </div>

                    {/* Simulate Custom monthly scans slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-neutral-400 font-semibold">Volume de Scans Mensais</span>
                        <span className="text-white font-mono font-bold">{scansMonthAdmin} scans</span>
                      </div>
                      <input
                        type="range"
                        min="500"
                        max="15000"
                        step="250"
                        value={scansMonthAdmin}
                        onChange={(e) => setScansMonthAdmin(Number(e.target.value))}
                        className="w-full h-1 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-blue-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-900 flex flex-col sm:flex-row gap-3 items-center justify-between">
                  <p className="text-[10px] text-neutral-500 max-w-sm">
                    Estes valores regulam as margens brutas do SaaS e permitem simulações realistas de escalabilidade com maior volume de usuários ativos.
                  </p>
                  <button
                    onClick={() => {
                      setMrrAdmin(38450);
                      setScansMonthAdmin(4820);
                      setCostPerAi(0.12);
                      setCostPerScraping(0.08);
                      setRetentionAdmin(94.6);
                      setConversionAdmin(18.2);
                      showSuccess("Fatores calibradores redefinidos para o padrão!");
                    }}
                    className="px-3.5 py-1.5 rounded-lg text-[10px] font-bold bg-neutral-900 hover:bg-neutral-850 text-neutral-400 border border-neutral-800 transition-colors"
                  >
                    Redefinir Padrões
                  </button>
                </div>
              </div>

              {/* Admin Alerts & System Status logs (Right 5 cols) */}
              <div className="lg:col-span-5 bg-neutral-950 border border-neutral-900 rounded-[24px] p-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block font-bold">Alertas Operacionais & Monitoramento</span>
                  
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-900/30 flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-white block">APIs do Google Maps Estáveis</span>
                        <p className="text-[10px] text-neutral-400 leading-relaxed">Conexão real via compass~crawler-google-places operando sem latência ou perdas de requisição.</p>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-blue-950/20 border border-blue-900/30 flex items-start gap-2.5">
                      <Plus className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-white block">Sincronizador CRM Ativo</span>
                        <p className="text-[10px] text-neutral-400 leading-relaxed">Registros comerciais salvos vinculados à conta criptografada do usuário {currentUser?.email}.</p>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-900/30 flex items-start gap-2.5">
                      <Flame className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-white block">Escalabilidade de Lucro Elevada</span>
                        <p className="text-[10px] text-neutral-400 leading-relaxed">Sua margem de contribuição atual está em {Math.round((calculatedProfit / mrrAdmin) * 100)}%, mantendo o custo de servidor controlado.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-900/60 flex items-center justify-between text-[10px] text-neutral-500 font-mono">
                  <span>SYSTEM LATENCY: 24ms</span>
                  <span>SSL SECURED</span>
                </div>
              </div>

            </div>

          </div>
        ) : (
          /* ================= OUTRAS ABAS (Oportunidades, salvos, etc.) ================= */
          <div className="flex-1 flex overflow-hidden">
            
            {/* COLUNA 1: INBOX LIST */}
            <div className="w-full sm:w-[320px] md:w-[350px] border-r border-neutral-900 overflow-y-auto flex-shrink-0 bg-[#030304]/10 font-sans">
              <div className="p-4 border-b border-neutral-900 bg-neutral-950/20 space-y-3">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest font-bold">
                  {activeTab === "salvos" ? "Gestão CRM" : activeTab === "sites" ? "Landing Pages Ativas" : "Oportunidades de Vendas"}
                </span>

                {/* CRM Status Filter Pills */}
                {activeTab === "salvos" && (
                  <div className="flex flex-wrap gap-1 bg-black/40 p-1 rounded-xl border border-neutral-900">
                    {[
                      { id: "all", label: "Todos" },
                      { id: "favs", label: "★ Favs" },
                      { id: "novo", label: "Novo" },
                      { id: "em_contato", label: "Contato" },
                      { id: "fechado", label: "Fechado" },
                      { id: "perdido", label: "Perdido" }
                    ].map((filt) => (
                      <button
                        key={filt.id}
                        onClick={() => setCrmFilter(filt.id as any)}
                        className={`px-2 py-1 rounded-lg text-[9px] font-bold transition-all ${
                          crmFilter === filt.id
                            ? "bg-neutral-900 text-white border border-neutral-800"
                            : "text-neutral-500 hover:text-neutral-300"
                        }`}
                      >
                        {filt.label}
                      </button>
                    ))}
                  </div>
                )}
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
                    <h3 className="text-sm font-bold text-white font-bold">Configurações Gerais</h3>
                    <p className="text-xs text-neutral-400">Gerencie a conexão de scraping e parâmetros do sistema.</p>
                  </div>
                  
                  {/* Apify API token block */}
                  <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-900 space-y-3.5">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block flex items-center gap-1.5 font-bold">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      Token Global de Integração (Ativo)
                    </span>
                    <p className="text-[10px] text-neutral-400 leading-relaxed font-sans font-medium">
                      O seu SaaS já está conectado ao token do Apify <strong className="text-white font-mono">APIFY_API_TOKEN</strong> configurado nos Secrets de ambiente do Supabase. O mecanismo de varredura real do Google Maps Scraper está ativo para todos os usuários!
                    </p>
                  </div>

                  {/* OpenAI API Token Alert - New */}
                  <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-900/40 space-y-3.5">
                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block flex items-center gap-1.5 font-bold">
                      <BrainCircuit className="w-3.5 h-3.5 text-blue-400" />
                      Motor de Análise OpenAI (Ativo)
                    </span>
                    <p className="text-[10px] text-neutral-400 leading-relaxed font-sans font-medium">
                      A Edge Function de Análise IA Profunda está habilitada utilizando o modelo GPT-4o-Mini via secret <strong className="text-white font-mono">OPENAI_API_KEY</strong>. A IA processará os dados do lead somente sob demanda.
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-neutral-900">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block font-bold">Filtro de Localização Principal</label>
                      <input
                        type="text"
                        placeholder="São Paulo, SP"
                        className="w-full bg-neutral-950 border border-neutral-900 focus:border-neutral-800 rounded-lg p-2.5 text-xs text-white outline-none transition-all font-sans font-medium"
                      />
                    </div>
                    <button 
                      onClick={() => showSuccess("Configurações updated!")}
                      className="w-full py-2 bg-neutral-900 hover:bg-neutral-850 text-neutral-300 border border-neutral-800 rounded-lg text-xs font-bold transition-colors"
                    >
                      Salvar Ajustes Gerais
                    </button>
                  </div>
                </div>
              ) : (
                /* Standard leads list */
                <div className="divide-y divide-neutral-900">
                  {filteredLeads.length === 0 ? (
                    <div className="p-12 text-center text-xs text-neutral-500 space-y-3">
                      <Compass className="w-10 h-10 mx-auto text-neutral-800 animate-pulse" />
                      <div className="space-y-1">
                        <p className="font-bold text-neutral-400">Nenhum lead disponível</p>
                        <p className="text-[10px] leading-relaxed font-sans font-medium">
                          {activeTab === "salvos" 
                            ? "Sua gestão de funil está vazia. Salve leads de auditoria para negociar aqui."
                            : "A caixa de entrada de oportunidades está vazia. Rode scans para povoar o radar!"
                          }
                        </p>
                      </div>
                    </div>
                  ) : (
                    filteredLeads.map(lead => {
                      const isSelected = selectedLead?.id === lead.id;
                      const isSaved = lead.isSaved;
                      const isFavorite = lead.isFavorite;
                      
                      const statusColorMap = {
                        novo: "bg-blue-500/10 text-blue-400 border-blue-900/30",
                        em_contato: "bg-amber-500/10 text-amber-400 border-amber-900/30",
                        fechado: "bg-emerald-500/10 text-emerald-400 border-emerald-900/30",
                        perdido: "bg-red-500/10 text-red-400 border-red-900/30"
                      };

                      return (
                        <div
                          key={lead.id}
                          onClick={() => {
                            setSelectedLead(lead);
                            setDeployStep(null);
                            setDeploying(false);
                          }}
                          className={`p-4 hover:bg-neutral-950/60 transition-all duration-200 cursor-pointer text-left relative border-b border-neutral-900/40 ${
                            isSelected ? "bg-neutral-950/80 border-l-2 border-blue-500" : ""
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex justify-between items-start gap-2">
                              <div className="flex items-center gap-1.5 min-w-0">
                                <h4 className="text-xs font-bold text-white truncate font-bold">{lead.name}</h4>
                                {isFavorite && activeTab === "salvos" && <Star className="w-3 h-3 text-amber-400 fill-amber-400 flex-shrink-0" />}
                              </div>
                              
                              {/* Status Badge: Only visible in Gestão CRM Tab */}
                              {activeTab === "salvos" && (
                                <span className={`text-[8px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded border ${statusColorMap[lead.status]}`}>
                                  {lead.status === "em_contato" ? "Contato" : lead.status}
                                </span>
                              )}

                              {/* Opportunity Score Badge: Only visible in Oportunidades Tab */}
                              {activeTab === "leads" && (
                                <span className="text-[10px] font-mono text-blue-400 font-bold shrink-0 bg-blue-500/5 px-1.5 py-0.5 rounded border border-blue-900/30 font-bold">
                                  Score {lead.score}%
                                </span>
                              )}
                            </div>

                            <div className="flex items-center justify-between text-[10px] text-neutral-400">
                              <div className="flex gap-2">
                                <span>{lead.category}</span>
                                <span>&bull;</span>
                                <span className="truncate max-w-[100px]">{lead.location}</span>
                              </div>
                              <span className="text-emerald-400 font-medium shrink-0 font-bold">{lead.potential}</span>
                            </div>

                            {/* Tags display (Only visible in CRM tab) */}
                            {activeTab === "salvos" && lead.tags && lead.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1 pt-1">
                                {lead.tags.slice(0, 2).map((tg, idx) => (
                                  <span key={idx} className="px-1.5 py-0.5 bg-neutral-900 text-neutral-500 border border-neutral-800/80 text-[8px] rounded font-semibold">
                                    {tg}
                                  </span>
                                ))}
                                {lead.tags.length > 2 && (
                                  <span className="text-[8px] text-neutral-600 font-bold">+{lead.tags.length - 2}</span>
                                )}
                              </div>
                            )}

                            {/* IA Ready Badge Indicator */}
                            {lead.aiAnalysis && (
                              <div className="flex mt-1">
                                <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[8px] font-bold uppercase tracking-widest flex items-center gap-1 border border-blue-500/30">
                                  <Sparkles className="w-2.5 h-2.5" /> Dossiê IA Gerado
                                </span>
                              </div>
                            )}

                            {/* Quick Micro Actions */}
                            <div className="flex items-center gap-3 pt-1.5 border-t border-neutral-900/30">
                              <button
                                onClick={(e) => toggleSaveLead(lead.id, e)}
                                className={`p-1 rounded hover:bg-neutral-900 transition-colors flex items-center gap-1 text-[10px] ${
                                  isSaved ? "text-blue-400" : "text-neutral-500"
                                }`}
                                title={isSaved ? "Mover de volta para prospecção" : "Iniciar Gestão CRM (Salvar)"}
                              >
                                <Star className={`w-3 h-3 ${isSaved ? "fill-current" : ""}`} />
                                <span>{isSaved ? "No CRM" : "Salvar no CRM"}</span>
                              </button>
                              
                              {activeTab === "salvos" && (
                                <button
                                  onClick={(e) => toggleFavoriteLead(lead.id, e)}
                                  className={`p-1 rounded hover:bg-neutral-900 transition-colors flex items-center gap-1 text-[10px] ${
                                    isFavorite ? "text-amber-400" : "text-neutral-500"
                                  }`}
                                >
                                  <Star className={`w-3 h-3 ${isFavorite ? "fill-current" : ""}`} />
                                  <span>Fav</span>
                                </button>
                              )}

                              <button
                                onClick={(e) => deleteLead(lead.id, e)}
                                className="p-1 rounded hover:bg-neutral-900 text-neutral-500 hover:text-red-400 transition-colors flex items-center gap-1 text-[10px]"
                                title="Excluir lead permanentemente"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>Excluir</span>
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
              isLeadActiveAndInList ? (
                <div className="flex-1 flex flex-col md:flex-row overflow-hidden animate-fade-in">
                  
                  {/* COLUNA 2: ANÁLISE DA EMPRESA & GESTÃO CRM (Centro) */}
                  <div className="flex-1 flex flex-col overflow-hidden border-r border-neutral-900 bg-black relative">
                    
                    {/* Double Tab Header for middle detail panel */}
                    <div className="px-6 h-12 shrink-0 border-b border-neutral-900 flex items-center justify-between bg-neutral-950/20">
                      <div className="flex gap-4">
                        <button
                          onClick={() => setMiddleTab("audit")}
                          className={`text-xs font-bold transition-all relative h-12 flex items-center ${
                            middleTab === "audit" ? "text-white" : "text-neutral-500 hover:text-neutral-300"
                          }`}
                        >
                          Auditoria Técnica
                          {middleTab === "audit" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />}
                        </button>
                        
                        {/* Gestão CRM & Notas tab: ONLY visible under Gestão CRM view (activeTab === "salvos") */}
                        {activeTab === "salvos" && (
                          <button
                            onClick={() => setMiddleTab("crm")}
                            className={`text-xs font-bold transition-all relative h-12 flex items-center gap-1.5 ${
                              middleTab === "crm" ? "text-white" : "text-neutral-500 hover:text-neutral-300"
                            }`}
                          >
                            Gestão CRM & Notas
                            <span className="px-1.5 py-0.5 text-[9px] bg-blue-950 text-blue-400 border border-blue-900/40 rounded-full font-mono">
                              {selectedLead.notes.length}
                            </span>
                            {middleTab === "crm" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />}
                          </button>
                        )}
                      </div>

                      {/* Favorite Toggle button - ONLY visible under Gestão CRM tab (activeTab === "salvos") */}
                      {activeTab === "salvos" && (
                        <button
                          onClick={(e) => toggleFavoriteLead(selectedLead.id, e)}
                          className={`text-xs flex items-center gap-1 transition-colors ${
                            selectedLead.isFavorite ? "text-amber-400 hover:text-amber-300" : "text-neutral-500 hover:text-white"
                          }`}
                        >
                          <Star className={`w-4 h-4 ${selectedLead.isFavorite ? "fill-amber-400" : ""}`} />
                          <span>{selectedLead.isFavorite ? "Favorito" : "Favoritar"}</span>
                        </button>
                      )}
                    </div>

                    {/* Scrollable middle container */}
                    <div className="flex-1 overflow-y-auto p-6 text-left space-y-6">
                      
                      {middleTab === "audit" || activeTab === "leads" ? (
                        /* ================= AUDITORIA TÉCNICA TAB ================= */
                        <div className="space-y-6">
                          
                          {/* ======================= BOTÃO IA SOB DEMANDA ======================= */}
                          {!selectedLead.aiAnalysis ? (
                            <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-900/20 to-indigo-900/10 border border-blue-500/30 flex flex-col items-center justify-center text-center space-y-3 relative overflow-hidden shadow-[0_0_30px_rgba(59,130,246,0.05)]">
                              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-blue-500/10 blur-2xl rounded-full pointer-events-none" />
                              <BrainCircuit className="w-8 h-8 text-blue-400 relative z-10 animate-pulse" />
                              <div className="space-y-1 relative z-10">
                                <h4 className="text-sm font-bold text-white">Análise Cognitiva Disponível</h4>
                                <p className="text-[10px] text-neutral-400 max-w-xs mx-auto leading-relaxed font-medium font-sans">
                                  Nossa IA pode gerar um diagnóstico comercial profundo, estratégia de abordagem e roteiros personalizados para este lead.
                                </p>
                              </div>
                              <button
                                onClick={handleAnalyzeWithAI}
                                disabled={isAnalyzingIA}
                                className="relative z-10 mt-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-800 disabled:text-neutral-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
                              >
                                {isAnalyzingIA ? (
                                  <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Conectando ao modelo GPT-4o...
                                  </>
                                ) : (
                                  <>
                                    <Sparkles className="w-4 h-4" />
                                    ✨ Analisar com IA (Deep Scan)
                                  </>
                                )}
                              </button>
                            </div>
                          ) : (
                            /* ======================= DOSSIÊ IA GERADO ======================= */
                            <div className="p-6 rounded-2xl bg-[#090b10] border border-blue-500/40 space-y-6 relative shadow-[0_0_40px_rgba(59,130,246,0.05)]">
                              <div className="flex items-center justify-between border-b border-blue-900/50 pb-4">
                                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest flex items-center gap-1.5">
                                  <Sparkles className="w-3.5 h-3.5" />
                                  Dossiê Comercial IA (GPT-4o)
                                </span>
                                <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase tracking-widest ${
                                  selectedLead.aiAnalysis.urgencia === "EXTREMA" ? "bg-red-500/20 border-red-500/40 text-red-400" :
                                  selectedLead.aiAnalysis.urgencia === "ALTA" ? "bg-amber-500/20 border-amber-500/40 text-amber-400" :
                                  "bg-emerald-500/20 border-emerald-500/40 text-emerald-400"
                                }`}>
                                  Urgência {selectedLead.aiAnalysis.urgencia}
                                </span>
                              </div>

                              <div className="space-y-4">
                                <div className="space-y-1.5">
                                  <h5 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Diagnóstico Profundo</h5>
                                  <p className="text-xs text-neutral-300 leading-relaxed font-sans">{selectedLead.aiAnalysis.diagnostico}</p>
                                </div>

                                <div className="space-y-1.5">
                                  <h5 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Perda Mensal Estimada</h5>
                                  <p className="text-xl font-mono font-black text-red-400">{selectedLead.aiAnalysis.perda_estimada}</p>
                                </div>

                                <div className="space-y-1.5">
                                  <h5 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Plano de Ação Estratégico</h5>
                                  <p className="text-xs text-neutral-300 leading-relaxed font-sans">{selectedLead.aiAnalysis.estrategia}</p>
                                </div>

                                <div className="space-y-2 pt-2">
                                  <h5 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Oportunidades de Venda Identificadas</h5>
                                  <ul className="space-y-1.5">
                                    {selectedLead.aiAnalysis.oportunidades.map((op, idx) => (
                                      <li key={idx} className="flex items-start gap-2 text-xs text-emerald-400/90 font-medium">
                                        <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                                        <span>{op}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          )}

                          <div className="border-b border-neutral-900 pb-4">
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-neutral-500 uppercase tracking-widest font-bold">
                                  <ShieldCheck className="w-3.5 h-3.5 text-neutral-400" />
                                  Dados Base Extraídos (Google)
                                </span>
                                
                                {/* Quick save button in opportunities list */}
                                {activeTab === "leads" && (
                                  <button
                                    onClick={(e) => toggleSaveLead(selectedLead.id, e)}
                                    className="px-3 py-1.5 rounded-xl bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/20 text-blue-400 font-bold text-[10px] tracking-wide uppercase transition-all"
                                  >
                                    Salvar no CRM
                                  </button>
                                )}
                              </div>
                              <h2 className="text-lg font-black text-white font-bold">{selectedLead.name}</h2>
                              <div className="flex items-center gap-4 text-xs text-neutral-400">
                                <span>Nicho: <strong>{selectedLead.category}</strong></span>
                                <span>&bull;</span>
                                <span>Local: <strong>{selectedLead.location}</strong></span>
                              </div>
                            </div>
                          </div>

                          {/* METADADOS REAIS DO GOOGLE MAPS */}
                          <div className="grid grid-cols-2 gap-4">
                            {/* Status de Site */}
                            <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-900 space-y-1">
                              <span className="text-[9px] text-neutral-500 font-bold uppercase block">Status de Site</span>
                              {selectedLead.website ? (
                                <a 
                                  href={selectedLead.website} 
                                  target="_blank" 
                                  rel="noreferrer" 
                                  className="text-xs text-emerald-400 hover:underline flex items-center gap-1 font-semibold truncate"
                                >
                                  <Globe className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                  <span>{selectedLead.website.replace("https://", "").replace("http://", "").split("/")[0]}</span>
                                </a>
                              ) : (
                                <span className="text-xs text-red-400 font-bold flex items-center gap-1">
                                  <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                                  Nenhum site encontrado
                                </span>
                              )}
                            </div>

                            {/* Telefone Comercial */}
                            <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-900 space-y-1">
                              <span className="text-[9px] text-neutral-500 font-bold uppercase block">Telefone</span>
                              <span className="text-xs text-white font-semibold flex items-center gap-1 truncate">
                                <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                                <span>{selectedLead.phone || "Não cadastrado"}</span>
                              </span>
                            </div>

                            {/* Nota Média e Avaliações */}
                            <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-900 space-y-1">
                              <span className="text-[9px] text-neutral-500 font-bold uppercase block">Reputação Google</span>
                              <div className="flex items-center gap-1.5">
                                <div className="flex items-center text-amber-400">
                                  <Star className="w-3.5 h-3.5 fill-current" />
                                  <span className="text-xs font-bold ml-1 text-white">{selectedLead.rating || "0"}</span>
                                </div>
                                <span className="text-[10px] text-neutral-500">({selectedLead.reviewsCount || 0} reviews)</span>
                              </div>
                            </div>

                            {/* Link Google Maps Oficial */}
                            <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-900 space-y-1">
                              <span className="text-[9px] text-neutral-500 font-bold uppercase block">Card Google</span>
                              {selectedLead.googleUrl ? (
                                <a 
                                  href={selectedLead.googleUrl} 
                                  target="_blank" 
                                  rel="noreferrer" 
                                  className="text-xs text-blue-400 hover:text-blue-300 hover:underline flex items-center gap-1 font-semibold"
                                >
                                  <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                                  <span>Ver no Maps</span>
                                </a>
                              ) : (
                                <span className="text-xs text-neutral-600">Não disponível</span>
                              )}
                            </div>
                          </div>

                          {/* Problems section (Baseadas no motor IA estrito) */}
                          <div className="space-y-3">
                            <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest font-bold">Inconsistências Detectadas pelo Algoritmo</h4>
                            <div className="space-y-2">
                              {selectedLead.flaws.map((flaw, idx) => (
                                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-red-950/10 border border-red-900/20 text-xs text-red-400 font-medium">
                                  <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                  <span>{flaw}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                        </div>
                      ) : (
                        /* ================= CRM MANAGEMENT TAB ================= */
                        <div className="space-y-6">
                          
                          {/* TAGS MANAGER BLOCK */}
                          <div className="space-y-3">
                            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
                              <Tag className="w-3.5 h-3.5 text-blue-400" />
                              Tags de Classificação
                            </span>
                            
                            {/* Current Tag Badges */}
                            <div className="flex flex-wrap gap-1.5">
                              {selectedLead.tags.length === 0 ? (
                                <span className="text-xs text-neutral-600 italic">Nenhuma tag cadastrada para este lead.</span>
                              ) : (
                                selectedLead.tags.map((tag, idx) => (
                                  <span key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-blue-950/50 text-blue-400 border border-blue-900/40 text-xs font-medium">
                                    <span>{tag}</span>
                                    <button 
                                      onClick={() => removeCrmTag(selectedLead.id, tag)}
                                      className="text-neutral-500 hover:text-red-400 transition-colors ml-1 font-bold"
                                    >
                                      &times;
                                    </button>
                                  </span>
                                ))
                              )}
                            </div>

                            {/* Add Tag form */}
                            <div className="flex gap-2 max-w-sm pt-1">
                              <input
                                type="text"
                                placeholder="Nova tag (ex: Sem Site, Alta Renda)..."
                                value={tagInput}
                                onChange={(e) => setTagInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && addCrmTag(selectedLead.id)}
                                className="flex-grow bg-neutral-950 border border-neutral-900 focus:border-neutral-800 text-xs text-white rounded-lg px-3 py-1.5 outline-none font-sans"
                              />
                              <button
                                onClick={() => addCrmTag(selectedLead.id)}
                                className="px-3 bg-neutral-900 border border-neutral-800 text-white rounded-lg hover:bg-neutral-800 transition-colors flex items-center justify-center"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* NOTES MANAGER BLOCK */}
                          <div className="space-y-3 border-t border-neutral-900 pt-5">
                            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
                              <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
                              Notas Internas de Negociação
                            </span>

                            {/* Note input area */}
                            <div className="space-y-2">
                              <textarea
                                rows={3}
                                placeholder="Registre atualizações sobre ligações, reuniões ou decisões de negócios..."
                                value={noteInput}
                                onChange={(e) => setNoteInput(e.target.value)}
                                className="w-full bg-neutral-950 border border-neutral-900 focus:border-neutral-800 text-xs text-white rounded-xl p-3 outline-none resize-none font-sans leading-relaxed text-neutral-200"
                              />
                              <div className="flex justify-end">
                                <button
                                  onClick={() => addCrmNote(selectedLead.id)}
                                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-xs text-white font-bold rounded-xl transition-all"
                                >
                                  Salvar Nota CRM
                                </button>
                              </div>
                            </div>

                            {/* Notes Feed list */}
                            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                              {selectedLead.notes.length === 0 ? (
                                <div className="text-center p-6 border border-neutral-900/60 rounded-xl bg-neutral-950/20">
                                  <FileText className="w-6 h-6 mx-auto text-neutral-800 mb-1" />
                                  <p className="text-xs text-neutral-500">Histórico de notas está em branco.</p>
                                </div>
                              ) : (
                                selectedLead.notes.map((note) => (
                                  <div key={note.id} className="p-3 bg-neutral-950 border border-neutral-900 rounded-xl space-y-1.5">
                                    <p className="text-xs text-neutral-200 leading-relaxed font-sans">{note.text}</p>
                                    <div className="flex justify-between text-[9px] text-neutral-500">
                                      <span>Por: Operador</span>
                                      <span className="font-mono">{note.date}</span>
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>
                          </div>

                          {/* LOG / HISTORY ACTIVITY TIMELINE */}
                          <div className="space-y-4 border-t border-neutral-900 pt-5">
                            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-blue-400" />
                              Histórico Geral de Atividades
                            </span>

                            {/* Timeline structure */}
                            <div className="relative border-l border-neutral-900 pl-4 ml-2.5 space-y-4 text-left">
                              {selectedLead.history.map((event) => (
                                <div key={event.id} className="relative">
                                  {/* Dot */}
                                  <span className="absolute -left-[21.5px] top-1.5 w-2 h-2 rounded-full bg-blue-500 border-2 border-black" />
                                  
                                  <div className="space-y-0.5">
                                    <p className="text-xs text-neutral-300 font-medium">{event.text}</p>
                                    <span className="text-[9px] text-neutral-500 font-mono block">{event.date}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                        </div>
                      )}

                    </div>
                  </div>

                  {/* COLUNA 3: AÇÕES DA IA & DEPLOY (Direita) - EXIBIDA APENAS NA GESTÃO CRM */}
                  {activeTab === "salvos" && (
                    <div className="w-full md:w-[350px] lg:w-[400px] p-6 bg-[#040406]/30 overflow-y-auto shrink-0 text-left flex flex-col justify-between border-l border-neutral-900 animate-fade-in">
                      
                      <div className="space-y-6">
                        
                        {/* Painel Operacional Header with red close action */}
                        <div className="flex justify-between items-center border-b border-neutral-900 pb-3">
                          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest font-bold">Painel Operacional</span>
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

                        {/* CRM LEAD STATUS MANAGER BADGES */}
                        <div className="space-y-2">
                          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block font-bold">Status do Lead</span>
                          <div className="grid grid-cols-2 gap-2">
                            {[
                              { id: "novo", label: "Novo" },
                              { id: "em_contato", label: "Contato" },
                              { id: "fechado", label: "Fechado" },
                              { id: "perdido", label: "Perdido" }
                            ].map((stat) => {
                              const isSelected = selectedLead.status === stat.id;
                              return (
                                <button
                                  key={stat.id}
                                  onClick={() => updateLeadStatus(selectedLead.id, stat.id as any)}
                                  className={`w-full py-2 border rounded-xl text-[10px] font-extrabold uppercase transition-all duration-200 ${
                                    isSelected 
                                      ? stat.id === "fechado" ? "bg-emerald-600 border-emerald-400 text-white" 
                                        : stat.id === "em_contato" ? "bg-amber-600 border-amber-400 text-white"
                                        : stat.id === "perdido" ? "bg-red-600 border-red-400 text-white"
                                        : "bg-blue-600 border-blue-400 text-white"
                                      : `border-neutral-900 bg-neutral-950 text-neutral-400 hover:text-white`
                                  }`}
                                >
                                  {stat.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Strategic Prompt display (Now dynamically pulled from AI if exists) */}
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest font-bold">Engenharia de Prompt IA</span>
                            <button
                              onClick={() => handleCopyText(selectedLead.aiAnalysis?.prompt_site || selectedLead.prompt, "prompt")}
                              className="text-[10px] text-blue-400 hover:text-blue-300 font-bold flex items-center gap-1 transition-colors"
                            >
                              {copiedId === "prompt" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                              <span>{copiedId === "prompt" ? "Copiado!" : "Copiar"}</span>
                            </button>
                          </div>

                          <div className="bg-black/90 p-4 rounded-xl border border-neutral-900 font-mono text-[10px] text-blue-300/90 leading-relaxed max-h-36 overflow-y-auto select-all">
                            {selectedLead.aiAnalysis?.prompt_site || selectedLead.prompt}
                          </div>
                        </div>

                        {/* Deploy & Creation Panel */}
                        <div className="space-y-4">
                          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block font-bold">Ações Operacionais de 1-Clique</span>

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
                                onClick={() => handleCopyText(selectedLead.aiAnalysis?.whatsapp_copy || selectedLead.approachScript, "script")}
                                className="w-full py-3 bg-neutral-900 hover:bg-neutral-850 text-white font-bold text-xs rounded-xl border border-neutral-800 hover:border-neutral-700 transition-all flex items-center justify-center gap-2"
                              >
                                {copiedId === "script" ? (
                                  <span className="text-emerald-400 flex items-center gap-1 font-bold">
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
                          <span className="font-bold">Alta Conversão</span>
                        </div>
                        
                        <a
                          href={`https://wa.me/?text=${encodeURIComponent(selectedLead.aiAnalysis?.whatsapp_copy || selectedLead.approachScript)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full py-3 bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 font-bold text-xs rounded-xl border border-emerald-500/20 hover:border-emerald-500/40 transition-all flex items-center justify-center gap-2 text-center"
                        >
                          <MessageSquare className="w-4 h-4 shrink-0" />
                          Abrir WhatsApp & Abordar Lead
                        </a>
                      </div>

                    </div>
                  )}

                </div>
              ) : (
                /* ESTADO NEUTRO PREMIUM: Quando nenhum lead está selecionado */
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-neutral-500 text-center space-y-4 font-sans">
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
                className="p-1.5 rounded-lg bg-neutral-950 hover:bg-neutral-850 text-neutral-400 hover:text-white transition-colors"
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