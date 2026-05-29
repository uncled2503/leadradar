import { supabase } from "@/integrations/supabase/client";

export const runPremiumAiAnalysis = async (lead: any) => {
  // Removemos as travas de "Economia de IA". Agora analisa tudo que for enviado.
  const payload = {
    companyName: lead.name,
    category: lead.category,
    website: lead.website || "Não possui website",
    reviews: lead.reviewsCount,
    rating: lead.rating,
    score: lead.score,
    problems: lead.flaws || []
  };

  const { data, error } = await supabase.functions.invoke("ai-analysis", {
    body: payload
  });

  if (error) {
    throw new Error(error.message || "Falha na comunicação com o Motor OpenAI.");
  }

  return data;
};