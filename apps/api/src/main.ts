import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { NestNodeApplication, NodeAdapter } from '@nestjs/platform-node';

import { AppModule } from './app.module.js';
import type { Env } from './config/env.schema.js';

async function bootstrap() {
  const app = await NestFactory.create<NestNodeApplication>(
    AppModule,
    new NodeAdapter(),
  );

  const config = app.get<ConfigService<Env, true>>(ConfigService);
  const port = config.get('API_PORT', { infer: true });

  app.enableCors();

  await app.listen(port, '0.0.0.0');
}
await bootstrap();
