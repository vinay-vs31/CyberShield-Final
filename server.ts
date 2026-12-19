import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { fetchDailyScamAlert } from './server/dailyScamAlert.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/daily-scam-alert', async (req, res) => {
    const rawLang = String(req.query.lang || 'en');
    const lang: 'en' | 'kn' | 'hi' =
      rawLang === 'kn' || rawLang === 'hi' ? rawLang : 'en';
    const forceRefresh = req.query.refresh === 'true';

    try {
      const alert = await fetchDailyScamAlert(lang, forceRefresh);
      res.json({ alert });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected server error.';
      console.error('[DailyScamAlert API Error]:', message);

      if (message.includes('GEMINI_API_KEY_MISSING')) {
        res.status(503).json({
          error:
            'Gemini API key is not configured. Add GEMINI_API_KEY in Settings > Secrets to load daily threat alerts.',
        });
        return;
      }

      if (
        message.includes('PERMISSION_DENIED') ||
        message.includes('API_KEY_INVALID') ||
        message.includes('403') ||
        message.includes('401')
      ) {
        res.status(403).json({
          error:
            'Gemini API key was rejected or lacks permission. Please verify your API key in Settings > Secrets.',
        });
        return;
      }

      if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
        res.status(429).json({
          error:
            'Rate limit reached while fetching the daily alert. Please wait a moment and retry.',
        });
        return;
      }

      if (
        message.includes('UNAVAILABLE') ||
        message.includes('503') ||
        message.includes('DEADLINE_EXCEEDED') ||
        message.includes('504')
      ) {
        res.status(503).json({
          error:
            'The Gemini AI service is experiencing temporary high demand. Please retry in a few seconds.',
        });
        return;
      }

      res.status(500).json({
        error: 'Unable to fetch today’s trending scam alert right now. Please try again.',
      });
    }
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CyberShield server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start CyberShield server:', err);
  process.exit(1);
});
