/** BullMQ queue names shared by the API (producers) and the worker (consumers). */
export const QUEUES = {
  system: 'system',
} as const;
export type QueueName = (typeof QUEUES)[keyof typeof QUEUES];

export const SYSTEM_JOBS = {
  heartbeat: 'heartbeat',
} as const;
