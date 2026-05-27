import { getScrapeCache, setScrapeCache } from "./cacheService";
import { isDuplicateLead } from "./duplicateService";
import { MINIMUM_LEAD_SCORE, mapScrapedItemToLead } from "./scoringService";

export const runSmartScraping = async (
  niche: string, 
  city: string, 
  limit: number, 
  existingLeads: any[]
) => {
  let metrics = { cacheHit: false, duplicatedAvoided: 0, lowScoreAvoided: 0, apiCallsSaved: 0 };
  let rawData = getScrapeCache(niche, city);
  
  if (rawData) {
    metrics.cacheHit = true;
    metrics.apiCallsSaved = 1;
  } else {
    // AbortController para timeout estrito de 20s. 
    // Se o Apify não responder, não geramos lixo, apenas lançamos erro.
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    try {
      // Pede limit * 3 ao Apify para garantir que, após o filtro de lixo (<50 score) e duplicados, sobre algo útil.
      const response = await fetch("https://rjpcakkwqyifkcesxplv.supabase.co/functions/v1/apify-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ niche: niche === "Qualquer Nicho" ? "restaurant" : niche, city, limit: limit * 3 }), 
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Erro do servidor: ${response.status}`);
      }

      const data = await response.json();
      rawData = data.items || [];

      if (rawData.length > 0) {
        setScrapeCache(niche, city, rawData);
      } else {
        throw new Error("A busca foi concluída, mas nenhum estabelecimento real foi encontrado na região.");
      }
    } catch (error: any) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new Error("A busca demorou muito para responder (Timeout). Nenhum saldo foi descontado.");
      }
      // Repassa o erro exato para o front-end exibir
      throw error; 
    }
  }

  const finalLeads = [];
  const cityShort = city.split(",")[0];
  let consecutiveLowScore = 0;

  for (let i = 0; i < rawData.length; i++) {
    if (finalLeads.length >= limit) break; // Para exatamente no limite que o usuário pediu
    
    // Proteção de qualidade: Se vierem 10 lixos seguidos, encerra a busca com o que já tem
    if (consecutiveLowScore >= 10) break;

    const item = rawData[i];
    const mappedLead = mapScrapedItemToLead(item, cityShort, i);
    
    // Regra estrita: Score mínimo exigido (50).
    if (mappedLead.score < MINIMUM_LEAD_SCORE) {
      metrics.lowScoreAvoided++;
      consecutiveLowScore++;
      continue;
    }
    consecutiveLowScore = 0; 

    // Regra estrita: Anti-duplicação.
    if (isDuplicateLead(mappedLead, existingLeads) || isDuplicateLead(mappedLead, finalLeads)) {
      metrics.duplicatedAvoided++;
      continue;
    }

    finalLeads.push(mappedLead);
  }

  // Ordena os melhores por score e volume de avaliações primeiro
  finalLeads.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return (b.reviewsCount || 0) - (a.reviewsCount || 0);
  });

  return { leads: finalLeads, metrics };
};