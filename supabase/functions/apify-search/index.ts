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
    console.log(`[apify-search] Iniciando busca real para Niche: "${niche}" em City: "${city}"`);

    // Busca o Token do ambiente (Supabase Secrets), do cliente ou usa o token verificado do usuário
    const envToken = Deno.env.get("APIFY_API_TOKEN");
    const verifiedToken = "apify_api_BeXrpJCNGbeQxb177s0klJNLfcnsOf3VPKpm";
    
    const token = clientToken && clientToken.trim() !== "" 
      ? clientToken 
      : (envToken && envToken !== '<YOUR_API_TOKEN>' && envToken.trim() !== "" ? envToken : verifiedToken);

    if (!token) {
      console.error("[apify-search] Token do Apify não configurado.");
      return new Response(JSON.stringify({ error: "Token do Apify é obrigatório para realizar buscas reais." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    console.log(`[apify-search] Executando chamada síncrona ao Apify usando o token de alta performance...`);
    
    const apifyInput = {
      searchStringsArray: [niche],
      locationQuery: `${city}, Brazil`,
      maxCrawledPlacesPerSearch: 5,
      language: "pt-BR", // Ajustado de "pt" para "pt-BR" para satisfazer a validação do crawler
      searchMatching: "all",
      website: "allPlaces",
      skipClosedPlaces: true,
      scrapePlaceDetailPage: false,
      scrapeContacts: false,
      maxReviews: 0,
      maxImages: 0
    };

    // Usando o ID do ator solicitado: compass~crawler-google-places
    const response = await fetch(
      `https://api.apify.com/v2/acts/compass~crawler-google-places/run-sync-get-dataset-items?token=${token}`,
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
      console.error(`[apify-search] Erro retornado pela API do Apify: ${errorText}`);
      
      return new Response(JSON.stringify({ error: `Erro na API do Apify: ${errorText}` }), {
        status: response.status,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    const items = await response.json();
    console.log(`[apify-search] Sucesso real! ${items.length} itens retornados pelo Apify.`);

    return new Response(JSON.stringify({ items, isSimulated: false }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });

  } catch (error: any) {
    console.error(`[apify-search] Erro crítico na requisição: ${error.message}`);
    return new Response(JSON.stringify({ error: `Erro de rede ou servidor: ${error.message}` }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }
})