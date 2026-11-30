import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';

export type ExportThemeId =
  | 'royal-purple'
  | 'minimal-luxury'
  | 'futuristic-ai'
  | 'creative-bento'
  | 'corporate';

interface ThemeExportConfig {
  id: ExportThemeId;
  displayName: string;
  componentName: string;
  themeFile: string;
  zipFilename: string;
  folderName: string;
  bodyClass: string;
}

export const EXPORT_THEME_CONFIGS: Record<ExportThemeId, ThemeExportConfig> = {
  'royal-purple': {
    id: 'royal-purple',
    displayName: 'Royal Purple',
    componentName: 'RoyalPurpleTheme',
    themeFile: 'RoyalPurpleTheme.tsx',
    zipFilename: 'Harsh_Patil_Royal_Purple_Portfolio.zip',
    folderName: 'harsh-patil-royal-purple-portfolio',
    bodyClass:
      'bg-[#FAF9FC] dark:bg-[#160B2E] text-[#1E1336] dark:text-[#FAF9FC] antialiased selection:bg-[#F97316] selection:text-white',
  },
  'minimal-luxury': {
    id: 'minimal-luxury',
    displayName: 'Minimal Luxury',
    componentName: 'MinimalLuxuryTheme',
    themeFile: 'MinimalLuxuryTheme.tsx',
    zipFilename: 'Harsh_Patil_Minimal_Luxury_Portfolio.zip',
    folderName: 'harsh-patil-minimal-luxury-portfolio',
    bodyClass:
      'bg-[#FAF7F2] text-[#111111] antialiased selection:bg-[#111111] selection:text-white',
  },
  'futuristic-ai': {
    id: 'futuristic-ai',
    displayName: 'Futuristic AI',
    componentName: 'FuturisticAiTheme',
    themeFile: 'FuturisticAiTheme.tsx',
    zipFilename: 'Harsh_Patil_Futuristic_AI_Portfolio.zip',
    folderName: 'harsh-patil-futuristic-ai-portfolio',
    bodyClass:
      'bg-[#050814] text-slate-100 antialiased selection:bg-cyan-400 selection:text-slate-950',
  },
  'creative-bento': {
    id: 'creative-bento',
    displayName: 'Creative Bento',
    componentName: 'CreativeBentoTheme',
    themeFile: 'CreativeBentoTheme.tsx',
    zipFilename: 'Harsh_Patil_Creative_Bento_Portfolio.zip',
    folderName: 'harsh-patil-creative-bento-portfolio',
    bodyClass:
      'bg-[#F2F4F8] text-[#18181B] antialiased selection:bg-[#EA580C] selection:text-white',
  },
  corporate: {
    id: 'corporate',
    displayName: 'Corporate Professional',
    componentName: 'CorporateTheme',
    themeFile: 'CorporateTheme.tsx',
    zipFilename: 'Harsh_Patil_Corporate_Portfolio.zip',
    folderName: 'harsh-patil-corporate-portfolio',
    bodyClass:
      'bg-slate-50 text-slate-900 antialiased selection:bg-[#2563EB] selection:text-white',
  },
};

const REQUIRED_AISTUDIO_ASSETS = [
  'WhatsApp_Image_2026-11-29_at_11.43.10_PM_558e7e18.jpeg',
  'Harsh_Patil_Internship_Resume_Updated__2___1__a4948391.pdf',
  'EdVyro-Certificate-Full-Stack-Development-EDV-AUG26TOSEP26-550__1__f3cf3757.pdf',
  'Thiranex_Certificate_Harsh_Patil_THX-JUN2126-092__1__b6296786.pdf',
  'IntrotoModernAIUpdate20260916-20-3zgi7__1__166fef50.pdf',
  '1778235288-mycaptain_completion_certificate_patil_harsh_pramod__1__4fcc6514.pdf',
  'IMG_20261120_144359_1.jpg__1__6a94cd01.jpeg',
];

const SHARED_SRC_FILES = [
  'src/main.tsx',
  'src/index.css',
  'src/data/portfolioData.ts',
  'src/hooks/useGeminiSpeech.ts',
  'src/hooks/usePortfolioMedia.ts',
  'src/hooks/useResumeStatus.ts',
  'src/lib/googleAuth.ts',
  'src/components/Modals.tsx',
  'src/components/PdfCanvasViewer.tsx',
  'src/components/SharedWidgets.tsx',
  'src/components/TechIcons.tsx',
  'src/themes/themeTypes.ts',
];

const CONFIG_FILES = [
  'tsconfig.json',
  'vite.config.ts',
  '.env.example',
  'firebase-applet-config.json',
];

function buildStandaloneAppTsx(cfg: ThemeExportConfig): string {
  return `/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import {
  CertificatePreviewModal,
  ProjectDetailModal,
  ResumeComingSoonModal,
  ResumePreviewModal,
} from './components/Modals';
import type { CertificateItem, ProjectItem } from './data/portfolioData';
import { useGeminiSpeech } from './hooks/useGeminiSpeech';
import {
  useCertificatesManager,
  useProfilePhoto,
} from './hooks/usePortfolioMedia';
import { useResumeStatus } from './hooks/useResumeStatus';
import { ${cfg.componentName} } from './themes/${cfg.componentName}';

export default function App() {
  const photoState = useProfilePhoto();
  const certManager = useCertificatesManager();
  const resumeStatus = useResumeStatus();
  const speech = useGeminiSpeech();

  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [previewCertificate, setPreviewCertificate] =
    useState<CertificateItem | null>(null);

  return (
    <div className="min-h-screen">
      <${cfg.componentName}
        photoState={photoState}
        certManager={certManager}
        resumeStatus={resumeStatus}
        speech={speech}
        onResumeUnavailableClick={() => setResumeNoticeOpen(true)}
        onViewResumeClick={() => setResumePreviewOpen(true)}
        onSelectProject={(project) => setSelectedProject(project)}
        onPreviewCertificate={(cert) => setPreviewCertificate(cert)}
      />

      <ResumeComingSoonModal
        isOpen={resumeNoticeOpen}
        onClose={() => setResumeNoticeOpen(false)}
      />

      <ResumePreviewModal
        isOpen={resumePreviewOpen}
        onClose={() => setResumePreviewOpen(false)}
        filename={resumeStatus.filename}
        resumeUrl={resumeStatus.resumeUrl}
        downloading={resumeStatus.downloading}
        getVerifiedPreviewUrl={resumeStatus.getVerifiedPreviewUrl}
        onDownload={resumeStatus.downloadResume}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        speech={speech}
      />

      <CertificatePreviewModal
        certificate={previewCertificate}
        onClose={() => setPreviewCertificate(null)}
      />
    </div>
  );
}
`;
}

function buildStandaloneServerTs(): string {
  return `import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function findResumePath(): string | null {
  const candidates = [
    path.resolve(__dirname, 'public', 'Harsh_Patil_Resume.pdf'),
    path.resolve(__dirname, 'dist', 'Harsh_Patil_Resume.pdf'),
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
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/resume/status', (_req, res) => {
    const resumePath = findResumePath();
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.json({
      available: Boolean(resumePath),
      filename: 'Harsh_Patil_Resume.pdf',
      url: '/Harsh_Patil_Resume.pdf',
    });
  });

  app.all('/Harsh_Patil_Resume.pdf', (req, res) => {
    const resumePath = findResumePath();
    if (!resumePath) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
      res.status(404).json({ available: false, message: 'Resume Coming Soon' });
      return;
    }

    const pdfBuffer = fs.readFileSync(resumePath);
    const isDownload = req.query.download === '1' || req.query.download === 'true';

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      \`\${isDownload ? 'attachment' : 'inline'}; filename="Harsh_Patil_Resume.pdf"\`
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
        error: 'Gemini API key is not configured on the server.',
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
        res.status(502).json({ error: 'No audio data returned by Gemini TTS.' });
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
    console.log(\`Server running on http://0.0.0.0:\${PORT}\`);
  });
}

startServer();
`;
}

function buildStandaloneIndexHtml(
  rootDir: string,
  cfg: ThemeExportConfig
): string {
  const rawHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  return rawHtml
    .replace(
      /<title>.*?<\/title>/,
      `<title>Harsh Pramod Patil — ${cfg.displayName} Portfolio</title>`
    )
    .replace(
      /<body[^>]*>/,
      `<body class="${cfg.bodyClass}">`
    );
}

function buildStandalonePackageJson(
  rootDir: string,
  cfg: ThemeExportConfig
): string {
  const pkg = JSON.parse(
    fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8')
  ) as {
    name?: string;
    private?: boolean;
    version?: string;
    type?: string;
    scripts?: Record<string, string>;
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
  };

  const deps = { ...(pkg.dependencies || {}) };
  delete deps.jszip;

  const scripts = {
    ...(pkg.scripts || {}),
    dev: 'tsx server.ts',
    start: 'tsx server.ts',
  };

  return JSON.stringify(
    {
      name: cfg.folderName,
      private: true,
      version: '1.0.0',
      type: pkg.type || 'module',
      scripts,
      dependencies: deps,
      devDependencies: pkg.devDependencies,
    },
    null,
    2
  );
}

const zipCache = new Map<ExportThemeId, { filename: string; buffer: Buffer }>();

export async function buildStandaloneDesignZip(
  rootDir: string,
  themeId: ExportThemeId
): Promise<{ filename: string; buffer: Buffer }> {
  const cached = zipCache.get(themeId);
  if (cached) {
    return cached;
  }

  const cfg = EXPORT_THEME_CONFIGS[themeId];
  const zip = new JSZip();
  const root = zip.folder(cfg.folderName)!;

  // 1. Package, metadata, HTML & server entry
  root.file('package.json', buildStandalonePackageJson(rootDir, cfg));
  root.file('index.html', buildStandaloneIndexHtml(rootDir, cfg));
  root.file('server.ts', buildStandaloneServerTs());
  root.file(
    'metadata.json',
    JSON.stringify(
      {
        name: `Harsh Pramod Patil — ${cfg.displayName} Portfolio`,
        description: `Standalone ${cfg.displayName} developer portfolio for Harsh Pramod Patil.`,
        requestFramePermissions: [],
        majorCapabilities: ['MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API'],
      },
      null,
      2
    )
  );
  root.file(
    'README.md',
    `# Harsh Pramod Patil — ${cfg.displayName} Portfolio\n\nStandalone React + Vite + TypeScript + Tailwind CSS portfolio package.\n\n## Run Locally\n\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n\nOpen http://localhost:3000 in your browser.\n`
  );

  for (const fileRel of CONFIG_FILES) {
    const abs = path.join(rootDir, fileRel);
    if (fs.existsSync(abs)) {
      root.file(fileRel, fs.readFileSync(abs));
    }
  }

  // 2. Shared src files + standalone App.tsx + ONLY the selected theme file
  for (const fileRel of SHARED_SRC_FILES) {
    const abs = path.join(rootDir, fileRel);
    if (fs.existsSync(abs)) {
      root.file(fileRel, fs.readFileSync(abs));
    }
  }
  root.file('src/App.tsx', buildStandaloneAppTsx(cfg));

  const themeSrcPath = path.join(rootDir, 'src', 'themes', cfg.themeFile);
  if (fs.existsSync(themeSrcPath)) {
    root.file(`src/themes/${cfg.themeFile}`, fs.readFileSync(themeSrcPath));
  }

  // 3. Real Resume PDF + Certificates + Profile Photo
  const resumeAbs = path.join(rootDir, 'public', 'Harsh_Patil_Resume.pdf');
  if (fs.existsSync(resumeAbs)) {
    root.file('public/Harsh_Patil_Resume.pdf', fs.readFileSync(resumeAbs));
  }

  const certsDir = path.join(rootDir, 'public', 'certificates');
  if (fs.existsSync(certsDir)) {
    for (const entry of fs.readdirSync(certsDir)) {
      const full = path.join(certsDir, entry);
      if (fs.statSync(full).isFile()) {
        root.file(`public/certificates/${entry}`, fs.readFileSync(full));
      }
    }
  }

  for (const assetName of REQUIRED_AISTUDIO_ASSETS) {
    const full = path.join(rootDir, 'public', 'assets', 'aistudio', assetName);
    if (fs.existsSync(full) && fs.statSync(full).isFile()) {
      root.file(`public/assets/aistudio/${assetName}`, fs.readFileSync(full));
    }
  }

  const buffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 1 },
  });

  const result = {
    filename: cfg.zipFilename,
    buffer,
  };
  zipCache.set(themeId, result);
  return result;
}
