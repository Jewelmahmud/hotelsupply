import { Body, Controller, Get, HttpCode, Param, Post, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import type { z } from 'zod';
import { Ctx, Public, type RequestContext } from '../../../infrastructure/http/request-context';
import { ZodPipe } from '../../../infrastructure/http/zod-pipe';
import { AuthResponder, clientMeta } from '../auth/auth-responder';
import { acceptInvitationSchema, createInvitationSchema, InvitationsService } from './invitations.service';

@Controller('invitations')
export class InvitationsController {
  constructor(
    private readonly invitations: InvitationsService,
    private readonly responder: AuthResponder,
  ) {}

  /** The service checks user.invite for the invitation's scope (property or organization). */
  @Post()
  create(@Ctx() ctx: RequestContext, @Body(new ZodPipe(createInvitationSchema)) body: z.infer<typeof createInvitationSchema>) {
    return this.invitations.create(ctx, body);
  }

  @Public()
  @Get(':token')
  preview(@Param('token') token: string) {
    return this.invitations.preview(token);
  }

  @Public()
  @Post(':token/accept')
  @HttpCode(200)
  async accept(
    @Param('token') token: string,
    @Body(new ZodPipe(acceptInvitationSchema)) body: z.infer<typeof acceptInvitationSchema>,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.invitations.accept(token, body, clientMeta(req));
    return this.responder.respond(result, req, res);
  }
}
