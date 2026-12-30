/** Shared by the browser (maxLength) and the server (validation). */
export const LIMITS = { name: 100, email: 254, company: 120, message: 4000, messageMin: 20 } as const;
