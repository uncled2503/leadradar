export const runPremiumAiAnalysis = async (lead: any) => {
  const payload = {
    companyName: lead.name,
    category: lead.category,
    website: lead.website || "Não possui website",
    reviews: lead.reviewsCount,
    rating: lead.rating,
    score: lead.score,
    problems: lead.flaws || []
  };

  const response = await fetch("https://rjpcakkwqyifkcesxplv.supabase.co/functions/v1/ai-analysis", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Falha na comunicação com o Motor OpenAI.");
  }

  return await response.json();
};