import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { z } from 'zod';

export const DailyAlertSourceSchema = z.object({
  title: z.string(),
  url: z.string(),
});

export const DailyScamAlertSchema = z.object({
  alertDate: z.string(),
  threatTitle: z.string(),
  threatCategory: z.string(),
  severity: z.enum(['ADVISORY', 'HIGH', 'CRITICAL']),
  targetAudience: z.string(),
  summary: z.string(),
  sampleLure: z.string(),
  warningSigns: z.array(z.string()).min(1).max(4),
  protectionSteps: z.array(z.string()).min(1).max(4),
  sources: z.array(DailyAlertSourceSchema).default([]),
  generatedAt: z.string(),
});

export type DailyScamAlert = z.infer<typeof DailyScamAlertSchema>;

const LANGUAGE_LABELS: Record<'en' | 'kn' | 'hi', string> = {
  en: 'English',
  kn: 'Kannada (clear everyday language)',
  hi: 'Hindi (clear everyday language)',
};

interface CacheEntry {
  data: DailyScamAlert;
  expiresAt: number;
}

const CACHE_TTL_MS = 1000 * 60 * 60 * 6; // 6 hours
const alertCache = new Map<string, CacheEntry>();

let cachedClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error(
      'GEMINI_API_KEY_MISSING: Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets.'
    );
  }

  if (!cachedClient) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        timeout: 30000,
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  return cachedClient;
}

export async function fetchDailyScamAlert(
  language: 'en' | 'kn' | 'hi' = 'en',
  forceRefresh = false
): Promise<DailyScamAlert> {
  const todayIso = new Date().toISOString().slice(0, 10);
  const cacheKey = `${todayIso}:${language}`;

  if (!forceRefresh) {
    const cached = alertCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data;
    }
  }

  const gemini = getGeminiClient();
  const targetLang = LANGUAGE_LABELS[language] || 'English';

  const prompt = `Generate an educational cyber safety awareness briefing about a common, widely reported digital fraud tactic affecting consumers, college students, or senior citizens (such as Digital Arrest extortion calls, UPI QR/Collect traps, fake utility/electricity cutoff SMS, AI voice cloning family emergency scams, fake parcel/customs notices, Telegram prepaid task scams, or malicious banking APKs). Do not present this as verified breaking news or cite fabricated news events. Reference date: ${todayIso}.
${forceRefresh ? `Select a distinct scam category (variation seed: ${Date.now()}) so the user receives a fresh educational awareness briefing.` : ''}

Write all user-facing fields in ${targetLang}. Keep the summary clear, calm, and accessible for senior citizens and students.`;

  const modelsToTry = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'] as const;
  let lastError: unknown;

  for (let attempt = 0; attempt < modelsToTry.length; attempt++) {
    const model = modelsToTry[attempt];
    try {
      const response = await gemini.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          ...(model === 'gemini-4-hydrogen'
            ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
            : {}),
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              threatTitle: {
                type: Type.STRING,
                description: 'Concise 5-10 word alert title.',
              },
              threatCategory: {
                type: Type.STRING,
                description: 'Short category such as Phishing & Smishing, UPI Fraud, Digital Arrest, or Job Scam.',
              },
              severity: {
                type: Type.STRING,
                enum: ['ADVISORY', 'HIGH', 'CRITICAL'],
              },
              targetAudience: {
                type: Type.STRING,
                description: 'Primary demographic targeted.',
              },
              summary: {
                type: Type.STRING,
                description: 'Clear 2-sentence explanation of how this trending scam works.',
              },
              sampleLure: {
                type: Type.STRING,
                description: 'Illustrative 1-2 sentence scammer message or call script.',
              },
              warningSigns: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 specific red flags.',
              },
              protectionSteps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 practical steps to stay safe.',
              },
            },
            required: [
              'threatTitle',
              'threatCategory',
              'severity',
              'targetAudience',
              'summary',
              'sampleLure',
              'warningSigns',
              'protectionSteps',
            ],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        throw new Error('EMPTY_MODEL_RESPONSE: Gemini returned an empty alert response.');
      }

      const parsedJson = JSON.parse(rawText) as Record<string, unknown>;

      const validated = DailyScamAlertSchema.parse({
        ...parsedJson,
        alertDate: todayIso,
        sources: [],
        generatedAt: new Date().toISOString(),
      });

      alertCache.set(cacheKey, {
        data: validated,
        expiresAt: Date.now() + CACHE_TTL_MS,
      });

      return validated;
    } catch (err: unknown) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isTransient =
        msg.includes('503') ||
        msg.includes('UNAVAILABLE') ||
        msg.includes('504') ||
        msg.includes('DEADLINE_EXCEEDED');

      if (!isTransient || attempt === modelsToTry.length - 1) {
        throw err;
      }

      await new Promise((resolve) => setTimeout(resolve, 400));
    }
  }

  throw lastError;
}
