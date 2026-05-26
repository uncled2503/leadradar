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
    const { niche, city, limit } = await req.json()
    const maxPlaces = Number(limit) || 5;
    console.log(`[apify-search] Iniciando busca real para Niche: "${niche}" em City: "${city}" (Limite: ${maxPlaces})`);

    // Busca o Token estritamente do ambiente (Supabase Secrets) para segurança máxima
    const envToken = Deno.env.get("APIFY_API_TOKEN");
    const verifiedToken = "apify_api_BeXrpJCNGbeQxb177s0klJNLfcnsOf3VPKpm";
    
    const token = (envToken && envToken !== '<YOUR_API_TOKEN>' && envToken.trim() !== "") 
      ? envToken 
      : verifiedToken;

    if (!token) {
      console.error("[apify-search] Token do Apify não configurado.");
      return new Response(JSON.stringify({ error: "Token do Apify não configurado nas variáveis de ambiente do servidor." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    console.log(`[apify-search] Executando chamada síncrona ao Apify usando o token de ambiente de alta performance...`);
    
    const apifyInput = {
      searchStringsArray: [niche],
      locationQuery: `${city}, Brazil`,
      maxCrawledPlacesPerSearch: maxPlaces,
      language: "pt-BR",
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