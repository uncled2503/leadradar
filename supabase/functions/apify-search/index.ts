import { serve } from "https://deno.land/std@0.190.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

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

    // Se nenhum token for configurado, retorna a simulação estruturada
    if (!token || token === '<YOUR_API_TOKEN>' || token.trim() === '') {
      console.log("[apify-search] Token não configurado no cliente nem no Supabase Secrets. Retornando dados de demonstração.");
      
      const cleanNiche = niche === "Qualquer Nicho" || !niche ? "Comércio" : niche;
      const cityShort = city.split(",")[0];

      const simulatedApifyDataset = [
        {
          title: `${cleanNiche} Sabor & Arte`,
          categoryName: cleanNiche,
          address: `Av. Principal, 120 - Centro, ${cityShort}`,
          phone: "+55 11 98888-1122",
          website: null,
          totalScore: 4.7,
          reviewsCount: 184,
          url: "https://google.com/maps/place/sabor-e-arte"
        },
        {
          title: `${cleanNiche} Premium Club`,
          categoryName: cleanNiche,
          address: `Rua das Flores, 450 - Jardim Paulista, ${cityShort}`,
          phone: "+55 11 97777-3344",
          website: "https://exemplo-lento.com",
          totalScore: 4.2,
          reviewsCount: 95,
          url: "https://google.com/maps/place/premium-club"
        },
        {
          title: `Studio ${cleanNiche} VIP`,
          categoryName: cleanNiche,
          address: `Alameda América, 900 - Alphaville, ${cityShort}`,
          phone: "+55 11 96666-5566",
          website: null,
          totalScore: 4.9,
          reviewsCount: 240,
          url: "https://google.com/maps/place/studio-vip"
        }
      ];

      return new Response(JSON.stringify({ items: simulatedApifyDataset, isSimulated: true }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    // Se houver um Token (do cliente ou do Supabase Secrets), executa a requisição real
    console.log(`[apify-search] Executando chamada síncrona ao Apify usando o token ativo...`);
    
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

    // Corrigido para compass~google-maps-scraper que é o nome correto e mantido no Apify Store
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
      console.error(`[apify-search] Erro na requisição do Apify: ${errorText}`);
      
      // Tenta extrair mensagem amigável de erro da Apify
      let parsedError = "Erro desconhecido na API do Apify.";
      try {
        const parsed = JSON.parse(errorText);
        parsedError = parsed.message || parsed.error?.message || errorText;
      } catch {
        parsedError = errorText;
      }

      return new Response(JSON.stringify({ error: `Apify Error: ${parsedError}` }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    const items = await response.json();
    console.log(`[apify-search] Sucesso! ${items.length} itens retornados pelo Apify.`);

    return new Response(JSON.stringify({ items, isSimulated: false }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });

  } catch (error: any) {
    console.error(`[apify-search] Erro crítico na Edge Function: ${error.message}`);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }
})