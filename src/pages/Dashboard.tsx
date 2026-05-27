and < characters in JSX text nodes.">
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
  TrendingUp, DollarSign, Cpu, Layers, Users, Percent, Activity,
  BrainCircuit, ShieldAlert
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
  aiAnalysis?: AIAnalysisResult;
}

// Global Configs
const MINIMUM_LEAD_SCORE = 50;
const CACHE_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

const FALLBACK_CITIES = [
  "São Paulo, SP", "Rio de Janeiro, RJ", "Belo Horizonte, MG", "Curitiba, PR",
  "Porto Alegre, RS", "Brasília, DF", "Salvador, BA", "Fortaleza, CE",
  "Recife, PE", "Florianópolis, SC", "Goiânia, GO", "Manaus, AM",
  "Belém, PA", "Vitória, ES", "Natal, RN", "Barueri, SP", "Barretos, SP",
  "Barreiras, BA", "Bauru, SP", "Campinas, SP", "Guarulhos, SP"
];

const POPULAR_NICHES = [
  "Qualquer Nicho",
  "Restaurantes & Gastronomia", "Clínicas Odontológicas", "Hamburguerias & Pizzarias",
  "Salões de Beleza & Barbearias", "Academias & CrossFit", "Pet Shops & Veterinárias",
  "Clínicas Médicas & Estética", "Escritórios de Advocacia", "Imobiliárias & Corretores",
  "Oficinas Mecânicas", "Arquitetura & Design", "Móveis Planejados & Marcenarias"
];

const normalizeText = (str: string) => {
  return str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
};

const isDuplicateLead = (newLead: Partial<LeadOpportunity>, existingLeads: LeadOpportunity[]) => {
  const normNewName = normalizeText(newLead.name || "");
  const normNewPhone = normalizeText(newLead.phone || "");

  return existingLeads.some(existing => {
    const normExistingName = normalizeText(existing.name);
    const normExistingPhone = normalizeText(existing.phone || "");

    // Fuzzy match simples: nomes muito parecidos ou telefone exato
    const nameMatch = normNewName && normExistingName && (normNewName.includes(normExistingName) || normExistingName.includes(normNewName));
    const phoneMatch = normNewPhone && normExistingPhone && normNewPhone === normExistingPhone && normNewPhone.length > 5;
    
    return nameMatch || phoneMatch;
  });
};

const mapScrapedItemsToLeads = (items: any[], cityShort: string): LeadOpportunity[] => {
  const urlSafeCity = normalizeText(cityShort);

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
    // SMARTER SCORE SYSTEM
    // =========================================================================
    let score = 0;
    let problemas_detectados: string[] = [];

    // Base Penalties & Bonuses
    if (!hasWebsite) {
      score += 35;
      problemas_detectados.push("Ausência total de domínio/site (+35)");
    } else {
      score -= 15;
      problemas_detectados.push("Já possui estrutura web básica (-15)");
    }

    if (reviewsCount >= 500) {
      score += 25;
      problemas_detectados.push("Alta autoridade offline (>500 reviews) (+25)");
    } else if (reviewsCount >= 100) {
      score += 15;
      problemas_detectados.push("Boa autoridade local (>100 reviews) (+15)");
    } else if (reviewsCount < 10) {
      score -= 20;
      problemas_detectados.push("Baixíssima autoridade/movimento (-20)");
    }

    if (rating >= 4.6) {
      score += 10;
      problemas_detectados.push("Serviço de excelência (Rating 4.6+) (+10)");
    } else if (rating > 0 && rating <= 3.5) {
      score -= 15;
      problemas_detectados.push("Reputação comprometida (-15)");
    }

    if (!phone || phone.trim() === "") {
      score += 15;
      problemas_detectados.push("Sem canal direto de WhatsApp (+15)");
    }

    const highDemandNiches = ['restaurante', 'clinica', 'clínica', 'estética', 'estetica', 'academia', 'pet shop', 'odontologia', 'advogado', 'imobiliária', 'imobiliaria', 'salao', 'salão'];
    if (highDemandNiches.some(n => cleanNiche.toLowerCase().includes(n))) {
      score += 20;
      problemas_detectados.push("Nicho de altíssima lucratividade digital (+20)");
    }

    if (reviewsCount >= 100 && !hasWebsite) {
      score += 30;
      problemas_detectados.push("Tráfego forte, porém conversão digital quebrada (+30)");
    }

    // CAP score 0 - 100
    score = Math.max(0, Math.min(100, score));

    // Determina o Nível de Oportunidade
    let nivel_oportunidade = "";
    if (score < 50) nivel_oportunidade = "BAIXA"; // Será filtrado
    else if (score < 70) nivel_oportunidade = "MÉDIA";
    else if (score < 85) nivel_oportunidade = "FORTE";
    else nivel_oportunidade = "EXTREMA";

    const improvements = [];
    if (!hasWebsite) {
      improvements.push("Landing Page de alta performance focada em conversão mobile");
      improvements.push("Funil de WhatsApp automatizado para agendamentos/pedidos");
    } else {
      improvements.push("Otimização de CRO e velocidade de carregamento extrema");
      improvements.push("Implementação de Pixel/Meta Ads para retargeting local");
    }

    if (rating >= 4.5) {
      improvements.push("Criação de esteira de prova social utilizando avaliações do Google");
    }

    const cleanSubdomain = normalizeText(companyName);

    const script = !hasWebsite 
      ? `Olá! Notei que o ${companyName} tem avaliações incríveis em ${cityShort}, mas vocês estão perdendo vendas todos os dias por não terem uma estrutura digital própria focada em conversão. Montei um protótipo rápido que resolve isso. Posso mostrar?`
      : `Olá! Vi o sucesso do ${companyName} em ${cityShort}. Analisei a presença digital de vocês e encontrei alguns gargalos que estão afastando clientes que buscam no celular. Criei um diagnóstico rápido de como corrigir isso. Posso enviar?`;

    const prompt = `Atue como Especialista em CRO e Desenvolvedor Front-end. Crie uma Landing Page Mobile-First premium para o negócio '${companyName}' (${cleanNiche}). Design dark minimalista, alta velocidade, gatilhos de prova social e botão CTA flutuante para WhatsApp.`;

    const timestamp = new Date().toLocaleString("pt-BR", { hour12: false });

    return {
      id: `lead-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: companyName,
      category: cleanNiche,
      location: item.address || cityShort,
      score: score,
      potential: `R$ ${Math.floor(Math.random() * 5 + 3)}.000 - R$ ${Math.floor(Math.random() * 8 + 8)}.500`,
      flaws: problemas_detectados.slice(0, 4), // Mantém apenas os 4 principais para limpeza visual
      improvements,
      prompt,
      contactPerson: "Responsável",
      approachScript: script,
      subdomain: `${cleanSubdomain}-${urlSafeCity}`.substring(0, 30),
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
        `Score: ${score}`, 
        !hasWebsite ? "Sem Site" : "Com Site"
      ],
      history: [
        { id: `hist-init-${Date.now()}`, text: `Pré-qualificado pela IA. Score: ${score}% (${nivel_oportunidade}).`, date: timestamp }
      ]
    };
  });
};

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<any>(null);
  
  // Navigation
  const [activeTab, setActiveTab] = useState<"dashboard" | "leads" | "salvos" | "sites" | "settings" | "admin" | "logs">("dashboard");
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

  // Radar Scan simulation
  const [radarScanning, setRadarScanning] = useState(false);
  const [radarLogs, setRadarLogs] = useState<{time: string, text: string, type: 'info'|'success'|'warning'|'error'}[]>([]);
  const [scanNiche, setScanNiche] = useState("");
  const [scanCity, setScanCity] = useState("São Paulo, SP");
  const [leadsLimit, setLeadsLimit] = useState<number>(10);
  const radarAngle = 0; // Keeping statically bound if ref is not used for rotation animation directly
  const [radarRotation, setRadarRotation] = useState(0);
  
  const [citySuggestions, setCitySuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [nicheSuggestions, setNicheSuggestions] = useState<string[]>([]);
  const [showNicheSuggestions, setShowNicheSuggestions] = useState(false);
  const [allBrazilianCities, setAllBrazilianCities] = useState<string[]>([]);

  // Sidebar List Filters
  const [crmFilter, setCrmFilter] = useState<"all" | "favs" | "novo" | "em_contato" | "fechado" | "perdido">("all");

  // Economy Metrics
  const [economyStats, setEconomyStats] = useState({
    duplicatesAvoided: 0,
    lowScoreDiscarded: 0,
    aiCallsAvoided: 0,
    moneySaved: 0
  });

  const radarIntervalRef = useRef<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
        return;
      }
      const email = session.user.email || "default_user";
      const uName = session.user.user_metadata?.first_name || email.split("@")[0] || "Operador";
      
      setCurrentUser({
        name: uName, email: email, usage: 0, limit: 100, plan: "Pro Standard"
      });

      const userLeadsKey = `lr_crm_leads_${email}`;
      const storedLeads = localStorage.getItem(userLeadsKey);
      if (storedLeads) {
        try {
          const parsed = JSON.parse(storedLeads);
          setLeads(parsed || []);
        } catch { setLeads([]); }
      }

      const economyKey = `lr_economy_${email}`;
      const storedEconomy = localStorage.getItem(economyKey);
      if (storedEconomy) {
        try { setEconomyStats(JSON.parse(storedEconomy)); } catch {}
      }
    });

    fetch("https://servicodados.ibge.gov.br/api/v1/localidades/municipios?ordenacao=nome")
      .then(res => res.json())
      .then(data => {
        const formatted = data.map((item: any) => {
          const cityName = item.nome;
          const ufSigla = item.microrregiao?.mesorregiao?.UF?.sigla || item["regiao-imediata"]?.["regiao-intermediaria"]?.UF?.sigla || "";
          return ufSigla ? `${cityName}, ${ufSigla}` : cityName;
        });
        setAllBrazilianCities(formatted);
      })
      .catch(() => setAllBrazilianCities(FALLBACK_CITIES));
  }, [navigate]);

  useEffect(() => {
    if (currentUser?.email) {
      localStorage.setItem(`lr_crm_leads_${currentUser.email}`, JSON.stringify(leads));
      localStorage.setItem(`lr_economy_${currentUser.email}`, JSON.stringify(economyStats));
    }
  }, [leads, economyStats, currentUser]);

  useEffect(() => {
    if (radarScanning) {
      radarIntervalRef.current = setInterval(() => {
        setRadarRotation((prev) => (prev + 4) % 360);
      }, 30);
    } else {
      if (radarIntervalRef.current) clearInterval(radarIntervalRef.current);
    }
    return () => {
      if (radarIntervalRef.current) clearInterval(radarIntervalRef.current);
    };
  }, [radarScanning]);

  const addLog = (text: string, type: 'info'|'success'|'warning'|'error' = 'info') => {
    setRadarLogs(prev => [{ time: new Date().toLocaleTimeString('pt-BR'), text, type }, ...prev].slice(0, 50));
  };

  const handleStartRadarScan = async () => {
    const remainingScans = (currentUser?.limit || 100) - (currentUser?.usage || 0);
    if (remainingScans <= 0) {
      showError("Limite de scans do seu plano atingido!");
      setIsPricingOpen(true);
      return;
    }

    if (!scanNiche.trim() || !scanCity.trim()) {
      showError("Preencha o nicho e a cidade para realizar a varredura.");
      return;
    }

    setRadarScanning(true);
    setActiveTab("logs"); // Move focus to logs during scan
    addLog(`Inicializando motor de prospecção para [${scanNiche}] em [${scanCity}]...`, 'info');

    const cacheKey = `lr_cache_${normalizeText(scanNiche)}_${normalizeText(scanCity)}`;
    const cachedDataStr = localStorage.getItem(cacheKey);

    let rawItems = [];
    
    // CACHE SYSTEM
    if (cachedDataStr) {
      try {
        const cached = JSON.parse(cachedDataStr);
        if (Date.now() - cached.timestamp < CACHE_DURATION_MS) {
          addLog(`Cache inteligente ativado. Evitando chamada redundante à API.`, 'success');
          rawItems = cached.items;
        }
      } catch (e) {}
    }

    if (rawItems.length === 0) {
      addLog(`Consultando rede em tempo real via Edge Functions...`, 'info');
      try {
        const response = await fetch("https://rjpcakkwqyifkcesxplv.supabase.co/functions/v1/apify-search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ niche: scanNiche === "Qualquer Nicho" ? "business" : scanNiche, city: scanCity, limit: leadsLimit * 3 }) // Pede mais para garantir que sobre após filtros
        });

        if (!response.ok) throw new Error("Erro interno na API do extrator.");
        const data = await response.json();
        rawItems = data.items || [];
        
        // Save Cache
        localStorage.setItem(cacheKey, JSON.stringify({ timestamp: Date.now(), items: rawItems }));
        addLog(`Extração concluída: ${rawItems.length} registros brutos encontrados.`, 'info');
      } catch (err: any) {
        setRadarScanning(false);
        addLog(`Falha na extração: ${err.message}`, 'error');
        showError(err.message);
        return;
      }
    }

    addLog(`Processando Inteligência de Pré-Qualificação...`, 'info');

    setTimeout(() => {
      const cityShort = scanCity.split(",")[0];
      const mappedLeads = mapScrapedItemsToLeads(rawItems, cityShort);

      let localDupes = 0;
      let localDiscarded = 0;
      let qualifiedLeads: LeadOpportunity[] = [];

      for (const lead of mappedLeads) {
        if (isDuplicateLead(lead, leads)) {
          localDupes++;
          continue;
        }
        if (lead.score < MINIMUM_LEAD_SCORE) {
          localDiscarded++;
          continue;
        }
        qualifiedLeads.push(lead);
        if (qualifiedLeads.length >= leadsLimit) break; // Para quando atingir o limite solicitado
      }

      setEconomyStats(prev => ({
        ...prev,
        duplicatesAvoided: prev.duplicatesAvoided + localDupes,
        lowScoreDiscarded: prev.lowScoreDiscarded + localDiscarded,
        moneySaved: prev.moneySaved + ((localDupes + localDiscarded) * 0.08)
      }));

      setLeads(prev => [...qualifiedLeads, ...prev]);

      addLog(`==========================================`, 'info');
      addLog(`🎯 Varredura Finalizada!`, 'success');
      addLog(`🗑️ ${localDiscarded} leads descartados (Score < 50%).`, 'warning');
      addLog(`♻️ ${localDupes} duplicados evitados.`, 'warning');
      addLog(`✨ ${qualifiedLeads.length} novos leads premium inseridos no CRM.`, 'success');
      
      setRadarScanning(false);
      
      // Desconta uso de API baseado nos qualificados
      setCurrentUser((prev: any) => ({
        ...prev,
        usage: Math.min(prev.limit, prev.usage + qualifiedLeads.length)
      }));

      if (qualifiedLeads.length > 0) {
        setSelectedLead(qualifiedLeads[0]);
        setActiveTab("leads");
        showSuccess(`Varredura limpa! ${qualifiedLeads.length} oportunidades premium encontradas.`);
      } else {
        showSuccess("Nenhuma oportunidade nova qualificada encontrada para esta busca.");
      }
    }, 1500);
  };

  const handleAnalyzeWithAI = async () => {
    if (!selectedLead) return;

    // AI Guardrail Rule
    if (selectedLead.score < 70 || selectedLead.flaws.length < 2) {
      showError("Este lead não atende aos requisitos mínimos de autoridade para uma análise profunda de IA (Score < 70). Custo evitado!");
      setEconomyStats(prev => ({ ...prev, aiCallsAvoided: prev.aiCallsAvoided + 1, moneySaved: prev.moneySaved + 0.15 }));
      return;
    }

    setIsAnalyzingIA(true);
    const loadingToastId = showLoading("A IA está processando o diagnóstico de ponta a ponta...");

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

      const { data, error } = await supabase.functions.invoke("ai-analysis", { body: payload });
      if (error) throw new Error(error.message);

      setLeads(prev => prev.map(lead => {
        if (lead.id === selectedLead.id) {
          const updatedHistory = [{ id: `hist-${Date.now()}`, text: "Dossiê Profundo de IA gerado com sucesso.", date: new Date().toLocaleString("pt-BR") }, ...lead.history];
          const updatedLead = { ...lead, aiAnalysis: data as AIAnalysisResult, history: updatedHistory };
          setSelectedLead(updatedLead);
          return updatedLead;
        }
        return lead;
      }));

      dismissToast(loadingToastId as string);
      showSuccess("Análise Cognitiva Completa!");
    } catch (err: any) {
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
    
    return lead.name.toLowerCase().includes(searchQuery.toLowerCase()) || lead.category.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getScoreBadge = (score: number) => {
    if (score >= 85) return "bg-emerald-500/20 text-emerald-400 border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.3)]";
    if (score >= 70) return "bg-amber-500/20 text-amber-400 border-amber-500/40";
    return "bg-red-500/20 text-red-400 border-red-500/40"; // 50-69
  };
  
  const getScoreLabel = (score: number) => {
    if (score >= 85) return "EXTREMO";
    if (score >= 70) return "FORTE";
    return "MÉDIO";
  };

  const isLeadActiveAndInList = selectedLead && filteredLeads.some(l => l.id === selectedLead.id);

  return (
    <div className="min-h-screen bg-[#030303] text-[#f4f4f5] flex font-sans antialiased overflow-hidden selection:bg-blue-600/30">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* SIDEBAR */}
      <aside className="w-64 border-r border-neutral-900 bg-[#080809]/40 backdrop-blur-md flex flex-col justify-between p-4 shrink-0 relative z-30 hidden md:flex">
        <div className="space-y-6">
          <div className="px-2 pt-2"><LeadRadarLogo size={28} glow={true} showText={true} /></div>
          <nav className="space-y-1">
            {[
              { id: "dashboard", label: "Scanner & Filtros", icon: Target },
              { id: "leads", label: "Oportunidades", icon: Compass, badge: leads.filter(l => !l.isSaved).length || undefined },
              { id: "salvos", label: "CRM Pipeline", icon: LayoutDashboard, badge: leads.filter(l => l.isSaved).length || undefined },
              { id: "logs", label: "Sistema & Logs", icon: Terminal },
              { id: "admin", label: "Métricas Operacionais", icon: TrendingUp }
            ].map((item) => {
              const Icon = item.icon;
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id as any); setSearchQuery(""); }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isSelected ? "bg-neutral-900 text-white" : "text-neutral-400 hover:text-white hover:bg-neutral-950/40"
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

        <div className="border-t border-neutral-900 pt-4 space-y-3">
          <div className="flex items-center justify-between p-2 rounded-xl bg-neutral-950/40 border border-neutral-900">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs shrink-0">
                {currentUser?.name?.charAt(0).toUpperCase() || "O"}
              </div>
              <div className="min-w-0 text-left">
                <h5 className="text-[11px] font-bold text-white truncate mb-0.5">{currentUser?.name || "Operador"}</h5>
                <span className="text-[9px] text-neutral-500 font-mono uppercase">{currentUser?.plan || "Plano Gratuito"}</span>
              </div>
            </div>
            <button onClick={() => supabase.auth.signOut().then(() => navigate("/"))} className="p-1.5 rounded-md text-neutral-500 hover:text-red-400 transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden bg-black">
        <header className="h-14 border-b border-neutral-900 px-6 flex items-center justify-between bg-[#040405]/50 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-3">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
              LeadRadar AI &bull; V3 Engine
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-3 px-3 py-1 bg-emerald-950/20 border border-emerald-900/30 rounded-full">
              <ShieldAlert className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                Economia: R$ {economyStats.moneySaved.toFixed(2).replace('.', ',')}
              </span>
            </div>

            {activeTab !== "dashboard" && activeTab !== "admin" && activeTab !== "logs" && (
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar lead..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-neutral-950 border border-neutral-900 focus:border-neutral-800 text-xs text-white rounded-lg pl-8 pr-3 py-1.5 outline-none transition-all w-48 font-medium"
                />
              </div>
            )}
          </div>
        </header>

        {activeTab === "dashboard" ? (
          /* NOVO DASHBOARD: FOCO APENAS EM BUSCA (CLEAN) */
          <div className="flex-1 p-6 flex flex-col items-center justify-center relative overflow-y-auto">
            <div className="w-full max-w-xl space-y-6 text-center">
              <div className="space-y-3 mb-8">
                <div className="inline-flex items-center justify-center p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20 mb-2">
                  <Target className="w-8 h-8 text-blue-400" />
                </div>
                <h2 className="text-3xl font-black text-white tracking-tight">
                  Prospecção de Alta Intenção
                </h2>
                <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                  Encontre empresas qualificadas (Score > 50). Duplicatas e leads fracos são filtrados automaticamente.
                </p>
              </div>

              <div className="bg-neutral-950/80 border border-neutral-900 rounded-[24px] p-6 space-y-5 text-left shadow-2xl">
                <div className="space-y-1.5 relative">
                  <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block">Nicho Alvo</label>
                  <div className="relative">
                    <Compass className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-600 w-4 h-4" />
                    <input
                      type="text"
                      value={scanNiche}
                      onChange={(e) => { setScanNiche(e.target.value); setShowNicheSuggestions(true); }}
                      placeholder="Ex: Clínicas Odontológicas"
                      className="w-full bg-black border border-neutral-900 focus:border-blue-500 rounded-xl py-3 pl-10 pr-3 text-xs text-white outline-none font-medium"
                    />
                  </div>
                  {showNicheSuggestions && (
                    <div className="absolute z-50 left-0 right-0 mt-1 bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden max-h-40 overflow-y-auto">
                      {POPULAR_NICHES.filter(n => n.toLowerCase().includes(scanNiche.toLowerCase())).map((niche, idx) => (
                        <button key={idx} onClick={() => { setScanNiche(niche); setShowNicheSuggestions(false); }} className="w-full text-left px-4 py-2 text-xs text-neutral-300 hover:bg-neutral-800 border-b border-neutral-800/50">
                          {niche}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-1.5 relative">
                  <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block">Região Geográfica</label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-600 w-4 h-4" />
                    <input
                      type="text"
                      value={scanCity}
                      onChange={(e) => { setScanCity(e.target.value); setShowSuggestions(true); }}
                      placeholder="Ex: São Paulo, SP"
                      className="w-full bg-black border border-neutral-900 focus:border-blue-500 rounded-xl py-3 pl-10 pr-3 text-xs text-white outline-none font-medium"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-3.5 bg-black/40 border border-neutral-900 rounded-xl">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Max Leads</span>
                  <div className="flex gap-1">
                    {[10, 20, 50].map((num) => (
                      <button key={num} onClick={() => setLeadsLimit(num)} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${leadsLimit === num ? "bg-blue-600 text-white" : "text-neutral-500 hover:text-white"}`}>
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleStartRadarScan}
                  disabled={radarScanning}
                  className="w-full py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all bg-white text-black hover:bg-neutral-200 active:scale-95 flex items-center justify-center gap-2"
                >
                  {radarScanning ? <><Loader2 className="w-4 h-4 animate-spin" /> Escaneando Rede...</> : <><Search className="w-4 h-4" /> Lançar Radar</>}
                </button>
              </div>
            </div>
          </div>
        ) : activeTab === "logs" ? (
          /* NOVA ABA: SISTEMA & LOGS */
          <div className="flex-1 p-6 md:p-8 overflow-y-auto">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
                <div>
                  <h2 className="text-2xl font-black text-white">Telemetria de Sistema</h2>
                  <p className="text-xs text-neutral-400">Acompanhe as varreduras e ações da inteligência artificial em tempo real.</p>
                </div>
                <button onClick={() => setRadarLogs([])} className="text-[10px] text-neutral-500 hover:text-white uppercase font-bold tracking-widest px-3 py-1.5 border border-neutral-900 rounded-lg">
                  Limpar Logs
                </button>
              </div>

              <div className="bg-[#09090b] border border-neutral-900 rounded-2xl p-5 font-mono text-xs leading-relaxed space-y-2 min-h-[400px]">
                {radarLogs.length === 0 ? (
                  <p className="text-neutral-600 italic">// Nenhum log registrado nesta sessão.</p>
                ) : (
                  radarLogs.map((log, idx) => (
                    <div key={idx} className="flex items-start gap-3 border-b border-neutral-900/30 pb-2">
                      <span className="text-neutral-600 shrink-0">[{log.time}]</span>
                      <span className={`${
                        log.type === 'error' ? 'text-red-400' :
                        log.type === 'success' ? 'text-emerald-400 font-bold' :
                        log.type === 'warning' ? 'text-amber-400' : 'text-blue-300'
                      }`}>
                        {log.text}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : activeTab === "admin" ? (
          /* ADMIN & METRICS COM ECONOMIA */
          <div className="flex-1 p-6 md:p-8 overflow-y-auto max-w-6xl mx-auto w-full space-y-8">
            <div className="border-b border-neutral-900 pb-6 space-y-2">
              <h2 className="text-3xl font-black text-white">Eficiência do Algoritmo</h2>
              <p className="text-xs text-neutral-400">Painel gerencial focado na otimização de custos e eliminação de desperdício de API.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-[#090b0e] border border-emerald-900/40 space-y-3">
                <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest block">Recursos Poupados</span>
                <span className="text-2xl font-mono font-black text-emerald-400">R$ {economyStats.moneySaved.toFixed(2).replace('.', ',')}</span>
                <p className="text-[9px] text-neutral-400 leading-tight">Valor evitado não processando leads ruins ou repetidos.</p>
              </div>

              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 space-y-3">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block">Lixo Descartado (<50)</span>
                <span className="text-2xl font-mono font-black text-white">{economyStats.lowScoreDiscarded}</span>
                <p className="text-[9px] text-neutral-400 leading-tight">Empresas ignoradas pelo filtro rigoroso de qualidade.</p>
              </div>

              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 space-y-3">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block">Duplicatas Interceptadas</span>
                <span className="text-2xl font-mono font-black text-amber-400">{economyStats.duplicatesAvoided}</span>
                <p className="text-[9px] text-neutral-400 leading-tight">Leads que já estavam no CRM e foram bloqueados no scraping.</p>
              </div>

              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 space-y-3">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block">Análises IA Evitadas</span>
                <span className="text-2xl font-mono font-black text-blue-400">{economyStats.aiCallsAvoided}</span>
                <p className="text-[9px] text-neutral-400 leading-tight">Botão de Dossiê bloqueado para leads com poucas falhas.</p>
              </div>
            </div>
          </div>
        ) : (
          /* CAIXA DE ENTRADA & CRM (Mais limpa e focada) */
          <div className="flex-1 flex overflow-hidden">
            
            {/* COLUNA 1: FEED COMPACTO */}
            <div className="w-full sm:w-[320px] md:w-[380px] border-r border-neutral-900 overflow-y-auto bg-[#030304]/30">
              <div className="p-4 border-b border-neutral-900 bg-neutral-950/40 space-y-3 sticky top-0 z-10 backdrop-blur-md">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
                    {activeTab === "salvos" ? "Pipeline CRM" : "Oportunidades Premium"}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-500">{filteredLeads.length} leads</span>
                </div>
                {activeTab === "salvos" && (
                  <div className="flex gap-1 overflow-x-auto scrollbar-none pb-1">
                    {["all", "favs", "novo", "em_contato", "fechado"].map((filt) => (
                      <button key={filt} onClick={() => setCrmFilter(filt as any)} className={`px-2.5 py-1 rounded-md text-[9px] font-bold uppercase ${crmFilter === filt ? "bg-white text-black" : "bg-neutral-900 text-neutral-400"}`}>
                        {filt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="divide-y divide-neutral-900/50">
                {filteredLeads.length === 0 ? (
                  <div className="p-12 text-center opacity-50"><Compass className="w-8 h-8 mx-auto mb-2" /><p className="text-xs">Vazio.</p></div>
                ) : (
                  filteredLeads.map(lead => {
                    const isSelected = selectedLead?.id === lead.id;
                    const badgeClass = getScoreBadge(lead.score);
                    
                    return (
                      <div
                        key={lead.id}
                        onClick={() => { setSelectedLead(lead); setDeployStep(null); setDeploying(false); }}
                        className={`p-4 hover:bg-neutral-900/50 cursor-pointer transition-all border-l-2 ${isSelected ? "border-blue-500 bg-neutral-950" : "border-transparent"}`}
                      >
                        <div className="flex justify-between items-start gap-2 mb-1.5">
                          <h4 className="text-xs font-bold text-white truncate max-w-[200px]">{lead.name}</h4>
                          <span className={`text-[9px] font-black px-1.5 py-0.5 rounded border ${badgeClass}`}>
                            {lead.score} - {getScoreLabel(lead.score)}
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-[10px] text-neutral-400">
                          <span className="truncate max-w-[150px]">{lead.category}</span>
                          <span className="text-emerald-500 font-mono">{lead.potential.split(" - ")[0]}</span>
                        </div>
                        {activeTab === "salvos" && lead.status !== "novo" && (
                          <div className="mt-2 text-[9px] font-bold uppercase text-neutral-500 bg-neutral-900 inline-block px-1.5 py-0.5 rounded">
                            {lead.status.replace("_", " ")}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* COLUNA 2: DETALHES (Visível apenas se lead selecionado) */}
            {isLeadActiveAndInList ? (
              <div className="flex-1 overflow-y-auto bg-black p-6 md:p-8 text-left animate-fade-in relative">
                {/* Cabeçalho do Lead */}
                <div className="flex justify-between items-start border-b border-neutral-900 pb-5 mb-6">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-black text-white">{selectedLead.name}</h2>
                    <p className="text-xs text-neutral-400 flex items-center gap-2">
                      <MapPin className="w-3 h-3" /> {selectedLead.location} &bull; {selectedLead.category}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {activeTab === "leads" && (
                      <button onClick={(e) => toggleSaveLead(selectedLead.id, e)} className="px-4 py-2 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 font-bold text-xs rounded-xl border border-blue-500/20 transition-all">
                        Mover para CRM
                      </button>
                    )}
                    {activeTab === "salvos" && (
                      <button onClick={(e) => toggleSaveLead(selectedLead.id, e)} className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 font-bold text-xs rounded-xl transition-all">
                        Remover
                      </button>
                    )}
                  </div>
                </div>

                {/* Grid Superior: Dados Base & Botão IA */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                  {/* Dados Técnicos Rápidos */}
                  <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 space-y-4">
                    <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest border-b border-neutral-900 pb-2 block">Raio-X Google Maps</span>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-neutral-500">Website</span>
                        {selectedLead.website ? <a href={selectedLead.website} className="text-blue-400 hover:underline">Acessar</a> : <span className="text-red-400 font-bold">Inexistente</span>}
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-neutral-500">Telefone / WhatsApp</span>
                        <span className="text-white font-mono">{selectedLead.phone}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-neutral-500">Reputação Local</span>
                        <span className="text-white flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {selectedLead.rating} ({selectedLead.reviewsCount})</span>
                      </div>
                    </div>
                  </div>

                  {/* IA Call to Action ou Resultado */}
                  {!selectedLead.aiAnalysis ? (
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-900/10 to-indigo-900/5 border border-blue-500/20 flex flex-col items-center justify-center text-center space-y-3">
                      <BrainCircuit className="w-8 h-8 text-blue-400 mb-1" />
                      <h4 className="text-sm font-bold text-white">Análise Cognitiva Profunda</h4>
                      <p className="text-[10px] text-neutral-400 max-w-xs">Gera diagnóstico exato, perda financeira estimada e a melhor abordagem de vendas.</p>
                      
                      <button
                        onClick={handleAnalyzeWithAI}
                        disabled={isAnalyzingIA || selectedLead.score < 70}
                        className="mt-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-900 disabled:text-neutral-600 disabled:border disabled:border-neutral-800 text-white font-bold text-xs rounded-xl transition-all w-full max-w-[200px]"
                      >
                        {isAnalyzingIA ? "Processando GPT-4o..." : selectedLead.score < 70 ? "Lead Não Qualificado para IA" : "✨ Gerar Dossiê IA"}
                      </button>
                    </div>
                  ) : (
                    <div className="p-5 rounded-2xl bg-[#0a0c10] border border-blue-500/40 space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest flex items-center gap-1.5"><Sparkles className="w-3 h-3" /> Dossiê IA (GPT-4o)</span>
                        <span className="text-[9px] font-bold bg-red-500/20 text-red-400 px-2 py-0.5 rounded uppercase">Urgência {selectedLead.aiAnalysis.urgencia}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 uppercase block mb-1">Perda Mensal Estimada</span>
                        <span className="text-xl font-black font-mono text-red-400">{selectedLead.aiAnalysis.perda_estimada}</span>
                      </div>
                      <p className="text-[11px] text-neutral-300 leading-relaxed line-clamp-3">{selectedLead.aiAnalysis.diagnostico}</p>
                    </div>
                  )}
                </div>

                {/* Abordagem e Script */}
                <div className="space-y-4">
                  <div className="flex justify-between items-end border-b border-neutral-900 pb-2">
                    <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Roteiro de Vendas</span>
                    <button onClick={() => handleCopyText(selectedLead.aiAnalysis?.whatsapp_copy || selectedLead.approachScript, "script")} className="text-xs text-blue-400 font-bold flex items-center gap-1 hover:text-blue-300">
                      {copiedId === "script" ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />} Copiar Roteiro
                    </button>
                  </div>
                  <div className="p-5 bg-neutral-950 border border-neutral-900 rounded-2xl text-xs text-neutral-300 leading-relaxed font-sans font-medium">
                    {selectedLead.aiAnalysis?.whatsapp_copy || selectedLead.approachScript}
                  </div>
                  
                  <div className="flex gap-3">
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(selectedLead.aiAnalysis?.whatsapp_copy || selectedLead.approachScript)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-3 bg-emerald-600/15 hover:bg-emerald-600/25 text-emerald-400 border border-emerald-500/30 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all"
                    >
                      <MessageSquare className="w-4 h-4" /> Enviar no WhatsApp
                    </a>
                  </div>
                </div>

              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-neutral-500 space-y-3 bg-black">
                <Target className="w-10 h-10 opacity-20" />
                <p className="text-xs">Selecione uma oportunidade no feed à esquerda.</p>
              </div>
            )}
          </div>
        )}
      </main>

    </div>
  );
};

export default Dashboard;