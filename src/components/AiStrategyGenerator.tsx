"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Check, Copy, Terminal, Bot, Zap, ArrowRight, Laptop, FileText, AlertCircle } from "lucide-react";
import { showSuccess } from "@/utils/toast";

interface BusinessStrategy {
  id: string;
  name: string;
  category: string;
  flaws: string[];
  improvements: string[];
  prompt: string;
}

const mockStrategies: BusinessStrategy[] = [
  {
    id: "st-1",
    name: "Sushi Prime Delivery",
    category: "Restaurantes & Gastronomia",
    flaws: ["Sem site ou cardápio próprio", "Ausência de CTA de pedidos", "Instagram sem link de WhatsApp"],
    improvements: [
      "Landing Page mobile-first ultrarrápida",
      "Menu digital categorizado com botão flutuante de compra rápida",
      "Sistema de cupom de primeira compra integrado",
      "Prova social em destaque exibindo avaliações reais do Google Meu Negócio"
    ],
    prompt: "Atue como um Engenheiro de Front-end Sênior especialista em CRO (Conversion Rate Optimization). Desenvolva o código completo de uma Landing Page Mobile-First de altíssima performance para o restaurante 'Sushi Prime Delivery'. \n\n### Diretrizes Visuais & Estética:\n- Tema Dark de Luxo: Utilize fundos em tons de preto absoluto (#000000) e cinza-grafite profundo (#0B0B0B), com detalhes metálicos, bordas sutis e glows elétricos na cor laranja-salmão premium (#FF5330) para destacar botões e elementos interativos.\n- Tipografia: Sem-serifa moderna, com headlines robustas em caixa alta e espaçamento condensado.\n\n### Arquitetura de Componentes Necessária:\n1. Hero Section: Título ultra-persuasivo focado na velocidade do delivery ('O melhor da culinária japonesa na sua mesa em até 40 minutos com ingredientes frescos selecionados'), acompanhado de um botão de CTA gigante e pulsante escrito 'Pedir Agora via WhatsApp - Ganhe 10% OFF' com ícone de WhatsApp.\n2. Carrossel de Destaques: Exibição visual dos 4 pratos mais vendidos com preços, selos de desconto e botões individuais de adição direta ao carrinho de compras fictício.\n3. Seção 'Por que o Sushi Prime?': Grid de 3 colunas detalhando os pilares da marca (Ingredientes Frescos, Entrega Segura em Embalagens Térmicas, Sushimen Especialistas).\n4. Seção de Avaliações (Prova Social): Carrossel minimalista contendo 3 depoimentos reais extraídos do Google, incluindo estrelas douradas e fotos dos clientes.\n5. Rodapé: Links rápidos para o Instagram oficial, horário de funcionamento e endereço do hub de delivery físico.\n\n### Tecnologias e Estilização:\n- Escreva código HTML/TSX limpo usando classes utilitárias do Tailwind CSS.\n- Implemente transições suaves no hover de todos os botões e efeitos de foco acessíveis."
  },
  {
    id: "st-2",
    name: "Clínica Sorriso & Arte",
    category: "Saúde & Odontologia",
    flaws: ["Site lento no celular (6.2s)", "Sem pixel de captação ou CRM", "Falta de formulário de agendamento rápido"],
    improvements: [
      "Carregamento instantâneo otimizado para celulares (SEO local)",
      "Formulário direto de pré-agendamento de consultas com IA",
      "Perguntas Frequentes (FAQ) interativo para sanar dúvidas médicas",
      "Seção de antes e depois com transição visual elegante"
    ],
    prompt: "Aja como um designer especialista em UI/UX e desenvolvedor web sênior focado no nicho de saúde e odontologia estética de alto padrão. Desenvolva o código de uma página de conversão premium para a 'Clínica Sorriso & Arte', com foco principal em captação de novos pacientes para procedimentos de Implantes e Lentes de Contato Dental.\n\n### Conceito Visual & Paleta de Cores:\n- Clean & Trusty: Utilize uma paleta sofisticada com fundo off-white (#FAFAFC), detalhes em azul-marinho profundo (#0F172A) para passar máxima credibilidade científica, e sutis acentos de dourado acetinado (#D4AF37) para representar prestígio e estética.\n- Imagens: Utilize blocos de imagens grandes com bordas arredondadas generosas (rounded-3xl) e sombras suaves para transmitir leveza e acolhimento.\n\n### Estrutura da Página de Conversão:\n1. Seção Hero: Headline focada na transformação do sorriso e resgate da autoestima ('Recupere a segurança para sorrir e mastigar com implantes dentários rápidos e indolores na Clínica Sorriso & Arte'). Subtítulo destacando a equipe de especialistas. Botão de CTA elegante escrito 'Agendar Minha Avaliação pelo WhatsApp' com ícone de calendário.\n2. Painel de Especialidades Estéticas: Cards interativos com descrições curtas e ícones modernos de cada procedimento principal (Lentes de Contato, Implantes Sem Dor, Alinhadores Invisíveis).\n3. Diferenciais da Clínica: Seção com 4 ícones destacando tecnologias de ponta como Scanner 3D Intraoral, Anestesia Computadorizada Indolor e Laboratório Próprio.\n4. Seção 'Dra. Sandra Alencar': Espaço dedicado à biografia da fundadora da clínica, com foto profissional de alta qualidade ao lado de um texto inspirador sobre sua trajetória acadêmica e profissional.\n5. FAQ Interativo: Acordeão com as 4 dúvidas mais comuns sobre implantes dentários, tempo de recuperação e custos de tratamento.\n\n### Qualidade do Código:\n- Utilize componentes estilizados inteiramente com Tailwind CSS, focando em layouts responsivos (flex-col md:flex-row) que garantam pontuação máxima no Google PageSpeed Insights."
  },
  {
    id: "st-3",
    name: "CrossFit Alpha Box",
    category: "Fitness & Academias",
    flaws: ["Sem página de captura de alunos", "Zero automação de mensagens", "Anúncios sem página de destino"],
    improvements: [
      "Página de captura limpa voltada para aula experimental gratuita",
      "Formulário de conversão integrado para disparo automatizado no WhatsApp",
      "Grade de horários dinâmica e intuitiva",
      "Destaque para a comunidade do Box (fotos reais de alunos treinado)"
    ],
    prompt: "Atue como copywriter de resposta direta e especialista em desenvolvimento de Landing Pages de alta conversão para negócios locais de fitness. Crie uma página de captura agressiva, de altíssimo impacto visual, para o 'CrossFit Alpha Box', com foco na atração de novos alunos interessados em agendar uma Aula Experimental Gratuita.\n\n### Identidade Visual & Estilo:\n- Brutalismo Moderno e Alta Energia: Use fundos escuros de alta densidade (#121212), combinado com a cor verde-limão vibrante ou amarelo-neon (#D2FF26) para botões de CTA primários e badges com alto contraste, gerando atmosfera de adrenalina e foco esportivo.\n- Tipografia: Fontes grandes, robustas, itálicas e em itálico que transmitam a sensação de movimento e velocidade.\n\n### Arquitetura de Conversão Requerida:\n1. Hero Section de Alta Conversão: Título central com proposta irrecusável ('Saia da rotina de treinos chatos e conquiste o melhor condicionamento da sua vida no CrossFit Alpha Box. Reserve hoje sua Aula Experimental Gratuita e ganhe um cupom de avaliação corporal').\n2. Formulário de Captura Direto: Um formulário integrado em um card destacado com inputs minimalistas para Nome, E-mail e WhatsApp, finalizando com um botão de envio neon gigante: 'QUERO MINHA AULA EXPERIMENTAL GRATUITA'.\n3. Grade Horária Interativa: Seção contendo um seletor visual de turnos (Manhã, Tarde e Noite) exibindo os horários das aulas com indicação dinâmica de vagas remanescentes em tempo real para gerar gatilho de escassez.\n4. Seção Comunidade e Coaches: Destaque visual com fotos em carrossel dos instrutores certificados e depoimentos reais em estilo card com o antes e depois de alunos que mudaram de estilo de vida através do Box.\n\n### Otimização Técnica:\n- Use apenas Tailwind CSS com design totalmente otimizado para celulares para carregar em menos de 1 segundo."
  }
];

export const AiStrategyGenerator: React.FC = () => {
  const [selected, setSelected] = useState<BusinessStrategy>(mockStrategies[0]);
  const [analyzing, setAnalyzing] = useState(false);
  const [typedPrompt, setTypedPrompt] = useState("");
  const [copied, setCopied] = useState(false);

  // Simulated AI Typing Effect
  useEffect(() => {
    let index = 0;
    setTypedPrompt("");
    const text = selected.prompt;
    
    if (analyzing) return;

    const interval = setInterval(() => {
      setTypedPrompt((prev) => prev + text.charAt(index));
      index++;
      if (index >= text.length) {
        clearInterval(interval);
      }
    }, 12);

    return () => clearInterval(interval);
  }, [selected, analyzing]);

  const handleSelect = (strategy: BusinessStrategy) => {
    setAnalyzing(true);
    setTimeout(() => {
      setSelected(strategy);
      setAnalyzing(false);
      showSuccess(`Estratégia comercial para ${strategy.name} gerada!`);
    }, 1200);
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(selected.prompt);
    setCopied(true);
    showSuccess("Prompt de criação copiado para área de transferência!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 lg:p-8 relative overflow-hidden shadow-2xl">
      {/* Glow Ambient Decoration */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 space-y-8">
        
        {/* Header Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-950 text-blue-400 border border-blue-900/40">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              Estratégia Gerada por IA
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              A IA já mostra como fechar o cliente
            </h3>
            <p className="text-sm text-neutral-400 max-w-2xl">
              Nós não apenas encontramos oportunidades. O <strong className="text-white">LeadRadar AI</strong> analisa a presença digital do negócio e cria o plano completo de melhorias e prompts prontos para recriar o site do cliente.
            </p>
          </div>

          {/* Quick Business Selector Tab-Pills */}
          <div className="flex flex-wrap gap-2">
            {mockStrategies.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSelect(item)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  selected.id === item.id && !analyzing
                    ? "bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-500/20"
                    : "bg-neutral-900/50 border-neutral-850 text-neutral-400 hover:text-white hover:border-neutral-700"
                }`}
              >
                {item.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Sandbox Display */}
        {analyzing ? (
          <div className="border border-neutral-850 rounded-2xl p-12 text-center flex flex-col items-center justify-center min-h-[380px] bg-neutral-950/40">
            <div className="relative mb-4">
              <div className="w-12 h-12 rounded-full border border-blue-500/20 border-t-blue-500 animate-spin" />
              <Bot className="w-5 h-5 text-blue-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <p className="text-sm text-neutral-300 font-bold animate-pulse">Varrendo Redes e Gerando Diagnóstico...</p>
            <p className="text-xs text-neutral-500 mt-1">Analisando falhas de velocidade, usabilidade e conversão mobile.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Left Column: Diagnostics and Badges */}
            <div className="lg:col-span-5 bg-neutral-900/40 border border-neutral-850 rounded-2xl p-5 space-y-5 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-semibold">Análise de Empresa</span>
                    <h4 className="text-lg font-bold text-white flex items-center gap-1.5 mt-0.5">
                      {selected.name}
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-neutral-500 uppercase tracking-widest block">Opportunity™</span>
                    <span className="text-sm font-extrabold text-blue-400">94%</span>
                  </div>
                </div>

                {/* Identified Pain Points */}
                <div className="space-y-3 border-t border-neutral-850 pt-4 mb-5">
                  <span className="text-xs font-semibold text-neutral-400 block">Falhas Críticas Encontradas:</span>
                  <div className="space-y-2">
                    {selected.flaws.map((flaw, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-red-400 font-medium">
                        <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                        <span>{flaw}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Suggested Improvements */}
                <div className="space-y-3 border-t border-neutral-850 pt-4">
                  <span className="text-xs font-bold text-neutral-300 block">Melhorias sugeridas pela nossa IA:</span>
                  <div className="space-y-2">
                    {selected.improvements.map((imp, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-neutral-300">
                        <span className="p-0.5 rounded bg-blue-500/10 text-blue-400 mt-0.5 flex-shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{imp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-850 flex items-center gap-2.5 text-[11px] text-neutral-500">
                <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>Roteiro de conversão montado com foco no ganho imediato do cliente.</span>
              </div>
            </div>

            {/* Right Column: AI website creation prompt generated */}
            <div className="lg:col-span-7 bg-neutral-900 border border-neutral-800 rounded-2xl p-5 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Terminal className="w-4 h-4" />
                    Prompt Pronto para Criar o Novo Site do Cliente
                  </span>
                  <span className="text-[10px] bg-neutral-800 px-2 py-0.5 rounded text-neutral-400 border border-neutral-700 font-medium">
                    Copie e cole na IA
                  </span>
                </div>

                {/* Prompt Output Terminal Area */}
                <div className="bg-neutral-950 border border-neutral-850 rounded-xl p-4 font-mono text-xs text-neutral-300 leading-relaxed min-h-[140px] relative overflow-hidden select-all selection:bg-blue-500 selection:text-white">
                  <span className="absolute top-2 right-2 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
                  </span>
                  <p className="whitespace-pre-wrap">{typedPrompt}</p>
                </div>
              </div>

              {/* Action trigger button */}
              <div className="mt-5 flex flex-col sm:flex-row gap-3 items-center justify-between">
                <p className="text-xs text-neutral-400 max-w-md text-center sm:text-left">
                  Use esse prompt em geradores de IA (como v0.dev, Claude ou ChatGPT) para criar um protótipo visual impecável do novo site em menos de 1 minuto e encantar o cliente.
                </p>
                
                <button
                  onClick={handleCopyPrompt}
                  className="w-full sm:w-auto py-3 px-5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-xl font-bold text-xs transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(59,130,246,0.2)] flex-shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copiar Prompt de Criação
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default AiStrategyGenerator;