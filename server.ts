import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', name: 'Khushpreet Singh Birthday App' });
  });

  // AI Birthday Wish / Toast Generator Route
  app.post('/api/generate-wish', async (req, res) => {
    try {
      const { tone, senderName, relationship, customizedFor } = req.body;
      const targetName = customizedFor || 'Khushpreet Singh';

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback generator if API key is not configured
        const fallbackWishes: Record<string, string> = {
          'Warm & Heartfelt': `Dearest ${targetName}, on your birthday on September 17th, I wish you a year overflowing with warmth, peace, good health, and success. May every step you take lead to greater joy and fulfilling milestones!`,
          'Fun & Hilarious': `Happy Birthday ${targetName}! Legend has it that September 17th became an official national holiday the day you were born! May your cake be huge, your gifts plentiful, and your hangover non-existent! 🎂🔥`,
          'Punjabi & Desi Swag': `Sadi shaan, sadi jaan ${targetName} nu Bhaari Bhaari Happy Birthday! 🥳 May Waheguru ji always keep you smiling, healthy, and high in spirits (Chardi Kala)! Chakde Phatte Veerji! 🎉⚡`,
          'Motivational & Heroic': `Happy Birthday to the unstoppable leader, ${targetName}! May this 17th of September mark the beginning of your greatest chapter yet, filled with bold victories, wisdom, and triumphant achievements! 🚀🏆`,
          'Poetic Rhyme': `September's sun shines bright and clear,\nTo celebrate a person dear!\nKhushpreet Singh, on this grand day,\nWe wish you joy in every way! 🌟✨`
        };

        const resultWish = fallbackWishes[tone as string] || fallbackWishes['Warm & Heartfelt'];
        return res.json({ wish: resultWish, source: 'template' });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Generate a personalized, memorable birthday wish and toast for a person named "${targetName}" whose birthday is September 17th.
      The wish is from "${senderName || 'A Close Friend'}" who is a "${relationship || 'Friend'}".
      Tone requested: "${tone || 'Warm & Heartfelt'}".
      Make it engaging, heartfelt, unique, and include appropriate emojis! Keep it around 3 to 5 sentences.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const wishText = response.text ? response.text.trim() : `Happy Birthday ${targetName}! Wishing you infinite joy, health, and success on September 17th and always!`;
      return res.json({ wish: wishText, source: 'ai' });
    } catch (error) {
      console.error('Error generating wish:', error);
      return res.json({
        wish: `Happy Birthday Khushpreet Singh! Wishing you a memorable 17th September filled with love, laughter, and endless blessings! 🎉🎂`,
        source: 'fallback'
      });
    }
  });

  // Vite Middleware for Dev or Static Serving for Prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Birthday App running on http://localhost:${PORT}`);
  });
}

startServer();
