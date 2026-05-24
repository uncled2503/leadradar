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
    <div className={`flex items-center gap-3 select-none group ${className}`}>
      {/* Símbolo Geométrico Idêntico ao Logotipo Enviado */}
      <div
        className="relative flex items-center justify-center overflow-visible transition-all duration-300"
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
      >
        {/* Efeito opcional de brilho elétrico Dark Tech */}
        {glow && (
          <div className="absolute inset-0 rounded-full bg-blue-500/10 blur-md pointer-events-none animate-pulse duration-[3000ms]" />
        )}

        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10"
        >
          {/* Definição de Gradientes Premium idênticos ao da imagem (Azul Royal ao Azul Claro) */}
          <defs>
            <linearGradient id="radar-gradient" x1="10" y1="90" x2="90" y2="10">
              <stop offset="0%" stopColor="#1E40AF" /> {/* Royal Blue */}
              <stop offset="50%" stopColor="#3B82F6" /> {/* Electric Blue */}
              <stop offset="100%" stopColor="#60A5FA" /> {/* Sky Blue */}
            </linearGradient>
            <linearGradient id="wedge-gradient" x1="30" y1="70" x2="60" y2="40">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>

          {/* 1. Arco Externo (Formato de 'C' aberto para a direita) */}
          <path
            d="M 80 28 A 38 38 0 1 0 80 72"
            stroke="url(#radar-gradient)"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* 2. Primeira Onda de Sinal Concêntrica (Menor) */}
          <path
            d="M 40 50 A 18 18 0 0 1 72 40"
            stroke="url(#radar-gradient)"
            strokeWidth="5"
            strokeLinecap="round"
            className="opacity-90"
          />

          {/* 3. Segunda Onda de Sinal Concêntrica (Maior) */}
          <path
            d="M 33 58 A 26 26 0 0 1 79 32"
            stroke="url(#radar-gradient)"
            strokeWidth="5"
            strokeLinecap="round"
            className="opacity-90"
          />

          {/* 4. Cone/Vetor de Varredura Sólido apontando para cima e direita */}
          <path
            d="M 32 64 L 54 48 L 44 72 Z"
            fill="url(#wedge-gradient)"
          />

          {/* 5. Pequeno Círculo/Ponto de Detecção ao lado das ondas */}
          <circle
            cx="80"
            cy="44"
            r="4"
            stroke="#60a5fa"
            strokeWidth="3.5"
            fill="none"
          />
        </svg>
      </div>

      {showText && (
        <span className="font-bold tracking-tight text-white font-sans text-xl flex items-center">
          Lead<span className="text-blue-400 font-extrabold relative">Radar
            <span className="ml-1 text-xs font-light text-neutral-400 tracking-wider">AI</span>
            <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500 to-transparent"></span>
          </span>
        </span>
      )}
    </div>
  );
};

export default LeadRadarLogo;