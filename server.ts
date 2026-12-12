import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { generateRobotsTxt, generateSitemapXml, getRouteMeta } from './src/utils/seo.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const isProd = process.env.NODE_ENV === 'production';

function getRequestBaseUrl(req: express.Request): string {
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'http';
  const host = req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectSeoIntoHtml(html: string, reqPath: string, baseUrl: string): string {
  const meta = getRouteMeta(reqPath, baseUrl);
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeKeywords = escapeHtmlAttr(meta.keywords);
  const safeCanonical = escapeHtmlAttr(meta.canonical);
  const safeImage = escapeHtmlAttr(meta.image);
  const safeImageAlt = escapeHtmlAttr(meta.imageAlt);
  const schemasJson = meta.schemas
    .map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
    .join('\n    ');

  let updated = html;
  updated = updated.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  updated = updated.replace(
    /<meta\s+[^>]*?name="description"[^>]*?\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  updated = updated.replace(
    /<meta\s+[^>]*?name="keywords"[^>]*?\/?>/i,
    `<meta name="keywords" content="${safeKeywords}" />`
  );
  updated = updated.replace(
    /<meta\s+[^>]*?name="robots"[^>]*?\/?>/i,
    `<meta name="robots" content="${meta.robots}" />`
  );
  updated = updated.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${meta.ogType}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${safeImage}" />`
  );
  updated = updated.replace(
    /<meta\s+[^>]*?property="og:image:alt"[^>]*?\/?>/i,
    `<meta property="og:image:alt" content="${safeImageAlt}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${safeImage}" />`
  );
  updated = updated.replace(
    /<meta\s+[^>]*?name="twitter:image:alt"[^>]*?\/?>/i,
    `<meta name="twitter:image:alt" content="${safeImageAlt}" />`
  );

  return updated.replace('</head>', `    ${schemasJson}\n  </head>`);
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getRequestBaseUrl(req);
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.send(generateSitemapXml(baseUrl));
  });

  app.get('/robots.txt', (req, res) => {
    const baseUrl = getRequestBaseUrl(req);
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(generateRobotsTxt(baseUrl));
  });

  app.get('/google00b7beb096829b79.html', (_req, res) => {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send('google-site-verification: google00b7beb096829b79.html');
  });

  app.post('/api/contact', (req, res) => {
    const { name, email, phone, area, propertySize, message } = req.body ?? {};
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }
    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (!phone || typeof phone !== 'string' || phone.replace(/\D/g, '').length < 8) {
      res.status(400).json({ error: 'Please enter a valid UK contact phone number.' });
      return;
    }

    const referenceId = `OXF-${Date.now().toString().slice(-6)}`;
    res.status(200).json({
      ok: true,
      referenceId,
      received: {
        name: name.trim(),
        area: typeof area === 'string' && area ? area : 'Oxford (OX1–OX4)',
        propertySize: typeof propertySize === 'string' && propertySize ? propertySize : '2 Bedroom',
        notesLength: typeof message === 'string' ? message.trim().length : 0,
      },
    });
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use(async (req, res, next) => {
      if (req.method !== 'GET' || req.originalUrl.startsWith('/api/')) {
        next();
        return;
      }
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        const rawHtml = fs.readFileSync(templatePath, 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const baseUrl = getRequestBaseUrl(req);
        const reqPath = req.path;
        const htmlWithSeo = injectSeoIntoHtml(transformed, reqPath, baseUrl);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(htmlWithSeo);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));

    app.use((req, res) => {
      const distHtmlPath = path.resolve(distDir, 'index.html');
      const rawHtml = fs.readFileSync(distHtmlPath, 'utf-8');
      const baseUrl = getRequestBaseUrl(req);
      const htmlWithSeo = injectSeoIntoHtml(rawHtml, req.path, baseUrl);
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(htmlWithSeo);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Oxfordshire Bed Bugs Control server listening on http://localhost:${PORT}`);
  });
}

startServer();
