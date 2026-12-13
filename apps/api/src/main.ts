import { NestFactory } from '@nestjs/core';
import { NestNodeApplication, NodeAdapter } from '@nestjs/platform-node';

import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create<NestNodeApplication>(
    AppModule,
    new NodeAdapter(),
  );

  app.enableCors();

  const port = Number(process.env.API_PORT ?? 3000);

  await app.listen(port, '0.0.0.0');
}
await bootstrap();
