import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import type Redis from 'ioredis';
import { REDIS } from './tokens';

/** Fixed-window rate limiter on Redis. Used for login, password reset and invitations. */
@Injectable()
export class RateLimiter {
  constructor(@Inject(REDIS) private readonly redis: Redis) {}

  /** Counts one attempt; throws 429 once `limit` attempts happened within `windowSeconds`. */
  async consume(bucket: string, key: string, limit: number, windowSeconds: number): Promise<void> {
    const redisKey = `rl:${bucket}:${key.toLowerCase()}`;
    const [[, count]] = (await this.redis
      .multi()
      .incr(redisKey)
      .expire(redisKey, windowSeconds, 'NX')
      .exec()) as [[null, number], [null, number]];
    if (count > limit) {
      const ttl = await this.redis.ttl(redisKey);
      throw new HttpException(
        { code: 'rate_limited', retryAfterSeconds: Math.max(ttl, 1) },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
  }

  async reset(bucket: string, key: string): Promise<void> {
    await this.redis.del(`rl:${bucket}:${key.toLowerCase()}`);
  }
}
