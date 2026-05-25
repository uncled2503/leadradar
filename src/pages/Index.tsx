"use client";

import React, { useState } from "react";
import LeadRadarLogo from "@/components/LeadRadarLogo";
import InteractiveRadar from "@/components/InteractiveRadar";
import RoiCalculator from "@/components/RoiCalculator";
import BrandKit from "@/components/BrandKit";
import DashboardDemo from "@/components/DashboardDemo";
import TodayOpportunities from "@/components/TodayOpportunities";
import AiStrategyGenerator from "@/components/AiStrategyGenerator";
import PricingSection from "@/components/PricingSection";
import { 
  ArrowRight, X, Mail, ShieldCheck, FileText, Send, ChevronDown
} from "lucide-react";
import { showSuccess } from "@/utils/toast";

const Index = () => {
  const [activeTab, setActiveTab] = useState<"demo" | "radar" | "brand">("demo");
  const [demoEmail, setDemoEmail] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Footer Modals State
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Contact Form State
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoEmail.trim()) return;
    showSuccess("Acesso prioritário solicitado com sucesso!");
    setDemoEmail("");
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
      a: "Utilizamos rastreadores avançados que analisam de forma automatizada redes sociais e mapas locais buscando falhas visíveis de conversão no site ou ausência completa de presença online."
    },
    {
      q: "Eu preciso saber programar para usar?",
      a: "Não. Fornecemos prompts e roteiros prontos que você pode colar diretamente em inteligências artificiais visuais para criar propostas completas."
    },
    {
      q: "Quanto eu consigo cobrar pelos serviços?",
      a: "Nossos usuários cobram em média entre R$ 2.000 e R$ 5.000 para criar e otimizar a presença digital de comércios locais em suas regiões."
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-blue-600 selection:text-white font-sans antialiased overflow-x-hidden relative">
      
      {/* Background System: Extremely Subdued and Clean */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0f17_1px,transparent_1px),linear-gradient(to_bottom,#0c0f17_1px,transparent_1px)] bg-[size:5rem_5rem] opacity-25 pointer-events-none z-0" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Header Navigation */}
      <header className="border-b border-neutral-900/60 bg-neutral-950/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <LeadRadarLogo size={30} glow={false} />
            <nav className="hidden md:flex items-center gap-8">
              <a href="#oportunidades" className="text-xs text-neutral-400 hover:text-white transition-colors">Oportunidades</a>
              <a href="#estrategia" className="text-xs text-neutral-400 hover:text-white transition-colors">Estratégia de IA</a>
              <a href="#simulador" className="text-xs text-neutral-400 hover:text-white transition-colors">Perda Estimada</a>
              <a href="#pricing" className="text-xs text-neutral-400 hover:text-white transition-colors">Planos</a>
            </nav>
          </div>
          <div>
            <a 
              href="#dashboard" 
              className="py-2.5 px-5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xs transition-colors shadow-lg shadow-blue-600/10"
            >
              Iniciar Scanner
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section - Clean, High Contrast & Focused */}
      <section className="relative pt-28 pb-24 max-w-5xl mx-auto px-6 z-10 text-center">
        <div className="space-y-6 max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] text-white">
            Prospecção inteligente para agências de sites
          </h1>

          <p className="text-sm sm:text-base text-neutral-400 max-w-xl mx-auto leading-relaxed font-normal">
            Encontre empresas locais que não possuem site, gere diagnósticos automáticos por Inteligência Artificial e feche mais contratos com argumentos irrecusáveis.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-4">
            <input
              type="email"
              required
              value={demoEmail}
              onChange={(e) => setDemoEmail(e.target.value)}
              placeholder="Digite seu melhor e-mail"
              className="flex-1 bg-neutral-900/40 border border-neutral-800/80 focus:border-blue-500 rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-500 transition-all outline-none"
            />
            <button
              type="submit"
              className="py-3 px-6 bg-white hover:bg-neutral-200 text-black rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2"
            >
              Acessar Painel
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </section>

      {/* Opportunities Section with Clean Design */}
      <section id="oportunidades" className="max-w-6xl mx-auto px-6 py-24 border-t border-neutral-900/60 relative z-10">
        <TodayOpportunities />
      </section>

      {/* AI Strategy Generator Section */}
      <section id="estrategia" className="max-w-6xl mx-auto px-6 py-24 border-t border-neutral-900/60 relative z-10">
        <AiStrategyGenerator />
      </section>

      {/* Interactive Tabs Center (The Live Dashboard/Radar Showroom) */}
      <section id="dashboard" className="max-w-6xl mx-auto px-6 py-24 border-t border-neutral-900/60 relative z-10">
        <div className="text-center mb-12 space-y-2">
          <h2 className="text-2xl font-extrabold text-white">
            Varredura Geolocalizada
          </h2>
          <p className="text-xs text-neutral-400 max-w-md mx-auto">
            Explore as ferramentas interativas de detecção e análise comercial.
          </p>
        </div>

        {/* Tab Switcher Buttons */}
        <div className="flex justify-center mb-10">
          <div className="bg-neutral-900/30 p-1 rounded-xl border border-neutral-800/60 flex gap-1">
            <button
              onClick={() => setActiveTab("demo")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === "demo"
                  ? "bg-[#111] text-white border border-neutral-800"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Painel de Sinais
            </button>
            <button
              onClick={() => setActiveTab("radar")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === "radar"
                  ? "bg-[#111] text-white border border-neutral-800"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Radar de Varredura
            </button>
            <button
              onClick={() => setActiveTab("brand")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === "brand"
                  ? "bg-[#111] text-white border border-neutral-800"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Identidade Visual
            </button>
          </div>
        </div>

        {/* Dynamic Display */}
        <div className="max-w-5xl mx-auto">
          {activeTab === "demo" && <DashboardDemo />}
          {activeTab === "radar" && <InteractiveRadar />}
          {activeTab === "brand" && <BrandKit />}
        </div>
      </section>

      {/* Simulator Section */}
      <section id="simulador" className="max-w-5xl mx-auto px-6 py-24 border-t border-neutral-900/60 relative z-10">
        <RoiCalculator />
      </section>

      {/* Premium Pricing Section */}
      <div className="relative z-10">
        <PricingSection />
      </div>

      {/* Modern & High Contrast FAQ Section */}
      <section className="max-w-3xl mx-auto px-6 py-24 relative z-10 border-t border-neutral-900/60">
        <div className="text-center mb-12 space-y-2">
          <h2 className="text-2xl font-bold text-white tracking-tight">Perguntas Frequentes</h2>
          <p className="text-xs text-neutral-400">Tudo o que você precisa saber sobre o funcionamento da plataforma.</p>
        </div>
        <div className="space-y-3">
          {faqData.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-neutral-950/40 border border-neutral-900 rounded-xl overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-4 flex items-center justify-between text-left text-xs font-bold text-white hover:text-blue-450 transition-colors focus:outline-none"
              >
                <span>{item.q}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-neutral-500 transition-transform duration-300 ${openFaq === idx ? "rotate-180 text-blue-400" : ""}`} />
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out ${
                  openFaq === idx ? "max-h-40 border-t border-neutral-900/40 p-4 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
                }`}
              >
                <p className="text-xs text-neutral-400 leading-relaxed">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 border-t border-neutral-900/80 py-12 text-neutral-500 text-[11px] relative z-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <LeadRadarLogo size={24} showText={false} glow={false} />
            <span>&copy; {new Date().getFullYear()} LeadRadar AI. Todos os direitos reservados.</span>
          </div>
          <div className="flex gap-6">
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
          <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 max-w-lg w-full relative z-10 shadow-2xl overflow-y-auto max-h-[80vh] animate-fade-in text-left">
            <div className="flex justify-between items-start border-b border-neutral-900 pb-3 mb-4">
              <div className="flex items-center gap-2 text-blue-400">
                <FileText className="w-4 h-4" />
                <h4 className="text-sm font-bold text-white">Termos de Uso</h4>
              </div>
              <button 
                onClick={() => setIsTermsOpen(false)}
                className="p-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs text-neutral-400 leading-relaxed">
              <p>
                Bem-vindo ao <strong>LeadRadar AI</strong>. Ao acessar nossa plataforma, você concorda em cumprir e estar vinculado aos seguintes termos de uso.
              </p>
              <div className="space-y-1">
                <h5 className="font-bold text-white text-xs">1. Propósito do Serviço</h5>
                <p>
                  O LeadRadar AI atua como um agregador de inteligência pública e simulação de prospecção comercial B2B. Nossas análises de presença de mercado são baseadas em algoritmos e dados disponíveis publicamente na web.
                </p>
              </div>
              <p className="pt-3 border-t border-neutral-900 text-[10px] text-neutral-500">
                Última atualização: Maio de 2026.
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
          <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 max-w-lg w-full relative z-10 shadow-2xl overflow-y-auto max-h-[80vh] animate-fade-in text-left">
            <div className="flex justify-between items-start border-b border-neutral-900 pb-3 mb-4">
              <div className="flex items-center gap-2 text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <h4 className="text-sm font-bold text-white">Política de Privacidade</h4>
              </div>
              <button 
                onClick={() => setIsPrivacyOpen(false)}
                className="p-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs text-neutral-400 leading-relaxed">
              <p>
                Sua privacidade é nossa prioridade absoluta. Esta declaração descreve como coletamos e utilizamos dados no ecossistema <strong>LeadRadar AI</strong>.
              </p>
              <div className="space-y-1">
                <h5 className="font-bold text-white text-xs">1. Coleta de Informações Públicas</h5>
                <p>
                  Nosso sistema realiza a indexação exclusivamente de dados públicos de empresas locais. Não realizamos coleta de dados pessoais sensíveis ou privados de indivíduos sem consentimento prévio.
                </p>
              </div>
              <p className="pt-3 border-t border-neutral-900 text-[10px] text-neutral-500">
                Seus dados estão protegidos em conformidade com as diretrizes de privacidade de dados.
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
          <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 max-w-md w-full relative z-10 shadow-2xl animate-fade-in text-left">
            <div className="flex justify-between items-start border-b border-neutral-900 pb-3 mb-4">
              <div className="flex items-center gap-2 text-blue-400">
                <Mail className="w-4 h-4" />
                <h4 className="text-sm font-bold text-white">Fale Conosco</h4>
              </div>
              <button 
                onClick={() => setIsContactOpen(false)}
                className="p-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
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
                  placeholder="Como podemos ajudar sua equipe?"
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