/**
 * UI languages curated by humans (menus, screens, documents).
 * Team Hub message translation supports far more languages at runtime — see docs/architecture-plan.md §9.1.
 */
export const UI_LOCALES = ['en', 'de', 'it', 'es', 'bn', 'tr'] as const;
export type UiLocale = (typeof UI_LOCALES)[number];

/** Pilot client is in Austria, so German is the default for new properties. */
export const DEFAULT_LOCALE: UiLocale = 'de';
export const FALLBACK_LOCALE: UiLocale = 'en';

export function isUiLocale(value: string): value is UiLocale {
  return (UI_LOCALES as readonly string[]).includes(value);
}
