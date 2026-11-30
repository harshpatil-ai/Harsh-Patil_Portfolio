import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  buildStandaloneDesignZip,
  EXPORT_THEME_CONFIGS,
  type ExportThemeId,
} from './server/exportDesignZip.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function findResumePath(): string | null {
  const candidates = [
    path.resolve(__dirname, 'public', 'Harsh_Patil_Resume.pdf'),
    path.resolve(__dirname, 'dist', 'Harsh_Patil_Resume.pdf'),
    path.resolve(
      __dirname,
      'public',
      'assets',
      'aistudio',
      'Harsh_Patil_Internship_Resume_Updated__2___1__a4948391.pdf'
    ),
    path.resolve(
      __dirname,
      'dist',
      'assets',
      'aistudio',
      'Harsh_Patil_Internship_Resume_Updated__2___1__a4948391.pdf'
    ),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

function getGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Check whether Harsh_Patil_Resume.pdf is available
  app.get('/api/resume/status', (_req, res) => {
    const resumePath = findResumePath();
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.json({
      available: Boolean(resumePath),
      filename: 'Harsh_Patil_Resume.pdf',
      url: '/Harsh_Patil_Resume.pdf',
      fallbackUrl:
        '/assets/aistudio/Harsh_Patil_Internship_Resume_Updated__2___1__a4948391.pdf',
    });
  });

  // Serve Harsh_Patil_Resume.pdf directly with strict PDF headers and no caching
  app.all('/Harsh_Patil_Resume.pdf', (req, res) => {
    const resumePath = findResumePath();
    if (!resumePath) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
      res.status(404).json({
        available: false,
        message: 'Resume Coming Soon',
      });
      return;
    }

    const pdfBuffer = fs.readFileSync(resumePath);
    const isDownload = req.query.download === '1' || req.query.download === 'true';

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `${isDownload ? 'attachment' : 'inline'}; filename="Harsh_Patil_Resume.pdf"`
    );
    res.setHeader('Content-Length', String(pdfBuffer.length));
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    if (req.method === 'HEAD') {
      res.status(200).end();
      return;
    }

    res.status(200).send(pdfBuffer);
  });

  // Export any of the 5 portfolio designs as a separate standalone ZIP package
  app.get('/api/export-zip/:themeId', async (req, res) => {
    const themeId = req.params.themeId as ExportThemeId;
    if (!(themeId in EXPORT_THEME_CONFIGS)) {
      res.status(404).json({ error: 'Unknown portfolio design requested.' });
      return;
    }

    try {
      const { filename, buffer } = await buildStandaloneDesignZip(
        __dirname,
        themeId
      );
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${filename}"`
      );
      res.setHeader('Content-Length', String(buffer.length));
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.status(200).send(buffer);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Failed to build design ZIP.';
      console.error('ZIP export error:', msg);
      res.status(500).json({ error: msg });
    }
  });

  // Server-side Gemini 3.8 Flash TTS endpoint
  app.post('/api/tts', async (req, res) => {
    const { text, style, voiceName } = req.body as {
      text?: string;
      style?: string;
      voiceName?: string;
    };

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      res.status(400).json({ error: 'Text is required for speech synthesis.' });
      return;
    }

    if (text.length > 2000) {
      res.status(400).json({ error: 'Text exceeds 2000 character limit.' });
      return;
    }

    const ai = getGenAIClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const allowedVoices = ['Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr'];
    const selectedVoice =
      voiceName && allowedVoices.includes(voiceName) ? voiceName : 'Charon';

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: text.trim(),
                speechMetadata: {
                  style:
                    typeof style === 'string' && style.trim().length > 0
                      ? style.trim()
                      : 'Warm, articulate, confident software engineer introducing his portfolio cleanly',
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: selectedVoice },
            },
          },
        },
      });

      const audioBase64 =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!audioBase64) {
        res.status(502).json({
          error: 'No audio data returned by Gemini TTS.',
        });
        return;
      }

      res.json({
        audioBase64,
        mimeType: 'audio/wav',
        model: 'gemini-3.8-flash-lite-tts',
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to generate speech.';
      console.error('TTS error:', message);
      res.status(500).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
