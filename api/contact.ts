import type { IncomingMessage, ServerResponse } from 'http';

interface ContactRequest extends IncomingMessage {
  body?: Record<string, unknown>;
}

async function readJsonBody(req: ContactRequest): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf-8').trim();
  if (!raw) {
    return {};
  }
  try {
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export default async function handler(req: ContactRequest, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Method not allowed.' }));
    return;
  }

  const body = await readJsonBody(req);
  const { name, email, phone, area, propertySize, message } = body;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Please enter your full name.' }));
    return;
  }
  if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Please enter a valid email address.' }));
    return;
  }
  if (!phone || typeof phone !== 'string' || phone.replace(/\D/g, '').length < 8) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Please enter a valid UK contact phone number.' }));
    return;
  }

  const referenceId = `OXF-${Date.now().toString().slice(-6)}`;
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(
    JSON.stringify({
      ok: true,
      referenceId,
      received: {
        name: name.trim(),
        area: typeof area === 'string' && area ? area : 'Oxford City',
        propertySize: typeof propertySize === 'string' && propertySize ? propertySize : '2 Bedroom',
        notesLength: typeof message === 'string' ? message.trim().length : 0,
      },
    })
  );
}
