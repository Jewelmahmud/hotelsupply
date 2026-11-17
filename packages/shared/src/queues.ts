/** BullMQ queue names shared by the API (producers) and the worker (consumers). */
export const QUEUES = {
  system: 'system',
  notifications: 'notifications',
} as const;
export type QueueName = (typeof QUEUES)[keyof typeof QUEUES];

export const SYSTEM_JOBS = {
  heartbeat: 'heartbeat',
} as const;

export const NOTIFICATION_JOBS = {
  emailSend: 'email.send',
} as const;

/** Outbox topics written inside business transactions and relayed to queues by the worker. */
export const OUTBOX_TOPICS = {
  emailSend: 'email.send',
} as const;
export type OutboxTopic = (typeof OUTBOX_TOPICS)[keyof typeof OUTBOX_TOPICS];

export type EmailTemplate = 'password_reset' | 'invitation';

export type EmailSendPayload = {
  to: string;
  template: EmailTemplate;
  locale: string;
  data: Record<string, string>;
};
