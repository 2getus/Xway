export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "GEMINI_API_KEY non configurata su Vercel." });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const model = body.model || "gemini-2.5-flash";
    const contents = Array.isArray(body.contents) ? body.contents : [];
    const generationConfig = body.generationConfig || {
      responseMimeType: "application/json",
      temperature: 0.15
    };

    if (!contents.length) {
      return res.status(400).json({ error: "Payload contents mancante." });
    }

    const endpoint =
      "https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(model) +
      ":generateContent?key=" +
      encodeURIComponent(apiKey);

    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: contents,
        generationConfig: generationConfig
      })
    });

    const rawText = await upstream.text();
    if (!upstream.ok) {
      return res.status(upstream.status).send(rawText);
    }

    res.setHeader("Content-Type", "application/json; charset=utf-8");
    return res.status(200).send(rawText);
  } catch (err) {
    return res.status(500).json({
      error: "Errore interno proxy XWAY Gemini: " + (err && err.message ? err.message : String(err))
    });
  }
}
