import type { NestExpressApplication } from '@nestjs/platform-express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import type { ApiEnv } from './config/env';

/** HTTP setup shared by main.ts and the integration tests, so tests exercise the real stack. */
export function configureApp(app: NestExpressApplication, config: ApiEnv): void {
  app.use(helmet());
  app.use(cookieParser());
  // Behind Cloudflare / the platform load balancer: trust one proxy hop for req.ip (rate limits, audit).
  if (config.NODE_ENV === 'production') app.set('trust proxy', 1);
  app.enableCors({ origin: config.CORS_ORIGINS, credentials: true });
  // Business endpoints are versioned; probes stay at the root for load balancers.
  app.setGlobalPrefix('api/v1', { exclude: ['health', 'ready'] });
  app.enableShutdownHooks();
}
