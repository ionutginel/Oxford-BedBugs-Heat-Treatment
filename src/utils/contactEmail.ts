export interface ValidatedContactSubmission {
  name: string;
  email: string;
  phone: string;
  area: string;
  propertySize: string;
  message: string;
}

export interface ResendEmailPayload {
  from: string;
  to: string[];
  reply_to: string;
  subject: string;
  html: string;
  text: string;
}

export interface ContactProcessResult {
  status: number;
  body: Record<string, unknown>;
}

const DEFAULT_TO_EMAIL = 'oxfordshirebedbugscontrol@gmail.com';
const DEFAULT_FROM_EMAIL = 'Oxfordshire Bed Bugs Control <bookings@oxfordshirebedbugscontrol.co.uk>';

export function escapeEmailHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderLineBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export function validateContactSubmission(
  rawBody: Record<string, unknown> | null | undefined
): { ok: true; data: ValidatedContactSubmission } | { ok: false; error: string } {
  const body = rawBody ?? {};
  const name = typeof body.name === 'string' ? stripHeaderLineBreaks(body.name) : '';
  const email = typeof body.email === 'string' ? stripHeaderLineBreaks(body.email) : '';
  const phone = typeof body.phone === 'string' ? stripHeaderLineBreaks(body.phone) : '';
  const area =
    typeof body.area === 'string' && stripHeaderLineBreaks(body.area)
      ? stripHeaderLineBreaks(body.area).slice(0, 120)
      : 'Oxford (OX1–OX4)';
  const propertySize =
    typeof body.propertySize === 'string' && stripHeaderLineBreaks(body.propertySize)
      ? stripHeaderLineBreaks(body.propertySize).slice(0, 120)
      : '2 Bedroom';
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 3000) : '';

  if (name.length < 2 || name.length > 120) {
    return { ok: false, error: 'Please enter your full name.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (phone.replace(/\D/g, '').length < 8 || phone.length > 40) {
    return { ok: false, error: 'Please enter a valid UK contact phone number.' };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      phone,
      area,
      propertySize,
      message,
    },
  };
}

export function buildResendEmailPayload(
  submission: ValidatedContactSubmission,
  referenceId: string,
  options?: { toEmail?: string; fromEmail?: string }
): ResendEmailPayload {
  const toEmail = stripHeaderLineBreaks(options?.toEmail || '') || DEFAULT_TO_EMAIL;
  const fromEmail = stripHeaderLineBreaks(options?.fromEmail || '') || DEFAULT_FROM_EMAIL;
  const subject = stripHeaderLineBreaks(
    `New Bed Bug Enquiry (${referenceId}) — ${submission.area} — ${submission.name}`
  );

  const messageHtml = submission.message
    ? escapeEmailHtml(submission.message).replace(/\r?\n/g, '<br />')
    : '<em>No additional notes provided.</em>';

  const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #0f172a; line-height: 1.5; max-width: 600px;">
      <h2 style="color: #012555; margin-bottom: 12px;">New Booking / Enquiry Request</h2>
      <p style="margin: 0 0 16px; color: #475569;">Reference ID: <strong>${escapeEmailHtml(referenceId)}</strong></p>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
        <tbody>
          <tr>
            <td style="padding: 8px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: 600; width: 160px;">Full Name</td>
            <td style="padding: 8px 12px; border: 1px solid #e2e8f0;">${escapeEmailHtml(submission.name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: 600;">Phone Number</td>
            <td style="padding: 8px 12px; border: 1px solid #e2e8f0;"><a href="tel:${escapeEmailHtml(submission.phone)}">${escapeEmailHtml(submission.phone)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: 600;">Email Address</td>
            <td style="padding: 8px 12px; border: 1px solid #e2e8f0;"><a href="mailto:${escapeEmailHtml(submission.email)}">${escapeEmailHtml(submission.email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: 600;">Oxfordshire Area</td>
            <td style="padding: 8px 12px; border: 1px solid #e2e8f0;">${escapeEmailHtml(submission.area)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: 600;">Package / Size</td>
            <td style="padding: 8px 12px; border: 1px solid #e2e8f0;">${escapeEmailHtml(submission.propertySize)}</td>
          </tr>
        </tbody>
      </table>
      <div style="padding: 12px; border: 1px solid #e2e8f0; background: #f8fafc; border-radius: 6px;">
        <p style="margin: 0 0 6px; font-weight: 600; color: #012555;">Customer Notes</p>
        <p style="margin: 0;">${messageHtml}</p>
      </div>
    </div>
  `.trim();

  const text = [
    `New Booking / Enquiry Request (${referenceId})`,
    `Full Name: ${submission.name}`,
    `Phone: ${submission.phone}`,
    `Email: ${submission.email}`,
    `Oxfordshire Area: ${submission.area}`,
    `Package / Size: ${submission.propertySize}`,
    `Notes: ${submission.message || 'No additional notes provided.'}`,
  ].join('\n');

  return {
    from: fromEmail,
    to: [toEmail],
    reply_to: submission.email,
    subject,
    html,
    text,
  };
}

export async function processContactSubmission(
  rawBody: Record<string, unknown> | null | undefined,
  env: Record<string, string | undefined>,
  fetchImpl: typeof fetch = fetch
): Promise<ContactProcessResult> {
  const validated = validateContactSubmission(rawBody);
  if (!validated.ok) {
    return {
      status: 400,
      body: { error: validated.error },
    };
  }

  const referenceId = `OXF-${Date.now().toString().slice(-6)}`;
  const apiKey = (env.RESEND_API_KEY || '').trim();
  const hasApiKey = Boolean(apiKey && apiKey !== 'MY_RESEND_API_KEY');

  if (!hasApiKey) {
    if (env.VERCEL === '1' || env.VERCEL === 'true') {
      return {
        status: 503,
        body: {
          error: 'Email delivery is not configured yet. Please call 01865 575 112 directly.',
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        referenceId,
        emailSent: false,
        received: {
          name: validated.data.name,
          area: validated.data.area,
          propertySize: validated.data.propertySize,
          notesLength: validated.data.message.length,
        },
      },
    };
  }

  const payload = buildResendEmailPayload(validated.data, referenceId, {
    toEmail: env.CONTACT_TO_EMAIL,
    fromEmail: env.CONTACT_FROM_EMAIL,
  });

  try {
    const resendRes = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text().catch(() => '');
      console.error('Resend API error:', resendRes.status, errText);
      return {
        status: 502,
        body: {
          error: 'Could not send your booking email right now. Please call 01865 575 112 directly.',
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        referenceId,
        emailSent: true,
        received: {
          name: validated.data.name,
          area: validated.data.area,
          propertySize: validated.data.propertySize,
          notesLength: validated.data.message.length,
        },
      },
    };
  } catch (error) {
    console.error('Resend network error:', error);
    return {
      status: 502,
      body: {
        error: 'Network error sending your booking request. Please call 01865 575 112 directly.',
      },
    };
  }
}
