import { getService } from '@/content/services';
import type { Enquiry } from './validate';

export type SendResult = 'sent' | 'failed' | 'unconfigured';

/** Delivers an enquiry through Resend. "sent" means Resend accepted the message. */
export async function sendEnquiry(enquiry: Enquiry, env: Record<string, string | undefined> = process.env, fetchFn: typeof fetch = fetch): Promise<SendResult> {
  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = env;
  if (!key || !to || !from) return 'unconfigured';

  const text = [
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Company: ${enquiry.company || 'Not given'}`,
    `Service: ${getService(enquiry.service)?.name ?? 'Not sure yet'}`,
    '',
    enquiry.message,
  ].join('\n');

  try {
    const response = await fetchFn(env.RESEND_API_URL || 'https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], reply_to: enquiry.email, subject: `Website enquiry from ${enquiry.name}`, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) console.error(`Contact form: email provider returned ${response.status}`);
    return response.ok ? 'sent' : 'failed';
  } catch (error) {
    console.error('Contact form: could not reach the email provider', error instanceof Error ? error.name : error);
    return 'failed';
  }
}
