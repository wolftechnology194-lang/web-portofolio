/**
 * Cloudflare Worker untuk Portofolio
 * 
 * SETUP:
 * 1. Buat KV Namespace baru di Cloudflare (misalnya namanya: PORTFOLIO_DB)
 * 2. Bind KV Namespace tersebut ke Worker ini dengan variable name: PORTFOLIO_KV
 * 3. Deploy kode ini ke Worker
 */

const corsHeaders = {
  'Access-Control-Allow-Origin': '*', // Ganti '*' dengan domain Anda jika sudah live, misal: 'https://nama-domain.com'
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export default {
  async fetch(request, env) {
    // Handle CORS preflight request
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: corsHeaders
      });
    }

    try {
      // Pastikan KV sudah di-bind
      if (!env.PORTFOLIO_KV) {
        return new Response(JSON.stringify({ error: "KV Namespace PORTFOLIO_KV belum di-bind" }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      const url = new URL(request.url);

      // Endpoint: GET /data (Load Data)
      if (request.method === 'GET' && url.pathname.endsWith('/data')) {
        const data = await env.PORTFOLIO_KV.get('portfolioData_v2');
        if (!data) {
          return new Response(JSON.stringify({}), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          });
        }
        return new Response(data, {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      // Endpoint: POST /data (Save Data)
      if (request.method === 'POST' && url.pathname.endsWith('/data')) {
        const reqData = await request.text();
        // Validasi JSON
        JSON.parse(reqData); 
        
        // Simpan ke KV
        await env.PORTFOLIO_KV.put('portfolioData_v2', reqData);
        
        return new Response(JSON.stringify({ success: true, message: 'Data berhasil disimpan' }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      return new Response(JSON.stringify({ error: "Endpoint tidak ditemukan" }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });

    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
  }
};
