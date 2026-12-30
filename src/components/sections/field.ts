/**
 * The ground a section sits on. Paper and white alternate for reading. Ink switches to the dark theme and is kept for
 * openings and for showing a system at work. Coral is the closing invitation only; it sets its own colours.
 */
export type Tone = 'paper' | 'white' | 'ink' | 'coral';

export const field = (tone: Tone = 'paper') => ({ 'data-field': tone, 'data-theme': tone === 'ink' ? 'dark' : undefined });
