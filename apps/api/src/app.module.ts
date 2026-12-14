import { resolve } from 'node:path';

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { envSchema } from './config/env.schema.js';
import { findWorkspaceRoot } from './config/workspace-root.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      envFilePath: resolve(findWorkspaceRoot(), '.env'),
      validate: (config) => envSchema.parse(config),
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
