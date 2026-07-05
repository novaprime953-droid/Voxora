const { admin, db, handler } = require('../_lib/backend');

module.exports = (req, res) => handler(req, res, async ({ uid, body }) => {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    const error = new Error('Gemini API key is not configured.');
    error.status = 412;
    throw error;
  }

  const vibe = String(body.vibe || 'premium social audio').slice(0, 120);
  const prompt = [
    'Create 5 premium live voice room ideas for Voxora.',
    'Each idea must include a short title and one sentence hook.',
    'Keep it safe, inclusive, high-retention, and mobile-social friendly.',
    `Vibe: ${vibe}`,
  ].join('\n');

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.8, maxOutputTokens: 600 },
      }),
    },
  );
  if (!response.ok) {
    const error = new Error('Gemini request failed.');
    error.status = 502;
    throw error;
  }
  const json = await response.json();
  const text = json.candidates?.[0]?.content?.parts?.[0]?.text || '';
  await db().collection('aiRequests').add({
    uid,
    type: 'roomIdeas',
    vibe,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  return { text };
});
