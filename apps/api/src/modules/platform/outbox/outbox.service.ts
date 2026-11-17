import type { EmailSendPayload, OutboxTopic } from '@hotel-os/shared';
import { Injectable } from '@nestjs/common';
import { schema, type Tx } from '../../../infrastructure/database/database.module';

type PayloadFor<T extends OutboxTopic> = T extends 'email.send' ? EmailSendPayload : never;

/**
 * Transactional outbox. Publishing writes a row in the caller's transaction; the worker's
 * relay moves committed rows to BullMQ. A rolled-back change therefore never sends an
 * e-mail or triggers another module.
 */
@Injectable()
export class OutboxService {
  async publish<T extends OutboxTopic>(tx: Tx, orgId: string | null, topic: T, payload: PayloadFor<T>) {
    await tx.insert(schema.outbox).values({ orgId, topic, payload });
  }
}
