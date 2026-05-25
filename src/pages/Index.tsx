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
  Radar, ArrowRight, Sparkles, Compass, Eye, AlertCircle, Flame, MessageSquare
} from "lucide-react";
import { showSuccess } from "@/utils/toast";

const Index = () => {
  const [activeTab, setActiveTab] = useState<"demo" | "radar" | "brand">("demo");
  const [demoEmail, setDemoEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoEmail.trim()) return;
    showSuccess("Acesso prioritário solicitado!");
    setDemoEmail("");
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-blue-500 selection:text-white font-sans antialiased overflow-x-hidden">
      
      {/* Cinematic Deep Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-blue-500/10 to-transparent rounded-full blur-[160px] pointer-events-none" />

      {/* Header Navigation */}
      <header className="border-b border-neutral-900 bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <LeadRadarLogo size={34} glow={true} />
            <nav className="hidden md:flex items-center gap-6">
              <a href="#oportunidades" className="text-xs text-neutral-400 hover:text-white transition-colors">Oportunidades</a>
              <a href="#como-funciona" className="text-xs text-neutral-400 hover:text-white transition-colors">Como Funciona</a>
              <a href="#estrategia" className="text-xs text-neutral-400 hover:text-white transition-colors font-semibold text-blue-400">Estratégia de IA</a>
              <a href="#simulador" className="text-xs text-neutral-400 hover:text-white transition-colors">Perda Estimada</a>
              <a href="#pricing" className="text-xs text-neutral-400 hover:text-white transition-colors">Planos</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-xs text-neutral-500 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              14.280 scans ativas
            </span>
            <a 
              href="#dashboard" 
              className="py-2.5 px-4 bg-white hover:bg-neutral-200 text-black rounded-xl font-bold text-xs transition-colors"
            >
              Scanner Grátis
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section - Highly Spacious & Cinematic */}
      <section className="relative pt-24 pb-28 lg:pt-36 lg:pb-40 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Subtle grid pattern behind the hero */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(59,130,246,0.03),transparent)] pointer-events-none" />

        <div className="text-center max-w-4xl mx-auto space-y-8">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold bg-neutral-950 border border-neutral-900 text-blue-400 shadow-xl">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Sistema Inteligente de Prospecção Comercial Local</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-[1.05] text-white">
            Escale prospecção com <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-100 to-neutral-400">inteligência artificial.</span>
          </h1>

          <p className="text-base sm:text-lg text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Encontre empresas prontas para fechar, gere estratégias automaticamente e descubra oportunidades antes da concorrência.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-4">
            <input
              type="email"
              required
              value={demoEmail}
              onChange={(e) => setDemoEmail(e.target.value)}
              placeholder="Seu e-mail profissional"
              className="flex-1 bg-neutral-950 border border-neutral-900 focus:border-blue-500 rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-600 transition-all outline-none"
            />
            <button
              type="submit"
              className="py-3 px-5 bg-white hover:bg-neutral-200 text-black rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              Acessar Scanner
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      </section>

      {/* Spacing System & Heart Section: Today Opportunities */}
      <section id="oportunidades" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-neutral-950">
        <TodayOpportunities />
      </section>

      {/* NEW/CORE: Heart of the Product - AI Strategy Section Showcase */}
      <section id="estrategia" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-neutral-950">
        <AiStrategyGenerator />
      </section>

      {/* Interactive Tabs Center (The Live Dashboard/Radar Showroom) */}
      <section id="dashboard" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Varredura e Detecção Dinâmica
          </h2>
          <p className="text-xs text-neutral-400 max-w-md mx-auto">
            Simule o funcionamento da nossa tecnologia de monitoramento geolocalizado.
          </p>
        </div>

        {/* Tab Switcher Buttons */}
        <div className="flex justify-center mb-8">
          <div className="bg-neutral-950 p-1.5 rounded-2xl border border-neutral-900 flex gap-1">
            <button
              onClick={() => setActiveTab("demo")}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "demo"
                  ? "bg-white text-black"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Painel de Sinais
            </button>
            <button
              onClick={() => setActiveTab("radar")}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "radar"
                  ? "bg-white text-black"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Radar de Varredura
            </button>
            <button
              onClick={() => setActiveTab("brand")}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "brand"
                  ? "bg-white text-black"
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

      {/* Simple How it Works section */}
      <section id="como-funciona" className="bg-neutral-950/40 border-y border-neutral-900 py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest block">
              Sem Configurações Complexas
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Estratégia prática e altamente conversiva
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Descubra oportunidades, gere roteiros altamente emocionais focados nas falhas do cliente e envie propostas em minutos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <div className="space-y-4">
              <span className="text-xs font-mono text-neutral-500">01 / DETECÇÃO</span>
              <h3 className="text-lg font-bold text-white">Falhas de Conversão Locais</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Nossa varredura encontra marcas consolidadas no mundo físico mas que perdem até 40% de sua receita digital por sites lentos ou falta de links diretos de compra.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="space-y-4">
              <span className="text-xs font-mono text-neutral-500">02 / CALIBRAGEM</span>
              <h3 className="text-lg font-bold text-white">Score de Alta Intenção</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Filtramos apenas comércios que já possuem bom faturamento local, garantindo que o investimento do seu serviço de site não seja um problema para eles.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="space-y-4">
              <span className="text-xs font-mono text-neutral-500">03 / FECHAMENTO</span>
              <h3 className="text-lg font-bold text-white">Argumento Baseado na Dor</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Nossa IA cria o script de vendas apontando a falha específica de forma profissional e sem rodeios. É só copiar, colar no WhatsApp e marcar a chamada de fechamento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Simulator Section */}
      <section id="simulador" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <RoiCalculator />
      </section>

      {/* Premium Pricing Section */}
      <PricingSection />

      {/* Footer */}
      <footer className="bg-black border-t border-neutral-900 py-12 text-neutral-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <LeadRadarLogo size={28} glow={false} />
            <span>&copy; {new Date().getFullYear()} LeadRadar AI. Inteligência comercial inteligente de alta performance.</span>
          </div>
          <div className="flex gap-6">
            <a href="#oportunidades" className="hover:text-neutral-300 transition-colors">Termos</a>
            <a href="#dashboard" className="hover:text-neutral-300 transition-colors">Privacidade</a>
            <a href="#simulador" className="hover:text-neutral-300 transition-colors">Contato</a>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Index;