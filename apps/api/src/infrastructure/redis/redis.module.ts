import { Global, Inject, Module, type OnApplicationShutdown } from '@nestjs/common';
import Redis from 'ioredis';
import { API_CONFIG } from '../../config/config.module';
import type { ApiEnv } from '../../config/env';
import { RateLimiter } from './rate-limiter';
import { REDIS } from './tokens';

export { REDIS } from './tokens';
export { RateLimiter } from './rate-limiter';

@Global()
@Module({
  providers: [
    {
      provide: REDIS,
      inject: [API_CONFIG],
      // maxRetriesPerRequest: null is what BullMQ requires, so queue producers can reuse this setup.
      useFactory: (config: ApiEnv) => new Redis(config.REDIS_URL, { maxRetriesPerRequest: null }),
    },
    RateLimiter,
  ],
  exports: [REDIS, RateLimiter],
})
export class RedisModule implements OnApplicationShutdown {
  constructor(@Inject(REDIS) private readonly redis: Redis) {}

  async onApplicationShutdown(): Promise<void> {
    await this.redis.quit();
  }
}
