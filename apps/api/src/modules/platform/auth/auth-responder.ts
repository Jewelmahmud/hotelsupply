import { Inject, Injectable } from '@nestjs/common';
import type { CookieOptions, Request, Response } from 'express';
import { API_CONFIG } from '../../../config/config.module';
import type { ApiEnv } from '../../../config/env';
import type { AuthResult, ClientMeta } from './auth.service';

export const REFRESH_COOKIE = 'hotelos_rt';

export function clientMeta(req: Request): ClientMeta {
  return { ip: req.ip ?? null, userAgent: req.headers['user-agent'] ?? null };
}

/**
 * Shapes token responses. Browsers get the refresh token only as an httpOnly cookie.
 * Native apps (Expo) cannot use cookies reliably, so they send `X-Client-Type: native`
 * and receive the refresh token in the body instead.
 */
@Injectable()
export class AuthResponder {
  constructor(@Inject(API_CONFIG) private readonly config: ApiEnv) {}

  cookieOptions(): CookieOptions {
    return {
      httpOnly: true,
      secure: this.config.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/api/v1/auth',
    };
  }

  refreshTokenFrom(req: Request, bodyToken: string | undefined): string | undefined {
    return bodyToken ?? (req.cookies?.[REFRESH_COOKIE] as string | undefined);
  }

  clear(res: Response): void {
    res.clearCookie(REFRESH_COOKIE, this.cookieOptions());
  }

  respond(result: AuthResult, req: Request, res: Response) {
    const { refreshToken, refreshTokenExpiresAt, ...rest } = result;
    if (req.headers['x-client-type'] === 'native') return { ...rest, refreshToken, refreshTokenExpiresAt };
    res.cookie(REFRESH_COOKIE, refreshToken, { ...this.cookieOptions(), expires: refreshTokenExpiresAt });
    return { ...rest, refreshTokenExpiresAt };
  }
}
