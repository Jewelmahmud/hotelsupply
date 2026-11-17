import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AccessService } from './access/access.service';
import { AuthGuard, PermissionsGuard } from './access/guards';
import { AuditService } from './audit/audit.service';
import { AuthResponder } from './auth/auth-responder';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { TokenService } from './auth/token.service';
import { InvitationsController } from './invitations/invitations.controller';
import { InvitationsService } from './invitations/invitations.service';
import { MembersController } from './members/members.controller';
import { OrganizationsController, PlatformOrganizationsController } from './organizations/organizations.controller';
import { OrganizationsService } from './organizations/organizations.service';
import { OutboxService } from './outbox/outbox.service';
import { PropertiesController } from './properties/properties.controller';
import { PropertiesService } from './properties/properties.service';

/**
 * Platform: tenancy, identity, access control, audit and outbox. Registers the global
 * AuthGuard and PermissionsGuard, so every route in every module is protected by default.
 */
@Module({
  controllers: [
    AuthController,
    InvitationsController,
    MembersController,
    OrganizationsController,
    PlatformOrganizationsController,
    PropertiesController,
  ],
  providers: [
    AccessService,
    AuditService,
    AuthResponder,
    AuthService,
    InvitationsService,
    OrganizationsService,
    OutboxService,
    PropertiesService,
    TokenService,
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: PermissionsGuard },
  ],
  exports: [AuditService, OutboxService, OrganizationsService],
})
export class PlatformModule {}
