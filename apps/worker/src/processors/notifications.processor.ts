import { type EmailSendPayload, NOTIFICATION_JOBS } from '@hotel-os/shared';
import type { Job } from 'bullmq';
import type { Logger } from 'pino';
import { renderEmail } from '../email/templates';

export type EmailTransport = {
  send(message: { to: string; subject: string; text: string }): Promise<void>;
};

/**
 * Development transport: writes the e-mail to the log so invitation and reset links can be
 * used locally. In production the body is not logged (links are credentials). A real EU
 * e-mail provider replaces this before staging (Sprint 3).
 */
export function logTransport(logger: Logger, includeBody: boolean): EmailTransport {
  return {
    async send(message) {
      logger.info(
        includeBody ? message : { to: message.to, subject: message.subject },
        'e-mail (log transport — not delivered)',
      );
    },
  };
}

export function createNotificationsProcessor(transport: EmailTransport) {
  return async (job: Job): Promise<void> => {
    switch (job.name) {
      case NOTIFICATION_JOBS.emailSend: {
        const payload = job.data as EmailSendPayload;
        const rendered = renderEmail(payload.template, payload.locale, payload.data);
        await transport.send({ to: payload.to, ...rendered });
        return;
      }
      default:
        throw new Error(`Unknown job "${job.name}" on notifications queue`);
    }
  };
}
