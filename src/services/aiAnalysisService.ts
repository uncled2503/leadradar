import { supabase } from "@/integrations/supabase/client";

export const runPremiumAiAnalysis = async (lead: any) => {
  // Regras estritas de economia da OpenAI no front-end antes da chamada Edge
  if (lead.score < 70) {
    throw new Error("Economia de IA: Lead não atinge o score mínimo de 70 para análise Premium.");
  }
  if (!lead.website || lead.website.trim() === "") {
    throw new Error("Economia de IA: Lead Premium requer website existente para justificar a análise profunda de reestruturação.");
  }
  if (!lead.flaws || lead.flaws.length < 2) {
    throw new Error("Economia de IA: Lead Premium requer no mínimo 2 falhas detectadas.");
  }

  const payload = {
    companyName: lead.name,
    category: lead.category,
    website: lead.website,
    reviews: lead.reviewsCount,
    rating: lead.rating,
    score: lead.score,
    problems: lead.flaws
  };

  const { data, error } = await supabase.functions.invoke("ai-analysis", {
    body: payload
  });

  if (error) {
    throw new Error(error.message || "Falha na comunicação com o Motor OpenAI.");
  }

  return data;
};