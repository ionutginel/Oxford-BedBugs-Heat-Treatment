import type { IncomingMessage, ServerResponse } from 'http';
import { generateSitemapXml } from '../src/utils/seo.ts';

function resolveRequestOrigin(req: IncomingMessage): string {
  const xfProto = req.headers['x-forwarded-proto'];
  const xfHost = req.headers['x-forwarded-host'];
  const hostHeader = Array.isArray(xfHost) ? xfHost[0] : xfHost || req.headers.host;
  const proto = Array.isArray(xfProto) ? xfProto[0] : xfProto || 'https';
  if (hostHeader) {
    return `${proto}://${hostHeader}`;
  }
  return 'https://www.oxfordshirebedbugscontrol.co.uk';
}

export default function handler(req: IncomingMessage, res: ServerResponse): void {
  const baseUrl = resolveRequestOrigin(req);
  const xml = generateSitemapXml(baseUrl);
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.end(xml);
}
