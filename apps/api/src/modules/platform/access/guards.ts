import type { Permission } from '@hotel-os/shared';
import {
  type CanActivate,
  type ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { and, eq } from 'drizzle-orm';
import { DatabaseService, schema } from '../../../infrastructure/database/database.module';
import {
  IS_PUBLIC,
  REQUIRED_PERMISSIONS,
  RequestContext,
  type RequestWithContext,
} from '../../../infrastructure/http/request-context';
import { TokenService } from '../auth/token.service';
import { AccessService } from './access.service';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Global guard. Every route needs a valid access token unless marked @Public().
 * The session is checked on each request, so logout and revocation take effect immediately.
 */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly tokens: TokenService,
    private readonly db: DatabaseService,
    private readonly access: AccessService,
  ) {}

  async canActivate(exec: ExecutionContext): Promise<boolean> {
    if (exec.getType() !== 'http') return true;
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [exec.getHandler(), exec.getClass()]);
    if (isPublic) return true;

    const req = exec.switchToHttp().getRequest<RequestWithContext>();
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) throw new UnauthorizedException({ code: 'missing_token' });
    const claims = this.tokens.verifyAccess(header.slice('Bearer '.length));

    const rawProperty = req.headers['x-property-id'];
    const propertyId = typeof rawProperty === 'string' && rawProperty.length > 0 ? rawProperty : null;
    if (propertyId && !UUID_RE.test(propertyId)) throw new ForbiddenException({ code: 'invalid_property' });

    const context = await this.db.tenant({ orgId: claims.org, userId: claims.sub }, async (tx) => {
      const [session] = await tx
        .select({ revokedAt: schema.sessions.revokedAt, expiresAt: schema.sessions.expiresAt })
        .from(schema.sessions)
        .where(and(eq(schema.sessions.id, claims.sid), eq(schema.sessions.userId, claims.sub)));
      if (!session || session.revokedAt || session.expiresAt < new Date()) {
        throw new UnauthorizedException({ code: 'session_revoked' });
      }

      const [user] = await tx
        .select({ status: schema.users.status })
        .from(schema.users)
        .where(eq(schema.users.id, claims.sub));
      if (!user || user.status !== 'active') throw new UnauthorizedException({ code: 'user_disabled' });

      const grants = await this.access.loadGrants(tx, claims.sub);
      if (grants.length === 0) throw new UnauthorizedException({ code: 'no_membership' });

      if (propertyId) {
        const [property] = await tx
          .select({ id: schema.properties.id })
          .from(schema.properties)
          .where(eq(schema.properties.id, propertyId));
        const ctx = new RequestContext(claims.sub, claims.org, claims.sid, grants, null, null, null);
        if (!property || !ctx.hasAnyAccessTo(propertyId)) {
          throw new ForbiddenException({ code: 'property_not_accessible' });
        }
      }

      return new RequestContext(
        claims.sub,
        claims.org,
        claims.sid,
        grants,
        propertyId,
        typeof req.id === 'string' ? req.id : null,
        req.ip ?? null,
      );
    });

    req.context = context;
    return true;
  }
}

/** Global guard enforcing @Requires(...) after AuthGuard has built the request context. */
@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(exec: ExecutionContext): boolean {
    if (exec.getType() !== 'http') return true;
    const required = this.reflector.getAllAndOverride<Permission[] | undefined>(REQUIRED_PERMISSIONS, [
      exec.getHandler(),
      exec.getClass(),
    ]);
    if (!required?.length) return true;

    const ctx = exec.switchToHttp().getRequest<RequestWithContext>().context;
    if (!ctx) throw new UnauthorizedException();
    const missing = required.filter((p) => !ctx.can(p));
    if (missing.length) throw new ForbiddenException({ code: 'forbidden', missing });
    return true;
  }
}
