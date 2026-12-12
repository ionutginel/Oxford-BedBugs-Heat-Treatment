import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildResendEmailPayload,
  escapeEmailHtml,
  processContactSubmission,
  validateContactSubmission,
} from './contactEmail.ts';

test('validateContactSubmission rejects invalid inputs and sanitizes valid submissions', () => {
  const badName = validateContactSubmission({ name: 'A', email: 'a@b.co.uk', phone: '01865575112' });
  assert.equal(badName.ok, false);

  const badEmail = validateContactSubmission({ name: 'Alice', email: 'not-an-email', phone: '01865575112' });
  assert.equal(badEmail.ok, false);

  const badPhone = validateContactSubmission({ name: 'Alice', email: 'alice@example.co.uk', phone: '123' });
  assert.equal(badPhone.ok, false);

  const good = validateContactSubmission({
    name: 'Emma\r\nRichardson',
    email: 'emma@example.co.uk',
    phone: '01865 575 112',
    area: 'Banbury (OX15–OX17)',
    propertySize: 'Heat, Steam & Chemical — 2 Bedroom (£600)',
    message: 'Need discrete visit <script>alert(1)</script>',
  });
  assert.equal(good.ok, true);
  if (good.ok) {
    assert.equal(good.data.name, 'Emma Richardson');
  }
});

test('buildResendEmailPayload escapes HTML and defaults recipient to oxfordshirebedbugscontrol@gmail.com', () => {
  const payload = buildResendEmailPayload(
    {
      name: 'Emma <Test>',
      email: 'emma@example.co.uk',
      phone: '01865 575 112',
      area: 'Abingdon (OX13–OX14)',
      propertySize: '2 Bedroom (£600)',
      message: 'Line 1\n<img src=x onerror=alert(1)>',
    },
    'OXF-123456'
  );

  assert.deepEqual(payload.to, ['oxfordshirebedbugscontrol@gmail.com']);
  assert.equal(payload.reply_to, 'emma@example.co.uk');
  assert.ok(payload.subject.includes('OXF-123456'));
  assert.ok(payload.html.includes(escapeEmailHtml('<img src=x onerror=alert(1)>')));
  assert.equal(payload.html.includes('<script'), false);
  assert.equal(payload.html.includes('<img'), false);
});

test('processContactSubmission calls Resend API when RESEND_API_KEY is configured', async () => {
  let capturedUrl = '';
  let capturedAuth = '';
  let capturedTo: string[] = [];

  const mockFetch = (async (url: string | URL | Request, init?: RequestInit) => {
    capturedUrl = String(url);
    const headers = init?.headers as Record<string, string>;
    capturedAuth = headers.Authorization;
    const parsed = JSON.parse(String(init?.body));
    capturedTo = parsed.to;
    return new Response(JSON.stringify({ id: 'email_123' }), { status: 200 });
  }) as typeof fetch;

  const result = await processContactSubmission(
    {
      name: 'John Smith',
      email: 'john@example.co.uk',
      phone: '01865 575 112',
      area: 'Witney (OX28–OX29)',
      propertySize: 'Inspection (£120)',
      message: 'Please call before 5pm',
    },
    { RESEND_API_KEY: 're_test_key' },
    mockFetch
  );

  assert.equal(result.status, 200);
  assert.equal(result.body.emailSent, true);
  assert.equal(capturedUrl, 'https://api.resend.com/emails');
  assert.equal(capturedAuth, 'Bearer re_test_key');
  assert.deepEqual(capturedTo, ['oxfordshirebedbugscontrol@gmail.com']);
});

test('processContactSubmission errors on Vercel if RESEND_API_KEY is missing', async () => {
  const result = await processContactSubmission(
    {
      name: 'John Smith',
      email: 'john@example.co.uk',
      phone: '01865 575 112',
    },
    { VERCEL: '1' }
  );

  assert.equal(result.status, 503);
  assert.equal(typeof result.body.error, 'string');
});
