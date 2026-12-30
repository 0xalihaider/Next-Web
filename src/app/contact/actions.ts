'use server';

import { sendEnquiry } from '@/lib/contact/send';
import { validateEnquiry, type Enquiry, type EnquiryErrors } from '@/lib/contact/validate';

export interface ContactState {
  status: 'idle' | 'invalid' | 'sent' | 'failed' | 'unconfigured';
  errors: EnquiryErrors;
  values: Partial<Enquiry>;
}

export async function submitEnquiry(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const { data, errors } = validateEnquiry(Object.fromEntries(formData));
  if (Object.keys(errors).length) return { status: 'invalid', errors, values: data };

  // Hidden field people never see. A value means automated filling, so nothing is sent or claimed.
  if (formData.get('website')) return { status: 'failed', errors: {}, values: data };

  const result = await sendEnquiry(data);
  return { status: result, errors: {}, values: result === 'sent' ? {} : data };
}
