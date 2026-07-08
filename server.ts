import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import fs from 'fs';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini Client
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// AI Endpoint for generating customized quiz, tips, or study plans
app.post('/api/gemini/generate', async (req, res) => {
  try {
    if (!ai) {
      return res.status(200).json({ 
        text: "👋 Assalamualaikum, Hamid! AI Studio is running in offline mode. Configure your GEMINI_API_KEY in Settings > Secrets to unlock the live AI Study Buddy. Here is a quick offline tip: focus on Trigonometry (Chapters 9-14) and Vectors! Keep grinding! 👊"
      });
    }

    const { prompt, systemInstruction } = req.body;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction || 'You are an elite academic advisor and tech mentor for Hamid Ali, a future AI & Robotics leader preparing for the NUST Entry Test (NET). Provide clear, encouraging, and highly actionable advice in Urdu-English (Roman Urdu) or clean English, following Hamid’s 70/30 Rule.',
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Error in Gemini API:', error);
    res.status(500).json({ error: error?.message || 'Failed to generate AI study support.' });
  }
});

// Setup Vite in Dev Mode, or static server in Production Mode
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  if (!isProduction) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
    
    // Serve index.html for all non-API paths
    app.use('*', async (req, res, next) => {
      const url = req.originalUrl;
      try {
        let template = fs.readFileSync(path.resolve('.', 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    // Serve static files from the build directory
    app.use(express.static(path.resolve('dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve('dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
