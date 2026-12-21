// ============================================================
// Cloudflare Worker — بروكسي بين البوت ومزوّد الذكاء الاصطناعي
// ------------------------------------------------------------
// ليه؟ عشان مفتاح الـ API ما يبقاش في ملفات الموقع. المتصفح بيكلم
// الـ Worker، والـ Worker هو اللي بيكلم OpenRouter بالمفتاح.
//
// خطوات النشر:
//   1) npm i -g wrangler
//   2) wrangler init opaida-bot   (أو حط الملف ده في مشروع Worker موجود)
//   3) wrangler secret put OPENROUTER_API_KEY   ← والصق المفتاح هنا، مش في الكود
//   4) wrangler deploy
//   5) خد الرابط اللي هيطلع وحطه في workerUrl جوه bot.js
//
// اختياري: غيّر الموديل من متغير MODEL (wrangler secret put MODEL أو [vars]).
// ============================================================

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': '*', // ضيّقها على دومينك لو تحب
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Bad JSON' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    if (!body || !Array.isArray(body.messages)) {
      return new Response(JSON.stringify({ error: 'messages[] is required' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + env.OPENROUTER_API_KEY,
        'HTTP-Referer': env.SITE_URL || 'https://opaidamazed.github.io/',
        'X-Title': 'Opaida Bot',
      },
      body: JSON.stringify({
        model: env.MODEL || 'openai/gpt-4o-mini',
        messages: body.messages.slice(-12),
        max_tokens: 400,
        temperature: 0.7,
      }),
    });

    const text = await upstream.text();
    return new Response(text, {
      status: upstream.status,
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  },
};
