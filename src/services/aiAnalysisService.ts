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

  const controller = new AbortController();
  // Trava de segurança: Aborta a requisição se demorar mais de 25 segundos
  const timeoutId = setTimeout(() => controller.abort(), 25000);

  try {
    const response = await fetch("https://rjpcakkwqyifkcesxplv.supabase.co/functions/v1/ai-analysis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      let errorMsg = "Falha na comunicação com o Motor OpenAI.";
      try {
        const errorData = await response.json();
        if (errorData.error) errorMsg = errorData.error;
      } catch (e) {}
      throw new Error(errorMsg);
    }

    return await response.json();
  } catch (err: any) {
    clearTimeout(timeoutId);
    if (err.name === 'AbortError') {
      throw new Error("A IA demorou muito para responder (Timeout). Tente novamente.");
    }
    throw new Error(err.message || "Erro de rede ao contactar a IA.");
  }
};