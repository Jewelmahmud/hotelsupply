import { Body, Controller, Get, HttpCode, Post, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { z } from 'zod';
import { Ctx, Public, type RequestContext } from '../../../infrastructure/http/request-context';
import { ZodPipe } from '../../../infrastructure/http/zod-pipe';
import { AuthResponder, clientMeta } from './auth-responder';
import { AuthService } from './auth.service';
import { emailSchema, passwordSchema } from './crypto';

const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(128),
  organizationId: z.string().uuid().optional(),
});
const refreshSchema = z
  .object({ refreshToken: z.string().min(20).max(200).optional() })
  .optional()
  .transform((v) => v ?? {});
const switchSchema = z.object({ organizationId: z.string().uuid() });
const resetRequestSchema = z.object({ email: emailSchema });
const resetConfirmSchema = z.object({ token: z.string().min(20).max(200), password: passwordSchema });

@Controller('auth')
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly responder: AuthResponder,
  ) {}

  @Public()
  @Post('login')
  @HttpCode(200)
  async login(
    @Body(new ZodPipe(loginSchema)) body: z.infer<typeof loginSchema>,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.auth.login(body.email, body.password, body.organizationId, clientMeta(req));
    return this.responder.respond(result, req, res);
  }

  @Public()
  @Post('refresh')
  @HttpCode(200)
  async refresh(
    @Body(new ZodPipe(refreshSchema)) body: z.infer<typeof refreshSchema>,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    try {
      const result = await this.auth.refresh(this.responder.refreshTokenFrom(req, body.refreshToken) ?? '', clientMeta(req));
      return this.responder.respond(result, req, res);
    } catch (error) {
      this.responder.clear(res);
      throw error;
    }
  }

  @Public()
  @Post('logout')
  @HttpCode(204)
  async logout(
    @Body(new ZodPipe(refreshSchema)) body: z.infer<typeof refreshSchema>,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    await this.auth.logout(this.responder.refreshTokenFrom(req, body.refreshToken));
    this.responder.clear(res);
  }

  @Post('switch-organization')
  @HttpCode(200)
  switchOrganization(@Ctx() ctx: RequestContext, @Body(new ZodPipe(switchSchema)) body: z.infer<typeof switchSchema>) {
    return this.auth.switchOrganization(ctx, body.organizationId);
  }

  @Get('me')
  me(@Ctx() ctx: RequestContext) {
    return this.auth.me(ctx);
  }

  @Public()
  @Post('password-reset/request')
  @HttpCode(202)
  async requestReset(@Body(new ZodPipe(resetRequestSchema)) body: z.infer<typeof resetRequestSchema>, @Req() req: Request) {
    await this.auth.requestPasswordReset(body.email, clientMeta(req));
    return { status: 'accepted' };
  }

  @Public()
  @Post('password-reset/confirm')
  @HttpCode(204)
  async confirmReset(@Body(new ZodPipe(resetConfirmSchema)) body: z.infer<typeof resetConfirmSchema>) {
    await this.auth.confirmPasswordReset(body.token, body.password);
  }
}
