"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, Check, Copy, Terminal, Bot, Zap, AlertCircle, 
  Eye, Smartphone, X, MessageSquare, Star, Clock, Heart, 
  Calendar, Shield, Trophy, Dumbbell, MapPin, Award, ArrowRight, UserCheck, Play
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
    prompt: "Atue como um Engenheiro de Front-end Sênior especialista em CRO (Conversion Rate Optimization). Desenvolva o código completo de uma Landing Page Mobile-First de altíssima performance para o restaurante 'Sushi Prime Delivery'. \n\n### Diretrizes Visuais & Estética:\n- Tema Dark de Luxo: Utilize fundos em tons de preto absoluto (#000000) e cinza-grafite profundo (#0B0B0B), com detalhes metálicos, bordas sutis e glows elétricos na cor laranja-salmão premium (#FF5330) para destacar botões e elementos interativos.\n- Tipografia: Sem-serifa moderna, com headlines robustas in caixa alta e espaçamento condensado.\n\n### Arquitetura de Componentes Necessária:\n1. Hero Section: Título ultra-persuasivo focado na velocidade do delivery ('O melhor da culinária japonesa na sua mesa em até 40 minutos com ingredientes frescos selecionados'), acompanhado de um botão de CTA gigante e pulsante escrito 'Pedir Agora via WhatsApp - Ganhe 10% OFF' com ícone de WhatsApp.\n2. Carrossel de Destaques: Exibição visual dos 4 pratos mais vendidos com preços, selos de desconto e botões individuais de adição direta ao carrinho de compras fictício.\n3. Seção 'Por que o Sushi Prime?': Grid de 3 colunas detalhando os pilares da marca (Ingredientes Frescos, Entrega Segura em Embalagens Térmicas, Sushimen Especialistas).\n4. Seção de Avaliações (Prova Social): Carrossel minimalista contendo 3 depoimentos reais extraídos do Google, incluindo estrelas douradas e fotos dos clientes.\n5. Rodapé: Links rápidos para o Instagram oficial, horário de funcionamento e endereço do hub de delivery físico.\n\n### Tecnologias e Estilização:\n- Escreva código HTML/TSX limpo usando classes utilitárias do Tailwind CSS.\n- Implemente transições suaves no hover de todos os botões e efeitos de foco acessíveis."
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
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-semibold block">Empresa Analisada</span>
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
                  
                  {/* Botão de visualização de prévia limpo e minimalista */}
                  <button
                    onClick={() => setIsPreviewOpen(true)}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold uppercase transition-all flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/15 hover:scale-[1.03] active:scale-[0.98]"
                  >
                    <Eye className="w-4.5 h-4.5 text-white" />
                    Ver Prévia do Site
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
          
          {/* Simulated Premium Smartphone Frame (Increased width to 460px and height to 860px for a massive high-end layout) */}
          <div className="bg-[#0b0c10] border-[8px] border-neutral-800 rounded-[64px] w-full max-w-[460px] relative z-10 shadow-[0_0_120px_rgba(59,130,246,0.35)] overflow-hidden flex flex-col h-[860px] max-h-[94vh]">
            
            {/* Top Phone Camera Notch Island */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-36 h-7 bg-black rounded-full z-50 flex items-center justify-center border border-neutral-900">
              <span className="w-3 h-3 bg-neutral-900 border border-neutral-800 rounded-full mr-2" />
              <span className="w-2.5 h-1.5 bg-blue-900/40 rounded-full" />
            </div>

            {/* Simulated browser header */}
            <div className="bg-neutral-950 border-b border-neutral-900 pt-12 pb-4 px-8 flex items-center justify-between relative z-40">
              <div className="bg-neutral-900 border border-neutral-800 rounded-full py-2 px-6 text-xs font-mono text-neutral-300 truncate w-56 text-center shadow-inner">
                {selected.id === "st-1" && "sushiprime.com.br"}
                {selected.id === "st-2" && "sorrisoclean.odo.br"}
                {selected.id === "st-3" && "alphaboxcf.com"}
              </div>

              <button 
                onClick={() => setIsPreviewOpen(false)}
                className="p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated Live Mobile Viewport Container - OVERSCROLL CONTAINED PREVENTS BACKGROUND SCROLL BUG */}
            <div 
              className="flex-1 overflow-y-auto bg-[#050505] scrollbar-none pb-12 relative z-30"
              style={{ overscrollBehaviorY: "contain" }}
            >
              {selected.id === "st-1" && (
                /* SUSHI PRIME LUXURY DARK DESIGN PREVIEW */
                <div className="bg-[#000000] text-white font-sans text-sm space-y-10 p-6 text-left">
                  {/* Header / Brand */}
                  <div className="flex justify-between items-center py-3 border-b border-neutral-900/80 pb-4">
                    <span className="font-extrabold tracking-tight text-white flex items-center gap-2 text-lg">
                      🍣 Sushi<span className="text-[#FF5330] font-black">Prime</span>
                    </span>
                    <span className="text-xs px-3.5 py-1.5 rounded-full bg-orange-950/50 border border-orange-700/50 text-orange-400 font-extrabold flex items-center gap-2">
                      <Clock className="w-4 h-4 text-orange-400 animate-pulse" /> ABERTO AGORA
                    </span>
                  </div>

                  {/* Cinematic Hero */}
                  <div className="text-center py-10 space-y-6 px-4 bg-gradient-to-b from-[#1c0803] via-[#0b0301] to-black rounded-[32px] border border-neutral-900 relative overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#FF5330]/15 rounded-full blur-[80px] pointer-events-none" />
                    
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-950/60 border border-orange-900/60 text-xs font-bold text-orange-400 tracking-wider">
                      ★ DELIVERY PREMIUM DE SUSHIS
                    </span>
                    <h5 className="text-2xl sm:text-3xl font-black tracking-tight uppercase leading-tight">
                      O Melhor do Japão na Sua Mesa em até <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-400 font-extrabold">40 Minutos</span>
                    </h5>
                    <p className="text-sm text-neutral-400 leading-relaxed max-w-xs mx-auto">
                      Ingredientes premium de classificação internacional selecionados diariamente por sushimen especialistas. Sabor puro e peixe fresco.
                    </p>
                    
                    {/* Highly polished glow button */}
                    <button className="w-full py-4 px-6 bg-[#FF5330] hover:bg-orange-600 text-white font-black text-sm rounded-2xl tracking-wider uppercase transition-all flex items-center justify-center gap-2.5 shadow-[0_6px_25px_rgba(255,83,48,0.4)]">
                      <MessageSquare className="w-5 h-5 text-white" />
                      Pedir via WhatsApp (10% OFF)
                    </button>
                  </div>

                  {/* High Quality Menu grid */}
                  <div className="space-y-5">
                    <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest block">Mais Pedidos de Hoje</span>
                    <div className="grid grid-cols-2 gap-4">
                      {/* Product Item 1 */}
                      <div className="p-4 rounded-3xl bg-neutral-900/40 border border-neutral-850/80 text-center flex flex-col justify-between hover:border-neutral-800 transition-all duration-300">
                        <div className="space-y-2">
                          <span className="text-4xl block">🍣</span>
                          <span className="block font-bold text-neutral-200 text-base">Temaki Filadélfia</span>
                          <p className="text-xs text-neutral-500 leading-normal">Salmão premium fresco, cream cheese autêntico e cebolinha fina.</p>
                        </div>
                        <span className="block text-[#FF5330] font-black text-base mt-4">R$ 29,90</span>
                      </div>
                      
                      {/* Product Item 2 */}
                      <div className="p-4 rounded-3xl bg-neutral-900/40 border border-neutral-850/80 text-center flex flex-col justify-between hover:border-neutral-800 transition-all duration-300">
                        <div className="space-y-2">
                          <span className="text-4xl block">🥢</span>
                          <span className="block font-bold text-neutral-200 text-base">Combo 20 Peças</span>
                          <p className="text-xs text-neutral-500 leading-normal">Hossomaki, uramaki de salmão, niguiri e sashimis finos.</p>
                        </div>
                        <span className="block text-[#FF5330] font-black text-base mt-4">R$ 54,90</span>
                      </div>
                    </div>
                  </div>

                  {/* Why Us Cards */}
                  <div className="p-5 rounded-3xl bg-neutral-900/20 border border-neutral-900 space-y-4">
                    <span className="text-xs font-bold text-orange-400 block uppercase tracking-wide">Qualidade Garantida</span>
                    <div className="flex items-start gap-3.5 text-xs">
                      <span className="text-orange-500 font-bold text-base">✔</span>
                      <p className="text-neutral-400"><strong className="text-white">Embalagens Térmicas:</strong> Seu pedido chega na temperatura perfeita e impecável para o consumo.</p>
                    </div>
                    <div className="flex items-start gap-3.5 text-xs">
                      <span className="text-orange-500 font-bold text-base">✔</span>
                      <p className="text-neutral-400"><strong className="text-white">Preparo Artesanal:</strong> Elaborado sob demanda após a compra por sushimen especialistas.</p>
                    </div>
                  </div>
                </div>
              )}

              {selected.id === "st-2" && (
                /* SORRISO & ARTE DE LUXO CLEAN BLUE/GOLD MOCKUP */
                <div className="bg-[#FAF9F5] text-[#0F172A] font-sans text-sm space-y-10 p-6 text-left">
                  {/* Navbar header */}
                  <div className="flex justify-between items-center py-3 border-b border-neutral-200/80 pb-4">
                    <span className="font-extrabold text-[#0F172A] text-lg flex items-center gap-2">
                      🦷 Sorriso<span className="text-[#C5A059] font-black">&Arte</span>
                    </span>
                    <span className="text-xs px-3.5 py-1.5 rounded-full bg-[#0F172A] text-white font-extrabold flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-[#C5A059]" /> CLÍNICA PREMIUM
                    </span>
                  </div>

                  {/* Hero presentation with gold accents */}
                  <div className="text-center py-10 space-y-6 px-4 bg-white rounded-[32px] border border-neutral-200/60 shadow-md relative overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="flex justify-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4.5 h-4.5 fill-[#C5A059] text-[#C5A059]" />
                      ))}
                    </div>
                    
                    <h5 className="text-2xl font-black text-[#0F172A] tracking-tight leading-snug">
                      Recupere a Segurança para <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0F172A] to-[#C5A059] font-black">Sorrir e Mastigar</span>
                    </h5>
                    <p className="text-sm text-neutral-500 leading-relaxed max-w-xs mx-auto">
                      Implantes rápidos, lentes de contato e tratamentos estéticos de altíssimo padrão com tecnologia indolor integrada.
                    </p>
                    
                    <button className="w-full py-4 px-6 bg-[#0F172A] hover:bg-black text-[#FAF9F5] font-extrabold text-sm rounded-2xl shadow-lg shadow-black/10 transition-all flex items-center justify-center gap-2.5">
                      <Calendar className="w-5 h-5 text-[#C5A059]" />
                      Agendar Consulta no WhatsApp
                    </button>
                  </div>

                  {/* Specialties grid */}
                  <div className="space-y-4">
                    <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">Nossos Procedimentos</span>
                    <div className="p-5 bg-white border border-neutral-200/60 rounded-3xl shadow-md space-y-4">
                      <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                        <div>
                          <span className="font-bold text-[#0F172A] text-sm">Lentes de Contato Dental</span>
                          <span className="block text-xs text-neutral-400 mt-1">Estética rápida, harmônica e indolor.</span>
                        </div>
                        <span className="text-[#C5A059] font-bold text-sm">★ Premium</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-bold text-[#0F172A] text-sm">Implantes Dentários</span>
                          <span className="block text-xs text-neutral-400 mt-1">Reabilitação oral rápida e confortável.</span>
                        </div>
                        <span className="text-[#C5A059] font-bold text-sm">★ Tecnologia</span>
                      </div>
                    </div>
                  </div>

                  {/* Doctor Bio section */}
                  <div className="p-5 bg-[#F2EFE9] rounded-3xl border border-neutral-200/50 flex items-center gap-4 shadow-sm">
                    <div className="w-14 h-14 rounded-full bg-neutral-300 border border-white flex items-center justify-center text-2xl shadow-inner">
                      👩‍⚕️
                    </div>
                    <div className="text-left space-y-0.5">
                      <h6 className="font-bold text-[#0F172A] text-sm">Dra. Sandra Alencar</h6>
                      <p className="text-xs text-[#C5A059] font-bold">CRO-RJ 29.102 / Responsável Técnica</p>
                      <p className="text-xs text-neutral-500 mt-1">Mestra em Ortodontia e Estética Avançada pela USP.</p>
                    </div>
                  </div>
                </div>
              )}

              {selected.id === "st-3" && (
                /* CROSSFIT ALPHA BOX ACCELERATED BRUTALIST DESIGN */
                <div className="bg-[#0e0e0e] text-white font-mono text-sm space-y-10 p-6 text-left">
                  {/* Navbar header */}
                  <div className="flex justify-between items-center py-3.5 border-b border-neutral-900 pb-4">
                    <span className="font-black italic text-[#D2FF26] text-lg flex items-center gap-2">
                      ⚡ ALPHA BOX
                    </span>
                    <span className="text-[10px] px-3.5 py-1.5 rounded bg-[#D2FF26] text-black font-extrabold tracking-wider uppercase">
                      GO FOR IT
                    </span>
                  </div>

                  {/* Brutalist energy block */}
                  <div className="text-center py-10 space-y-6 bg-gradient-to-b from-neutral-950 via-neutral-900 to-black border border-neutral-850 rounded-[32px] p-5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#D2FF26]/5 rounded-full blur-[80px] pointer-events-none" />
                    
                    <span className="inline-flex items-center gap-2 text-xs font-black uppercase text-[#D2FF26] border border-[#D2FF26]/40 px-3.5 py-1 rounded">
                      [ TREINAMENTO DE ALTA INTENSIDADE ]
                    </span>
                    
                    <h5 className="text-2xl font-black italic tracking-tighter uppercase leading-none text-white">
                      SAIA DA ROTINA DE TREINOS CHATOS HOJE MESMO
                    </h5>
                    
                    <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                      Treine em comunidade, conquiste força bruta e o melhor condicionamento físico com acompanhamento individual de alta performance.
                    </p>
                    
                    {/* Simulated aggressive button */}
                    <button className="w-full py-4 px-6 bg-[#D2FF26] text-black font-black text-sm tracking-wider uppercase rounded-2xl transition-transform hover:scale-[1.01] shadow-[0_6px_25px_rgba(210,255,38,0.3)] flex items-center justify-center gap-2">
                      <Dumbbell className="w-5 h-5 text-black animate-bounce" />
                      QUERO AULA EXPERIMENTAL GRÁTIS
                    </button>
                  </div>

                  {/* Interactive Schedules Grid mockup */}
                  <div className="space-y-4">
                    <span className="text-xs text-neutral-500 uppercase tracking-widest block font-bold">Grade Horária de Turmas</span>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3 bg-neutral-900 border border-neutral-850 rounded-2xl text-center shadow-inner">
                        <span className="block text-xs text-neutral-400 font-sans">Manhã</span>
                        <span className="block text-[#D2FF26] font-bold text-sm mt-1.5">06h / 08h</span>
                      </div>
                      <div className="p-3 bg-[#D2FF26] rounded-2xl text-center text-black shadow-md">
                        <span className="block text-xs font-sans font-bold">Almoço</span>
                        <span className="block font-black text-sm mt-1.5">12h / 13h</span>
                      </div>
                      <div className="p-3 bg-neutral-900 border border-neutral-850 rounded-2xl text-center shadow-inner">
                        <span className="block text-xs text-neutral-400 font-sans">Noite</span>
                        <span className="block text-[#D2FF26] font-bold text-sm mt-1.5">18h / 20h</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick features list */}
                  <div className="space-y-4 font-sans text-xs text-neutral-400 border-t border-neutral-900 pt-6">
                    <div className="flex items-center gap-3 text-white font-bold">
                      <Trophy className="w-5 h-5 text-[#D2FF26]" />
                      <span>Coaches Certificados nível L1 e L2 do CrossFit</span>
                    </div>
                    <div className="flex items-center gap-3 text-white font-bold">
                      <MapPin className="w-5 h-5 text-[#D2FF26]" />
                      <span>Vestiários Premium e Estacionamento Grátis para Alunos</span>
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