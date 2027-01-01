import { services } from '@/content/services';
import { LIMITS } from './limits';

export { LIMITS };

export interface Enquiry {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

const EMAIL_LOCAL = /^[A-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i;
const EMAIL_DOMAIN = /^(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?$/i;
const oneLine = (value: unknown) => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '');

function isEmail(value: string): boolean {
  const at = value.lastIndexOf('@');
  if (at <= 0 || at === value.length - 1) return false;

  const local = value.slice(0, at);
  const domain = value.slice(at + 1);
  return local.length <= 64 && domain.length <= 253 && EMAIL_LOCAL.test(local) && EMAIL_DOMAIN.test(domain);
}

export function validateEnquiry(input: Partial<Record<keyof Enquiry, unknown>>): { data: Enquiry; errors: EnquiryErrors } {
  const data: Enquiry = {
    name: oneLine(input.name),
    email: oneLine(input.email),
    company: oneLine(input.company),
    service: oneLine(input.service),
    message: typeof input.message === 'string' ? input.message.replace(/\r\n/g, '\n').trim() : '',
  };
  const errors: EnquiryErrors = {};

  if (!data.name) errors.name = 'Enter your name.';
  else if (data.name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;

  if (!data.email) errors.email = 'Enter your email address.';
  else if (data.email.length > LIMITS.email || !isEmail(data.email)) errors.email = 'Enter an email address like name@company.com.';

  if (data.company.length > LIMITS.company) errors.company = `Keep the company name under ${LIMITS.company} characters.`;

  if (data.service && !services.some((s) => s.slug === data.service)) errors.service = 'Choose a service from the list.';

  if (data.message.length < LIMITS.messageMin) errors.message = `Describe what you need in at least ${LIMITS.messageMin} characters.`;
  else if (data.message.length > LIMITS.message) errors.message = `Keep the message under ${LIMITS.message} characters.`;

  return { data, errors };
}
