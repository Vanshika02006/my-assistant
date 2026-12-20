// Vercel serverless function: forwards Pip's prompts to Gemini.
// The key comes from the GEMINI_API_KEY environment variable and never reaches the browser.
// Optional env vars:
//   GEMINI_MODEL     model to use (default gemini-flash-latest)
//   PIP_ACCESS_CODE  if set, callers must send this code, so strangers can't spend your quota

const MAX_PROMPT = 24000;

module.exports = async (req, res) => {
  const key = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || 'gemini-flash-latest';
  const code = process.env.PIP_ACCESS_CODE || '';
  res.setHeader('Cache-Control', 'no-store');

  // GET: lets the page discover whether a server key is configured.
  if (req.method === 'GET') {
    return res.status(200).json({ enabled: !!key, model, needsCode: !!code });
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!key) return res.status(503).json({ error: 'GEMINI_API_KEY is not set on the server' });
  if (code && req.headers['x-pip-code'] !== code) {
    return res.status(401).json({ error: 'Wrong or missing access code' });
  }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const prompt = body && typeof body.prompt === 'string' ? body.prompt : '';
  if (!prompt.trim()) return res.status(400).json({ error: 'Missing prompt' });
  if (prompt.length > MAX_PROMPT) return res.status(413).json({ error: 'Prompt too long' });
  const json = body.json === true;

  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: json
            ? { responseMimeType: 'application/json', temperature: 0.7 }
            : { temperature: 0.8 },
        }),
      }
    );
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      return res.status(r.status).json({ error: data.error?.message || `Gemini error ${r.status}` });
    }
    const text = (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('');
    return res.status(200).json({ text });
  } catch (e) {
    return res.status(502).json({ error: 'Could not reach Gemini' });
  }
};
