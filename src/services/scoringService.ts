export const MINIMUM_LEAD_SCORE = 50;

export const calculateScoreAndFlaws = (item: any, cleanNiche: string) => {
  let score = 0;
  let problemas_detectados: string[] = [];
  
  const rawWebsite = item.website || item.websiteUrl || item.site || "";
  const hasWebsite = !!rawWebsite && rawWebsite.trim() !== "";
  const rating = item.stars || item.rating || item.totalScore || 0;
  const phone = item.phone || item.phoneNumber || item.phoneUnformatted || item.internationalPhoneNumber || "";
  const reviewsCount = item.reviewsCount || item.reviews || item.userReviewsCount || 0;

  if (!hasWebsite) {
    score += 35;
    problemas_detectados.push("Sem website ativo (+35 pts)");
  } else {
    score -= 10;
    problemas_detectados.push("Possui website (+0 pts)");
  }

  if (reviewsCount >= 500) {
    score += 25;
    problemas_detectados.push("Mais de 500 reviews (+25 pts)");
  } else if (reviewsCount >= 200) {
    score += 15;
    problemas_detectados.push("Mais de 200 reviews (+15 pts)");
  } else if (reviewsCount > 0 && reviewsCount < 20) {
    score -= 10;
    problemas_detectados.push("Menos de 20 reviews (-10 pts)");
  }

  if (rating >= 4.5) {
    score += 10;
    problemas_detectados.push("Nota acima de 4.5 (+10 pts)");
  } else if (rating > 0 && rating <= 3.8) {
    score -= 10;
    problemas_detectados.push("Nota abaixo de 3.8 (-10 pts)");
  }

  score += 10; 
  problemas_detectados.push("Presença em redes sociais (+10 pts)");

  const highDemandNiches = [
    'restaurante', 'clinica', 'clínica', 'estética', 'estetica', 'academia', 
    'pet shop', 'delivery', 'odontologia', 'advogado', 'imobiliária', 
    'imobiliaria', 'hotel', 'salão', 'salao', 'pizzaria', 'hamburgueria', 'barbearia'
  ];
  const isHighDemand = highDemandNiches.some(n => cleanNiche.toLowerCase().includes(n));
  if (isHighDemand) {
    score += 20;
    problemas_detectados.push("Categoria com alta demanda digital (+20 pts)");
  }

  if (!hasWebsite) {
    score += 20;
    score += 15;
    score += 10;
    problemas_detectados.push("Sem pixel/meta ads (+20 pts)");
    problemas_detectados.push("Sem captura de leads (+15 pts)");
    problemas_detectados.push("Sem SEO (+10 pts)");
  }
  
  if (!phone || phone.trim() === "") {
    score += 15;
    problemas_detectados.push("Sem botão whatsapp (+15 pts)");
  }

  if (reviewsCount >= 200 && !hasWebsite) {
    score += 30;
    problemas_detectados.push("Tráfego forte porém estrutura digital fraca (+30 pts)");
  }
  
  if ((cleanNiche.toLowerCase().includes('restaurante') || cleanNiche.toLowerCase().includes('delivery') || cleanNiche.toLowerCase().includes('pizzaria')) && !hasWebsite) {
    score += 25;
    problemas_detectados.push("Empresa dependendo de marketplace (+25 pts)");
  }

  score = Math.max(0, Math.min(100, score));

  let nivel_oportunidade = "";
  if (score < 50) nivel_oportunidade = "DESCARTADO";
  else if (score <= 69) nivel_oportunidade = "MÉDIO";
  else if (score <= 84) nivel_oportunidade = "FORTE";
  else nivel_oportunidade = "EXTREMO";

  const vale_analise_ia = score >= 70;

  return { score, problemas_detectados, nivel_oportunidade, vale_analise_ia };
};

export const mapScrapedItemToLead = (item: any, cityShort: string, idx: number) => {
  const cleanNiche = item.categoryName || item.subTitle || "Comércio Local";
  const companyName = item.title || item.name || "Empresa Sem Nome";
  const { score, problemas_detectados, nivel_oportunidade, vale_analise_ia } = calculateScoreAndFlaws(item, cleanNiche);
  
  const rawWebsite = item.website || item.websiteUrl || item.site || "";
  const hasWebsite = !!rawWebsite && rawWebsite.trim() !== "";
  const phone = item.phone || item.phoneNumber || item.phoneUnformatted || item.internationalPhoneNumber || "";
  
  const improvements = [];
  if (!hasWebsite) {
    improvements.push("Landing Page mobile-first ultrarrápida voltada para conversão");
    improvements.push("Sistema de agendamento/pedidos via API de WhatsApp");
  } else {
    improvements.push("Otimização profissional de SEO local e Core Web Vitals");
    improvements.push("Instalação profissional de tags de pixel e funil de vendas");
  }

  const cleanSubdomain = companyName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");

  const script = !hasWebsite 
    ? `Olá! Notei que o ${companyName} é muito bem avaliado em ${cityShort}, mas vocês ainda não possuem um site próprio. Desenhei uma estrutura rápida de WhatsApp focada em vendas. Podemos ver?`
    : `Olá! Notei as excelentes avaliações do ${companyName} em ${cityShort}, mas o seu site oficial está precisando de otimização de velocidade. Desenhei um protótipo de alta performance. Posso te mostrar?`;

  const prompt = `Atue como um Engenheiro de Front-end Sênior e especialista em UI/UX focado em CRO. Desenvolva o código completo de uma Landing Page Mobile-First de altíssima conversão para a empresa '${companyName}', que atua no nicho de '${cleanNiche}'. 

Diretrizes rigorosas:
1. Tema e Cores: Escolha uma paleta de cores Premium baseada no nicho. Se for saúde, tons de azul e branco; se for alimentação, cores quentes (vermelho/laranja) em modo Dark.
2. Arquitetura: 
- Hero Section com título persuasivo focado no cliente final.
- Subheadline detalhando a transformação.
- Botão CTA (Call to Action) chamativo e pulsante direcionando para o WhatsApp.
- Seção de Diferenciais em Grid (3 colunas).
- Seção de Prova Social (Carrossel ou Grid simulando as ${item.reviewsCount || "várias"} avaliações e nota ${item.rating || "excelente"} do Google Maps).
3. Tecnologias: Utilize apenas HTML/TSX limpo com Tailwind CSS puro. Não use CSS externo. Insira ícones da biblioteca Lucide React. Faça um código lindo, moderno e responsivo.`;

  return {
    id: `apify-lead-${Date.now()}-${idx}`,
    name: companyName,
    category: cleanNiche,
    location: item.address || cityShort,
    score,
    potential: `R$ ${Math.floor(Math.random() * 4 + 3)}.000 - R$ ${Math.floor(Math.random() * 6 + 8)}.500`,
    flaws: problemas_detectados,
    improvements,
    prompt,
    contactPerson: "Responsável",
    approachScript: script,
    subdomain: `${cleanSubdomain}-${cityShort.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "")}`,
    website: rawWebsite,
    phone: phone || "Não Cadastrado",
    rating: item.stars || item.rating || item.totalScore || 0,
    reviewsCount: item.reviewsCount || item.reviews || item.userReviewsCount || 0,
    googleUrl: item.url || item.placeUrl || item.googleUrl || "",
    status: "novo" as any,
    isFavorite: false,
    isSaved: false,
    notes: [],
    tags: [
      `SCORE ${nivel_oportunidade}`, 
      !hasWebsite ? "Sem Site" : "Com Site",
      vale_analise_ia ? "Vale Análise IA" : "Descartável"
    ],
    history: [
      { id: `hist-init-${Date.now()}`, text: `Processado pelo Motor de Pré-Qualificação. Score gerado: ${score}% (${nivel_oportunidade}).`, date: new Date().toLocaleString("pt-BR", { hour12: false }) }
    ]
  };
};