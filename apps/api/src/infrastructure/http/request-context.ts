import { createParamDecorator, type ExecutionContext, SetMetadata, UnauthorizedException } from '@nestjs/common';
import type { Permission } from '@hotel-os/shared';
import type { Request } from 'express';

/** One role assignment of the current user in the current organization. */
export type MembershipGrant = {
  roleKey: string;
  /** null = applies to every property of the organization. */
  propertyId: string | null;
  permissions: ReadonlySet<Permission>;
};

/**
 * Who is calling and what they may do. Built by the platform AuthGuard on every
 * authenticated request and passed explicitly into services.
 */
export class RequestContext {
  constructor(
    readonly userId: string,
    readonly orgId: string,
    readonly sessionId: string,
    readonly grants: readonly MembershipGrant[],
    /** Property selected with the X-Property-Id header, validated against the grants. */
    readonly propertyId: string | null,
    readonly requestId: string | null,
    readonly ip: string | null,
  ) {}

  /**
   * True if any grant gives `permission` for `propertyId`.
   * Without a propertyId only organization-wide grants count.
   */
  can(permission: Permission, propertyId: string | null = this.propertyId): boolean {
    return this.grants.some(
      (g) =>
        g.permissions.has(permission) && (g.propertyId === null || (propertyId !== null && g.propertyId === propertyId)),
    );
  }

  /** 'all' when an organization-wide grant has the permission, otherwise the explicit property IDs. */
  propertiesWith(permission: Permission): 'all' | string[] {
    const relevant = this.grants.filter((g) => g.permissions.has(permission));
    if (relevant.some((g) => g.propertyId === null)) return 'all';
    return [...new Set(relevant.map((g) => g.propertyId as string))];
  }

  hasAnyAccessTo(propertyId: string): boolean {
    return this.grants.some((g) => g.propertyId === null || g.propertyId === propertyId);
  }

  get tenant() {
    return { orgId: this.orgId, userId: this.userId };
  }
}

export type RequestWithContext = Request & { context?: RequestContext; id?: string };

export const IS_PUBLIC = 'hotelos:isPublic';
/** Marks a route as reachable without an access token. */
export const Public = () => SetMetadata(IS_PUBLIC, true);

export const REQUIRED_PERMISSIONS = 'hotelos:requiredPermissions';
/**
 * Route requires every listed permission for the selected property (X-Property-Id),
 * or organization-wide when no property is selected. Services still check
 * property-specific rules (e.g. PATCH /properties/:id) themselves.
 */
export const Requires = (...permissions: Permission[]) => SetMetadata(REQUIRED_PERMISSIONS, permissions);

/** Injects the RequestContext of an authenticated request. */
export const Ctx = createParamDecorator((_: unknown, exec: ExecutionContext): RequestContext => {
  const req = exec.switchToHttp().getRequest<RequestWithContext>();
  if (!req.context) throw new UnauthorizedException();
  return req.context;
});
