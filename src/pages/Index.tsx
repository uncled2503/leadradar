"use client";

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LeadRadarLogo from "@/components/LeadRadarLogo";
import InteractiveRadar from "@/components/InteractiveRadar";
import RoiCalculator from "@/components/RoiCalculator";
import BrandKit from "@/components/BrandKit";
import DashboardDemo from "@/components/DashboardDemo";
import TodayOpportunities from "@/components/TodayOpportunities";
import AiStrategyGenerator from "@/components/AiStrategyGenerator";
import PricingSection from "@/components/PricingSection";
import { supabase } from "@/integrations/supabase/client";
import { 
  Radar, ArrowRight, Sparkles, Compass, Eye, AlertCircle, Flame, MessageSquare, X, Mail, ShieldCheck, FileText, Send, ChevronDown, Menu, User, LogOut, LayoutDashboard
} from "lucide-react";
import { showSuccess, showError } from "@/utils/toast";

const Index = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"demo" | "radar" | "brand">("demo");
  const [demoEmail, setDemoEmail] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  // Footer Modals State
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Contact Form State
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  // Check Supabase Auth State on Mount
  useEffect(() => {
    // Obter sessão atual
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setCurrentUser({
          name: session.user.user_metadata?.first_name || session.user.email?.split("@")[0] || "Usuário",
          email: session.user.email
        });
        // Se já está logado, redireciona amigavelmente para o Dashboard secreto
        navigate("/dashboard");
      }
    });

    // Ouvir mudanças de estado (Login, Logout, etc)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        setCurrentUser({
          name: session.user.user_metadata?.first_name || session.user.email?.split("@")[0] || "Usuário",
          email: session.user.email
        });
        navigate("/dashboard");
      } else {
        setCurrentUser(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [navigate]);

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      showSuccess("Você saiu da sua conta.");
    } catch (err: any) {
      showError(err.message || "Erro ao efetuar logout.");
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoEmail.trim()) return;
    showSuccess("Acesso prioritário solicitado com sucesso!");
    setDemoEmail("");
    navigate("/auth", { state: { tab: "register" } });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showSuccess("Mensagem enviada com sucesso! Responderemos em até 24 horas.");
    setContactName("");
    setContactEmail("");
    setContactMessage("");
    setIsContactOpen(false);
  };

  const faqData = [
    {
      q: "Como o LeadRadar AI detecta as empresas?",
      a: "Utilizamos web crawlers avançados que mapeiam registros de mapas geolocalizados, mídias sociais e APIs de SEO para diagnosticar automaticamente gargalos de carregamento, falta de canais de contato ou pixéis de conversão inativos."
    },
    {
      q: "Eu preciso saber programar para usar os prompts de IA?",
      a: "Não! Os prompts gerados são 100% calibrados para ferramentas visuais no-code de nova geração (como v0.dev ou Bolt.new) ou ChatGPT. Basta copiar, colar e a interface do site é gerada instantaneamente para você apresentar ao cliente."
    },
    {
      q: "Quanto eu consigo cobrar por cada site corrigido?",
      a: "Nossos usuários cobram em média entre R$ 2.500 e R$ 6.000 por cada site institucional responsivo de alta performance, dependendo do nicho de atuação e do faturamento offline da marca."
    }
  ];

  return (
    <div className="min-h-screen bg-[#030303] text-white selection:bg-blue-500 selection:text-white font-sans antialiased overflow-x-hidden relative">
      
      {/* ================= BACKGROUND SYSTEM ================= */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none z-0" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[500px] md:h-[600px] bg-gradient-to-b from-blue-600/10 via-indigo-500/5 to-transparent rounded-full blur-[120px] md:blur-[160px] pointer-events-none z-0" />
      <div className="absolute top-[1000px] md:top-[1200px] left-[5%] md:left-[10%] w-[350px] md:w-[500px] h-[350px] md:h-[500px] bg-blue-500/5 rounded-full blur-[100px] md:blur-[140px] pointer-events-none z-0 animate-pulse duration-[8000ms]" />
      <div className="absolute top-[2000px] md:top-[2200px] right-[2%] md:right-[5%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-indigo-500/5 rounded-full blur-[110px] md:blur-[150px] pointer-events-none z-0 animate-pulse duration-[10000ms]" />

      {/* Header Navigation */}
      <header className="border-b border-neutral-900/60 bg-black/65 backdrop-blur-xl sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <LeadRadarLogo size={32} glow={true} />
            <nav className="hidden md:flex items-center gap-6">
              <a href="#oportunidades" className="text-xs text-neutral-400 hover:text-white transition-colors">Oportunidades</a>
              <a href="#como-funciona" className="text-xs text-neutral-400 hover:text-white transition-colors">Como Funciona</a>
              <a href="#estrategia" className="text-xs text-neutral-400 hover:text-white transition-colors font-semibold text-blue-400">Estratégia de IA</a>
              <a href="#simulador" className="text-xs text-neutral-400 hover:text-white transition-colors">Perda Estimada</a>
              <a href="#pricing" className="text-xs text-neutral-400 hover:text-white transition-colors">Planos</a>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate("/dashboard")}
                  className="flex items-center gap-1.5 bg-blue-600/15 border border-blue-500/35 hover:bg-blue-600/25 px-3.5 py-1.5 rounded-xl text-xs text-blue-400 font-extrabold transition-all"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Painel Secreto</span>
                </button>
                <button 
                  onClick={handleLogout}
                  className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 text-red-400 hover:text-red-300 transition-colors"
                  title="Sair"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => navigate("/auth", { state: { tab: "login" } })}
                  className="py-2.5 px-4 bg-white hover:bg-neutral-200 text-black rounded-xl font-bold text-xs transition-transform active:scale-95"
                >
                  Entrar / Cadastrar
                </button>
              </div>
            )}
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-neutral-900/80 border border-neutral-800 text-neutral-400 hover:text-white transition-all active:scale-90"
              aria-label="Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Premium Mobile Dropdown Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-neutral-900 bg-neutral-950/95 backdrop-blur-2xl py-4 px-4 space-y-3 animate-fade-in">
            <a 
              href="#oportunidades" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-4 rounded-xl text-sm font-medium text-neutral-300 hover:bg-neutral-900 hover:text-white transition-all"
            >
              Oportunidades
            </a>
            <a 
              href="#como-funciona" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-4 rounded-xl text-sm font-medium text-neutral-300 hover:bg-neutral-900 hover:text-white transition-all"
            >
              Como Funciona
            </a>
            <a 
              href="#estrategia" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-4 rounded-xl text-sm font-semibold text-blue-400 hover:bg-blue-950/25 transition-all"
            >
              Estratégia de IA
            </a>
            <a 
              href="#simulador" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-4 rounded-xl text-sm font-medium text-neutral-300 hover:bg-neutral-900 hover:text-white transition-all"
            >
              Perda Estimada
            </a>
            <a 
              href="#pricing" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-4 rounded-xl text-sm font-medium text-neutral-300 hover:bg-neutral-900 hover:text-white transition-all"
            >
              Planos
            </a>
            <div className="pt-2">
              {currentUser ? (
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      navigate("/dashboard");
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-center py-3 bg-blue-600 text-white font-bold text-xs rounded-xl"
                  >
                    Ir para o Painel Secreto
                  </button>
                  <button 
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-center py-3 bg-red-950/30 text-red-400 font-bold text-xs rounded-xl border border-red-900/30"
                  >
                    Sair da Conta
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => {
                    navigate("/auth");
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-center py-3 bg-white text-black font-black text-xs rounded-xl transition-all active:scale-95 shadow-md"
                >
                  Entrar / Cadastrar
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 xs:pt-20 xs:pb-24 lg:pt-36 lg:pb-40 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] xs:text-[11px] font-bold bg-neutral-950/90 border border-neutral-900/80 text-blue-400 shadow-xl backdrop-blur-md max-w-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="truncate">Sistema Inteligente de Prospecção Comercial Local</span>
          </div>

          <h1 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] text-white">
            Escale prospecção com <br className="hidden xs:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-400">inteligência artificial.</span>
          </h1>

          <p className="text-xs xs:text-sm sm:text-base lg:text-lg text-neutral-400 max-w-xl mx-auto leading-relaxed px-2">
            Encontre empresas prontas para fechar, gere estratégias automaticamente e descubra oportunidades antes da concorrência.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-4 px-2 relative">
            <input
              type="email"
              required
              value={demoEmail}
              onChange={(e) => setDemoEmail(e.target.value)}
              placeholder="Seu e-mail profissional"
              className="flex-1 bg-neutral-950/90 border border-neutral-900/80 focus:border-blue-500 rounded-xl px-4 py-3.5 text-xs text-white placeholder-neutral-600 transition-all outline-none backdrop-blur-md"
            />
            <button
              type="submit"
              className="py-3.5 px-6 bg-white hover:bg-neutral-200 text-black rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-lg shadow-white/5 active:scale-95 duration-200"
            >
              Acessar Scanner
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      </section>

      {/* Spacing System & Heart Section: Today Opportunities */}
      <section id="oportunidades" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-t border-neutral-900/40 relative z-10">
        <TodayOpportunities />
      </section>

      {/* NEW/CORE: Heart of the Product - AI Strategy Section Showcase */}
      <section id="estrategia" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-t border-neutral-900/40 relative z-10">
        <AiStrategyGenerator />
      </section>

      {/* Interactive Tabs Center (The Live Dashboard/Radar Showroom) */}
      <section id="dashboard" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative z-10">
        <div className="text-center mb-10 space-y-2">
          <h2 className="text-xl xs:text-2xl sm:text-3xl font-extrabold tracking-tight text-white px-2">
            Varredura e Detecção Dinâmica
          </h2>
          <p className="text-[11px] xs:text-xs text-neutral-400 max-w-md mx-auto px-4">
            Simule o funcionamento da nossa tecnologia de monitoramento geolocalizado em tempo real.
          </p>
        </div>

        {/* Tab Switcher Buttons */}
        <div className="flex justify-center mb-8 px-4 overflow-x-auto scrollbar-none">
          <div className="bg-neutral-950/80 p-1 rounded-2xl border border-neutral-900 flex gap-1 backdrop-blur-md flex-nowrap shrink-0">
            <button
              onClick={() => setActiveTab("demo")}
              className={`px-3.5 py-2 rounded-xl text-[11px] xs:text-xs font-bold transition-all whitespace-nowrap active:scale-95 ${
                activeTab === "demo"
                  ? "bg-white text-black shadow-md font-extrabold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Painel de Sinais
            </button>
            <button
              onClick={() => setActiveTab("radar")}
              className={`px-3.5 py-2 rounded-xl text-[11px] xs:text-xs font-bold transition-all whitespace-nowrap active:scale-95 ${
                activeTab === "radar"
                  ? "bg-white text-black shadow-md font-extrabold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Radar de Varredura
            </button>
            <button
              onClick={() => setActiveTab("brand")}
              className={`px-3.5 py-2 rounded-xl text-[11px] xs:text-xs font-bold transition-all whitespace-nowrap active:scale-95 ${
                activeTab === "brand"
                  ? "bg-white text-black shadow-md font-extrabold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Identidade Visual
            </button>
          </div>
        </div>

        {/* Dynamic Display */}
        <div className="max-w-5xl mx-auto px-1">
          {activeTab === "demo" && <DashboardDemo />}
          {activeTab === "radar" && <InteractiveRadar />}
          {activeTab === "brand" && <BrandKit />}
        </div>
      </section>

      {/* Simple How it Works section */}
      <section id="como-funciona" className="bg-neutral-950/20 border-y border-neutral-900/60 py-20 md:py-24 relative z-10 backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest block">
              Sem Configurações Complexas
            </span>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Estratégia prática e altamente conversiva
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-2xl mx-auto px-2">
              Descubra oportunidades, gere roteiros altamente emocionais focados nas falhas do cliente e envie propostas em minutos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Pillar 1 */}
            <div className="space-y-3 p-5 rounded-2xl bg-neutral-950/30 border border-neutral-900/40">
              <span className="text-[10px] font-mono text-neutral-500">01 / DETECÇÃO</span>
              <h3 className="text-base font-bold text-white">Falhas de Conversão Locais</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Nossa varredura encontra marcas consolidadas no mundo físico mas que perdem até 40% de sua receita digital por sites lentos ou falta de links diretos de compra.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="space-y-3 p-5 rounded-2xl bg-neutral-950/30 border border-neutral-900/40">
              <span className="text-[10px] font-mono text-neutral-500">02 / CALIBRAGEM</span>
              <h3 className="text-base font-bold text-white">Score de Alta Intenção</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Filtramos apenas comércios que já possuem bom faturamento local, garantindo que o investimento do seu serviço de site não seja um problema para eles.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="space-y-3 p-5 rounded-2xl bg-neutral-950/30 border border-neutral-900/40">
              <span className="text-[10px] font-mono text-neutral-500">03 / FECHAMENTO</span>
              <h3 className="text-base font-bold text-white">Argumento Baseado na Dor</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Nossa IA cria o script de vendas apontando a falha específica de forma profissional e sem rodeios. É só copiar, colar no WhatsApp e marcar a chamada de fechamento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Simulator Section */}
      <section id="simulador" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 relative z-10">
        <RoiCalculator />
      </section>

      {/* Premium Pricing Section */}
      <div className="relative z-10">
        <PricingSection />
      </div>

      {/* Modern & High Contrast FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 relative z-10 border-t border-neutral-900/60">
        <div className="text-center mb-12 space-y-3">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest block">Dúvidas Frequentes</span>
          <h2 className="text-2xl xs:text-3xl font-extrabold text-white tracking-tight">Perguntas Respondidas</h2>
        </div>
        <div className="space-y-4">
          {faqData.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-neutral-950 border border-neutral-900 rounded-2xl overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-5 flex items-center justify-between text-left text-xs xs:text-sm font-bold text-white hover:text-blue-400 transition-colors focus:outline-none"
              >
                <span>{item.q}</span>
                <ChevronDown className={`w-4 h-4 text-neutral-500 transition-transform duration-300 ${openFaq === idx ? "rotate-180 text-blue-400" : ""}`} />
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out ${
                  openFaq === idx ? "max-h-40 border-t border-neutral-900/40 p-5 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
                }`}
              >
                <p className="text-xs text-neutral-400 leading-relaxed">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/80 border-t border-neutral-900 py-12 text-neutral-500 text-xs relative z-10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <LeadRadarLogo size={28} glow={false} className="justify-center" />
            <span>&copy; {new Date().getFullYear()} LeadRadar AI. Inteligência comercial inteligente de alta performance.</span>
          </div>
          <div className="flex gap-6 justify-center">
            <button 
              onClick={() => setIsTermsOpen(true)} 
              className="hover:text-neutral-300 transition-colors focus:outline-none"
            >
              Termos
            </button>
            <button 
              onClick={() => setIsPrivacyOpen(true)} 
              className="hover:text-neutral-300 transition-colors focus:outline-none"
            >
              Privacidade
            </button>
            <button 
              onClick={() => setIsContactOpen(true)} 
              className="hover:text-neutral-300 transition-colors focus:outline-none"
            >
              Contato
            </button>
          </div>
        </div>
      </footer>

      {/* ==================== INTERACTIVE FOOTER MODALS ==================== */}

      {/* 1. TERMS OF SERVICE MODAL */}
      {isTermsOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
            onClick={() => setIsTermsOpen(false)}
          />
          <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 md:p-8 max-w-lg w-full relative z-10 shadow-2xl overflow-y-auto max-h-[85vh] animate-fade-in">
            <div className="flex justify-between items-start border-b border-neutral-900 pb-4 mb-6">
              <div className="flex items-center gap-2 text-blue-400">
                <FileText className="w-5 h-5" />
                <h4 className="text-lg font-bold text-white">Termos de Uso</h4>
              </div>
              <button 
                onClick={() => setIsTermsOpen(false)}
                className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-850 text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4 text-xs text-neutral-400 leading-relaxed">
              <p>
                Bem-vindo ao <strong>LeadRadar AI</strong>. Ao acessar nossa plataforma ou utilizar nossos simuladores de varredura, você concorda em cumprir e estar vulcanizado aos seguintes termos de uso.
              </p>
              <div className="space-y-2">
                <h5 className="font-bold text-white">1. Propósito do Serviço</h5>
                <p>
                  O LeadRadar AI atua como um agregador de inteligência pública e simulação de prospecção comercial B2B. Nossas análises de presença de mercado e scores de conversão são baseados em algoritmos e dados disponíveis publicamente na web.
                </p>
              </div>
              <div className="space-y-2">
                <h5 className="font-bold text-white">2. Uso Permitido</h5>
                <p>
                  Os scripts de vendas, prompts gerados pela nossa inteligência artificial e relatórios de auditoria destinam-se exclusivamente para auxílio no processo comercial do usuário contratante, sendo proibida sua revenda direta como sistema proprietário concorrente.
                </p>
              </div>
              <div className="space-y-2">
                <h5 className="font-bold text-white">3. Limitação de Responsabilidade</h5>
                <p>
                  Não garantimos o fechamento de contratos ou taxas de conversão fixas. O sucesso das abordagens comerciais depende integralmente da execução do operador de vendas e das condições individuais de cada negócio prospectado.
                </p>
              </div>
              <p className="pt-4 border-t border-neutral-900 text-[11px] text-neutral-500">
                Última atualização: Maio de 2026. LeadRadar AI Tech System.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 2. PRIVACY POLICY MODAL */}
      {isPrivacyOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
            onClick={() => setIsPrivacyOpen(false)}
          />
          <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 md:p-8 max-w-lg w-full relative z-10 shadow-2xl overflow-y-auto max-h-[85vh] animate-fade-in">
            <div className="flex justify-between items-start border-b border-neutral-900 pb-4 mb-6">
              <div className="flex items-center gap-2 text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
                <h4 className="text-lg font-bold text-white">Política de Privacidade</h4>
              </div>
              <button 
                onClick={() => setIsPrivacyOpen(false)}
                className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-850 text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4 text-xs text-neutral-400 leading-relaxed">
              <p>
                Sua privacidade é nossa prioridade absoluta. Esta declaração descreve como coletamos, protegemos e utilizamos dados no ecossistema <strong>LeadRadar AI</strong>.
              </p>
              <div className="space-y-2">
                <h5 className="font-bold text-white">1. Coleta de Informações Públicas</h5>
                <p>
                  Nosso sistema realiza a indexação exclusivamente de dados públicos de empresas locais (disponíveis em mapas, redes sociais abertas e registros comerciais de domínio público). Não realizamos coleta de dados pessoais sensíveis ou privados de indivíduos sem consentimento prévio.
                </p>
              </div>
              <div className="space-y-2">
                <h5 className="font-bold text-white">2. Security de Contas e Acesso</h5>
                <p>
                  As informações de cadastro (como e-mail e dados de acesso) são protegidas sob criptografia de ponta a ponta e nunca são compartilhadas com terceiros para fins de marketing ou publicidade externa.
                </p>
              </div>
              <div className="space-y-2">
                <h5 className="font-bold text-white">3. Cookies e Rastreamento</h5>
                <p>
                  Utilizamos identificadores temporários e cookies para preservar o estado do painel de simulação interativa, histórico de oportunidades copiadas e melhoria da velocidade de carregamento da plataforma.
                </p>
              </div>
              <p className="pt-4 border-t border-neutral-900 text-[11px] text-neutral-500">
                Seus dados estão protegidos em conformidade com as principais diretrizes de privacidade de dados locais.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 3. CONTACT FORM MODAL */}
      {isContactOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
            onClick={() => setIsContactOpen(false)}
          />
          <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 md:p-8 max-w-md w-full relative z-10 shadow-2xl animate-fade-in">
            <div className="flex justify-between items-start border-b border-neutral-900 pb-4 mb-6">
              <div className="flex items-center gap-2 text-blue-400">
                <Mail className="w-5 h-5" />
                <h4 className="text-lg font-bold text-white">Fale Conosco</h4>
              </div>
              <button 
                onClick={() => setIsContactOpen(false)}
                className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-850 text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Nome Completo</label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-blue-500 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-600 transition-all outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">E-mail Corporativo</label>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="voce@empresa.com"
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-blue-500 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-600 transition-all outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Mensagem</label>
                <textarea
                  required
                  rows={4}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Como nossa inteligência comercial pode ajudar a sua equipe?"
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-blue-500 rounded-xl p-3 text-xs text-white placeholder-neutral-600 transition-all outline-none resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full mt-2 py-3 bg-white hover:bg-neutral-200 text-black rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Send className="w-3.5 h-3.5" />
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Index;