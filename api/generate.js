const express = require('express');
const OpenAI = require('openai');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Load environment variables
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  envContent.split('\n').forEach(line => {
    const [key, ...vals] = line.split('=');
    if (key && vals.length) process.env[key.trim()] = vals.join('=').trim();
  });
}

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const toneMap = {
  bold: 'Bold, confident, and direct. No filler words. Like a top direct-response copywriter.',
  warm: 'Warm, friendly, and approachable. Like a trusted mentor who genuinely cares.',
  professional: 'Professional, trustworthy, and authoritative. Clean and credible.',
  playful: 'Playful, witty, and clever. Punchy, fun, with personality.'
};

app.post('/api/generate', async (req, res) => {
  const { offer, audience, benefit, tone } = req.body;

  if (!offer || !audience || !benefit) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const toneDesc = toneMap[tone] || toneMap.bold;

  const prompt = `You are a world-class direct-response copywriter. Generate a complete landing page copy package for the following offer.

Offer: ${offer}
Target Audience: ${audience}
Primary Benefit: ${benefit}
Tone: ${toneDesc}

Output ONLY valid JSON with exactly these fields — no markdown code blocks, no explanation, just raw JSON:
{
  "headline": "One punchy headline (under 10 words)",
  "subheadline": "One sentence that elaborates on the headline",
  "hero": "2-3 sentences for the hero section (lead with the problem, end with your solution as the answer)",
  "props": "3 bullet points, each one a specific outcome or feature (start each bullet with an action verb)",
  "proof": "One social proof hook (testimonial-style or stat-based credibility statement)",
  "cta": "One primary call-to-action with supporting urgency line",
  "about": "2-3 sentences for the about section that builds trust and connection with the audience"
}

Make every line specific to the offer, not generic. No placeholder language. Every word earns its place.`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.8
    });

    let raw = completion.choices[0].message.content.trim();

    // Strip markdown code blocks if present
    if (raw.startsWith('```')) {
      raw = raw.replace(/```json?\s*/i, '').replace(/```\s*/, '');
    }

    const copy = JSON.parse(raw);

    res.json(copy);
  } catch (err) {
    console.error('OpenAI error:', err.message);
    res.status(500).json({ error: 'Generation failed. Please try again.' });
  }
});

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`LaunchPage AI running on port ${PORT}`));