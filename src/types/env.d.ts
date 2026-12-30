/** The design system's Logo reads Vite's env when present; Next.js leaves it undefined. */
interface ImportMeta {
  readonly env?: { readonly BASE_URL?: string };
}
