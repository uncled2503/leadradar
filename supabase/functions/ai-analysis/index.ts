import { serve } from "https://deno.land/std@0.190.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const leadData = await req.json()
    console.log(`[ai-analysis] Iniciando análise de IA para: ${leadData.companyName || leadData.name}`);

    const openAiKey = Deno.env.get("OPENAI_API_KEY");
    if (!openAiKey) {
      return new Response(JSON.stringify({ error: "Chave da OpenAI não configurada no Supabase Secrets." }), { status: 400, headers: corsHeaders });
    }

    const systemPrompt = `Você é um especialista sênior em marketing digital, CRO, copywriting, branding, UX e vendas B2B locais.
Sua missão é analisar os dados brutos recebidos de um estabelecimento e gerar um diagnóstico comercial agressivo, focado em vendas e fechamento de contratos de tecnologia (criação de sites, landing pages, SEO, tráfego).

Para o campo "prompt_site", você DEVE gerar um prompt GIGANTE, extremamente detalhado e técnico, feito para ser copiado e colado em ferramentas de geração de código (v0.dev, Cursor, Bolt.new, ChatGPT).
O prompt DEVE conter:
- O papel da IA (Ex: "Aja como um Engenheiro de Front-end Sênior e especialista em UI/UX focado em conversão...").
- Paleta de cores exata com códigos HEX baseada no nicho do cliente e estética premium.
- Estrutura de arquitetura de página completa (Hero Section de alta conversão, Diferenciais, Prova Social com avaliações do Google, FAQ, Footer).
- Exigência estrita do uso de Tailwind CSS, design Responsivo (Mobile-first) e ícones modernos (Lucide React).
- Textos de Copywriting (Headlines e Subheadlines) já escritos de forma persuasiva para o negócio dele.
- Descrição dos botões de Call to Action (CTA) focados em gerar urgência para o WhatsApp.

Retorne EXATAMENTE e APENAS um JSON válido com o seguinte formato:
{
  "diagnostico": "Análise profunda de 2 parágrafos sobre a presença digital e gargalos.",
  "oportunidades": ["lista", "de", "oportunidades", "de", "serviço"],
  "perda_estimada": "Estimativa financeira mensal perdida (Ex: R$ 15.000 a R$ 25.000)",
  "estrategia": "Plano de ação passo a passo para reverter o cenário",
  "whatsapp_copy": "Copy persuasiva, curta e focada na dor, pronta para enviar ao dono via WhatsApp",
  "prompt_site": "O prompt GIGANTE, técnico e super detalhado para construção do site, seguindo as regras rigorosas acima.",
  "urgencia": "ALTA, MÉDIA ou EXTREMA"
}`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: JSON.stringify(leadData) }
        ],
        response_format: { type: "json_object" },
        temperature: 0.7
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error(`[ai-analysis] Erro da OpenAI: ${errorData}`);
      throw new Error("Falha na comunicação com a IA.");
    }

    const data = await response.json();
    const resultJsonStr = data.choices[0].message.content;

    console.log(`[ai-analysis] Análise concluída com sucesso.`);

    return new Response(resultJsonStr, {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });

  } catch (error: any) {
    console.error(`[ai-analysis] Falha crítica: ${error.message}`);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }
})