import { describe, expect, it, vi } from 'vitest';
import { validateEnquiry, LIMITS, type Enquiry } from '@/lib/contact/validate';
import { sendEnquiry } from '@/lib/contact/send';

const good = { name: ' Ada Byron ', email: 'ada@example.com', company: '', service: '', message: 'We retype every supplier invoice by hand.' };
const env = { RESEND_API_KEY: 're_test', CONTACT_TO_EMAIL: 'team@example.com', CONTACT_FROM_EMAIL: 'site@example.com' };
const enquiry: Enquiry = { ...good, name: 'Ada Byron' };

describe('validateEnquiry', () => {
  it('trims and accepts a complete enquiry with optional fields empty', () => {
    const result = validateEnquiry(good);
    expect(result.errors).toEqual({});
    expect(result.data.name).toBe('Ada Byron');
  });

  it('names every missing required field', () => {
    const { errors } = validateEnquiry({});
    expect(Object.keys(errors).sort()).toEqual(['email', 'message', 'name']);
  });

  it.each(['ada', 'ada@', 'ada@example', 'a da@example.com'])('rejects the address %s', (email) => {
    expect(validateEnquiry({ ...good, email }).errors.email).toBeDefined();
  });

  it('rejects a message that is too short or too long', () => {
    expect(validateEnquiry({ ...good, message: 'Hi' }).errors.message).toBeDefined();
    expect(validateEnquiry({ ...good, message: 'x'.repeat(LIMITS.message + 1) }).errors.message).toBeDefined();
  });

  it('rejects over-long single line fields and an unknown service', () => {
    expect(validateEnquiry({ ...good, name: 'x'.repeat(LIMITS.name + 1) }).errors.name).toBeDefined();
    expect(validateEnquiry({ ...good, company: 'x'.repeat(LIMITS.company + 1) }).errors.company).toBeDefined();
    expect(validateEnquiry({ ...good, service: 'free-money' }).errors.service).toBeDefined();
  });

  it('strips line breaks from single line fields so they cannot alter headers', () => {
    expect(validateEnquiry({ ...good, name: 'Ada\r\nBcc: x@y.z' }).data.name).toBe('Ada Bcc: x@y.z');
  });
});

describe('sendEnquiry', () => {
  const respond = (status: number) => vi.fn<typeof fetch>(async () => new Response('{}', { status }));

  it('reports unconfigured without calling the network', async () => {
    const fetchFn = respond(200);
    expect(await sendEnquiry(enquiry, {}, fetchFn)).toBe('unconfigured');
    expect(await sendEnquiry(enquiry, { ...env, CONTACT_TO_EMAIL: '' }, fetchFn)).toBe('unconfigured');
    expect(fetchFn).not.toHaveBeenCalled();
  });

  it('posts to Resend with the sender as reply-to and reports sent', async () => {
    const fetchFn = respond(200);
    expect(await sendEnquiry(enquiry, env, fetchFn)).toBe('sent');
    const [url, init] = fetchFn.mock.calls[0];
    expect(url).toBe('https://api.resend.com/emails');
    expect(new Headers(init?.headers).get('authorization')).toBe('Bearer re_test');
    const body = JSON.parse(String(init?.body));
    expect(body).toMatchObject({ from: env.CONTACT_FROM_EMAIL, to: [env.CONTACT_TO_EMAIL], reply_to: enquiry.email });
    expect(body.text).toContain(enquiry.message);
  });

  it('reports failed on a rejected request or a network error', async () => {
    expect(await sendEnquiry(enquiry, env, respond(422))).toBe('failed');
    expect(await sendEnquiry(enquiry, env, vi.fn<typeof fetch>(async () => Promise.reject(new Error('offline'))))).toBe('failed');
  });

  it('uses the override endpoint when one is set, for testing', async () => {
    const fetchFn = respond(200);
    await sendEnquiry(enquiry, { ...env, RESEND_API_URL: 'http://127.0.0.1:4010/emails' }, fetchFn);
    expect(fetchFn.mock.calls[0][0]).toBe('http://127.0.0.1:4010/emails');
  });
});
