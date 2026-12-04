import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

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
