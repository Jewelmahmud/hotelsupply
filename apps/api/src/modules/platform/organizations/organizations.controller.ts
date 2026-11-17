import { timingSafeEqual } from 'node:crypto';
import { Body, Controller, Get, Headers, Inject, NotFoundException, Patch, Post, UnauthorizedException } from '@nestjs/common';
import type { z } from 'zod';
import { API_CONFIG } from '../../../config/config.module';
import type { ApiEnv } from '../../../config/env';
import { Ctx, Public, Requires, type RequestContext } from '../../../infrastructure/http/request-context';
import { ZodPipe } from '../../../infrastructure/http/zod-pipe';
import { createOrganizationSchema, OrganizationsService, updateOrganizationSchema } from './organizations.service';

@Controller('organizations')
export class OrganizationsController {
  constructor(private readonly organizations: OrganizationsService) {}

  @Get('current')
  current(@Ctx() ctx: RequestContext) {
    return this.organizations.getCurrent(ctx);
  }

  @Patch('current')
  @Requires('organization.manage')
  update(@Ctx() ctx: RequestContext, @Body(new ZodPipe(updateOrganizationSchema)) body: z.infer<typeof updateOrganizationSchema>) {
    return this.organizations.updateCurrent(ctx, body);
  }
}

/**
 * Internal onboarding of new hotel groups. Disabled unless PLATFORM_ADMIN_API_KEY is set;
 * callers send it in `X-Platform-Admin-Key`. Self-service sign-up comes later (Phase 6).
 */
@Controller('platform/organizations')
export class PlatformOrganizationsController {
  constructor(
    private readonly organizations: OrganizationsService,
    @Inject(API_CONFIG) private readonly config: ApiEnv,
  ) {}

  @Public()
  @Post()
  async create(
    @Headers('x-platform-admin-key') key: string | undefined,
    @Body(new ZodPipe(createOrganizationSchema)) body: z.infer<typeof createOrganizationSchema>,
  ) {
    const expected = this.config.PLATFORM_ADMIN_API_KEY;
    if (!expected) throw new NotFoundException();
    const given = Buffer.from(key ?? '');
    const wanted = Buffer.from(expected);
    if (given.length !== wanted.length || !timingSafeEqual(given, wanted)) {
      throw new UnauthorizedException({ code: 'invalid_platform_key' });
    }
    const result = await this.organizations.create(body);
    return { organization: result.organization, owner: result.owner, properties: result.properties };
  }
}
