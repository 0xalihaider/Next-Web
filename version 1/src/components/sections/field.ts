/** The ground a section sits on. Ink switches to the dark theme; the closing coral field sets its own colours. */
export type Tone = 'paper' | 'white' | 'quiet' | 'ink' | 'coral';

export const field = (tone: Tone = 'paper') => ({ 'data-field': tone, 'data-theme': tone === 'ink' ? 'dark' : undefined });
