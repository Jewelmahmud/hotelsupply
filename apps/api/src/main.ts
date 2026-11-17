import './load-env';
import './instrument';
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Logger } from 'nestjs-pino';
import { AppModule } from './app.module';
import { API_CONFIG } from './config/config.module';
import { type ApiEnv, loadApiEnv } from './config/env';
import { configureApp } from './configure-app';

async function bootstrap(): Promise<void> {
  // Fail fast with a readable message before Nest starts (the module re-reads the same values).
  loadApiEnv();

  const app = await NestFactory.create<NestExpressApplication>(AppModule, { bufferLogs: true });
  const config = app.get<ApiEnv>(API_CONFIG);
  const logger = app.get(Logger);

  app.useLogger(logger);
  configureApp(app, config);

  await app.listen(config.API_PORT);
  logger.log(`Hotel OS API listening on port ${config.API_PORT} (${config.NODE_ENV})`);
}

bootstrap().catch((error: unknown) => {
  // Config errors are thrown before the logger exists, so print them plainly.
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
