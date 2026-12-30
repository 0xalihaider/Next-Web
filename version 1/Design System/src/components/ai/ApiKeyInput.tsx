'use client';

import { useState } from 'react';
import { Eye, EyeOff, RefreshCw } from 'lucide-react';
import { Field } from '../forms/Field';
import { Input } from '../forms/Input';
import { IconButton } from '../actions/IconButton';
import { CopyButton } from '../actions/CopyButton';

export interface ApiKeyInputProps {
  label: string;
  value: string;
  description?: string;
  onRegenerate?: () => void;
}

/** Read-only secret: masked by default, reveal toggle, copy, optional rotate. Never logged, never in URLs. */
export function ApiKeyInput({ label, value, description, onRegenerate }: ApiKeyInputProps) {
  const [shown, setShown] = useState(false);
  const masked = value.slice(0, 7) + '•'.repeat(Math.max(8, value.length - 11)) + value.slice(-4);
  return (
    <div className="wt-apikey">
      <Field label={label} description={description}>
        <Input
          readOnly value={shown ? value : masked} spellCheck={false} autoComplete="off"
          trailing={
            <>
              <IconButton size="sm" label={shown ? 'Hide key' : 'Show key'} aria-pressed={shown} icon={shown ? <EyeOff aria-hidden /> : <Eye aria-hidden />} onClick={() => setShown(!shown)} />
              <CopyButton size="sm" value={value} subject="API key" />
              {onRegenerate && <IconButton size="sm" label="Rotate key" icon={<RefreshCw aria-hidden />} onClick={onRegenerate} />}
            </>
          }
        />
      </Field>
    </div>
  );
}
