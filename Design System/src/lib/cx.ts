/** Joins class names, skipping falsy values. Kept local to avoid a dependency for 6 lines. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}
