import 'dotenv/config';
import { GoogleGenAI, ThinkingLevel, type Content } from '@google/genai';
import express from 'express';
import JSZip from 'jszip';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

type ChatRoleMode = 'portfolio' | 'recruiter' | 'architect';

const HARSH_FACTUAL_CONTEXT = `
VERIFIED PROFILE DATA FOR HARSH PRAMOD PATIL (USE ONLY THESE FACTS, NEVER INVENT ANYTHING):
- Full Name: Harsh Pramod Patil
- Headline & Role: Aspiring Software Developer | Full Stack Developer
- Location: Pune, Maharashtra, India
- Education: B.Tech Computer Engineering (2025-2029) at Dr. D. Y. Patil College of Engineering & Innovation, Pune, affiliated with Savitribai Phule Pune University (SPPU).
- Academic Standing: Second-Year (SY) Cumulative CGPA: 9.2/10, Latest SY SGPA: 9.7.
- Languages Spoken: English, Hindi, Marathi.
- Contact & Social:
  - Email: harshpatil5787@gmail.com
  - Phone: +91 81778 37882
  - GitHub: https://github.com/harshpatil-ai
  - LinkedIn: https://www.linkedin.com/in/harsh-patil-55a610383/
  - Instagram: https://www.instagram.com/harsh_p69247/
  - Resume PDF available at /Harsh_Patil_Resume.pdf
- Technical Skills:
  - Programming: C++, Python, JavaScript, TypeScript
  - Frontend: React, HTML5, CSS3 / Tailwind CSS, Framer Motion, Three.js
  - Backend: Python Flask, FastAPI, SQLite
  - Developer Tools: Git, GitHub, VS Code, Vite
  - Core CS: Data Structures & Algorithms (C++), Object-Oriented Programming, REST API Architecture, Relational Database Modeling
- Projects:
  1. Plant AI — Crop Disease Detection (Live Application): Python, React, TypeScript, FastAPI diagnostic app. Live Demo: https://harshpatil-ai.github.io/Plant_Care_AI/ | GitHub: https://github.com/harshpatil-ai/Plant_Care_AI
  2. Personal Finance Advisor Bot (Live Application): Python Flask REST API, SQLite, HTML5, CSS3, JavaScript. Live Demo: https://aistudio.google.com/apps/4ae31270-1492-4a37-918e-37fe0b069a32?showAssistant=true&showPreview=true&fullscreenApplet=true | GitHub: https://github.com/harshpatil-ai/personal-finance-advisor-bot
  3. WasteWise — Smart Dustbin (Concept / Planned Prototype): IIoT fill-level monitoring web concept demo. Live Demo: https://refuse-optimizer.lovable.app
- Internships & Training (4 verified programs):
  1. EdVyro — Full Stack Development Intern (25 Aug 2026 – 6 Oct 2026, Credential ID: EDV-AUG26TOSEP26-550)
  2. Thiranex — C++ Programming Intern (21 Jun 2026 – 20 Jul 2026, Certificate ID: THX-JUN2126-092)
  3. SmartBridge × NASSCOM FutureSkills Prime — AI Specialist BFSI Virtual Internship Program (2026)
  4. PMS Robotics Research Center, Pune — Industrial Automation, Robotics with IIoT Training (2026)
- Verified Certificates (11 total): EdVyro Full Stack, Thiranex C++, SmartBridge NASSCOM BFSI AI, NPTEL Managing IP (71%), E-Cell IIT Bombay Illuminate Entrepreneurship Bootcamp (Certificate of Appreciation, Participant ID: 38344316), Cisco Introduction to Modern AI, Adobe Generative AI (Coursera), MyCaptain Completion, PMS Robotics IIoT, Imarticus C & C++ (Grade A), Imarticus Business Communication (Grade A+).
`.trim();

function buildSystemInstruction(roleMode: ChatRoleMode): string {
  const baseGuard = `You must answer strictly using the verified facts below about Harsh Pramod Patil. Never fabricate experience, scores, companies, or links. Keep answers crisp, structured, well-formatted, and concise (under 180 words unless detailed breakdown is requested).\n\n${HARSH_FACTUAL_CONTEXT}`;

  if (roleMode === 'recruiter') {
    return `You are Harsh Pramod Patil's Recruiter Evaluation Assistant. Tailor responses specifically for hiring managers, HR leads, and technical recruiters evaluating Harsh for Software Developer / Full-Stack Internships. Highlight verified academic metrics (9.2/10 CGPA, 9.7 SGPA under Savitribai Phule Pune University), production demos, internship deliverables, and direct contact/resume options.\n\n${baseGuard}`;
  }
  if (roleMode === 'architect') {
    return `You are Harsh Pramod Patil's Technical Architecture Guide. Focus on engineering architecture, tech stack decisions (React, TypeScript, Tailwind CSS, Python Flask, FastAPI, SQLite, Three.js WebGL), system boundaries, and implementation details across Harsh's projects.\n\n${baseGuard}`;
  }
  return `You are Harsh Pramod Patil's AI Portfolio Assistant. Help visitors explore Harsh's education, projects, internships, verified certificates, 3D Studio showcase, and contact channels in a warm, clear, helpful tone.\n\n${baseGuard}`;
}

const SAFE_ROOT_FILES = [
  'index.html',
  'package.json',
  'tsconfig.json',
  'vite.config.ts',
  'server.ts',
  'metadata.json',
  'README.md',
  '.env.example',
  '.gitignore',
  'firebase-applet-config.json',
];

const SAFE_DIRS = ['src', 'public'];

function appendDirToZip(zip: JSZip, rootDir: string, currentRel: string) {
  const absDir = path.resolve(rootDir, currentRel);
  if (!absDir.startsWith(rootDir) || !fs.existsSync(absDir)) return;
  const entries = fs.readdirSync(absDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const relPath = path.posix.join(currentRel, entry.name);
    const fullPath = path.join(absDir, entry.name);
    if (entry.isDirectory()) {
      appendDirToZip(zip, rootDir, relPath);
    } else if (entry.isFile()) {
      zip.file(relPath, fs.readFileSync(fullPath));
    }
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  const resumeFilePath = path.resolve(__dirname, 'public', 'Harsh_Patil_Resume.pdf');

  app.get('/api/resume/status', (_req, res) => {
    const exists = fs.existsSync(resumeFilePath);
    res.json({
      exists,
      filename: 'Harsh_Patil_Resume.pdf',
    });
  });

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractGeminiErrorInfo(err: unknown): {
  statusCode?: number;
  status?: string;
  message: string;
} {
  const raw = err instanceof Error ? err.message : String(err || 'Unexpected Gemini API error.');
  try {
    const startIdx = raw.indexOf('{');
    if (startIdx !== -1) {
      const parsed = JSON.parse(raw.slice(startIdx)) as {
        error?: { code?: number; message?: string; status?: string };
      };
      if (parsed?.error?.message) {
        return {
          statusCode: parsed.error.code,
          status: parsed.error.status,
          message: parsed.error.message,
        };
      }
    }
  } catch {
    // Fall back to raw message below
  }
  return { message: raw };
}

function isTransientGeminiError(info: {
  statusCode?: number;
  status?: string;
  message: string;
}): boolean {
  if (info.statusCode === 503 || info.statusCode === 500 || info.statusCode === 502) {
    return true;
  }
  return /UNAVAILABLE|INTERNAL|503|high demand|overloaded|temporarily unavailable|try again later|ECONNRESET|ETIMEDOUT/i.test(
    `${info.status ?? ''} ${info.message}`
  );
}

  app.post('/api/chat', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error:
          'Gemini API key is not configured. Please attach GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const body = req.body as {
      messages?: Array<{ role?: string; text?: string }>;
      roleMode?: string;
      speedMode?: string;
    };

    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
    const cleaned = rawMessages
      .filter(
        (m): m is { role: 'user' | 'model'; text: string } =>
          (m?.role === 'user' || m?.role === 'model') &&
          typeof m?.text === 'string' &&
          m.text.trim().length > 0
      )
      .map((m) => ({ role: m.role, text: m.text.trim().slice(0, 4000) }));

    // Gemini chat history must begin with a user turn and alternate user/model roles
    while (cleaned.length > 0 && cleaned[0].role !== 'user') {
      cleaned.shift();
    }

    const normalized: Array<{ role: 'user' | 'model'; text: string }> = [];
    for (const item of cleaned) {
      const prev = normalized[normalized.length - 1];
      if (prev && prev.role === item.role) {
        prev.text = `${prev.text}\n\n${item.text}`.slice(0, 4000);
      } else {
        normalized.push({ ...item });
      }
    }

    if (normalized.length === 0 || normalized[normalized.length - 1].role !== 'user') {
      res.status(400).json({ error: 'Please provide a valid user message.' });
      return;
    }

    const roleMode: ChatRoleMode =
      body?.roleMode === 'recruiter' || body?.roleMode === 'architect'
        ? body.roleMode
        : 'portfolio';

    const modelCandidates =
      body?.speedMode === 'fast'
        ? ['gemini-3.1-flash-lite', 'gemini-4-hydrogen']
        : ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const history: Content[] = normalized.slice(0, -1).map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    }));

    const latestMessage = normalized[normalized.length - 1].text;
    const systemInstruction = buildSystemInstruction(roleMode);

    let lastErrInfo: { statusCode?: number; status?: string; message: string } = {
      message: 'Unexpected Gemini API error.',
    };

    for (let i = 0; i < modelCandidates.length; i++) {
      const candidateModel = modelCandidates[i];
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const chat = ai.chats.create({
            model: candidateModel,
            history,
            config: {
              systemInstruction,
              ...(candidateModel === 'gemini-4-hydrogen'
                ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                : {}),
            },
          });

          const response = await chat.sendMessage({ message: latestMessage });
          const reply = (response.text ?? '').trim();

          if (!reply) {
            lastErrInfo = {
              statusCode: 502,
              message: 'Gemini returned an empty response. Please try again.',
            };
            continue;
          }

          res.json({
            reply,
            model: candidateModel,
          });
          return;
        } catch (err: unknown) {
          lastErrInfo = extractGeminiErrorInfo(err);

          if (/PERMISSION_DENIED|API_KEY_INVALID|403|400/i.test(`${lastErrInfo.status ?? ''} ${lastErrInfo.message}`)) {
            res.status(403).json({
              error:
                'Gemini API key permission or validation error. Check your API key in Settings > Secrets.',
            });
            return;
          }

          if (/RESOURCE_EXHAUSTED|429/i.test(`${lastErrInfo.status ?? ''} ${lastErrInfo.message}`)) {
            res.status(429).json({
              error:
                'Gemini rate limit reached. Please wait a moment before sending another message.',
            });
            return;
          }

          if (isTransientGeminiError(lastErrInfo)) {
            if (attempt === 0) {
              await sleep(450);
              continue;
            }
            // Move to next fallback Gemini model on persistent 503 high demand
            break;
          }

          res.status(lastErrInfo.statusCode || 500).json({ error: lastErrInfo.message });
          return;
        }
      }
    }

    const finalCode = lastErrInfo.statusCode && lastErrInfo.statusCode >= 400 ? lastErrInfo.statusCode : 503;
    res.status(finalCode).json({
      error: lastErrInfo.message,
    });
  });

  app.get('/api/export-zip', async (_req, res) => {
    try {
      const zip = new JSZip();
      for (const fileName of SAFE_ROOT_FILES) {
        const absFile = path.resolve(__dirname, fileName);
        if (fs.existsSync(absFile) && fs.statSync(absFile).isFile()) {
          zip.file(fileName, fs.readFileSync(absFile));
        }
      }
      for (const dirName of SAFE_DIRS) {
        appendDirToZip(zip, __dirname, dirName);
      }
      const buffer = await zip.generateAsync({
        type: 'nodebuffer',
        compression: 'DEFLATE',
        compressionOptions: { level: 9 },
      });
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="harsh-patil-portfolio.zip"'
      );
      res.setHeader('Content-Length', String(buffer.length));
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.send(buffer);
    } catch {
      res.status(500).json({ error: 'Unable to generate project archive.' });
    }
  });

  app.get('/Harsh_Patil_Resume.pdf', (req, res, next) => {
    if (!fs.existsSync(resumeFilePath)) {
      next();
      return;
    }

    const asAttachment = req.query.download === '1';
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `${asAttachment ? 'attachment' : 'inline'}; filename="Harsh_Patil_Resume.pdf"`
    );
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.sendFile(resumeFilePath);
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
