"use client";

import React, { useState } from "react";
import { 
  Search, Play, ShieldAlert, CheckCircle, ArrowRight, Sparkles, Filter, 
  Send, Users, MapPin, Building, Calendar, Mail, Linkedin, DatabaseZap, Clock
} from "lucide-react";
import { showSuccess, showError } from "@/utils/toast";

interface Lead {
  name: string;
  role: string;
  company: string;
  headcount: string;
  location: string;
  techStack: string[];
  intentSignal: string;
  score: number;
  email: string;
  linkedin: string;
}

const mockLeads: Lead[] = [
  {
    name: "Guilherme Santos",
    role: "VP de Growth & Vendas",
    company: "PayCloud Fintech",
    headcount: "150-250 colaboradores",
    location: "São Paulo, SP",
    techStack: ["React", "Stripe API", "Hubspot", "Segment"],
    intentSignal: "Gatilho de intenção: Buscando ativamente alternativas ao processador de pagamentos atual devido a novos limites de tarifas.",
    score: 97,
    email: "g.santos@paycloud.io",
    linkedin: "linkedin.com/in/guilherme-growth-paycloud",
  },
  {
    name: "Mariana Alencar",
    role: "Diretora de Tecnologia",
    company: "Logix Sistemas",
    headcount: "50-100 colaboradores",
    location: "Florianópolis, SC",
    techStack: ["Next.js", "AWS", "Vercel", "Tailwind CSS"],
    intentSignal: "Gatilho de intenção: Abriu 3 novas vagas para Engenharia de IA generativa com foco em integrações de APIs corporativas.",
    score: 93,
    email: "mariana.alencar@logix.tech",
    linkedin: "linkedin.com/in/mariana-alencar-cto",
  },
  {
    name: "Roberto Dias",
    role: "Fundador & CEO",
    company: "Stellar E-commerce",
    headcount: "10-50 colaboradores",
    location: "Belo Horizonte, MG",
    techStack: ["Shopify Plus", "Klaviyo", "Google Analytics 4"],
    intentSignal: "Gatilho de intenção: Monitorado acessando nossa documentação técnica de APIs de sincronização e integrações de canais.",
    score: 91,
    email: "roberto@stellarshop.com.br",
    linkedin: "linkedin.com/in/roberto-stellar-ceo",
  },
];

export const DashboardDemo: React.FC = () => {
  const [query, setQuery] = useState("Empresas SaaS e fintechs contratando time de vendas em SP com mais de 50 pessoas");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Lead[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    setResults([]);
    
    // Simulate smart AI generation search
    setTimeout(() => {
      setResults(mockLeads);
      setLoading(false);
      showSuccess("Radar atualizado com 3 correspondências de altíssima intenção!");
    }, 1500);
  };

  const handleCopyEmail = (email: string, index: number) => {
    navigator.clipboard.writeText(email);
    setCopiedIndex(index);
    showSuccess(`E-mail ${email} copiado com sucesso!`);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="bg-neutral-950 border border-neutral-900 rounded-3xl overflow-hidden shadow-2xl">
      {/* SaaS Dashboard Top bar (sleek tech look) */}
      <div className="bg-neutral-900/80 px-6 py-4 border-b border-neutral-800/80 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 block" />
            <span className="w-3 h-3 rounded-full bg-green-500/80 block" />
          </div>
          <span className="text-neutral-500 text-xs font-mono select-none">|</span>
          <span className="text-xs text-neutral-400 font-mono bg-neutral-950/80 px-2 py-1 rounded border border-neutral-800">
            app.leadradar.com.br/dashboard
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded bg-blue-950 text-blue-400 text-xs font-bold border border-blue-900/30">
            Enterprise Sandbox
          </span>
        </div>
      </div>

      <div className="p-6">
        {/* Inner Search bar simulating smart NLP AI search */}
        <div className="mb-6">
          <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-2 flex items-center gap-2">
            <DatabaseZap className="w-4 h-4 text-blue-400" />
            Sinal de Busca por IA (Linguagem Natural)
          </label>
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 w-5 h-5" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ex: SaaS que acabaram de receber investimento e estão usando AWS..."
                className="w-full bg-neutral-900 border border-neutral-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white placeholder-neutral-500 transition-all outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-3.5 rounded-xl transition-all duration-200 flex items-center gap-2 flex-shrink-0 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  Buscando Sinais...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Escanear
                </>
              )}
            </button>
          </form>
          <p className="text-[11px] text-neutral-500 mt-2">
            Pressione Enter ou clique em Escanear para simular uma busca com filtros reais de tecnologia instalada e contratação.
          </p>
        </div>

        {/* Loading Spinner or Results display */}
        {loading ? (
          <div className="py-16 text-center flex flex-col items-center justify-center border border-neutral-900 rounded-2xl bg-neutral-900/10">
            <div className="relative w-16 h-16 mb-4">
              <div className="absolute inset-0 rounded-full border-4 border-blue-500/20" />
              <div className="absolute inset-0 rounded-full border-4 border-t-blue-400 animate-spin" />
            </div>
            <h4 className="font-bold text-white text-base">Iniciando Varredura LeadRadar</h4>
            <p className="text-xs text-neutral-400 mt-1 max-w-sm">
              Vasculhando perfis corporativos, portfólios de vagas de emprego, sinais de intenção de tráfego de IPs institucionais...
            </p>
          </div>
        ) : results.length > 0 ? (
          <div className="space-y-4 animate-fade-in">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400" />
                Sinais Identificados Hoje ({results.length})
              </span>
              <span className="text-xs text-neutral-500">Última sincronização: Agora mesmo</span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {results.map((lead, idx) => (
                <div 
                  key={idx} 
                  className="bg-neutral-900 border border-neutral-800/80 hover:border-neutral-700 rounded-2xl p-5 transition-all duration-300 relative group"
                >
                  {/* Lead Score Badge */}
                  <div className="absolute top-5 right-5 flex items-center gap-2">
                    <span className="text-xs text-neutral-400">Match Intent:</span>
                    <span className="px-2 py-1 rounded bg-blue-950 text-blue-400 font-bold text-xs border border-blue-900/30">
                      {lead.score}%
                    </span>
                  </div>

                  <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                    {/* Basic Info */}
                    <div className="space-y-2 lg:max-w-xs w-full">
                      <div>
                        <h4 className="font-bold text-white text-base leading-tight">{lead.name}</h4>
                        <p className="text-xs text-neutral-400 mt-0.5">{lead.role}</p>
                      </div>

                      <div className="space-y-1 pt-1 text-xs">
                        <div className="flex items-center gap-1.5 text-neutral-400">
                          <Building className="w-3.5 h-3.5 text-blue-500/70" />
                          <span className="text-neutral-300 truncate font-semibold">{lead.company}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-neutral-400">
                          <Users className="w-3.5 h-3.5" />
                          <span>{lead.headcount}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-neutral-400">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{lead.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Intent Signals & Technologies */}
                    <div className="flex-1 space-y-3 bg-neutral-950/40 p-4 rounded-xl border border-neutral-800/60">
                      <div>
                        <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block mb-1">
                          Sinal de Intenção e Atividade Recente
                        </span>
                        <p className="text-xs text-neutral-300 leading-relaxed">
                          {lead.intentSignal}
                        </p>
                      </div>

                      {/* Tech Stack Pills */}
                      <div>
                        <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block mb-1.5">
                          Tech Stack da Empresa
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {lead.techStack.map((tech, tIdx) => (
                            <span 
                              key={tIdx} 
                              className="px-2 py-0.5 rounded text-[10px] bg-neutral-900 text-neutral-400 border border-neutral-800 font-mono"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Call to Actions (Copy details) */}
                    <div className="flex flex-row lg:flex-col gap-2 justify-end lg:w-48 flex-shrink-0">
                      <button
                        onClick={() => handleCopyEmail(lead.email, idx)}
                        className="flex-1 py-2 px-3 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 rounded-lg text-xs font-medium border border-neutral-800 hover:border-neutral-700 transition-all flex items-center justify-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5 text-blue-400" />
                        {copiedIndex === idx ? "Copiado!" : "Copiar E-mail"}
                      </button>
                      <a
                        href={`https://${lead.linkedin}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 py-2 px-3 bg-neutral-950 hover:bg-neutral-900 text-neutral-300 rounded-lg text-xs font-medium border border-neutral-800 hover:border-neutral-700 transition-all flex items-center justify-center gap-1.5"
                      >
                        <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                        Perfil LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="py-12 text-center border border-dashed border-neutral-800 rounded-2xl bg-neutral-950/40">
            <DatabaseZap className="w-8 h-8 text-neutral-700 mx-auto mb-2" />
            <h4 className="font-bold text-white text-sm">Pronto para Escanear</h4>
            <p className="text-xs text-neutral-400 mt-1 max-w-xs mx-auto">
              Sua caixa de pesquisa está pré-preenchida com um cenário real. Clique no botão de Escanear acima para ver como funciona.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardDemo;