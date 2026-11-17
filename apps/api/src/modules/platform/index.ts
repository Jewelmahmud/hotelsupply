// Public API of the platform module. Other modules may import only from this file.
export { PlatformModule } from './platform.module';
export { AuditService, type AuditActor, type AuditEntry } from './audit/audit.service';
export { OutboxService } from './outbox/outbox.service';
export {
  OrganizationsService,
  createOrganizationSchema,
  type CreateOrganizationInput,
} from './organizations/organizations.service';
