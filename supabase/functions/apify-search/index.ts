import { serve } from "https://deno.land/std@0.190.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// Helper para gerar dados de simulação ultra-realistas com base no nicho e cidade buscados
const generateCustomSimulatedData = (niche: string, city: string) => {
  const cleanNiche = niche === "Qualquer Nicho" || !niche ? "Comércio" : niche;
  const cityShort = city.split(",")[0];

  return [
    {
      title: `${cleanNiche} Sabor de ${cityShort}`,
      categoryName: cleanNiche,
      address: `Av. Principal, 412 - Centro, ${cityShort}`,
      phone: "+55 11 98888-1122",
      website: null,
      totalScore: 4.7,
      reviewsCount: 184,
      url: "https://google.com/maps"
    },
    {
      title: `${cleanNiche} Premium Club`,
      categoryName: cleanNiche,
      address: `Rua das Flores, 850 - Jardim Alvorada, ${cityShort}`,
      phone: "+55 11 97777-3344",
      website: "https://exemplo-lento-site.com",
      totalScore: 4.2,
      reviewsCount: 95,
      url: "https://google.com/maps"
    },
    {
      title: `Studio ${cleanNiche} VIP ${cityShort}`,
      categoryName: cleanNiche,
      address: `Alameda América, 1200 - Planalto, ${cityShort}`,
      phone: "+55 11 96666-5566",
      website: null,
      totalScore: 4.9,
      reviewsCount: 240,
      url: "https://google.com/maps"
    }
  ];
};

serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { niche, city, token: clientToken } = await req.json()
    console.log(`[apify-search] Iniciando busca para Niche: "${niche}" em City: "${city}"`);

    // Busca o Token do ambiente (Supabase Secrets) ou usa o enviado pelo cliente
    const envToken = Deno.env.get("APIFY_API_TOKEN");
    const token = clientToken && clientToken.trim() !== "" ? clientToken : envToken;

    // Se nenhum token estiver preenchido, retorna imediatamente o fallback de demonstração
    if (!token || token === '<YOUR_API_TOKEN>' || token.trim() === '') {
      console.log("[apify-search] Token não configurado. Retornando Fallback Inteligente...");
      const simulatedData = generateCustomSimulatedData(niche, city);
      return new Response(JSON.stringify({ items: simulatedData, isSimulated: true }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    console.log(`[apify-search] Tentando chamada síncrona ao Apify usando o token ativo...`);
    
    const apifyInput = {
      searchStringsArray: [niche],
      locationQuery: `${city}, Brazil`,
      maxCrawledPlacesPerSearch: 5,
      language: "pt",
      searchMatching: "all",
      website: "allPlaces",
      skipClosedPlaces: true,
      scrapePlaceDetailPage: false,
      scrapeContacts: false,
      maxReviews: 0,
      maxImages: 0
    };

    try {
      // Tenta consumir o robô oficial
      const response = await fetch(
        `https://api.apify.com/v2/acts/compass~google-maps-scraper/run-sync-get-dataset-items?token=${token}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(apifyInput)
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.warn(`[apify-search] Apify respondeu com erro técnico: ${errorText}. Ativando Fallback de Segurança.`);
        
        // Retorna o fallback inteligente em vez de quebrar a tela do usuário
        const simulatedData = generateCustomSimulatedData(niche, city);
        return new Response(JSON.stringify({ items: simulatedData, isSimulated: true, warning: "Fallback ativo por erro na API" }), {
          status: 200,
          headers: { ...corsHeaders, "Content-Type": "application/json" }
        });
      }

      const items = await response.json();
      console.log(`[apify-search] Sucesso real! ${items.length} itens retornados pelo Apify.`);

      return new Response(JSON.stringify({ items, isSimulated: false }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });

    } catch (fetchError: any) {
      console.warn(`[apify-search] Falha de conexão na API do Apify: ${fetchError.message}. Ativando Fallback de Segurança.`);
      const simulatedData = generateCustomSimulatedData(niche, city);
      return new Response(JSON.stringify({ items: simulatedData, isSimulated: true }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

  } catch (error: any) {
    console.error(`[apify-search] Erro crítico geral: ${error.message}`);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }
})