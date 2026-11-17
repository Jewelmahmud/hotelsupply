import { randomUUID } from 'node:crypto';
import type { IncomingMessage } from 'node:http';
import { Module } from '@nestjs/common';
import { SentryModule } from '@sentry/nestjs/setup';
import { LoggerModule } from 'nestjs-pino';
import { API_CONFIG, ConfigModule } from './config/config.module';
import type { ApiEnv } from './config/env';
import { HealthModule } from './health/health.module';
import { DatabaseModule } from './infrastructure/database/database.module';
import { RedisModule } from './infrastructure/redis/redis.module';
import { StorageModule } from './infrastructure/storage/storage.module';
import { FilesModule } from './modules/files';
import { PlatformModule } from './modules/platform';
import { SystemModule } from './modules/system';

const QUIET_PATHS = new Set(['/health', '/ready']);

@Module({
  imports: [
    SentryModule.forRoot(),
    ConfigModule,
    LoggerModule.forRootAsync({
      inject: [API_CONFIG],
      useFactory: (config: ApiEnv) => ({
        pinoHttp: {
          level: config.LOG_LEVEL,
          transport:
            config.NODE_ENV === 'development'
              ? { target: 'pino-pretty', options: { singleLine: true } }
              : undefined,
          genReqId: (req: IncomingMessage) => {
            const header = req.headers['x-request-id'];
            return typeof header === 'string' && header.length <= 128 ? header : randomUUID();
          },
          redact: ['req.headers.authorization', 'req.headers.cookie', 'req.headers["x-platform-admin-key"]', 'res.headers["set-cookie"]'],
          autoLogging: { ignore: (req: IncomingMessage) => QUIET_PATHS.has(req.url ?? '') },
        },
      }),
    }),
    DatabaseModule,
    RedisModule,
    StorageModule,
    HealthModule,
    SystemModule,
    PlatformModule,
    FilesModule,
  ],
})
export class AppModule {}
