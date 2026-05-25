"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, Check, Copy, Terminal, Bot, Zap, AlertCircle, 
  Eye, Smartphone, X, MessageSquare, Star, Clock, Heart, 
  Calendar, Shield, Trophy, Dumbbell, MapPin, Award, ArrowRight, UserCheck, Play, 
  ChevronRight, ShoppingBag, ShieldCheck, HeartPulse, Sparkle, Utensils, HelpCircle, Users, Flame, Percent
} from "lucide-react";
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
      "Menu digital de alta performance com botão flutuante de checkout instantâneo",
      "Sistema de cupom de primeira compra integrado para conversão imediata",
      "Selo de prova social integrada ao Google Meu Negócio exibindo avaliações reais"
    ],
    prompt: "Atue como um Engenheiro de Front-end Sênior especialista em CRO (Conversion Rate Optimization). Desenvolva o código completo de uma Landing Page Mobile-First de altíssima performance para o restaurante 'Sushi Prime Delivery'. \n\n### Diretrizes Visuais & Estética:\n- Tema Dark de Luxo: Utilize fundos em tons de preto absoluto (#000000) e cinza-grafite profundo (#0B0B0B), com detalhes metálicos, bordas sutis e glows elétricos na cor laranja-salmão premium (#FF5330) para destacar botões e elementos interativos.\n- Tipografia: Sem-serifa moderna, com headlines robustas em caixa alta e espaçamento condensado.\n\n### Arquitetura de Componentes Necessária:\n1. Hero Section: Título ultra-persuasivo focado na velocidade do delivery ('O melhor da culinária japonesa na sua mesa em até 40 minutos com ingredientes frescos selecionados'), acompanhado de um botão de CTA gigante e pulsante escrito 'Pedir Agora via WhatsApp - Ganhe 10% OFF' com ícone de WhatsApp.\n2. Carrossel de Destaques: Exibição visual dos 4 pratos mais vendidos com preços, selos de desconto e botões individuais de adição direta ao carrinho de compras fictício.\n3. Seção 'Por que o Sushi Prime?': Grid de 3 colunas detalhando os pilares da marca (Ingredientes Frescos, Entrega Segura em Embalagens Térmicas, Sushimen Especialistas).\n4. Seção de Avaliações (Prova Social): Carrossel minimalista contendo 3 depoimentos reais extraídos do Google, incluindo estrelas douradas e fotos dos clientes.\n5. Rodapé: Links rápidos para o Instagram oficial, horário de funcionamento e endereço do hub de delivery físico.\n\n### Tecnologias e Estilização:\n- Escreva código HTML/TSX limpo usando classes utilitárias do Tailwind CSS.\n- Implemente transições suaves no hover de todos os botões e efeitos de foco acessíveis."
  },
  {
    id: "st-2",
    name: "Clínica Sorriso & Arte",
    category: "Saúde & Odontologia",
    flaws: ["Site lento no celular (6.2s)", "Sem pixel de captação ou CRM", "Falta de formulário de agendamento rápido"],
    improvements: [
      "Página de captura premium otimizada para celulares (SEO local e Core Web Vitals)",
      "Formulário limpo de pré-agendamento de consultas médicas",
      "Perguntas Frequentes (FAQ) interativo para sanar dúvidas comuns de pacientes",
      "Seção elegante com antes e depois de procedimentos odontológicos"
    ],
    prompt: "Aja como um designer especialista em UI/UX e desenvolvedor web sênior focado no nicho de saúde e odontologia estética de alto padrão. Desenvolva o código de uma página de transformação visual para a 'Clínica Sorriso & Arte', focando na atração de pacientes para os procedimentos de Implantes e Lentes de Contato Dental.\n\n### Conceito Visual & Paleta de Cores:\n- Clean & Trusty: Utilize uma paleta sofisticada com fundo off-white (#FAFAFC), detalhes em azul-marinho profundo (#0F172A) para passar máxima credibilidade científica, e sutis acentos de dourado acetinado (#D4AF37) para representar prestígio e estética.\n- Imagens: Utilize blocos de imagens grandes com bordas arredondadas generosas (rounded-3xl) e sombras suaves para transmitir leveza e acolhimento.\n\n### Estrutura da Página de Conversão:\n1. Seção Hero: Headline focada na transformação do sorriso e resgate da autoestima ('Recupere a segurança para sorrir e mastigar com implantes dentários rápidos e indolores na Clínica Sorriso & Arte'). Subtítulo destacando a equipe de especialistas. Botão de CTA elegante escrito 'Agendar Minha Avaliação pelo WhatsApp' com ícone de calendário.\n2. Painel de Especialidades Estéticas: Cards interativos com descrições curtas e ícones modernos de cada procedimento principal (Lentes de Contato, Implantes Sem Dor, Alinhadores Invisíveis).\n3. Diferenciais da Clínica: Seção com 4 ícones destacando tecnologias de ponta como Scanner 3D Intraoral, Anestesia Computadorizada Indolor e Laboratório Próprio.\n4. Seção 'Dra. Sandra Alencar': Espaço dedicado à biografia da fundadora da clínica, com foto profissional de alta qualidade ao lado de um texto inspirador sobre sua trajetória acadêmica e profissional.\n5. FAQ Interativo: Acordeão com as 4 dúvidas mais comuns sobre implantes dentários, tempo de recuperação e custos de tratamento.\n\n### Qualidade do Código:\n- Utilize componentes estilizados inteiramente com Tailwind CSS, focando em layouts responsivos (flex-col md:flex-row) que garantam pontuação máxima no Google PageSpeed Insights."
  },
  {
    id: "st-3",
    name: "CrossFit Alpha Box",
    category: "Fitness & Academias",
    flaws: ["Sem página de captura de alunos", "Zero automação de mensagens", "Anúncios sem página de destino"],
    improvements: [
      "Página de captura com foco agressivo em agendamento de aulas experimentais",
      "Formulário integrado com envio automatizado para contatos via WhatsApp",
      "Painel com grade horária interativa e intuitiva de turmas disponíveis",
      "Mural de fotos com depoimentos e resultados transformadores da comunidade"
    ],
    prompt: "Atue como copywriter de resposta direta e especialista em desenvolvimento de Landing Pages de alta conversão para negócios locais de fitness. Crie uma página de captura agressiva, de altíssimo impacto visual, para o 'CrossFit Alpha Box', com foco na atração de novos alunos interessados em agendar uma Aula Experimental Gratuita.\n\n### Identidade Visual & Estilo:\n- Brutalismo Moderno e Alta Energia: Use fundos escuros de alta densidade (#121212), combinado com a cor verde-limão vibrante ou amarelo-neon (#D2FF26) para botões de CTA primários e badges com alto contraste, gerando atmosfera de adrenalina e foco esportivo.\n- Tipografia: Fontes grandes, robustas, itálicas e em itálico que transmitam a sensação de movimento e velocidade.\n\n### Arquitetura de Conversão Requerida:\n1. Hero Section de Alta Conversão: Título central com proposta irrecusável ('Saia da rotina de treinos chatos e conquiste o melhor condicionamento da sua vida no CrossFit Alpha Box. Reserve hoje sua Aula Experimental Gratuita e ganhe um cupom de avaliação corporal').\n2. Formulário de Captura Direto: Um formulário integrado em um card destacado com inputs minimalistas para Nome, E-mail e WhatsApp, finalizando com um botão de envio neon gigante: 'QUERO MINHA AULA EXPERIMENTAL GRATUITA'.\n3. Grade Horária Interativa: Seção contendo um seletor visual de turnos (Manhã, Tarde e Noite) exibindo os horários das aulas com indicação dinâmica de vagas remanescentes em tempo real para gerar gatilho de escassez.\n4. Seção Comunidade e Coaches: Destaque visual com fotos em carrossel dos instrutores certificados e depoimentos reais em estilo card com o antes e depois de alunos que mudaram de estilo de vida através do Box.\n\n### Otimização Técnica:\n- Use apenas Tailwind CSS com design totalmente otimizado para celulares para carregar em menos de 1 segundo."
  }
];

export const AiStrategyGenerator: React.FC = () => {
  const [selected, setSelected] = useState<BusinessStrategy>(mockStrategies[0]);
  const [analyzing, setAnalyzing] = useState(false);
  const [typedPrompt, setTypedPrompt] = useState("");
  const [copied, setCopied] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  
  const terminalRef = useRef<HTMLDivElement>(null);

  // Lock both body and html scroll when preview modal is open to completely prevent background scroll
  useEffect(() => {
    const html = document.documentElement;
    if (isPreviewOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.height = "100vh";
      html.style.overflow = "hidden";
      html.style.height = "100vh";
    } else {
      document.body.style.overflow = "";
      document.body.style.height = "";
      html.style.overflow = "";
      html.style.height = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.height = "";
      html.style.overflow = "";
      html.style.height = "";
    };
  }, [isPreviewOpen]);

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

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [typedPrompt]);

  const handleSelect = (strategy: BusinessStrategy) => {
    setAnalyzing(true);
    setTimeout(() => {
      setSelected(strategy);
      setAnalyzing(false);
      showSuccess(`Estratégia comercial gerada!`);
    }, 1200);
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(selected.prompt);
    setCopied(true);
    showSuccess("Prompt de criação copiado!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative">
      {/* Decorative ambient glows behind the heart of the product */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none animate-pulse" />

      <div className="space-y-16 relative z-10">
        
        {/* Cinematic Header section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-blue-950/80 text-blue-400 border border-blue-900/40">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              Estratégia de Conversão Ativa
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              A IA já mostra como <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-sky-300">
                fechar o cliente.
              </span>
            </h2>
            <p className="text-base text-neutral-400">
              Geramos o diagnóstico perfeito analisando a presença digital do negócio. Você recebe os pontos de falha exatos e o prompt pronto para construir uma proposta visual imbatível na IA.
            </p>
          </div>

          {/* Clean Segment Selector */}
          <div className="flex flex-wrap gap-2">
            {mockStrategies.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSelect(item)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                  selected.id === item.id && !analyzing
                    ? "bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-500/10"
                    : "bg-neutral-950/60 border-neutral-900 text-neutral-400 hover:text-white"
                }`}
              >
                {item.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Interactive Panel */}
        {analyzing ? (
          <div className="border border-neutral-900 rounded-3xl p-16 text-center flex flex-col items-center justify-center min-h-[440px] bg-neutral-950/20 backdrop-blur-md">
            <div className="relative mb-6">
              <div className="w-16 h-16 rounded-full border border-blue-500/20 border-t-blue-500 animate-spin" />
              <Bot className="w-6 h-6 text-blue-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <p className="text-sm text-neutral-300 font-bold animate-pulse">Consultando APIs e montando roteiro de venda...</p>
            <p className="text-xs text-neutral-500 mt-2">Mapeando velocidade de carregamento e pixel de tráfego.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Diagnostics details (Left 5 cols) */}
            <div className="lg:col-span-5 bg-neutral-950/45 backdrop-blur-md border border-neutral-900 rounded-3xl p-6 lg:p-8 space-y-6 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex justify-between items-start border-b border-neutral-900 pb-4">
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest block">Empresa Analisada</span>
                    <h4 className="text-xl font-bold text-white mt-1">{selected.name}</h4>
                  </div>
                  <span className="text-xs font-bold text-blue-400 bg-blue-950/60 border border-blue-900/40 px-2.5 py-1 rounded-full">
                    94% Conversão
                  </span>
                </div>

                {/* Pain Points */}
                <div className="space-y-3">
                  <span className="text-xs font-semibold text-neutral-400 block">Falhas graves localizadas:</span>
                  <div className="space-y-2">
                    {selected.flaws.map((flaw, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-red-400/90 font-medium">
                        <AlertCircle className="w-4 h-4 text-red-500/80 flex-shrink-0" />
                        <span>{flaw}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Custom AI Improvements */}
                <div className="space-y-3 pt-4 border-t border-neutral-900">
                  <span className="text-xs font-bold text-neutral-300 block">Proposta de melhorias imediatas:</span>
                  <div className="space-y-2.5">
                    {selected.improvements.map((imp, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-400">
                        <span className="p-0.5 rounded bg-blue-950 border border-blue-900 text-blue-400 mt-0.5 flex-shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{imp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-900 flex items-center gap-2 text-[11px] text-neutral-500 leading-relaxed">
                <Zap className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Roteiro calibrado para encantar o tomador de decisão.</span>
              </div>
            </div>

            {/* AI Generator prompt terminal (Right 7 cols) */}
            <div className="lg:col-span-7 bg-neutral-950 border border-neutral-900 rounded-3xl p-6 lg:p-8 flex flex-col justify-between shadow-2xl relative">
              <div className="space-y-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between border-b border-neutral-900 pb-4 flex-wrap gap-2">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    Engenharia de Prompt Ativa
                  </span>
                  
                  {/* Botão de visualização de prévia limpo e de alto destaque */}
                  <button
                    onClick={() => setIsPreviewOpen(true)}
                    className="px-5 py-3 rounded-xl text-xs font-bold uppercase transition-all flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white shadow-xl hover:scale-[1.03] active:scale-[0.98]"
                  >
                    <Eye className="w-4.5 h-4.5 text-white" />
                    Ver Exemplo de Site Completo
                  </button>
                </div>

                {/* Container de prompt padronizado com altura fixa e rolagem vertical */}
                <div 
                  ref={terminalRef}
                  className="bg-black/80 border border-neutral-900 rounded-2xl p-5 font-mono text-[11px] text-neutral-300 leading-relaxed h-[280px] relative overflow-y-auto select-all selection:bg-blue-500/30 scroll-smooth"
                >
                  <span className="absolute top-3 right-3 flex h-2.5 w-2.5 z-20">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500" />
                  </span>
                  <p className="whitespace-pre-wrap">{typedPrompt}</p>
                </div>
              </div>

              {/* Action layout */}
              <div className="mt-6 flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-neutral-900 pt-6">
                <p className="text-[11px] text-neutral-500 max-w-sm text-center sm:text-left leading-relaxed">
                  Copie o prompt e cole no v0.dev ou ChatGPT para renderizar o design em segundos.
                </p>
                
                <button
                  onClick={handleCopyPrompt}
                  className="w-full sm:w-auto py-3 px-6 bg-white hover:bg-neutral-200 text-black rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 flex-shrink-0 shadow-lg"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-neutral-700" />
                      Copiar Prompt
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>
        )}

      </div>

      {/* ==================== HIGH-FIDELITY MOBILE WEB PREVIEW OVERLAY MODAL ==================== */}
      {isPreviewOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl animate-fade-in overflow-hidden">
          {/* Backdrop to close modal */}
          <div className="absolute inset-0 cursor-zoom-out" onClick={() => setIsPreviewOpen(false)} />
          
          {/* Simulated Premium Smartphone Frame (Increased size to allow complex and dense high-end designs) */}
          <div className="bg-[#090a0f] border-[10px] border-neutral-800 rounded-[58px] w-full max-w-[430px] relative z-10 shadow-[0_0_120px_rgba(59,130,246,0.4)] overflow-hidden flex flex-col h-[880px] max-h-[96vh]">
            
            {/* Top Phone Camera Notch Island / Dynamic Island simulated */}
            <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-36 h-7 bg-black rounded-full z-50 flex items-center justify-center border border-neutral-900 shadow-md">
              <span className="w-2.5 h-2.5 bg-neutral-900 border border-neutral-800 rounded-full mr-3 animate-pulse" />
              <div className="w-16 h-1 bg-neutral-900 rounded-full" />
            </div>

            {/* Simulated browser address bar (Highly refined details) */}
            <div className="bg-neutral-950 border-b border-neutral-900 pt-12 pb-4 px-6 flex items-center justify-between relative z-40">
              <div className="flex items-center gap-1.5 text-neutral-500">
                <span className="w-2 h-2 rounded-full bg-red-500/60" />
                <span className="w-2 h-2 rounded-full bg-amber-500/60" />
                <span className="w-2 h-2 rounded-full bg-emerald-500/60" />
              </div>
              <div className="bg-neutral-900 border border-neutral-800 rounded-full py-1.5 px-4 text-[10px] font-mono text-neutral-300 truncate w-56 text-center shadow-inner flex items-center justify-center gap-1">
                <span className="text-neutral-500">https://</span>
                {selected.id === "st-1" && "sushiprime.com.br"}
                {selected.id === "st-2" && "sorrisoclean.odo.br"}
                {selected.id === "st-3" && "alphaboxcf.com"}
              </div>

              <button 
                onClick={() => setIsPreviewOpen(false)}
                className="p-1.5 rounded-full bg-neutral-900 hover:bg-neutral-850 text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated Live Mobile Viewport Container - Highly descriptive sections, multi-layered layout */}
            <div 
              className="flex-1 overflow-y-auto bg-black scrollbar-none pb-16 relative z-30"
              style={{ overscrollBehaviorY: "contain" }}
            >
              
              {selected.id === "st-1" && (
                /* 🍣 SUSHI PRIME DELUXE LONG FORMAT DESIGN PREVIEW */
                <div className="bg-black text-white font-sans text-xs space-y-12 p-6 text-left">
                  
                  {/* Brand Navigation Bar */}
                  <div className="flex justify-between items-center py-2.5 border-b border-neutral-900 pb-4">
                    <span className="font-extrabold tracking-tight text-white flex items-center gap-2 text-base">
                      🍣 Sushi<span className="text-[#FF5330] font-black">Prime</span>
                    </span>
                    <span className="text-[9px] px-3 py-1.5 rounded-full bg-orange-950/40 border border-orange-700/50 text-orange-400 font-extrabold flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-orange-400 animate-pulse" /> ABERTO AGORA
                    </span>
                  </div>

                  {/* Cinematic Hero Block */}
                  <div className="text-center py-10 space-y-6 px-4 bg-gradient-to-b from-[#1c0803] via-[#090302] to-black rounded-[32px] border border-neutral-900 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#FF5330]/10 rounded-full blur-[80px] pointer-events-none" />
                    
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-950/60 border border-orange-900/60 text-[10px] font-black text-orange-400 tracking-wider">
                      <Sparkle className="w-3.5 h-3.5 animate-spin" /> EXCLUSIVO DELIVERY SÃO PAULO
                    </span>
                    <h5 className="text-2xl font-black tracking-tight uppercase leading-none">
                      O melhor da culinária japonesa na sua mesa em até <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-orange-400 font-black">40 minutos</span>
                    </h5>
                    <p className="text-[11px] text-neutral-400 leading-relaxed max-w-xs mx-auto">
                      Ingredientes selecionados diariamente, salmão fresco de classificação internacional e sushimen especialistas. Sabor puro entregue em embalagens térmicas lacradas.
                    </p>
                    
                    {/* Pulsing high contrast action CTA */}
                    <button className="w-full py-4 px-5 bg-[#FF5330] hover:bg-orange-600 text-white font-black text-xs rounded-2xl tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-[0_6px_25px_rgba(255,83,48,0.4)] animate-bounce duration-[3000ms]">
                      <ShoppingBag className="w-4.5 h-4.5 text-white" />
                      Pedir Agora via WhatsApp - 10% OFF
                    </button>
                  </div>

                  {/* First Order Promotional Box */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-neutral-900 to-orange-950/20 border border-neutral-800 flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-orange-400 uppercase tracking-wider block">Primeira Compra?</span>
                      <p className="font-bold text-white text-xs">Use o cupom PRIME15 no chat</p>
                    </div>
                    <span className="px-3 py-1.5 rounded bg-orange-500 text-black font-black text-xs">
                      15% OFF
                    </span>
                  </div>

                  {/* Complete Interactive Menu Section */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-neutral-900 pb-2">
                      <span className="text-xs font-bold text-neutral-200 uppercase tracking-widest block">Destaques do Cardápio</span>
                      <span className="text-[10px] text-orange-400 font-semibold flex items-center gap-1">Ver todos <ChevronRight className="w-3 h-3" /></span>
                    </div>

                    <div className="space-y-4">
                      {/* Combo Premium */}
                      <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-850 flex gap-4 hover:border-neutral-800 transition-colors">
                        <span className="text-3xl p-2 bg-black rounded-xl h-fit">🍱</span>
                        <div className="space-y-1 flex-1 min-w-0">
                          <div className="flex justify-between items-center">
                            <h6 className="font-bold text-white text-xs truncate">Combo Prime Exclusivo (30 Peças)</h6>
                            <span className="text-[#FF5330] font-black whitespace-nowrap">R$ 79,90</span>
                          </div>
                          <p className="text-[10px] text-neutral-400 leading-relaxed">
                            10 Sashimis de salmão fresco, 5 niguiris, 5 uramakis, 5 hossomakis e 5 dyo de maracujá.
                          </p>
                          <span className="inline-flex items-center gap-1 text-[8px] bg-orange-950/35 px-2 py-0.5 rounded text-orange-400 font-semibold border border-orange-900/40">
                            🔥 MAIS VENDIDO
                          </span>
                        </div>
                      </div>

                      {/* Temaki Deluxe */}
                      <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-850 flex gap-4 hover:border-neutral-800 transition-colors">
                        <span className="text-3xl p-2 bg-black rounded-xl h-fit">🍣</span>
                        <div className="space-y-1 flex-1 min-w-0">
                          <div className="flex justify-between items-center">
                            <h6 className="font-bold text-white text-xs truncate">Temaki Filadélfia Grelhado</h6>
                            <span className="text-[#FF5330] font-black whitespace-nowrap">R$ 34,90</span>
                          </div>
                          <p className="text-[10px] text-neutral-400 leading-relaxed">
                            Corte nobre de salmão grelhado, cream cheese Philadelphia original, cebolinha e gergelim torrado.
                          </p>
                        </div>
                      </div>

                      {/* Hot Roll Crocante */}
                      <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-850 flex gap-4 hover:border-neutral-800 transition-colors">
                        <span className="text-3xl p-2 bg-black rounded-xl h-fit">🥢</span>
                        <div className="space-y-1 flex-1 min-w-0">
                          <div className="flex justify-between items-center">
                            <h6 className="font-bold text-white text-xs truncate">Hot Roll Especial (10 un.)</h6>
                            <span className="text-[#FF5330] font-black whitespace-nowrap">R$ 29,90</span>
                          </div>
                          <p className="text-[10px] text-neutral-400 leading-relaxed">
                            Hot roll super crocante com massa fina panko, salmão, cream cheese premium e calda de tarê da casa.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Professional Quality Badges & Pillars */}
                  <div className="p-5 rounded-[24px] bg-neutral-950 border border-neutral-900 space-y-4">
                    <span className="text-xs font-bold text-orange-400 block uppercase tracking-wide">Padrão de Qualidade Sushi Prime</span>
                    
                    <div className="grid grid-cols-2 gap-4 text-left">
                      <div className="space-y-1.5 p-3 rounded-xl bg-neutral-900/30 border border-neutral-850">
                        <span className="text-lg block">❄️</span>
                        <h6 className="font-bold text-white text-[11px]">Cadeia de Frio</h6>
                        <p className="text-[10px] text-neutral-500 leading-normal">Peixes mantidos sob temperatura controlada em todas as etapas.</p>
                      </div>

                      <div className="space-y-1.5 p-3 rounded-xl bg-neutral-900/30 border border-neutral-850">
                        <span className="text-lg block">👨‍🍳</span>
                        <h6 className="font-bold text-white text-[11px]">Sushimen Chef</h6>
                        <p className="text-[10px] text-neutral-500 leading-normal">Profissionais renomados na preparação tradicional japonesa.</p>
                      </div>
                    </div>
                  </div>

                  {/* Realistic Social Proof Section */}
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block">O que dizem no Google Meu Negócio</span>
                    
                    <div className="p-4 rounded-2xl bg-neutral-900/40 border border-neutral-850 space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-orange-950 text-orange-400 font-bold flex items-center justify-center text-[11px]">
                            RF
                          </div>
                          <div>
                            <span className="font-bold text-white block text-[11px]">Rodrigo F. Siqueira</span>
                            <span className="text-[9px] text-neutral-500 block">Local Guide • 42 avaliações</span>
                          </div>
                        </div>
                        <div className="flex gap-0.5 text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-amber-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-[11px] text-neutral-300 italic leading-relaxed">
                        "Melhor delivery da zona sul disparado. Chegou em 25 minutos, o peixe estava incrivelmente fresco e a apresentação da embalagem é de restaurante fino. Recomendo muito!"
                      </p>
                    </div>
                  </div>

                  {/* Operational & Delivery details */}
                  <div className="border-t border-neutral-900 pt-6 space-y-4 text-xs text-neutral-400">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-orange-500" />
                      <span>Entregamos na Zona Sul, Pinheiros, Jardins e região central.</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-500" />
                      <span>Todos os pedidos acompanham sachê de shoyu, hashi e gengibre fresco.</span>
                    </div>
                  </div>

                </div>
              )}

              {selected.id === "st-2" && (
                /* 🦷 CLINICA SORRISO & ARTE HIGH FIDELITY CLINICAL PRESENTATION */
                <div className="bg-[#FAF9F5] text-[#0F172A] font-sans text-xs space-y-12 p-6 text-left">
                  
                  {/* Premium Brand Header */}
                  <div className="flex justify-between items-center py-2.5 border-b border-neutral-200/60 pb-4">
                    <span className="font-extrabold text-[#0F172A] text-base flex items-center gap-1.5">
                      🦷 Sorriso<span className="text-[#C5A059] font-black">&Arte</span>
                    </span>
                    <span className="text-[10px] px-3.5 py-1.5 rounded-full bg-[#0F172A] text-white font-extrabold flex items-center gap-1">
                      <Shield className="w-3.5 h-3.5 text-[#C5A059]" /> CLÍNICA CERTIFICADA
                    </span>
                  </div>

                  {/* Cinematic Hero Presentation */}
                  <div className="text-center py-10 space-y-6 px-4 bg-white rounded-[32px] border border-neutral-200/60 shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-amber-500/5 rounded-full blur-[80px] pointer-events-none" />
                    
                    <div className="flex justify-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4.5 h-4.5 fill-[#C5A059] text-[#C5A059]" />
                      ))}
                    </div>
                    
                    <h5 className="text-2xl font-black text-[#0F172A] tracking-tight leading-snug">
                      Recupere a segurança para <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0F172A] via-[#5c4a2a] to-[#C5A059] font-black">Sorrir e Mastigar</span>
                    </h5>
                    <p className="text-[11px] text-neutral-500 leading-relaxed max-w-xs mx-auto">
                      Implantes de carga imediata e lentes de contato dental de altíssima fidelidade. Atendimento premium e exclusivo com anestesia computadorizada sem agulhas.
                    </p>
                    
                    {/* Medical appointment CTAs */}
                    <button className="w-full py-4 px-5 bg-[#0F172A] hover:bg-black text-[#FAF9F5] font-extrabold text-xs rounded-2xl shadow-lg shadow-black/10 transition-all flex items-center justify-center gap-2.5">
                      <Calendar className="w-4.5 h-4.5 text-[#C5A059]" />
                      Pré-Agendar Consulta de Avaliação
                    </button>
                  </div>

                  {/* Before / After Digital Transformations Showcase */}
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Galeria de Transformações (Casos Reais)</span>
                    
                    <div className="p-4 bg-white border border-neutral-200/50 rounded-2xl shadow-md space-y-3 text-center">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-3 bg-[#FAF9F5] rounded-xl border border-neutral-150">
                          <span className="text-[10px] text-neutral-400 block mb-1">Antes do Tratamento</span>
                          <span className="text-xl block">🦷 🚫</span>
                          <span className="block font-bold text-red-500 mt-2 text-[11px]">Insegurança Estética</span>
                        </div>
                        <div className="p-3 bg-[#0F172A] rounded-xl">
                          <span className="text-[10px] text-[#C5A059] block mb-1">Resultado Final</span>
                          <span className="text-xl block">✨ 😁</span>
                          <span className="block font-bold text-white mt-2 text-[11px]">Sorriso Perfeito</span>
                        </div>
                      </div>
                      <p className="text-[10px] text-neutral-500 italic mt-2">
                        Transformação estética realizada com 10 lentes de porcelana ultra-finas personalizadas via scanner digital.
                      </p>
                    </div>
                  </div>

                  {/* Comprehensive clinical procedures lists */}
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Especialidades e Tratamentos</span>
                    
                    <div className="space-y-3.5">
                      {/* Procedure 1 */}
                      <div className="p-4 bg-white border border-neutral-200/60 rounded-2xl shadow-sm space-y-2">
                        <div className="flex justify-between items-center border-b border-neutral-100 pb-2">
                          <span className="font-bold text-[#0F172A] text-xs">Lentes de Porcelana Premium</span>
                          <span className="px-2.5 py-0.5 rounded bg-[#FAF9F5] border border-[#C5A059]/40 text-[#C5A059] text-[9px] font-black">ESTÉTICA DE ELITE</span>
                        </div>
                        <p className="text-[10px] text-neutral-500 leading-relaxed">
                          Folhas de porcelana de apenas 0.3mm aplicadas com desgaste mínimo dos dentes. Correção imediata de cor, formato e espaçamento em tempo recorde.
                        </p>
                      </div>

                      {/* Procedure 2 */}
                      <div className="p-4 bg-white border border-neutral-200/60 rounded-2xl shadow-sm space-y-2">
                        <div className="flex justify-between items-center border-b border-neutral-100 pb-2">
                          <span className="font-bold text-[#0F172A] text-xs">Implantes de Carga Imediata</span>
                          <span className="px-2.5 py-0.5 rounded bg-[#FAF9F5] border border-[#C5A059]/40 text-[#C5A059] text-[9px] font-black">REABILITAÇÃO ORAL</span>
                        </div>
                        <p className="text-[10px] text-neutral-500 leading-relaxed">
                          Recuperação total dos dentes ausentes com pinos de titânio de alta pureza e coroas fixas em até 48 horas. Conforto total na mastigação.
                        </p>
                      </div>

                      {/* Procedure 3 */}
                      <div className="p-4 bg-white border border-neutral-200/60 rounded-2xl shadow-sm space-y-2">
                        <div className="flex justify-between items-center border-b border-neutral-100 pb-2">
                          <span className="font-bold text-[#0F172A] text-xs">Alinhadores Invisíveis</span>
                          <span className="px-2.5 py-0.5 rounded bg-[#FAF9F5] border border-[#C5A059]/40 text-[#C5A059] text-[9px] font-black">ALINHAMENTO</span>
                        </div>
                        <p className="text-[10px] text-neutral-500 leading-relaxed">
                          Correção do posicionamento dos dentes sem o desconforto de aparelhos metálicos tradicionais. Totalmente transparente e removível.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Scientific Technology & Safety Pillars */}
                  <div className="p-5 bg-[#FAF9F5] border border-neutral-200 rounded-3xl space-y-4 shadow-inner">
                    <span className="text-xs font-bold text-[#0F172A] block uppercase">Tecnologia Avançada Sorriso & Arte</span>
                    
                    <div className="space-y-3.5 text-[11px] text-neutral-600">
                      <div className="flex items-start gap-3">
                        <span className="p-1 rounded bg-[#0F172A] text-white font-bold text-[10px]">1</span>
                        <p><strong className="text-[#0F172A]">Scanner Intraoral 3D:</strong> Chega de moldagens com massas desconfortáveis. Mapeamento digital de alta precisão em menos de 3 minutos.</p>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <span className="p-1 rounded bg-[#0F172A] text-white font-bold text-[10px]">2</span>
                        <p><strong className="text-[#0F172A]">Laboratório Próprio:</strong> Protéticos integrados ao estúdio que moldam e ajustam os trabalhos estéticos de forma instantânea para você.</p>
                      </div>
                    </div>
                  </div>

                  {/* Dr Bio / Specialist Profile */}
                  <div className="p-5 bg-[#F2EFE9] rounded-3xl border border-neutral-200/50 flex items-start gap-4">
                    <span className="text-3xl p-3 bg-white rounded-2xl shadow-sm">👩‍⚕️</span>
                    <div className="space-y-1">
                      <h6 className="font-extrabold text-[#0F172A] text-xs">Dra. Sandra Alencar</h6>
                      <p className="text-[9px] text-[#C5A059] font-black uppercase tracking-wider">CRO-RJ 29.102 / Diretora Clínica</p>
                      <p className="text-[10px] text-neutral-500 leading-relaxed">
                        Mestra em Reabilitação Oral e Implantodontia pela USP com especializações internacionais nos Estados Unidos. Mais de 4.000 sorrisos transformados.
                      </p>
                    </div>
                  </div>

                  {/* Interactive FAQs for Medical Patients */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Dúvidas Frequentes dos Pacientes</span>
                    
                    <div className="p-3 bg-white border border-neutral-200 rounded-xl space-y-1.5 text-[11px]">
                      <span className="font-bold text-[#0F172A] block">O tratamento de implantes dói?</span>
                      <p className="text-neutral-500 leading-relaxed">Não. Com as nossas técnicas modernas de sedação consciente e anestesia eletrônica sem agulhas, o procedimento é totalmente indolor.</p>
                    </div>
                  </div>

                  {/* Clinical Footer Details */}
                  <div className="border-t border-neutral-200/80 pt-6 space-y-3 text-[11px] text-neutral-500">
                    <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#C5A059]" /> Av. das Américas, 4200 - Barra da Tijuca, Rio de Janeiro</p>
                    <p className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Registro Anvisa nº 812930129 / Ambiente 100% esterilizado</p>
                  </div>

                </div>
              )}

              {selected.id === "st-3" && (
                /* 🏋️ CROSSFIT ALPHA BOX ACCELERATED BRUTALIST PRESENTATION */
                <div className="bg-[#0b0b0b] text-white font-mono text-xs space-y-12 p-6 text-left">
                  
                  {/* Raw Brutalist Header */}
                  <div className="flex justify-between items-center py-2.5 border-b border-neutral-900 pb-4">
                    <span className="font-black italic text-[#D2FF26] text-base flex items-center gap-1.5">
                      ⚡ ALPHA BOX
                    </span>
                    <span className="text-[9px] px-3 py-1 rounded bg-[#D2FF26] text-black font-extrabold tracking-wider uppercase">
                      GO FOR IT
                    </span>
                  </div>

                  {/* Brutalist high energy Hero Block */}
                  <div className="text-center py-10 space-y-6 bg-gradient-to-b from-neutral-950 via-neutral-900 to-black border-2 border-[#D2FF26]/30 rounded-[32px] p-5 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#D2FF26]/5 rounded-full blur-[80px] pointer-events-none" />
                    
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase text-[#D2FF26] border border-[#D2FF26]/40 px-3.5 py-1.5 rounded">
                      [ TREINAMENTO DE ALTA INTENSIDADE ]
                    </span>
                    
                    <h5 className="text-2xl font-black italic tracking-tighter uppercase leading-none text-white">
                      SAIA DA ROTINA DE TREINOS CHATOS HOJE MESMO
                    </h5>
                    
                    <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
                      Treine em comunidade, conquiste força física real e alcance sua melhor forma sob a mentoria de coaches campeões de CrossFit.
                    </p>
                    
                    {/* Simulated aggressive button */}
                    <button className="w-full py-4 px-6 bg-[#D2FF26] hover:bg-lime-400 text-black font-black text-xs tracking-wider uppercase rounded-2xl transition-transform hover:scale-[1.01] shadow-[0_6px_25px_rgba(210,255,38,0.3)] flex items-center justify-center gap-2">
                      <Dumbbell className="w-4.5 h-4.5 text-black animate-bounce" />
                      QUERO AULA EXPERIMENTAL GRÁTIS
                    </button>
                  </div>

                  {/* Interactive Schedules Grid */}
                  <div className="space-y-4">
                    <span className="text-xs text-[#D2FF26] uppercase tracking-wider block font-black">// HORÁRIOS DE TURMAS DISPONÍVEIS</span>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3.5 bg-neutral-950 border border-neutral-900 rounded-xl text-center shadow-inner">
                        <span className="block text-[10px] text-neutral-500 font-sans">Manhã</span>
                        <span className="block text-[#D2FF26] font-bold text-xs mt-1">06:00h</span>
                      </div>
                      <div className="p-3.5 bg-[#D2FF26] rounded-xl text-center text-black">
                        <span className="block text-[10px] font-sans font-black">Almoço</span>
                        <span className="block font-black text-xs mt-1">12:00h</span>
                      </div>
                      <div className="p-3.5 bg-neutral-950 border border-neutral-900 rounded-xl text-center shadow-inner">
                        <span className="block text-[10px] text-neutral-500 font-sans">Noite</span>
                        <span className="block text-[#D2FF26] font-bold text-xs mt-1">19:30h</span>
                      </div>
                    </div>
                  </div>

                  {/* Transformation statistics and achievements */}
                  <div className="p-5 bg-neutral-950 border border-neutral-900 rounded-2xl space-y-4">
                    <span className="text-[10px] font-black text-neutral-400 uppercase tracking-widest block">// NOSSOS RESULTADOS REAIS</span>
                    
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="p-3 rounded bg-neutral-900/60 border border-neutral-850">
                        <span className="text-xl font-extrabold text-[#D2FF26] block">-12kg</span>
                        <span className="text-[10px] text-neutral-400 font-sans mt-1 block">Média de queima de gordura em 90 dias</span>
                      </div>
                      <div className="p-3 rounded bg-neutral-900/60 border border-neutral-850">
                        <span className="text-xl font-extrabold text-[#D2FF26] block">+30%</span>
                        <span className="text-[10px] text-neutral-400 font-sans mt-1 block">Ganho médio de massa muscular magra</span>
                      </div>
                    </div>
                  </div>

                  {/* Meet the Coaches with Credentials */}
                  <div className="space-y-4">
                    <span className="text-xs text-neutral-500 uppercase tracking-wider block font-bold">// COACHES CERTIFICADOS</span>
                    
                    <div className="space-y-3">
                      <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-850 flex items-center gap-4">
                        <span className="text-3xl p-2 bg-black rounded-lg">🏋️‍♂️</span>
                        <div className="space-y-0.5">
                          <span className="font-bold text-white block text-xs">Coach Marcos Alpha</span>
                          <span className="text-[9px] text-[#D2FF26] block uppercase tracking-wider">CrossFit L3 Certified Trainer</span>
                          <p className="text-[10px] text-neutral-500 font-sans mt-1">Especialista em LPO e Condicionamento de Alta Performance.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Box Amenities / Premium Structure */}
                  <div className="p-5 bg-neutral-900/30 border border-neutral-900 rounded-2xl space-y-4">
                    <span className="text-xs font-bold text-[#D2FF26] block uppercase">// ESTRUTURA E DIFERENCIAIS</span>
                    <div className="space-y-3 font-sans text-xs text-neutral-400">
                      <div className="flex items-center gap-2.5 text-white font-bold">
                        <Trophy className="w-4.5 h-4.5 text-[#D2FF26] flex-shrink-0" />
                        <span>Equipamentos oficiais homologados internacionais</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-white font-bold">
                        <MapPin className="w-4.5 h-4.5 text-[#D2FF26] flex-shrink-0" />
                        <span>Espaço amplo de 800m² com vestiários completos</span>
                      </div>
                    </div>
                  </div>

                </div>
              )}

            </div>

            {/* Bottom Simulated Home Bar Indicator */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-neutral-700 rounded-full z-50" />
          </div>
        </div>
      )}

    </div>
  );
};

export default AiStrategyGenerator;