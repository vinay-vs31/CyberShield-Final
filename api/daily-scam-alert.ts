
import { fetchDailyScamAlert } from '../server/dailyScamAlert.js';

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({
      error: 'Method not allowed',
    });
  }

  const rawLang = String(req.query.lang || 'en');

  const lang: 'en' | 'kn' | 'hi' =
    rawLang === 'kn' || rawLang === 'hi'
      ? rawLang
      : 'en';

  const forceRefresh = req.query.refresh === 'true';

  try {
    const alert = await fetchDailyScamAlert(
      lang,
      forceRefresh
    );

    return res.status(200).json({ alert });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : String(err);

    console.error('Daily Scam Alert API:', message);

    if (message.includes('GEMINI_API_KEY_MISSING')) {
      return res.status(503).json({
        error: 'Gemini API key is not configured.',
      });
    }

    if (
      message.includes('429') ||
      message.includes('RESOURCE_EXHAUSTED')
    ) {
      return res.status(429).json({
        error: 'Rate limit reached. Please try again later.',
      });
    }

    return res.status(500).json({
      error: 'Unable to fetch the daily scam alert.',
    });
  }
}
