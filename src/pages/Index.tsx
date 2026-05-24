"use client";

import React, { useState } from "react";
import LeadRadarLogo from "@/components/LeadRadarLogo";
import InteractiveRadar from "@/components/InteractiveRadar";
import RoiCalculator from "@/components/RoiCalculator";
import BrandKit from "@/components/BrandKit";
import DashboardDemo from "@/components/DashboardDemo";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { 
  Radar, ArrowRight, ShieldCheck, Sparkles, Zap, Target, Flame, 
  BarChart4, ArrowUpRight, Check, Play, MessageSquare, Compass, Eye
} from "lucide-react";
import { showSuccess } from "@/utils/toast";

const Index = () => {
  const [activeTab, setActiveTab] = useState<"demo" | "radar" | "brand">("demo");
  const [demoEmail, setDemoEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoEmail.trim()) return;
    showSuccess("Acesso prioritário solicitado! Em breve nossa equipe entrará em contato.");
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
              <a href="#solucoes" className="text-sm text-neutral-400 hover:text-white transition-colors">Gatilhos de Intenção</a>
              <a href="#dashboard" className="text-sm text-neutral-400 hover:text-white transition-colors">Painel de Controle</a>
              <a href="#roi" className="text-sm text-neutral-400 hover:text-white transition-colors">Simular ROI</a>
              <a href="#brandkit" className="text-sm text-neutral-400 hover:text-white transition-colors">Identidade Visual</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden lg:inline-flex items-center gap-1 text-xs text-neutral-400 font-mono">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              v2.4 Ativa
            </span>
            <a 
              href="#dashboard" 
              className="py-2 px-4 bg-white hover:bg-neutral-200 text-black rounded-lg font-semibold text-xs transition-colors"
            >
              Testar Demo Grátis
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-neutral-900 border border-neutral-800 text-blue-400 mb-6 shadow-lg shadow-blue-500/5">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            A Nova Fronteira de Inteligência de Vendas B2B
          </span>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
            Detecte oportunidades B2B <br />
            antes que elas virem <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">leads frios</span>
          </h1>

          <p className="text-base sm:text-xl text-neutral-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            Não compre listas genéricas. O <strong className="text-white">LeadRadar</strong> monitora continuamente sinais de intenção de compra, vagas em aberto e mudanças tecnológicas para entregar contas ultra qualificadas no seu colo.
          </p>

          {/* Simple CTA form */}
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-12">
            <input
              type="email"
              required
              value={demoEmail}
              onChange={(e) => setDemoEmail(e.target.value)}
              placeholder="Seu e-mail corporativo"
              className="flex-1 bg-neutral-900 border border-neutral-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 transition-all outline-none"
            />
            <button
              type="submit"
              className="py-3 px-6 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-xl font-bold text-sm transition-all shadow-[0_4px_25px_rgba(59,130,246,0.25)] flex items-center justify-center gap-2 whitespace-nowrap"
            >
              Solicitar Convite
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Client Logos / Tech Stack inspiration */}
          <div className="pt-4 border-t border-neutral-900 max-w-lg mx-auto">
            <p className="text-xs text-neutral-500 uppercase tracking-widest font-mono mb-4">
              Inspirado na usabilidade e design premium de
            </p>
            <div className="flex justify-center items-center gap-8 text-neutral-400 font-bold tracking-tight text-sm select-none opacity-60">
              <span className="hover:text-white transition-colors cursor-default">Stripe</span>
              <span className="hover:text-white transition-colors cursor-default">Linear</span>
              <span className="hover:text-white transition-colors cursor-default">Clay</span>
              <span className="hover:text-white transition-colors cursor-default">Ramp</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tabs Center (The Core Demo Showroom) */}
      <section id="dashboard" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold tracking-tight text-white mb-2">
            Experimente a Plataforma
          </h2>
          <p className="text-sm text-neutral-400 max-w-lg mx-auto">
            Selecione uma das guias interativas abaixo para ver o poder da nossa detecção geométrica em ação.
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
              Painel de Pesquisa IA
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
              Varredura de Sinais (Radar)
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
              Identidade do Logo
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

      {/* Value Proposition Grid */}
      <section id="solucoes" className="bg-neutral-950 border-y border-neutral-900 py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest block mb-2">
              Por que somos diferentes?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
              Gatilhos de alta intenção que multiplicam conversões
            </h2>
            <p className="text-sm sm:text-base text-neutral-400">
              Pare de gastar o tempo de seus SDRs e consultores com listas desatualizadas. Entregue inteligência no momento exato de necessidade técnica do cliente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-6 hover:border-blue-500/30 transition-all duration-300">
              <div className="p-3 bg-blue-950/60 text-blue-400 rounded-xl w-fit mb-4 border border-blue-900/30">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Radar de Sinais Tecnológicos</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Descubra em primeira mão quando um e-commerce desinstala um concorrente, ou quando adicionam novos scripts como Segment ou Salesforce ao site.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-6 hover:border-blue-500/30 transition-all duration-300">
              <div className="p-3 bg-blue-950/60 text-blue-400 rounded-xl w-fit mb-4 border border-blue-900/30">
                <Flame className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Contratação Ativa</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Empresas abrindo muitas vagas de liderança em vendas, produto ou engenharia sinalizam que têm orçamento pronto para investir e estruturar processos novos.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-6 hover:border-blue-500/30 transition-all duration-300">
              <div className="p-3 bg-blue-950/60 text-blue-400 rounded-xl w-fit mb-4 border border-blue-900/30">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Sincronização Direta</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Envie dados ricos direto para suas ferramentas favoritas de cold outreach, CRM ou planilhas do Google sem precisar lidar com arquivos CSV bagunçados.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Simulation Section */}
      <section id="roi" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <RoiCalculator />
        </div>
      </section>

      {/* BrandKit Section & Logo Philosophy */}
      <section id="brandkit" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-4xl mx-auto">
          <BrandKit />
        </div>
      </section>

      {/* Footer / Trust Section */}
      <footer className="bg-neutral-950 border-t border-neutral-900 py-12 text-neutral-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <LeadRadarLogo size={30} glow={false} />
            <span>&copy; {new Date().getFullYear()} LeadRadar Inc. Todos os direitos reservados.</span>
          </div>
          <div className="flex gap-6">
            <a href="#solucoes" className="hover:text-neutral-300 transition-colors">Termos de Uso</a>
            <a href="#dashboard" className="hover:text-neutral-300 transition-colors">Privacidade</a>
            <a href="#roi" className="hover:text-neutral-300 transition-colors">Contato</a>
          </div>
        </div>
        <div className="mt-8 text-center">
          <MadeWithDyad />
        </div>
      </footer>

    </div>
  );
};

export default Index;