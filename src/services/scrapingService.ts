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
    // Busca excedente para garantir cota util
    const response = await fetch("https://rjpcakkwqyifkcesxplv.supabase.co/functions/v1/apify-search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ niche: niche === "Qualquer Nicho" ? "restaurant" : niche, city, limit: limit * 4 }) 
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || "Erro interno na API de Scraping.");
    }
    const data = await response.json();
    rawData = data.items || [];
    setScrapeCache(niche, city, rawData);
  }

  const finalLeads = [];
  const cityShort = city.split(",")[0];
  let consecutiveLowScore = 0;

  for (let i = 0; i < rawData.length; i++) {
    if (finalLeads.length >= limit) break;
    
    // Limitador Automático (Quality drop protector)
    if (consecutiveLowScore >= 10) break;

    const item = rawData[i];
    const mappedLead = mapScrapedItemToLead(item, cityShort, i);
    
    if (mappedLead.score < MINIMUM_LEAD_SCORE) {
      metrics.lowScoreAvoided++;
      consecutiveLowScore++;
      continue;
    }
    consecutiveLowScore = 0; // reset

    if (isDuplicateLead(mappedLead, existingLeads) || isDuplicateLead(mappedLead, finalLeads)) {
      metrics.duplicatedAvoided++;
      continue;
    }

    finalLeads.push(mappedLead);
  }

  // Ordenação prioritária Premium
  finalLeads.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return (b.reviewsCount || 0) - (a.reviewsCount || 0);
  });

  return { leads: finalLeads, metrics };
};