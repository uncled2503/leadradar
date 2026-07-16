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
    // Aumentamos para 45s pois buscas REAIS em cidades menores no maps podem demorar mais.
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 45000);

    try {
      // URL CORRIGIDA: Adicionado protocolo completo e verificado o domínio do projeto.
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

      if (rawData && rawData.length > 0) {
        setScrapeCache(niche, city, rawData);
      } else {
        throw new Error("Nenhum estabelecimento encontrado nesta região específica.");
      }
    } catch (error: any) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new Error("A varredura demorou muito para responder (Timeout de 45s). Tente uma cidade maior ou aguarde um momento.");
      }
      throw error; 
    }
  }

  const finalLeads = [];
  const cityShort = city.split(",")[0];
  let consecutiveLowScore = 0;

  for (let i = 0; i < rawData.length; i++) {
    if (finalLeads.length >= limit) break; 
    
    if (consecutiveLowScore >= 10) break;

    const item = rawData[i];
    const mappedLead = mapScrapedItemToLead(item, cityShort, i);
    
    if (mappedLead.score < MINIMUM_LEAD_SCORE) {
      metrics.lowScoreAvoided++;
      consecutiveLowScore++;
      continue;
    }
    consecutiveLowScore = 0; 

    if (isDuplicateLead(mappedLead, existingLeads) || isDuplicateLead(mappedLead, finalLeads)) {
      metrics.duplicatedAvoided++;
      continue;
    }

    finalLeads.push(mappedLead);
  }

  return { leads: finalLeads, metrics };
};