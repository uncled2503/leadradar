"use client";

import React, { useState } from "react";
import LeadRadarLogo from "./LeadRadarLogo";
import { Download, Sparkles, Copy, Sliders, Check } from "lucide-react";
import { showSuccess } from "@/utils/toast";

export const BrandKit: React.FC = () => {
  const [logoSize, setLogoSize] = useState<number>(44);
  const [logoGlow, setLogoGlow] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(`<LeadRadarLogo size={${logoSize}} glow={${logoGlow}} />`);
    setCopied(true);
    showSuccess("Componente copiado para a área de transferência!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 lg:p-8 relative overflow-hidden shadow-2xl">
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Content detail */}
        <div className="lg:col-span-5 space-y-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-950/50 text-blue-400 border border-blue-900/40">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            Branding Premium & Design System
          </span>
          <h3 className="text-2xl lg:text-3xl font-bold tracking-tight text-white font-sans">
            Minimalismo Geométrico de Alta Performance
          </h3>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Nossa marca é construída com formas precisas de engenharia espacial. Evitamos símbolos genéricos de lupa ou gráficos chatos de marketing. Em vez disso, usamos geometria pura inspirada em radar aeroespacial e nós neurais de inteligência.
          </p>

          {/* Interactive controls */}
          <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-4">
            <span className="text-xs font-bold text-white uppercase tracking-wider block flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-blue-400" />
              Ajustar Visualizador da Identidade
            </span>
            
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-neutral-400">
                <span>Tamanho do Símbolo</span>
                <span className="text-white font-semibold">{logoSize}px</span>
              </div>
              <input
                type="range"
                min="32"
                max="80"
                value={logoSize}
                onChange={(e) => setLogoSize(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>

            <div className="flex items-center justify-between text-xs text-neutral-400 pt-1">
              <span>Efeito Brilho Elétrico (Glow)</span>
              <button
                onClick={() => setLogoGlow(!logoGlow)}
                className={`px-2.5 py-1 rounded-md font-medium text-[11px] transition-colors ${
                  logoGlow ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" : "bg-neutral-800 text-neutral-400 border border-neutral-700"
                }`}
              >
                {logoGlow ? "Ativado" : "Desativado"}
              </button>
            </div>
          </div>
        </div>

        {/* Brand Display Grid Showcase */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Main interactive dark dashboard logo badge */}
          <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col justify-between min-h-[180px] hover:border-neutral-700 transition-all duration-300 group">
            <div className="flex justify-between items-start">
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-semibold">
                SaaS Main Header Visual
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-blue-950 text-blue-400 font-semibold border border-blue-800/40">
                Dark Mode Standard
              </span>
            </div>
            <div className="my-4">
              <LeadRadarLogo size={logoSize} glow={logoGlow} showText={true} />
            </div>
            <div className="flex items-center justify-between text-xs text-neutral-400 pt-2 border-t border-neutral-800/60">
              <span>Importar Componente React</span>
              <button
                onClick={handleCopyCode}
                className="hover:text-white flex items-center gap-1 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copiado!" : "Copiar JSX"}
              </button>
            </div>
          </div>

          {/* App Icon preview & Favicon display side by side */}
          <div className="grid grid-cols-1 gap-4">
            
            {/* App Icon (SaaS App Launcher Look) */}
            <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between hover:border-neutral-700 transition-all duration-300">
              <div>
                <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-semibold block">
                  Ícone do App SaaS
                </span>
                <span className="text-xs text-neutral-300 mt-1 block font-medium">
                  Perfeito para Dock do Mac/iOS
                </span>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-black border-2 border-neutral-800 flex items-center justify-center shadow-lg relative group overflow-hidden">
                <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity blur-md" />
                <LeadRadarLogo size={36} showText={false} glow={true} />
              </div>
            </div>

            {/* Micro Badge styling */}
            <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between hover:border-neutral-700 transition-all duration-300">
              <div>
                <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-semibold block">
                  Design de Crachá / Tag
                </span>
                <span className="text-xs text-neutral-300 mt-1 block font-medium">
                  Visualização para Botões e Widgets
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-950/80 border border-blue-500/30 text-xs font-bold text-white shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                <LeadRadarLogo size={18} showText={false} glow={false} />
                <span>LeadRadar</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default BrandKit;