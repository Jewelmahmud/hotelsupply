import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import jwt from 'jsonwebtoken';
import { API_CONFIG } from '../../../config/config.module';
import type { ApiEnv } from '../../../config/env';

export type AccessClaims = { sub: string; org: string; sid: string };

const ISSUER = 'hotel-os';
const AUDIENCE = 'hotel-os-api';

/** Short-lived access tokens (HS256 JWT). Refresh tokens are opaque and stored hashed in `sessions`. */
@Injectable()
export class TokenService {
  constructor(@Inject(API_CONFIG) private readonly config: ApiEnv) {}

  get accessTtlSeconds(): number {
    return this.config.JWT_ACCESS_TTL_SECONDS;
  }

  get refreshTtlMs(): number {
    return this.config.REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000;
  }

  signAccess(claims: AccessClaims): string {
    return jwt.sign({ org: claims.org, sid: claims.sid }, this.config.JWT_ACCESS_SECRET, {
      algorithm: 'HS256',
      subject: claims.sub,
      issuer: ISSUER,
      audience: AUDIENCE,
      expiresIn: this.config.JWT_ACCESS_TTL_SECONDS,
    });
  }

  verifyAccess(token: string): AccessClaims {
    try {
      const payload = jwt.verify(token, this.config.JWT_ACCESS_SECRET, {
        algorithms: ['HS256'],
        issuer: ISSUER,
        audience: AUDIENCE,
      });
      if (typeof payload === 'string' || !payload.sub || typeof payload.org !== 'string' || typeof payload.sid !== 'string') {
        throw new Error('malformed claims');
      }
      return { sub: payload.sub, org: payload.org, sid: payload.sid };
    } catch {
      throw new UnauthorizedException({ code: 'invalid_token' });
    }
  }
}
