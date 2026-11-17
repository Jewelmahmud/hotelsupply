import { Global, Module } from '@nestjs/common';
import { loadApiEnv } from './env';

export const API_CONFIG = Symbol('API_CONFIG');

@Global()
@Module({
  providers: [{ provide: API_CONFIG, useFactory: () => loadApiEnv() }],
  exports: [API_CONFIG],
})
export class ConfigModule {}
