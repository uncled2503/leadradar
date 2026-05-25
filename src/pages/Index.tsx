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
  Radar, ArrowRight, ShieldCheck, Sparkles, Zap, Target, Flame, 
  BarChart4, ArrowUpRight, Check, Play, MessageSquare, Compass, Eye, AlertCircle
} from "lucide-react";
import { showSuccess } from "@/utils/toast";

const Index = () => {
  const [activeTab, setActiveTab] = useState<"demo" | "radar" | "brand">("demo");
  const [demoEmail, setDemoEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoEmail.trim()) return;
    showSuccess("Acesso prioritário solicitado! Em breve você receberá seu convite exclusivo.");
    setDemoEmail("");
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-blue-500 selection:text-white font-sans antialiased overflow-x-hidden">
      
      {/* Dynamic Background Premium Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[800px] right-10 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header Navigation */}
      <header className="border-b border-neutral-900 bg-black/60 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <LeadRadarLogo size={36} glow={true} />
            <nav className="hidden md:flex items-center gap-6">
              <a href="#oportunidades" className="text-sm text-neutral-400 hover:text-white transition-colors">Oportunidades</a>
              <a href="#como-funciona" className="text-sm text-neutral-400 hover:text-white transition-colors">Como Funciona</a>
              <a href="#estrategia" className="text-sm text-neutral-400 hover:text-white transition-colors">Estratégia de IA</a>
              <a href="#simulador" className="text-sm text-neutral-400 hover:text-white transition-colors">Ganhos</a>
              <a href="#pricing" className="text-sm text-neutral-400 hover:text-white transition-colors">Planos</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-xs text-neutral-400 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              14.280 scans acontecendo
            </span>
            <a 
              href="#dashboard" 
              className="py-2.5 px-4 bg-white hover:bg-neutral-200 text-black rounded-xl font-bold text-xs transition-colors"
            >
              Ligar Scanner Grátis
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 lg:pt-24 lg:pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          
          {/* Viral Stats Counter Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-neutral-900 border border-neutral-800 text-blue-400 mb-8 shadow-xl shadow-blue-500/5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>AI-generated conversion system</span>
            <span className="text-neutral-700">|</span>
            <span className="text-white">Detectamos a falha e criamos o site com IA</span>
          </div>

          {/* Simple, Highly Emotional and Hook-based Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
            Encontre empresas prontas <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">para virar clientes.</span>
          </h1>

          <p className="text-base sm:text-xl text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Seu próximo cliente já vem com plano de conversão. O <strong className="text-white">LeadRadar AI</strong> encontra negócios locais com falhas digitais graves e gera a estratégia ideal de fechamento em menos de 1 minuto.
          </p>

          {/* Simple CTA Form */}
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-16">
            <input
              type="email"
              required
              value={demoEmail}
              onChange={(e) => setDemoEmail(e.target.value)}
              placeholder="Seu melhor e-mail"
              className="flex-1 bg-neutral-900 border border-neutral-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl px-4 py-3.5 text-sm text-white placeholder-neutral-500 transition-all outline-none"
            />
            <button
              type="submit"
              className="py-3.5 px-6 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-xl font-bold text-sm transition-all shadow-[0_4px_25px_rgba(59,130,246,0.25)] flex items-center justify-center gap-2 whitespace-nowrap"
            >
              Experimentar Arma Secreta
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Core Trust / Feature Summary Pillars */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto pt-4 border-t border-neutral-900">
            <div className="p-3">
              <span className="block text-2xl font-extrabold text-white">94%</span>
              <span className="text-xs text-neutral-500 mt-1 block">Opportunity Score™</span>
            </div>
            <div className="p-3">
              <span className="block text-2xl font-extrabold text-white">3.4x</span>
              <span className="text-xs text-neutral-500 mt-1 block">Mais Conversão</span>
            </div>
            <div className="p-3">
              <span className="block text-2xl font-extrabold text-white">1 Click</span>
              <span className="text-xs text-neutral-500 mt-1 block">Abordagem Gerada</span>
            </div>
            <div className="p-3">
              <span className="block text-2xl font-extrabold text-white">100%</span>
              <span className="text-xs text-neutral-500 mt-1 block">Automático</span>
            </div>
          </div>

        </div>
      </section>

      {/* Real-time Opportunity Cards Section (Highly Requested) */}
      <section id="oportunidades" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-neutral-900">
        <div className="max-w-5xl mx-auto">
          <TodayOpportunities />
        </div>
      </section>

      {/* NEW: AI Strategy Section Showcase (High value premium conversion) */}
      <section id="estrategia" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-neutral-900">
        <div className="max-w-5xl mx-auto">
          <AiStrategyGenerator />
        </div>
      </section>

      {/* Interactive Tabs Center (The Live Dashboard/Radar Showroom) */}
      <section id="dashboard" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold tracking-tight text-white mb-2">
            Veja o Radar em ação
          </h2>
          <p className="text-sm text-neutral-400 max-w-lg mx-auto">
            Toque nos módulos abaixo para simular a varredura e detecção de negócios prontos para fechar.
          </p>
        </div>

        {/* Tab Switcher Buttons */}
        <div className="flex justify-center mb-8">
          <div className="bg-neutral-900/80 p-1.5 rounded-2xl border border-neutral-800/80 flex gap-1">
            <button
              onClick={() => setActiveTab("demo")}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "demo"
                  ? "bg-white text-black shadow-md"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Compass className="w-4 h-4" />
              Painel de Sinais
            </button>
            <button
              onClick={() => setActiveTab("radar")}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "radar"
                  ? "bg-white text-black shadow-md"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Radar className="w-4 h-4" />
              Rastreamento Ativo (Mapa)
            </button>
            <button
              onClick={() => setActiveTab("brand")}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "brand"
                  ? "bg-white text-black shadow-md"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Eye className="w-4 h-4" />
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

      {/* Simple, Non-technical How it Works section */}
      <section id="como-funciona" className="bg-neutral-950 border-y border-neutral-900 py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest block mb-2">
              Sem Complicação
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
              Como nossa arma secreta de vendas encontra clientes
            </h2>
            <p className="text-sm sm:text-base text-neutral-400">
              Não perca tempo aprendendo softwares difíceis. Nós fazemos o trabalho duro e entregamos o roteiro pronto.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <div className="bg-neutral-900/40 border border-neutral-800 rounded-2xl p-6 hover:border-blue-500/20 transition-all duration-300">
              <div className="p-3 bg-red-950/40 text-red-400 rounded-xl w-fit mb-4 border border-red-900/20">
                <AlertCircle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Detectamos falhas reais</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Nossa IA vasculha a internet em busca de negócios com sites lentos, sem WhatsApp direto, invisíveis nas buscas locais ou com redes sociais abandonadas.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="bg-neutral-900/40 border border-neutral-800 rounded-2xl p-6 hover:border-blue-500/20 transition-all duration-300">
              <div className="p-3 bg-blue-950/40 text-blue-400 rounded-xl w-fit mb-4 border border-blue-900/20">
                <Flame className="w-5 h-5 animate-pulse" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Filtramos por alta conversão</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Priorizamos apenas comércios com alto potencial financeiro, mas que estão visivelmente perdendo dinheiro no digital. Eles têm pressa de fechar com você.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="bg-neutral-900/40 border border-neutral-800 rounded-2xl p-6 hover:border-blue-500/20 transition-all duration-300">
              <div className="p-3 bg-emerald-950/40 text-emerald-400 rounded-xl w-fit mb-4 border border-emerald-900/20">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Abordagem pronta em 1 clique</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Nossa ferramenta cria uma cópia persuasiva mostrando a falha exata de forma amigável. É só copiar, enviar pelo WhatsApp ou Instagram e marcar a reunião.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section id="simulador" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <RoiCalculator />
        </div>
      </section>

      {/* Premium Pricing Section */}
      <PricingSection />

      {/* Footer */}
      <footer className="bg-neutral-950 border-t border-neutral-900 py-12 text-neutral-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <LeadRadarLogo size={30} glow={false} />
            <span>&copy; {new Date().getFullYear()} LeadRadar Inc. Inteligência de Vendas B2B Simples e Direta.</span>
          </div>
          <div className="flex gap-6">
            <a href="#oportunidades" className="hover:text-neutral-300 transition-colors">Termos de Uso</a>
            <a href="#dashboard" className="hover:text-neutral-300 transition-colors">Privacidade</a>
            <a href="#simulador" className="hover:text-neutral-300 transition-colors">Contato</a>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Index;