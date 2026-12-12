import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from '../src/App.tsx';
import { getAllCanonicalPaths, getRouteMeta } from '../src/utils/seo.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const BASE_URL = 'https://www.oxfordshirebedbugscontrol.co.uk';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteSeo(templateHtml: string, routePath: string, renderedAppHtml: string): string {
  const meta = getRouteMeta(routePath, BASE_URL);
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeKeywords = escapeHtmlAttr(meta.keywords);
  const safeCanonical = meta.canonical ? escapeHtmlAttr(meta.canonical) : null;
  const safeImage = escapeHtmlAttr(meta.image);
  const safeImageAlt = escapeHtmlAttr(meta.imageAlt);
  const schemasJson = meta.schemas
    .map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
    .join('\n    ');

  let updated = templateHtml;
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
    /\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    safeCanonical ? `\n    <link rel="canonical" href="${safeCanonical}" />` : ''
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
    /\s*<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    safeCanonical ? `\n    <meta property="og:url" content="${safeCanonical}" />` : ''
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

  updated = updated.replace('</head>', `    ${schemasJson}\n  </head>`);
  updated = updated.replace('<div id="root"></div>', `<div id="root">${renderedAppHtml}</div>`);
  return updated;
}

function writeRouteHtml(routePath: string, html: string) {
  if (routePath === '/') {
    fs.writeFileSync(path.join(DIST_DIR, 'index.html'), html, 'utf-8');
    return;
  }
  if (routePath === '/404') {
    fs.writeFileSync(path.join(DIST_DIR, '404.html'), html, 'utf-8');
    return;
  }

  const trimmed = routePath.replace(/^\/+|\/+$/g, '');
  // Write both clean-URL file (e.g. dist/areas/jericho.html) and directory index (dist/areas/jericho/index.html)
  const flatFile = path.join(DIST_DIR, `${trimmed}.html`);
  fs.mkdirSync(path.dirname(flatFile), { recursive: true });
  fs.writeFileSync(flatFile, html, 'utf-8');

  const dirIndexFile = path.join(DIST_DIR, trimmed, 'index.html');
  fs.mkdirSync(path.dirname(dirIndexFile), { recursive: true });
  fs.writeFileSync(dirIndexFile, html, 'utf-8');
}

function main() {
  const indexTemplatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexTemplatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const templateHtml = fs.readFileSync(indexTemplatePath, 'utf-8');
  const routesToRender = [...getAllCanonicalPaths(), '/404'];

  for (const routePath of routesToRender) {
    const appHtml = renderToString(
      createElement(StaticRouter, { location: routePath }, createElement(AppShell))
    );
    const fullHtml = injectRouteSeo(templateHtml, routePath, appHtml);
    writeRouteHtml(routePath, fullHtml);
  }

  console.log(`Pre-rendered ${routesToRender.length} static HTML pages into dist/`);
}

main();
