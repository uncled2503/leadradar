import React from "react";

interface LeadRadarLogoProps {
  size?: number;
  showText?: boolean;
  glow?: boolean;
  className?: string;
}

export const LeadRadarLogo: React.FC<LeadRadarLogoProps> = ({
  size = 40,
  showText = true,
  glow = true,
  className = "",
}) => {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Símbolo Geométrico Futurista do LeadRadar */}
      <div
        className="relative flex items-center justify-center rounded-xl overflow-visible bg-neutral-950 border border-blue-500/30 transition-all duration-300 group-hover:border-blue-400"
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
      >
        {/* Brilho radial de fundo para estilo Dark Tech */}
        {glow && (
          <div className="absolute inset-0 rounded-xl bg-blue-500/10 blur-md pointer-events-none animate-pulse duration-[3000ms]" />
        )}

        {/* Linhas do Radar Vetorial */}
        <svg
          width="70%"
          height="70%"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 text-blue-400"
        >
          {/* Anel Externo do Radar */}
          <circle
            cx="50"
            cy="50"
            r="44"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeDasharray="4 6"
            className="opacity-40 animate-[spin_40s_linear_infinite]"
          />
          {/* Anel do Meio */}
          <circle
            cx="50"
            cy="50"
            r="28"
            stroke="currentColor"
            strokeWidth="4"
            className="opacity-60"
          />
          {/* Ponto Central de Inteligência */}
          <circle
            cx="50"
            cy="50"
            r="10"
            fill="currentColor"
            className="text-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.8)] animate-pulse"
          />
          {/* Vetor de varredura direcional de oportunidade (triângulo/ponteiro geométrico minimalista) */}
          <path
            d="M50 50 L85 25"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            className="text-blue-300 opacity-90"
          />
          {/* Ponto de Oportunidade Detectado */}
          <circle
            cx="85"
            cy="25"
            r="6"
            fill="#ffffff"
            className="animate-ping"
            style={{ animationDuration: "2s" }}
          />
          <circle
            cx="85"
            cy="25"
            r="5"
            fill="#60a5fa"
          />
        </svg>
      </div>

      {showText && (
        <span className="font-bold tracking-tight text-white font-sans text-xl flex items-center">
          Lead<span className="text-blue-400 font-extrabold relative">Radar
            <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500 to-transparent"></span>
          </span>
        </span>
      )}
    </div>
  );
};

export default LeadRadarLogo;