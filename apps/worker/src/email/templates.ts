import type { EmailTemplate } from '@hotel-os/shared';

export type RenderedEmail = { subject: string; text: string };

type Renderer = (data: Record<string, string>) => RenderedEmail;

/**
 * Plain-text e-mail templates. German and English for now; it/es/bn/tr follow with the
 * UI translations. Unknown locales fall back to English.
 */
const TEMPLATES: Record<EmailTemplate, Partial<Record<string, Renderer>> & { en: Renderer }> = {
  password_reset: {
    en: (d) => ({
      subject: 'Reset your Hotel OS password',
      text: `Hello ${d.name},\n\nUse this link to set a new password. It is valid for 30 minutes:\n${d.link}\n\nIf you did not ask for this, you can ignore this e-mail.`,
    }),
    de: (d) => ({
      subject: 'Hotel OS Passwort zurücksetzen',
      text: `Hallo ${d.name},\n\nmit diesem Link können Sie ein neues Passwort festlegen. Er ist 30 Minuten gültig:\n${d.link}\n\nFalls Sie dies nicht angefordert haben, ignorieren Sie diese E-Mail.`,
    }),
  },
  invitation: {
    en: (d) => ({
      subject: `Invitation to ${d.organization} on Hotel OS`,
      text: `You have been invited to join ${d.organization}${d.property ? ` (${d.property})` : ''} as ${d.role}.\n\nAccept the invitation (valid for 7 days):\n${d.link}`,
    }),
    de: (d) => ({
      subject: `Einladung zu ${d.organization} in Hotel OS`,
      text: `Sie wurden eingeladen, ${d.organization}${d.property ? ` (${d.property})` : ''} als ${d.role} beizutreten.\n\nEinladung annehmen (7 Tage gültig):\n${d.link}`,
    }),
  },
};

export function renderEmail(template: EmailTemplate, locale: string, data: Record<string, string>): RenderedEmail {
  const set = TEMPLATES[template];
  if (!set) throw new Error(`unknown e-mail template "${template}"`);
  return (set[locale] ?? set.en)(data);
}
