'use client';

import { useActionState, useEffect, useRef } from 'react';
import { Button } from '@ds/components/actions/Button';
import { Alert } from '@ds/components/feedback/Alert';
import { Field } from '@ds/components/forms/Field';
import { Input, Select, Textarea } from '@ds/components/forms/Input';
import { submitEnquiry, type ContactState } from '@/app/contact/actions';
import { LIMITS } from '@/lib/contact/limits';

const initial: ContactState = { status: 'idle', errors: {}, values: {} };

export function ContactForm({ services }: { services: Array<{ slug: string; name: string }> }) {
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const { errors, values, status } = state;

  // Carry over what was typed into the home page's closing field.
  useEffect(() => {
    const about = new URLSearchParams(window.location.search).get('about');
    const message = form.current?.querySelector('textarea');
    if (about && message && !message.value) message.value = about.slice(0, LIMITS.message);
  }, []);

  // Move focus to what needs attention once the server answers.
  useEffect(() => {
    if (status === 'invalid') form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    else if (status !== 'idle') result.current?.focus();
  }, [state, status]);

  if (status === 'sent') {
    return (
      <div ref={result} tabIndex={-1}>
        <Alert tone="success" title="Message sent">
          Thank you. We will reply by email to the address you gave.
        </Alert>
      </div>
    );
  }

  return (
    <form ref={form} className="s-form" action={action} noValidate aria-label="Project enquiry">
      {(status === 'failed' || status === 'unconfigured') && (
        <div ref={result} tabIndex={-1}>
          <Alert tone="danger" title="Your message was not sent">
            {status === 'unconfigured'
              ? 'This form is not connected to our inbox yet, so nothing was delivered. Your text is still below.'
              : 'We could not deliver it. Your text is still below. Try again in a few minutes.'}
          </Alert>
        </div>
      )}
      <div className="s-form__row">
        <Field label="Name" error={errors.name} required>
          <Input name="name" autoComplete="name" maxLength={LIMITS.name} defaultValue={values.name} />
        </Field>
        <Field label="Work email" error={errors.email} required>
          <Input name="email" type="email" autoComplete="email" maxLength={LIMITS.email} defaultValue={values.email} spellCheck={false} />
        </Field>
      </div>
      <div className="s-form__row">
        <Field label="Company" error={errors.company} optional>
          <Input name="company" autoComplete="organization" maxLength={LIMITS.company} defaultValue={values.company} />
        </Field>
        <Field label="Service" error={errors.service} optional>
          {/* Keyed so the choice survives React's form reset after a submission. */}
          <Select key={values.service ?? ''} name="service" defaultValue={values.service ?? ''}>
            <option value="">Not sure yet</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>{s.name}</option>
            ))}
          </Select>
        </Field>
      </div>
      <Field label="What do you want to improve?" description="The process or product, who uses it and what goes wrong today." error={errors.message} required>
        <Textarea name="message" rows={7} maxLength={LIMITS.message} defaultValue={values.message} />
      </Field>
      <div className="s-form__trap" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <Button type="submit" variant="signal" size="lg" loading={pending}>Send message</Button>
      </div>
      <p className="s-form__note">We use these details to answer your enquiry. They are sent to our team by email. Leave out passwords and other sensitive data.</p>
    </form>
  );
}
