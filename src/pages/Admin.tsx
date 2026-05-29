"use client";

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import LeadRadarLogo from "@/components/LeadRadarLogo";
import { showSuccess, showError } from "@/utils/toast";
import {
  ShieldCheck, DollarSign, Layers, Cpu, TrendingUp,
  Users, Percent, Settings, Plus, Flame, ArrowLeft, LogOut
} from "lucide-react";

export default function Admin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);

  // Admin Metrics State
  const [mrrAdmin, setMrrAdmin] = useState(38450);
  const [scansMonthAdmin, setScansMonthAdmin] = useState(4820);
  const [costPerAi, setCostPerAi] = useState(0.12);
  const [costPerScraping, setCostPerScraping] = useState(0.08);
  const [retentionAdmin, setRetentionAdmin] = useState(94.6);
  const [conversionAdmin, setConversionAdmin] = useState(18.2);

  const calculatedCostAi = Math.round(scansMonthAdmin * costPerAi);
  const calculatedCostScraping = Math.round(scansMonthAdmin * costPerScraping);
  const calculatedProfit = mrrAdmin - calculatedCostAi - calculatedCostScraping;
  const totalLeadsSystem = 1420;

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
        return;
      }

      const email = session.user.email || "";
      
      // Lógica SaaS: O primeiro usuário cadastrado é o dono do sistema.
      const usersStr = localStorage.getItem("lr_users") || "[]";
      const users = JSON.parse(usersStr);
      const isFirstUser = users.length > 0 && users[0].email === email;
      const hasAdminInEmail = email.toLowerCase().includes("admin");

      // Verificação de Admin: Tem que ser o primeiro usuário OU ter "admin" no e-mail
      if (!hasAdminInEmail && !isFirstUser) {
        showError("Acesso Negado: Área restrita para administradores do sistema.");
        navigate("/dashboard");
        return;
      }

      setCurrentUser(session.user);
      setLoading(false);
    });
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030303] flex items-center justify-center text-neutral-500">
        Carregando painel de governança...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030303] text-[#f4f4f5] flex flex-col font-sans antialiased overflow-hidden selection:bg-blue-600/30 selection:text-white relative">
      
      {/* Header Admin */}
      <header className="h-16 border-b border-neutral-900 px-6 flex items-center justify-between bg-[#040405]/80 backdrop-blur-md shrink-0 relative z-20">
        <div className="flex items-center gap-6">
          <LeadRadarLogo size={24} glow={false} showText={true} />
          <div className="h-4 w-px bg-neutral-800 hidden sm:block" />
          <span className="text-[11px] font-mono font-bold text-amber-400 uppercase tracking-widest hidden sm:block">
            Modo Superusuário
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-xs font-bold text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao CRM
          </button>
          <button 
            onClick={handleLogout}
            className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-850 text-red-400 transition-colors"
            title="Sair"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content Admin */}
      <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 animate-fade-in relative z-10 text-left max-w-6xl mx-auto w-full">
        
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
                    <p className="text-[10px] text-neutral-400 leading-relaxed">Registros comerciais salvos vinculados à conta criptografada do usuário administrador.</p>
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

      </main>
    </div>
  );
}